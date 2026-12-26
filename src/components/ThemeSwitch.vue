<script setup>
import { computed, nextTick } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { t } from '@/composables/useLang'

const { theme, toggleTheme } = useTheme()
const isLight = computed(() => theme.value === 'light')

function onToggle(e) {
  const prefersReduced =
    typeof matchMedia !== 'undefined' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches

  // Tanpa View Transitions API atau saat reduced-motion: langsung ganti.
  if (typeof document === 'undefined' || !document.startViewTransition || prefersReduced) {
    toggleTheme()
    return
  }

  // Titik asal gelombang = tengah tombol.
  const rect = e.currentTarget.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  const transition = document.startViewTransition(async () => {
    toggleTheme()
    await nextTick()
  })

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 560,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => {})
}
</script>

<template>
  <button
    type="button"
    class="tsw"
    :class="{ 'tsw--light': isLight }"
    role="switch"
    :aria-checked="isLight"
    :aria-label="isLight ? t({ id: 'Ganti ke mode gelap', en: 'Switch to dark mode', ja: 'ダークモードに切り替える' }) : t({ id: 'Ganti ke mode terang', en: 'Switch to light mode', ja: 'ライトモードに切り替える' })"
    :title="isLight ? t({ id: 'Mode terang', en: 'Light mode', ja: 'ライトモード' }) : t({ id: 'Mode gelap', en: 'Dark mode', ja: 'ダークモード' })"
    @click="onToggle"
  >
    <span class="tsw__face">
      <!-- Bulan (mode gelap) -->
      <svg class="tsw__icon tsw__icon--moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
      </svg>
      <!-- Matahari (mode terang) -->
      <svg class="tsw__icon tsw__icon--sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <g class="tsw__rays">
          <line x1="12" y1="1.6" x2="12" y2="4.4" />
          <line x1="12" y1="19.6" x2="12" y2="22.4" />
          <line x1="1.6" y1="12" x2="4.4" y2="12" />
          <line x1="19.6" y1="12" x2="22.4" y2="12" />
          <line x1="4.6" y1="4.6" x2="6.6" y2="6.6" />
          <line x1="17.4" y1="17.4" x2="19.4" y2="19.4" />
          <line x1="4.6" y1="19.4" x2="6.6" y2="17.4" />
          <line x1="17.4" y1="6.6" x2="19.4" y2="4.6" />
        </g>
      </svg>
    </span>
  </button>
</template>

<style scoped>
.tsw {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  color: var(--color-text);
  background:
    radial-gradient(130% 130% at 50% 18%, var(--color-surface-soft) 0%, var(--color-surface) 70%);
  /* Tepi tebal 3D + bayangan jatuh + kilau atas */
  box-shadow:
    0 3px 0 var(--color-primary-dark),
    0 8px 16px rgba(0, 0, 0, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    inset 0 -2px 4px rgba(0, 0, 0, 0.25);
  transition: transform 0.13s ease, box-shadow 0.13s ease, background 0.4s ease, color 0.4s ease;
}

.tsw:hover {
  transform: translateY(-1px);
  box-shadow:
    0 4px 0 var(--color-primary-dark),
    0 10px 20px rgba(0, 0, 0, 0.42),
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    inset 0 -2px 4px rgba(0, 0, 0, 0.25);
}

/* Tekan: tombol turun, tepi 3D mengecil */
.tsw:active {
  transform: translateY(3px);
  box-shadow:
    0 0 0 var(--color-primary-dark),
    0 2px 6px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    inset 0 -1px 3px rgba(0, 0, 0, 0.3);
}

.tsw:focus-visible {
  box-shadow:
    0 3px 0 var(--color-primary-dark),
    0 8px 16px rgba(0, 0, 0, 0.38),
    0 0 0 3px var(--color-primary-soft);
}

.tsw--light {
  box-shadow:
    0 3px 0 var(--color-primary-dark),
    0 8px 16px rgba(30, 60, 110, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 -2px 4px rgba(120, 170, 220, 0.25);
}

.tsw--light:active {
  box-shadow:
    0 0 0 var(--color-primary-dark),
    0 2px 6px rgba(30, 60, 110, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.tsw__face {
  position: relative;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
}

.tsw__icon {
  position: absolute;
  inset: 0;
  width: 22px;
  height: 22px;
  transition: opacity 0.45s ease, transform 0.55s cubic-bezier(0.68, -0.4, 0.27, 1.4);
}

/* Bulan: isi penuh, terlihat saat gelap */
.tsw__icon--moon {
  fill: var(--color-text);
  stroke: none;
  opacity: 1;
  transform: rotate(0) scale(1);
}

.tsw--light .tsw__icon--moon {
  opacity: 0;
  transform: rotate(-90deg) scale(0.4);
}

/* Matahari: garis, terlihat saat terang */
.tsw__icon--sun {
  fill: var(--color-accent);
  stroke: var(--color-accent);
  stroke-width: 2;
  stroke-linecap: round;
  opacity: 0;
  transform: rotate(90deg) scale(0.4);
}

.tsw--light .tsw__icon--sun {
  fill: #f6a609;
  stroke: #f6a609;
  opacity: 1;
  transform: rotate(0) scale(1);
}

.tsw--light .tsw__rays {
  transform-origin: center;
  animation: tsw-spin 14s linear infinite;
}

@keyframes tsw-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .tsw__icon { transition: opacity 0.2s ease; transform: none !important; }
  .tsw--light .tsw__rays { animation: none; }
}
</style>
