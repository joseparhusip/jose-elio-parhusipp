<script setup>
import { ref, shallowRef, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { t } from '@/composables/useLang'
import { useScrollLock } from '@/composables/useScrollLock'

const props = defineProps({
  src: { type: String, required: true },
  filename: { type: String, required: true },
})
const emit = defineEmits(['close'])

GlobalWorkerOptions.workerSrc = workerUrl

const ZOOM_STEPS = [0.5, 0.67, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3]
const MAX_PAGE_WIDTH = 860

const open = ref(true)
useScrollLock(open)

const state = ref('loading')
const pdf = shallowRef(null)
const pages = shallowRef([])
const zoom = ref(1)
const fitWidth = ref(MAX_PAGE_WIDTH)
const currentPage = ref(1)
const scroller = ref(null)
const canvases = ref([])
const closeBtn = ref(null)

const pageWidth = computed(() => Math.round(fitWidth.value * zoom.value))
const zoomLabel = computed(() => `${Math.round(zoom.value * 100)}%`)
const canZoomIn = computed(() => zoom.value < ZOOM_STEPS[ZOOM_STEPS.length - 1])
const canZoomOut = computed(() => zoom.value > ZOOM_STEPS[0])

let loadingTask = null
let renderTasks = []
let renderTimer = 0
let resizeObs = null
let pageObs = null

function measureFit() {
  const el = scroller.value
  if (!el) return
  const styles = getComputedStyle(el)
  const inner = el.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)
  fitWidth.value = Math.max(240, Math.min(MAX_PAGE_WIDTH, inner))
}

function pageHeight(page) {
  const vp = page.getViewport({ scale: 1 })
  return Math.round((pageWidth.value * vp.height) / vp.width)
}

async function renderAll() {
  renderTasks.forEach((task) => task.cancel())
  renderTasks = []
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
  await nextTick()
  pages.value.forEach((page, i) => {
    const canvas = canvases.value[i]
    if (!canvas) return
    const base = page.getViewport({ scale: 1 })
    const scale = Math.min((pageWidth.value / base.width) * dpr, 4)
    const viewport = page.getViewport({ scale })
    const scratch = document.createElement('canvas')
    scratch.width = Math.floor(viewport.width)
    scratch.height = Math.floor(viewport.height)
    const task = page.render({ canvasContext: scratch.getContext('2d'), viewport })
    renderTasks.push(task)
    task.promise
      .then(() => {
        canvas.width = scratch.width
        canvas.height = scratch.height
        canvas.getContext('2d').drawImage(scratch, 0, 0)
      })
      .catch(() => {})
  })
}

function scheduleRender() {
  clearTimeout(renderTimer)
  renderTimer = setTimeout(renderAll, 140)
}

watch(pageWidth, scheduleRender)

function setZoom(next) {
  const el = scroller.value
  const ratio = el && el.scrollHeight > 0 ? el.scrollTop / el.scrollHeight : 0
  zoom.value = next
  nextTick(() => {
    if (el) el.scrollTop = ratio * el.scrollHeight
  })
}

function zoomIn() {
  const next = ZOOM_STEPS.find((z) => z > zoom.value + 0.001)
  if (next) setZoom(next)
}

function zoomOut() {
  const next = [...ZOOM_STEPS].reverse().find((z) => z < zoom.value - 0.001)
  if (next) setZoom(next)
}

function resetZoom() {
  setZoom(1)
}

function close() {
  emit('close')
}

function onKey(event) {
  if (event.key === 'Escape') close()
  else if ((event.key === '+' || event.key === '=') && !event.metaKey) {
    event.preventDefault()
    zoomIn()
  } else if (event.key === '-' && !event.metaKey) {
    event.preventDefault()
    zoomOut()
  } else if (event.key === '0') resetZoom()
}

function onWheel(event) {
  if (!event.ctrlKey) return
  event.preventDefault()
  if (event.deltaY < 0) zoomIn()
  else zoomOut()
}

function observePages() {
  pageObs?.disconnect()
  pageObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) currentPage.value = Number(entry.target.dataset.page)
      })
    },
    { root: scroller.value, threshold: 0.5 },
  )
  scroller.value?.querySelectorAll('.resume__page').forEach((el) => pageObs.observe(el))
}

onMounted(async () => {
  window.addEventListener('keydown', onKey)
  closeBtn.value?.focus()
  measureFit()
  let resizeFrame = 0
  resizeObs = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame)
    resizeFrame = requestAnimationFrame(measureFit)
  })
  if (scroller.value) resizeObs.observe(scroller.value)

  try {
    loadingTask = getDocument({ url: props.src, isEvalSupported: false })
    const doc = await loadingTask.promise
    pdf.value = doc
    const list = []
    for (let i = 1; i <= doc.numPages; i++) list.push(await doc.getPage(i))
    pages.value = list
    state.value = 'ready'
    await nextTick()
    observePages()
    renderAll()
  } catch {
    state.value = 'error'
  }
})

onBeforeUnmount(() => {
  open.value = false
  window.removeEventListener('keydown', onKey)
  clearTimeout(renderTimer)
  renderTasks.forEach((task) => task.cancel())
  resizeObs?.disconnect()
  pageObs?.disconnect()
  loadingTask?.destroy()
})
</script>

<template>
  <div
    class="resume"
    role="dialog"
    aria-modal="true"
    :aria-label="t({ id: 'Resume CV Jose Elio Parhusip', en: 'Jose Elio Parhusip resume', ja: 'Jose Elio Parhusip の履歴書' })"
    @click.self="close"
  >
    <div class="resume__panel">
      <header class="resume__bar">
        <div class="resume__title">
          <span class="resume__eyebrow">{{ t({ id: 'Resume', en: 'Resume', ja: '履歴書' }) }}</span>
          <span class="resume__name">Jose Elio Parhusip</span>
        </div>

        <div class="resume__controls">
        <span v-if="pages.length" class="resume__count" aria-live="polite">
          {{ currentPage }} / {{ pages.length }}
        </span>

        <div class="resume__zoom" role="group" :aria-label="t({ id: 'Perbesar', en: 'Zoom', ja: 'ズーム' })">
          <button
            type="button"
            class="resume__tool"
            :disabled="!canZoomOut || state !== 'ready'"
            :aria-label="t({ id: 'Perkecil', en: 'Zoom out', ja: '縮小' })"
            @click="zoomOut"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
          </button>
          <button
            type="button"
            class="resume__pct"
            :disabled="state !== 'ready'"
            :title="t({ id: 'Kembali ke 100%', en: 'Reset to 100%', ja: '100%に戻す' })"
            @click="resetZoom"
          >
            {{ zoomLabel }}
          </button>
          <button
            type="button"
            class="resume__tool"
            :disabled="!canZoomIn || state !== 'ready'"
            :aria-label="t({ id: 'Perbesar', en: 'Zoom in', ja: '拡大' })"
            @click="zoomIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
          </button>
        </div>
        </div>

        <a
          :href="src"
          :download="filename"
          class="btn btn--primary resume__download"
          :aria-label="t({ id: 'Unduh PDF', en: 'Download PDF', ja: 'PDFをダウンロード' })"
          :title="t({ id: 'Unduh PDF', en: 'Download PDF', ja: 'PDFをダウンロード' })"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3.5v11m0 0-3.5-3.5M12 14.5 15.5 11" />
            <path d="M5 18.5h14" />
          </svg>
        </a>

        <button
          ref="closeBtn"
          type="button"
          class="btn-close btn-close--dark resume__close"
          :aria-label="t({ id: 'Tutup', en: 'Close', ja: '閉じる' })"
          @click="close"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <div ref="scroller" class="resume__scroller" @wheel="onWheel">
        <div v-if="state === 'loading'" class="resume__status">
          <span class="resume__spinner" aria-hidden="true"></span>
          {{ t({ id: 'Memuat resume…', en: 'Loading resume…', ja: '履歴書を読み込み中…' }) }}
        </div>

        <div v-else-if="state === 'error'" class="resume__status">
          {{ t({ id: 'Resume gagal dimuat.', en: 'The resume could not be loaded.', ja: '履歴書を読み込めませんでした。' }) }}
          <a :href="src" :download="filename" class="btn btn--ghost">
            {{ t({ id: 'Unduh PDF saja', en: 'Download the PDF instead', ja: 'PDFをダウンロード' }) }}
          </a>
        </div>

        <div v-else class="resume__pages">
          <div
            v-for="(page, i) in pages"
            :key="i"
            class="resume__page"
            :data-page="i + 1"
            :style="{ width: `${pageWidth}px`, height: `${pageHeight(page)}px` }"
          >
            <canvas ref="canvases" class="resume__canvas"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resume {
  position: fixed;
  inset: 0;
  z-index: 1500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  background: rgba(10, 11, 13, 0.9);
  animation: resume-fade 0.25s ease;
}

.resume__panel {
  display: flex;
  flex-direction: column;
  width: min(100%, 980px);
  height: 100%;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  background: #1b1d21;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
  animation: resume-rise 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
  position: relative;
}

.resume__controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.resume__bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 0.8rem 0.7rem 1.1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: #232529;
  color: #fff;
}

.resume__title {
  display: grid;
  min-width: 0;
  margin-right: auto;
  line-height: 1.2;
}

.resume__eyebrow {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}

.resume__name {
  overflow: hidden;
  font-family: var(--font-heading);
  font-size: 0.98rem;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.resume__count {
  padding: 0.3rem 0.55rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.07);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.8);
  white-space: nowrap;
}

.resume__zoom {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 9px;
  background: #141518;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.5);
}

.resume__tool,
.resume__pct {
  display: grid;
  place-items: center;
  height: 32px;
  border: 0;
  border-radius: 7px;
  background: #34373d;
  box-shadow: 0 2px 0 #0b0c0e, inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.15s ease;
}

.resume__tool {
  width: 32px;
}

.resume__tool svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
}

.resume__pct {
  min-width: 56px;
  padding: 0 0.4rem;
  background: transparent;
  box-shadow: none;
  font-family: var(--font-mono);
  font-size: 0.74rem;
}

.resume__tool:hover:not(:disabled) {
  background: #41454c;
}

.resume__tool:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 0 0 #0b0c0e, inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.resume__pct:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.08);
}

.resume__tool:disabled,
.resume__pct:disabled {
  opacity: 0.4;
  cursor: default;
}

.resume__download {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-height: 44px;
  padding: 0;
}

.resume__download svg {
  width: 19px;
  height: 19px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.resume__close {
  flex: none;
}

.resume__scroller {
  flex: 1;
  overflow: auto;
  padding: 1.5rem;
  overscroll-behavior: contain;
  background:
    radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0) 0 0 / 18px 18px,
    #2a2c31;
}

.resume__pages {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  width: max-content;
  min-width: 100%;
  margin: 0 auto;
}

.resume__page {
  flex: none;
  overflow: hidden;
  border-radius: 3px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}

.resume__canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.resume__status {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 1rem;
  height: 100%;
  min-height: 220px;
  padding: 1rem;
  font-size: 0.95rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.75);
}

.resume__spinner {
  width: 30px;
  height: 30px;
  border: 3px solid rgba(255, 255, 255, 0.15);
  border-top-color: #fff;
  border-radius: 50%;
  animation: resume-spin 0.8s linear infinite;
}

@keyframes resume-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes resume-fade {
  from {
    opacity: 0;
  }
}

@keyframes resume-rise {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.98);
  }
}

@media (max-width: 720px) {
  .resume {
    padding: 0;
  }

  .resume__panel {
    width: 100%;
    border: 0;
    border-radius: 0;
  }

  .resume__bar {
    gap: 0.5rem;
    padding: 0.55rem 0.6rem 0.55rem 0.9rem;
  }

  .resume__name {
    font-size: 0.92rem;
  }

  .resume__download,
  .resume__close {
    width: 40px;
    height: 40px;
    min-height: 40px;
    --close-size: 40px;
  }

  .resume__controls {
    position: absolute;
    bottom: calc(14px + env(safe-area-inset-bottom));
    left: 50%;
    z-index: 2;
    gap: 0.35rem;
    padding: 5px 5px 5px 0.75rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 14px;
    background: rgba(27, 29, 33, 0.92);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(10px);
    transform: translateX(-50%);
  }

  .resume__count {
    padding: 0 0.35rem 0 0;
    background: none;
  }

  .resume__zoom {
    background: none;
    box-shadow: none;
  }

  .resume__pct {
    min-width: 50px;
  }

  .resume__scroller {
    padding: 0.9rem 0.6rem 5.5rem;
  }

  .resume__pages {
    gap: 0.8rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .resume,
  .resume__panel {
    animation: none;
  }
}
</style>
