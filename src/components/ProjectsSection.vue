<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { vReveal } from '@/directives/reveal'
import { vType } from '@/directives/type'
import { lang, t } from '@/composables/useLang'
import GithubContributions from './GithubContributions.vue'

import { projects, hostLabel } from '@/data/projects'

const moreProjectsHref = 'https://github.com/joseparhusip?tab=repositories'


const router = useRouter()
const total = projects.length

const activeIndex = ref(0)
const activeProject = computed(() => projects[activeIndex.value])

function offsetOf(index) {
  let d = (index - activeIndex.value + total) % total
  if (d > total / 2) d -= total
  return d
}

function goTo(index) {
  activeIndex.value = (index + total) % total
}

function next() {
  goTo(activeIndex.value + 1)
}

function prev() {
  goTo(activeIndex.value - 1)
}

function onSlideClick(index) {
  if (index === activeIndex.value) router.push(`/proyek/${projects[index].slug}`)
  else goTo(index)
}

let pointerStartX = null
let pointerMoved = false

function onPointerDown(event) {
  pointerStartX = event.clientX
  pointerMoved = false
}

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
const calmMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let tiltFrame = 0

function onStageMove(event) {
  if (!finePointer.matches || calmMotion.matches || !galleryEl.value) return
  const active = galleryEl.value.querySelector('.gallery__slide--active')
  if (!active) return
  const rect = active.getBoundingClientRect()
  const px = (event.clientX - rect.left) / rect.width
  const py = (event.clientY - rect.top) / rect.height
  const inside = px >= -0.15 && px <= 1.15 && py >= -0.2 && py <= 1.2
  cancelAnimationFrame(tiltFrame)
  tiltFrame = requestAnimationFrame(() => {
    const el = galleryEl.value
    if (!el) return
    if (!inside) return resetTilt()
    const cx = Math.min(1, Math.max(0, px))
    const cy = Math.min(1, Math.max(0, py))
    el.style.setProperty('--tilt-x', `${((cx - 0.5) * 14).toFixed(2)}deg`)
    el.style.setProperty('--tilt-y', `${((0.5 - cy) * 10).toFixed(2)}deg`)
    el.style.setProperty('--glare-x', `${(cx * 100).toFixed(1)}%`)
    el.style.setProperty('--glare-y', `${(cy * 100).toFixed(1)}%`)
    el.classList.add('gallery--tilting')
  })
}

function resetTilt() {
  const el = galleryEl.value
  if (!el) return
  cancelAnimationFrame(tiltFrame)
  el.style.setProperty('--tilt-x', '0deg')
  el.style.setProperty('--tilt-y', '0deg')
  el.classList.remove('gallery--tilting')
}

function onPointerUp(event) {
  if (pointerStartX === null) return
  const dx = event.clientX - pointerStartX
  pointerStartX = null
  if (Math.abs(dx) < 45) return
  pointerMoved = true
  if (dx < 0) next()
  else prev()
}

function onSlideClickGuarded(index) {
  if (pointerMoved) {
    pointerMoved = false
    return
  }
  onSlideClick(index)
}

function preventImageAction(event) {
  event.preventDefault()
  return false
}

const galleryEl = ref(null)

const galleryState = ref('folded')
let galleryOpenTimer = null

function openGallery() {
  galleryState.value = 'opening'
  galleryOpenTimer = setTimeout(() => (galleryState.value = 'open'), 1300)
}

onUnmounted(() => clearTimeout(galleryOpenTimer))

function onKeydown(event) {
  if (!galleryEl.value || !galleryEl.value.contains(document.activeElement)) return
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    next()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    prev()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

const AUTOPLAY_MS = 7000
const autoProgress = ref(0)
const galleryInView = ref(false)
const pointerInside = ref(false)
const focusInside = ref(false)
const autoPaused = computed(
  () =>
    !galleryInView.value ||
    pointerInside.value ||
    focusInside.value,
)

let autoFrame = 0
let autoLast = 0
let autoObserver = null

function autoTick(now) {
  autoFrame = requestAnimationFrame(autoTick)
  const dt = Math.min(now - autoLast, 100)
  autoLast = now
  if (autoPaused.value || document.hidden) return
  autoProgress.value = Math.min(1, autoProgress.value + dt / AUTOPLAY_MS)
  if (autoProgress.value >= 1) next()
}

function startAuto() {
  if (autoFrame) return
  autoLast = performance.now()
  autoFrame = requestAnimationFrame(autoTick)
}

function stopAuto() {
  cancelAnimationFrame(autoFrame)
  autoFrame = 0
}

watch(activeIndex, () => (autoProgress.value = 0))

function onGalleryPointerEnter(event) {
  if (event.pointerType === 'mouse') pointerInside.value = true
}

function onGalleryPointerLeave(event) {
  if (event.pointerType === 'mouse') pointerInside.value = false
}

function onGalleryTouchStart() {
  pointerInside.value = true
}

function onGalleryTouchEnd() {
  pointerInside.value = false
}

function onGalleryFocusOut(event) {
  if (!galleryEl.value?.contains(event.relatedTarget)) focusInside.value = false
}

onMounted(() => {
  autoObserver = new IntersectionObserver(
    (entries) => {
      galleryInView.value = entries[0].isIntersecting
      if (galleryInView.value) startAuto()
      else stopAuto()
    },
    { threshold: 0.35 },
  )
  if (galleryEl.value) autoObserver.observe(galleryEl.value)
})

onUnmounted(() => {
  stopAuto()
  autoObserver?.disconnect()
})
</script>

<template>
  <section id="proyek" class="projects">
    <div class="container">
      <header class="section-head">
        <div class="section-head__meta">
          <span v-reveal class="section-label">
            <span class="section-label__num">04</span> {{ t({ id: 'Proyek', en: 'Projects', ja: 'プロジェクト' }) }}
          </span>
          <span v-reveal="80" class="section-head__note">
            {{ t({
              id: `${String(total).padStart(2, '0')} proyek terpilih`,
              en: `${String(total).padStart(2, '0')} selected projects`,
              ja: `厳選プロジェクト${total}件`,
            }) }}<br />Web · Mobile · Data
          </span>
        </div>
        <div class="section-head__main projects__head-main">
          <div>
            <h2 :key="lang" v-type="'proyek'" class="section-title">
              <template v-if="lang === 'en'">
                Things I've <span class="serif-accent">built</span>
              </template>
              <template v-else-if="lang === 'ja'">
                これまで<span class="serif-accent">つくってきた</span>もの
              </template>
              <template v-else>
                Karya yang pernah saya <span class="serif-accent">bangun</span>
              </template>
            </h2>
            <p v-reveal="160" class="section-lead projects__lead">
              {{ t({
                id: 'Kumpulan proyek yang menunjukkan cara saya berpikir, mulai dari menyusun struktur sampai menyelesaikan detail kecil.',
                en: 'A collection of projects that shows how I think, from setting up the structure to polishing the final details.',
                ja: '全体の構成づくりから細部の仕上げまで、私の考え方が伝わるプロジェクトをまとめました。',
              }) }}
            </p>
          </div>
          <a
            v-reveal="200"
            :href="moreProjectsHref"
            class="btn btn--ghost projects__more"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t({ id: 'Lihat proyek lainnya', en: 'View more projects', ja: 'ほかのプロジェクトを見る' }) }}
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                stroke-linejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
          </a>
        </div>
      </header>

      <div
        ref="galleryEl"
        v-reveal.scale="{ delay: 120, onReveal: openGallery }"
        class="gallery"
        :class="{
          'gallery--folded': galleryState === 'folded',
          'gallery--opening': galleryState === 'opening',
        }"
        role="region"
        aria-roledescription="carousel"
        :aria-label="t({ id: 'Galeri proyek', en: 'Project gallery', ja: 'プロジェクトギャラリー' })"
        @pointerenter="onGalleryPointerEnter"
        @pointerleave="onGalleryPointerLeave"
        @touchstart.passive="onGalleryTouchStart"
        @touchend.passive="onGalleryTouchEnd"
        @touchcancel.passive="onGalleryTouchEnd"
        @focusin="focusInside = true"
        @focusout="onGalleryFocusOut"
      >
        <div
          class="gallery__stage"
          @pointerdown="onPointerDown"
          @pointerup="onPointerUp"
          @pointercancel="pointerStartX = null"
          @pointermove="onStageMove"
          @pointerleave="resetTilt"
        >
          <button
            v-for="(project, index) in projects"
            :key="project.title"
            type="button"
            class="gallery__slide"
            :class="{
              'gallery__slide--active': offsetOf(index) === 0,
              'gallery__slide--hidden': Math.abs(offsetOf(index)) > 2,
              'gallery__slide--far': Math.abs(offsetOf(index)) === 2,
            }"
            :style="{ '--d': offsetOf(index), '--abs': Math.abs(offsetOf(index)) }"
            :tabindex="Math.abs(offsetOf(index)) > 1 ? -1 : 0"
            :aria-hidden="Math.abs(offsetOf(index)) > 2"
            :aria-current="offsetOf(index) === 0 ? 'true' : undefined"
            :data-cursor="offsetOf(index) === 0
              ? t({ id: 'Lihat', en: 'View', ja: '見る' })
              : t({ id: 'Pilih', en: 'Select', ja: '選ぶ' })"
            :aria-label="offsetOf(index) === 0
              ? t({ id: `Buka detail ${project.title}`, en: `Open ${project.title} details`, ja: `${project.title}の詳細を開く` })
              : t({ id: `Tampilkan proyek ${project.title}`, en: `Show ${project.title} project`, ja: `${project.title}を表示` })"
            @click="onSlideClickGuarded(index)"
            @contextmenu.prevent="preventImageAction"
          >
            <span class="gallery__chrome" aria-hidden="true">
              <span class="gallery__no">No. {{ String(index + 1).padStart(2, '0') }}</span>
              <span class="gallery__url">{{ hostLabel(project) }}</span>
              <span v-if="project.shots?.length > 1" class="gallery__shots">
                {{ t({
                  id: `${project.shots.length} foto`,
                  en: `${project.shots.length} photos`,
                  ja: `写真${project.shots.length}枚`,
                }) }}
              </span>
            </span>
            <span class="gallery__shot">
              <img
                :src="project.thumb"
                :alt="project.title"
                class="gallery__img"
                :loading="Math.abs(offsetOf(index)) <= 1 ? 'eager' : 'lazy'"
                draggable="false"
                @contextmenu.prevent="preventImageAction"
                @dragstart.prevent="preventImageAction"
              />
              <span class="gallery__glare" aria-hidden="true"></span>
              <span v-if="offsetOf(index) === 0" class="gallery__zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                    d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </span>
            <span class="gallery__deck" aria-hidden="true"></span>
          </button>
        </div>

        <div class="gallery__controls">
          <span class="gallery__counter mono-meta">
            No. <strong>{{ String(activeIndex + 1).padStart(2, '0') }}</strong>
            / {{ String(total).padStart(2, '0') }}
          </span>

          <div
            class="gallery__dots-nav"
            :class="{ 'is-paused': autoPaused }"
            role="tablist"
            :aria-label="t({ id: 'Pilih proyek', en: 'Select project', ja: 'プロジェクトを選択' })"
          >
            <button
              v-for="(project, index) in projects"
              :key="`dot-${project.title}`"
              type="button"
              role="tab"
              class="gallery__dot"
              :class="{ 'gallery__dot--active': index === activeIndex }"
              :style="index === activeIndex ? { '--fill': autoProgress } : null"
              :aria-selected="index === activeIndex"
              :aria-label="t({
                id: `Proyek ${index + 1}: ${project.title}`,
                en: `Project ${index + 1}: ${project.title}`,
                ja: `プロジェクト${index + 1}：${project.title}`,
              })"
              @click="goTo(index)"
            ></button>
          </div>

          <div class="gallery__arrows">
            <button type="button" class="btn-close gallery__arrow" :aria-label="t({ id: 'Proyek sebelumnya', en: 'Previous project', ja: '前のプロジェクト' })" @click="prev">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                  stroke-linejoin="round" d="M19 12H5m6-6-6 6 6 6" />
              </svg>
            </button>
            <button type="button" class="btn-close gallery__arrow" :aria-label="t({ id: 'Proyek berikutnya', en: 'Next project', ja: '次のプロジェクト' })" @click="next">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                  stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <Transition name="info" mode="out-in">
          <div :key="activeProject.title" class="gallery__info" :aria-live="autoPaused ? 'polite' : 'off'">
            <div class="gallery__meta">
              <span class="gallery__num" aria-hidden="true">
                {{ String(activeIndex + 1).padStart(2, '0') }}
              </span>
              <span class="gallery__category">{{ t(activeProject.category) }}</span>
              <span v-if="!activeProject.internal" class="gallery__host">{{ hostLabel(activeProject) }}</span>
            </div>

            <div class="gallery__body">
              <h3 class="gallery__title">{{ activeProject.title }}</h3>
              <p class="gallery__summary">{{ t(activeProject.desc)[0] }}</p>

              <ul v-if="activeProject.techStack" class="gallery__stack" :aria-label="t({ id: 'Teknologi', en: 'Technologies', ja: '使用技術' })">
                <li v-for="tech in activeProject.techStack" :key="tech.name" class="gallery__chip">
                  {{ tech.name }}
                </li>
              </ul>

              <div class="gallery__actions">
                <RouterLink :to="`/proyek/${activeProject.slug}`" class="btn btn--ghost gallery__detail-btn">
                  {{ t({ id: 'Lihat detail proyek', en: 'View project details', ja: 'プロジェクト詳細を見る' }) }}
                  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                    <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </RouterLink>

                <span v-if="activeProject.internal" class="gallery__private">
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                      stroke-linejoin="round" d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                  </svg>
                  <template v-if="lang === 'en'">Contract project · no public demo or code</template>
                  <template v-else-if="lang === 'ja'">契約案件 · デモ・コードは非公開</template>
                  <template v-else>Proyek kontrak · tanpa demo &amp; kode publik</template>
                </span>
                <a
                  v-if="!activeProject.internal && activeProject.demoHref"
                  :href="activeProject.codeHref"
                  class="gallery__icon-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="t({
                    id: `Kode sumber ${activeProject.title} di GitHub`,
                    en: `${activeProject.title} source code on GitHub`,
                    ja: `${activeProject.title}のソースコード（GitHub）`,
                  })"
                  :title="t({ id: 'Kode Sumber', en: 'Source Code', ja: 'ソースコード' })"
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 .5C5.73.5.75 5.48.75 11.75c0 5.02 3.26 9.27 7.78 10.77.57.1.78-.25.78-.55
                         0-.27-.01-1-.02-1.96-3.16.69-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66
                         -1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94
                         .1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04
                         -.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.16a10.9 10.9 0 0 1 5.74 0
                         c2.19-1.47 3.15-1.16 3.15-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04
                         0 4.35-2.66 5.31-5.19 5.59.41.35.77 1.04.77 2.1 0 1.51-.01 2.73-.01 3.1
                         0 .3.2.66.79.55A11.26 11.26 0 0 0 23.25 11.75C23.25 5.48 18.27.5 12 .5Z"
                    />
                  </svg>
                </a>
                <a
                  v-if="!activeProject.internal && !activeProject.demoHref"
                  :href="activeProject.codeHref"
                  class="btn btn--primary gallery__demo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ t({ id: 'Lihat kode di GitHub', en: 'View code on GitHub', ja: 'GitHubでコードを見る' }) }}
                  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                    <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
                <a
                  v-if="!activeProject.internal && activeProject.demoHref"
                  :href="activeProject.demoHref"
                  class="btn btn--primary gallery__demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="t({
                    id: `Lihat demo ${activeProject.title}`,
                    en: `View ${activeProject.title} demo`,
                    ja: `${activeProject.title}のデモを見る`,
                  })"
                >
                  {{ t({ id: 'Lihat demo', en: 'View demo', ja: 'デモを見る' }) }}
                  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                    <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              </div>

            </div>
          </div>
        </Transition>
      </div>

      <GithubContributions />
    </div>

  </section>
</template>

<style scoped>
.projects {
  padding: var(--section-y) 0;
  background: var(--color-surface);
  overflow: hidden;
}

.projects__head-main {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem 3rem;
}

.projects__lead {
  margin: 1rem 0 0;
  max-width: 34rem;
}

.projects__more {
  flex-shrink: 0;
}

.gallery {
  --slide-w: min(460px, 46%);
  --slide-gap: 66%;
  position: relative;
}

.gallery__stage {
  position: relative;
  height: clamp(250px, 29vw, 356px);
  perspective: 1400px;
  touch-action: pan-y;
  user-select: none;
}

.gallery__slide {
  --scale: calc(1 - var(--abs) * 0.14);
  --own-tilt-x: 0deg;
  --own-tilt-y: 0deg;
  position: absolute;
  top: calc(50% - 8px);
  left: 50%;
  width: var(--slide-w);
  padding: 0;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-rule);
  background: var(--color-bg);
  cursor: pointer;
  z-index: calc(10 - var(--abs));
  transform-style: preserve-3d;
  transform:
    translate(-50%, -50%)
    translateX(calc(var(--d) * var(--slide-gap)))
    translateZ(calc(var(--abs) * -70px))
    rotateY(calc(var(--d) * -22deg + var(--own-tilt-x)))
    rotateX(var(--own-tilt-y))
    scale(var(--scale));
  transition: transform 0.6s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.5s ease,
    border-color 0.3s ease;
}

.gallery--folded .gallery__slide {
  transform: translate(-50%, -50%) scale(calc(var(--scale) * 0.92));
}

.gallery--folded .gallery__slide:not(.gallery__slide--active) {
  opacity: 0;
}

.gallery--opening .gallery__slide {
  transition-duration: 0.95s, 0.7s, 0.3s;
  transition-delay: calc(var(--abs) * 90ms + 150ms);
}

.gallery--tilting .gallery__slide--active {
  transition: transform 0.18s ease-out, opacity 0.5s ease, border-color 0.3s ease;
}

.gallery__slide::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--color-surface);
  opacity: calc(var(--abs) * 0.35);
  pointer-events: none;
  transition: opacity 0.5s ease;
}

.gallery__slide--active {
  --own-tilt-x: var(--tilt-x, 0deg);
  --own-tilt-y: var(--tilt-y, 0deg);
  cursor: zoom-in;
  border-color: transparent;
  box-shadow: 0 0 34px -6px color-mix(in srgb, var(--rgb-1) var(--rgb-glow), transparent);
}

.gallery {
  --rgb-1: var(--color-primary);
  --rgb-2: var(--color-accent);
  --rgb-3: color-mix(in srgb, var(--color-primary) 45%, #fff);
  --rgb-glow: 55%;
}

:global(:root[data-theme='light']) .gallery {
  --rgb-glow: 32%;
}

@property --gallery-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.gallery__slide--active::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  padding: 2px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--gallery-angle),
    var(--rgb-1),
    var(--rgb-3),
    var(--rgb-2),
    var(--rgb-1)
  );
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  animation: gallery-rgb 6s linear infinite;
  pointer-events: none;
}

@keyframes gallery-rgb {
  to {
    --gallery-angle: 360deg;
  }
}

.gallery__slide:not(.gallery__slide--active):hover {
  border-color: var(--color-text-soft);
}

.gallery__slide:not(.gallery__slide--active):hover::after {
  opacity: calc(var(--abs) * 0.2);
}

.gallery__slide--far {
  opacity: 0.7;
}

.gallery__slide--hidden {
  opacity: 0;
  pointer-events: none;
}

.gallery__slide:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

.gallery__chrome {
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--color-rule);
  background: var(--color-surface);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.gallery__no {
  flex-shrink: 0;
  padding-right: 0.75rem;
  border-right: 1px solid var(--color-rule);
  color: var(--color-text);
}

.gallery__url {
  flex: 1;
  min-width: 0;
  text-align: left;
  text-transform: none;
  letter-spacing: 0.02em;
  color: var(--color-text-soft);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gallery__shots {
  flex-shrink: 0;
  padding-left: 0.75rem;
  border-left: 1px solid var(--color-rule);
  color: var(--color-text);
}

.gallery__shot {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 0 0 var(--radius-sm) var(--radius-sm);
}

.gallery__glare {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: radial-gradient(
    circle at var(--glare-x, 50%) var(--glare-y, 0%),
    rgba(255, 255, 255, 0.28),
    rgba(255, 255, 255, 0) 55%
  );
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.gallery--tilting .gallery__slide--active .gallery__glare {
  opacity: 1;
}

.gallery__deck {
  position: absolute;
  top: calc(100% + 1px);
  left: -9%;
  right: -9%;
  height: 13px;
  border-radius: 2px 2px 14px 14px;
  background: linear-gradient(180deg, #E3E6EA 0%, #B9BFC8 55%, #8E959F 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    0 14px 22px -10px rgba(0, 0, 0, 0.55);
  opacity: calc(1 - var(--abs) * 0.35);
  pointer-events: none;
}

.gallery__deck::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 16%;
  height: 4px;
  border-radius: 0 0 6px 6px;
  background: rgba(60, 66, 76, 0.35);
  transform: translateX(-50%);
}

:global(:root[data-theme='dark']) .gallery__deck {
  background: linear-gradient(180deg, #4A505A 0%, #2E333A 60%, #1C2026 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 14px 22px -10px rgba(0, 0, 0, 0.8);
}

.gallery__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: transform 0.7s var(--ease-out);
  -webkit-user-select: none;
  user-select: none;
  -webkit-user-drag: none;
  -webkit-touch-callout: none;
  pointer-events: none;
}

.gallery__slide--active:hover .gallery__img {
  transform: scale(1.03);
}

.gallery__zoom {
  position: absolute;
  right: 0.7rem;
  bottom: 0.7rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  background: rgba(18, 17, 15, 0.78);
  color: #fff;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.3s ease, transform 0.3s var(--ease-out);
}

.gallery__slide--active:hover .gallery__zoom,
.gallery__slide--active:focus-visible .gallery__zoom {
  opacity: 1;
  transform: none;
}

.gallery__controls {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  align-items: center;
  gap: 1rem clamp(1.5rem, 4vw, 3rem);
  margin-top: clamp(2rem, 4vw, 2.75rem);
  padding: 0.9rem 0;
  border-top: 1px solid var(--color-rule);
  border-bottom: 1px solid var(--color-rule);
}

.gallery__counter strong {
  font-weight: 500;
  color: var(--color-text);
}

.gallery__dots-nav {
  grid-row: 1;
  grid-column: 2;
  display: flex;
  gap: 0.35rem;
  margin-right: 6rem;
}

.gallery__dot {
  position: relative;
  flex: 1 1 0;
  max-width: 64px;
  transition: flex-grow 0.4s var(--ease-out), max-width 0.4s var(--ease-out);
  height: 22px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

.gallery__dot::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 2px;
  margin-top: -1px;
  border-radius: 2px;
  background: var(--color-rule);
  transition: background 0.25s ease, height 0.25s ease, margin 0.25s ease;
}

.gallery__dot:hover::before {
  background: var(--color-text-soft);
}

.gallery__dot--active {
  flex-grow: 2.4;
  max-width: 128px;
}

.gallery__dot--active::before {
  height: 4px;
  margin-top: -2px;
  background: color-mix(in srgb, var(--color-primary) 35%, var(--color-rule));
}

.gallery__dot--active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 4px;
  margin-top: -2px;
  border-radius: 2px;
  background: var(--color-primary);
  transform: scaleX(var(--fill, 0));
  transform-origin: left center;
  pointer-events: none;
}

.gallery__dots-nav.is-paused .gallery__dot--active::after {
  opacity: 0.7;
}

.gallery__arrows {
  grid-row: 1;
  grid-column: 2;
  justify-self: end;
  display: flex;
  gap: 0.4rem;
}

.gallery__arrow {
  --close-size: 38px;
}

.gallery__info {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  gap: 1rem clamp(1.5rem, 4vw, 3rem);
  margin-top: clamp(1.75rem, 3vw, 2.5rem);
}

.gallery__meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  min-width: 0;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.gallery__num {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(3rem, 6vw, 4.5rem);
  line-height: 0.9;
  letter-spacing: -0.02em;
  text-transform: none;
  color: var(--color-text);
}

.gallery__category {
  margin-top: 0.6rem;
  color: var(--color-text);
}

.gallery__host {
  max-width: 100%;
  text-transform: none;
  letter-spacing: 0.02em;
  color: var(--color-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gallery__body {
  max-width: 44rem;
}

.gallery__title {
  font-family: var(--font-heading);
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.08;
  color: var(--color-text);
  margin: 0 0 0.85rem;
}

.gallery__summary {
  margin: 0;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-text-soft);
  text-wrap: pretty;
}

.gallery__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
}

.gallery__chip {
  padding: 0.28rem 0.6rem;
  border: 1px solid var(--color-rule);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text);
  white-space: nowrap;
}

.gallery__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.6rem;
}

.gallery__icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-rule);
  color: var(--color-text);
  --depth: var(--btn-depth);
  background: var(--btn-ghost-face);
  box-shadow:
    inset 0 1px 0 var(--btn-highlight),
    0 var(--depth) 0 var(--btn-ghost-edge),
    0 calc(var(--depth) + 10px) 18px -12px var(--btn-ghost-shadow);
  transition: border-color 0.2s ease, background-color 0.2s ease,
    transform 0.18s var(--ease-out), box-shadow 0.18s var(--ease-out);
}

.gallery__icon-link:hover {
  --depth: calc(var(--btn-depth) + 2px);
  border-color: var(--color-text-soft);
  transform: translateY(-2px);
}

.gallery__icon-link:active {
  --depth: 1px;
  transform: translateY(var(--btn-press));
  transition-duration: 0.06s;
}

.gallery__private {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-soft);
}

.gallery__demo svg {
  transition: transform 0.25s var(--ease-out);
}

.gallery__demo:hover svg {
  transform: translate(2px, -2px);
}

.info-enter-active,
.info-leave-active {
  transition: opacity 0.25s ease, transform 0.3s var(--ease-out);
}

.info-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.info-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .gallery__slide,
  .gallery__slide::after {
    transition: none;
  }

  .gallery__slide--active,
  .gallery__slide--active::before {
    animation-duration: 6s !important;
    animation-iteration-count: infinite !important;
  }
}

@media (max-width: 860px) {
  .projects__head-main {
    flex-direction: column;
    align-items: flex-start;
  }

  .gallery {
    --slide-w: min(420px, 60%);
    --slide-gap: 62%;
  }
}

@media (max-width: 760px) {
  .gallery__controls {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }

  .gallery__dots-nav {
    grid-column: 2;
    margin-right: 0;
  }

  .gallery__arrows {
    grid-column: 3;
  }

  .gallery__info {
    grid-template-columns: 1fr;
  }

  .gallery__meta {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.4rem 0.9rem;
  }

  .gallery__num {
    font-size: 2.6rem;
  }

  .gallery__category {
    margin-top: 0;
  }
}

@media (max-width: 640px) {
  .gallery {
    --slide-w: 84%;
    --slide-gap: 92%;
  }

  .gallery__stage {
    height: clamp(220px, 62vw, 300px);
  }

  .gallery__actions {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 46px;
  }

  .gallery__demo,
  .gallery__private {
    grid-column: 1 / -1;
  }

  .gallery__demo {
    order: -1;
  }

  .gallery__actions:has(.gallery__private),
  .gallery__actions:not(:has(.gallery__icon-link)) {
    grid-template-columns: minmax(0, 1fr);
  }

  .gallery__private {
    justify-content: center;
    text-align: center;
    line-height: 1.5;
  }

  .gallery__slide--far {
    opacity: 0;
    pointer-events: none;
  }

  .gallery__counter {
    font-size: 0.66rem;
  }

  .gallery__summary {
    font-size: 0.94rem;
  }



  .gallery__slide--active .gallery__zoom {
    opacity: 1;
    transform: none;
  }
}
</style>
