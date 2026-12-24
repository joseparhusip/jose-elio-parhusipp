<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { t } from '@/composables/useLang'
import { vReveal } from '@/directives/reveal'
import { projects, projectBySlug, shotsOf, hostLabel, techIcon } from '@/data/projects'

const props = defineProps({
  slug: { type: String, required: true },
})

const project = computed(() => projectBySlug(props.slug))
const index = computed(() => projects.indexOf(project.value))
const total = projects.length
const pad = (n) => String(n).padStart(2, '0')

// The hero already shows the thumbnail, so the gallery skips that photo.
const gallery = computed(() => {
  const shots = shotsOf(project.value)
  const rest = shots.filter((shot) => shot.src !== project.value.thumb)
  return rest.length ? rest : shots.length > 1 ? shots : []
})
const heroCaption = computed(() => {
  const own = shotsOf(project.value).find((shot) => shot.src === project.value.thumb)
  return own?.caption ? t(own.caption) : ''
})

// The lead already shows the first point.
const points = computed(() => t(project.value.desc).slice(1))

const prevProject = computed(() => projects[(index.value - 1 + total) % total])
const nextProject = computed(() => projects[(index.value + 1) % total])

/** Section numbers follow only the sections this project has. */
const sections = computed(() => {
  const p = project.value
  return [
    points.value.length && { key: 'summary', label: { id: 'Ringkasan', en: 'Summary', ja: '概要' } },
    gallery.value.length && { key: 'gallery', label: { id: 'Galeri', en: 'Gallery', ja: 'ギャラリー' } },
    p.stack && { key: 'stack', label: 'Tech stack' },
    p.flow && { key: 'flow', label: { id: 'Alur pengerjaan', en: 'How it was built', ja: '開発の流れ' } },
    p.api && { key: 'api', label: 'API' },
  ]
    .filter(Boolean)
    .map((section, i) => ({ ...section, num: pad(i + 1) }))
})
const sectionOf = (key) => sections.value.find((section) => section.key === key)

function blockImage(event) {
  event.preventDefault()
}
</script>

<template>
  <main v-if="project" :key="project.slug" class="project">
    <div class="container">
      <nav class="project__crumbs mono-meta" :aria-label="t({ id: 'Navigasi', en: 'Navigation', ja: 'ナビゲーション' })">
        <RouterLink to="/proyek" class="project__back">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
              stroke-linejoin="round" d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          {{ t({ id: 'Semua proyek', en: 'All projects', ja: 'プロジェクト一覧' }) }}
        </RouterLink>
        <span>No. {{ pad(index + 1) }} / {{ pad(total) }}</span>
      </nav>

      <header class="project__head">
        <div class="project__meta">
          <span class="section-label">{{ t(project.category) }}</span>
          <span class="mono-meta">{{ hostLabel(project) }}</span>
        </div>
        <h1 class="project__title">{{ project.title }}</h1>
        <p class="project__lead">{{ t(project.desc)[0] }}</p>

        <div class="project__bar">
          <ul v-if="project.techStack" class="project__chips" :aria-label="t({ id: 'Teknologi', en: 'Technologies', ja: '使用技術' })">
            <li v-for="tech in project.techStack" :key="tech.name" class="project__chip">
              <img
                v-if="tech.icon || techIcon(tech.name)"
                :src="tech.icon || techIcon(tech.name)"
                alt=""
                class="project__chip-icon"
                width="16"
                height="16"
                loading="lazy"
                draggable="false"
              />
              {{ tech.name }}
            </li>
          </ul>
          <div class="project__links">
            <span v-if="project.internal" class="project__private mono-meta">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                  stroke-linejoin="round" d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
              </svg>
              {{ t({ id: 'Proyek kontrak · tanpa demo & kode publik', en: 'Contract project · no public demo or code', ja: '契約案件 · デモ・コードは非公開' }) }}
            </span>
            <template v-else>
              <a
                v-if="project.codeHref"
                :href="project.codeHref"
                class="btn"
                :class="project.demoHref ? 'btn--ghost' : 'btn--primary'"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t({ id: 'Kode di GitHub', en: 'Code on GitHub', ja: 'GitHubのコード' }) }}
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                  <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              <a
                v-if="project.demoHref"
                :href="project.demoHref"
                class="btn btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t({ id: 'Lihat demo', en: 'View demo', ja: 'デモを見る' }) }}
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                  <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            </template>
          </div>
        </div>
      </header>

      <figure class="project__hero">
        <img
          :src="project.thumb"
          :alt="heroCaption || project.title"
          draggable="false"
          fetchpriority="high"
          @contextmenu="blockImage"
          @dragstart="blockImage"
        />
        <figcaption v-if="heroCaption" class="mono-meta">Gbr. 00 — {{ heroCaption }}</figcaption>
      </figure>

      <section v-if="sectionOf('summary')" class="block">
        <div class="block__label">
          <span class="section-label"><span class="section-label__num">{{ sectionOf('summary').num }}</span> {{ t(sectionOf('summary').label) }}</span>
        </div>
        <ol class="summary">
          <li v-for="(point, i) in points" :key="i" v-reveal="i * 40">
            <span class="summary__num mono-meta">{{ pad(i + 1) }}</span>
            <p>{{ point }}</p>
          </li>
        </ol>
      </section>

      <section v-if="sectionOf('gallery')" class="block block--wide">
        <div class="block__label">
          <span class="section-label"><span class="section-label__num">{{ sectionOf('gallery').num }}</span> {{ t(sectionOf('gallery').label) }}</span>
          <span class="mono-meta">
            {{ t({ id: `${gallery.length} gambar`, en: `${gallery.length} images`, ja: `画像${gallery.length}枚` }) }}
          </span>
        </div>
        <div class="shots" :class="{ 'shots--single': gallery.length === 1 }">
          <figure v-for="(shot, i) in gallery" :key="shot.src" v-reveal="(i % 2) * 60" class="shot">
            <div class="shot__frame">
              <img
                :src="shot.src"
                :alt="t(shot.caption) || project.title"
                loading="lazy"
                decoding="async"
                draggable="false"
                @contextmenu="blockImage"
                @dragstart="blockImage"
              />
            </div>
            <figcaption>
              <span class="mono-meta">Gbr. {{ pad(i + 1) }}</span>
              <span v-if="shot.caption">{{ t(shot.caption) }}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section v-if="project.stack" class="block">
        <div class="block__label">
          <span class="section-label"><span class="section-label__num">{{ sectionOf('stack').num }}</span> {{ sectionOf('stack').label }}</span>
        </div>
        <div class="stack">
          <div v-for="group in project.stack" :key="t(group.group)" class="stack__group">
            <span class="mono-meta">{{ t(group.group) }}</span>
            <ul>
              <li v-for="item in group.items" :key="item.name">
                <img :src="item.icon" alt="" width="22" height="22" draggable="false" />
                <span>{{ item.name }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section v-if="project.flow" class="block">
        <div class="block__label">
          <span class="section-label"><span class="section-label__num">{{ sectionOf('flow').num }}</span> {{ t(sectionOf('flow').label) }}</span>
        </div>
        <ol class="flow">
          <li v-for="(step, i) in project.flow" :key="i" v-reveal="(i % 3) * 50">
            <span class="flow__num mono-meta">{{ pad(i + 1) }}</span>
            <strong>{{ t(step.title) }}</strong>
            <p>{{ t(step.text) }}</p>
          </li>
        </ol>
      </section>

      <section v-if="project.api" class="block">
        <div class="block__label">
          <span class="section-label"><span class="section-label__num">{{ sectionOf('api').num }}</span> API</span>
        </div>
        <div class="api">
          <div v-for="group in project.api" :key="t(group.group)" class="api__group">
            <span class="mono-meta">{{ t(group.group) }}</span>
            <ul>
              <li v-for="[method, path] in group.routes" :key="method + path">
                <span class="api__methods">
                  <span v-for="m in method.split(' · ')" :key="m" class="api__method">{{ m }}</span>
                </span>
                <code>{{ path }}</code>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <nav class="pager" :aria-label="t({ id: 'Proyek lain', en: 'Other projects', ja: 'ほかのプロジェクト' })">
        <RouterLink :to="`/proyek/${prevProject.slug}`" class="pager__link">
          <span class="mono-meta">← {{ t({ id: 'Sebelumnya', en: 'Previous', ja: '前へ' }) }}</span>
          <span class="pager__body">
            <img :src="prevProject.thumb" alt="" loading="lazy" draggable="false" />
            <span>
              <strong>{{ prevProject.title }}</strong>
              <small>{{ t(prevProject.category) }}</small>
            </span>
          </span>
        </RouterLink>
        <RouterLink :to="`/proyek/${nextProject.slug}`" class="pager__link pager__link--next">
          <span class="mono-meta">{{ t({ id: 'Berikutnya', en: 'Next', ja: '次へ' }) }} →</span>
          <span class="pager__body">
            <span>
              <strong>{{ nextProject.title }}</strong>
              <small>{{ t(nextProject.category) }}</small>
            </span>
            <img :src="nextProject.thumb" alt="" loading="lazy" draggable="false" />
          </span>
        </RouterLink>
      </nav>
    </div>
  </main>
</template>

<style scoped>
.project {
  /* The navbar is sticky, so it already takes its own space. */
  padding: clamp(1.25rem, 3vw, 2rem) 0 var(--section-y);
}

/* Header */
.project__crumbs {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-rule);
}

.project__back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text);
  text-decoration: none;
  transition: color 0.2s ease;
}

.project__back:hover,
.project__back:focus-visible {
  color: var(--color-primary);
}

.project__back svg {
  transition: transform 0.25s var(--ease-out);
}

.project__back:hover svg {
  transform: translateX(-3px);
}

.project__head {
  padding: clamp(2rem, 5vw, 3.5rem) 0 clamp(1.75rem, 4vw, 2.5rem);
}

.project__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 1.25rem;
}

.project__title {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: clamp(2.8rem, 8vw, 6.2rem);
  line-height: 0.95;
  letter-spacing: -0.025em;
  margin: 1.1rem 0 0;
  color: var(--color-text);
  text-wrap: balance;
}

.project__lead {
  max-width: 46rem;
  margin: 1.4rem 0 0;
  font-size: clamp(1.05rem, 1.6vw, 1.2rem);
  line-height: 1.7;
  color: var(--color-text-soft);
  text-wrap: pretty;
}

.project__bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
  margin-top: 2rem;
}

.project__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.project__chips li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  padding: 0.35rem 0.7rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
}

.project__chip-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
  flex: none;
}

.project__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.project__private {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

/* Images */
.project__hero {
  margin: 0;
}

.project__hero img,
.shot__frame img {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
  -webkit-user-drag: none;
}

.project__hero img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.project__hero figcaption {
  margin-top: 0.8rem;
}

/* Sections: label column on the left, content on the right */
.block {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  gap: 1.25rem clamp(1.5rem, 4vw, 3rem);
  margin-top: clamp(3.5rem, 7vw, 5.5rem);
  padding-top: 1.1rem;
  border-top: 1px solid var(--color-rule);
}

.block__label {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.block--wide {
  grid-template-columns: 1fr;
}

.block--wide .block__label {
  flex-direction: row;
  justify-content: space-between;
  align-items: baseline;
}

.summary,
.flow {
  list-style: none;
  margin: 0;
  padding: 0;
}

.summary li {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);
  gap: 1rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--color-border);
}

.summary li:first-child {
  padding-top: 0;
}

.summary li:last-child {
  border-bottom: 0;
}

.summary__num {
  padding-top: 0.3rem;
}

.summary p {
  margin: 0;
  max-width: 44rem;
  font-size: 1.02rem;
  line-height: 1.75;
  color: var(--color-text);
  text-wrap: pretty;
}

/* Gallery: every photo is on the page, no clicking needed */
.shots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 2.5vw, 2rem);
}

.shots--single {
  grid-template-columns: 1fr;
}

.shot {
  margin: 0;
}

.shot__frame {
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.shot figcaption {
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
  margin-top: 0.75rem;
  font-size: 0.92rem;
  line-height: 1.5;
  color: var(--color-text-soft);
}

.shot figcaption .mono-meta {
  flex: none;
  color: var(--color-text);
}

/* Stack */
.stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 1.75rem clamp(1rem, 3vw, 2rem);
}

.stack__group ul {
  list-style: none;
  margin: 0.8rem 0 0;
  padding: 0;
}

.stack__group li {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.6rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.95rem;
  color: var(--color-text);
}

.stack__group img {
  width: 22px;
  height: 22px;
  object-fit: contain;
  flex: none;
}

/* Process */
.flow {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 0;
  border-top: 1px solid var(--color-border);
  border-left: 1px solid var(--color-border);
}

.flow li {
  padding: 1.25rem 1.25rem 1.4rem;
  border-right: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.flow strong {
  display: block;
  margin-top: 0.9rem;
  font-family: var(--font-heading);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--color-text);
}

.flow p {
  margin: 0.5rem 0 0;
  font-size: 0.93rem;
  line-height: 1.65;
  color: var(--color-text-soft);
}

/* API */
.api {
  display: grid;
  gap: 1.75rem;
}

.api ul {
  list-style: none;
  margin: 0.8rem 0 0;
  padding: 0;
}

.api li {
  display: grid;
  grid-template-columns: minmax(8.5rem, auto) minmax(0, 1fr);
  gap: 1rem;
  align-items: baseline;
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--color-border);
}

.api__methods {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.api__method {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 0.18rem 0.42rem;
  border-radius: var(--radius-sm);
  background: var(--color-surface-soft);
  color: var(--color-text);
}

.api code {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--color-text);
  overflow-wrap: anywhere;
}

/* Previous / next */
.pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: clamp(4rem, 8vw, 6rem);
  padding-top: 1.1rem;
  border-top: 1px solid var(--color-rule);
}

.pager__link {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-text);
  text-decoration: none;
  transition: border-color 0.2s ease, transform 0.3s var(--ease-out);
}

.pager__link:hover,
.pager__link:focus-visible {
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.pager__link--next {
  text-align: right;
}

.pager__body {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.pager__link--next .pager__body {
  justify-content: flex-end;
}

.pager__body img {
  width: 7.5rem;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: var(--radius-sm);
  flex: none;
}

.pager__body strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.25rem;
  letter-spacing: -0.015em;
}

.pager__body small {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.85rem;
  color: var(--color-text-soft);
}

@media (max-width: 760px) {
  .block {
    grid-template-columns: 1fr;
  }

  .shots,
  .pager {
    grid-template-columns: 1fr;
  }

  .api li {
    grid-template-columns: 1fr;
    gap: 0.35rem;
  }

  .pager__body img {
    width: 5.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pager__link,
  .project__back svg {
    transition: none;
  }
}
</style>
