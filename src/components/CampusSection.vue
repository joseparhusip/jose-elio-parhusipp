<script setup>
import { ref } from 'vue'
import { vReveal } from '@/directives/reveal'
import { vType } from '@/directives/type'
import { lang, t } from '@/composables/useLang'
import { useScrollLock } from '@/composables/useScrollLock'

import p2mwAward from './img-campus/p2mw-award.webp'
import p2mwAward2 from './img-campus/p2mw-award-2.webp'
import p2mwCert from './img-campus/p2mw-cert.webp'
import himabigAssembly from './img-campus/himabig-assembly.webp'
import himabigSeminar from './img-campus/himabig-seminar.webp'
import himabigField from './img-campus/himabig-field.webp'
import pmkPiano from './img-campus/pmk-piano.webp'
import pmkRetreat from './img-campus/pmk-retreat.webp'
import pmkCommunity from './img-campus/pmk-community.webp'

const activities = [
  {
    key: 'p2mw',
    kind: { id: 'Lomba', en: 'Competition', ja: 'コンペ' },
    title: 'P2MW 2023',
    role: { id: 'System Analyst', en: 'System Analyst', ja: 'システムアナリスト' },
    org: {
      id: 'Kampus Merdeka × ULBI',
      en: 'Kampus Merdeka × ULBI',
      ja: 'Kampus Merdeka × ULBI',
    },
    period: '2023',
    desc: {
      id: 'Tim marketplace UMKM kategori Bisnis Digital yang didanai Kemendikbudristek. Saya menangani pemodelan sistem dan anggaran proyek, dan tim kami meraih Sertifikat Penghargaan di Workshop Kewirausahaan Mahasiswa 2023 ULBI.',
      en: 'An MSME marketplace team in the Digital Business category, funded by the Indonesian Ministry of Education. I handled system modeling and the project budget, and our team earned a Certificate of Achievement at ULBI\'s 2023 Student Entrepreneurship Workshop.',
      ja: 'インドネシア教育省の助成を受けた、デジタルビジネス部門のUMKM向けマーケットプレイスのチーム。システムモデリングとプロジェクト予算を担当し、ULBIの「2023年学生起業ワークショップ」で表彰状を獲得しました。',
    },
    tags: ['ERD', 'UML', 'Flowchart'],
    photos: [
      {
        src: p2mwAward,
        caption: {
          id: 'Penyerahan penghargaan di Workshop Kewirausahaan 2023',
          en: 'Award handover at the 2023 Entrepreneurship Workshop',
          ja: '2023年起業ワークショップでの表彰',
        },
      },
      {
        src: p2mwAward2,
        caption: {
          id: 'Bersama tim di acara ULBI',
          en: 'With the team at the ULBI event',
          ja: 'ULBIのイベントでチームと',
        },
      },
      {
        src: p2mwCert,
        caption: {
          id: 'Sertifikat Penghargaan kategori Bisnis Digital',
          en: 'Certificate of Achievement, Digital Business category',
          ja: 'デジタルビジネス部門の表彰状',
        },
      },
    ],
  },
  {
    key: 'himabig',
    kind: { id: 'Himpunan', en: 'Student Assoc.', ja: '学生会' },
    title: 'HIMABIG',
    role: {
      id: 'Deputy Human Capital & Governance',
      en: 'Deputy Human Capital & Governance',
      ja: '副 — 人材・ガバナンス',
    },
    org: {
      id: 'Himpunan Mahasiswa Bisnis Digital',
      en: 'Digital Business Student Association',
      ja: 'デジタルビジネス学科 学生会',
    },
    period: '2022–2023',
    desc: {
      id: 'Sebagai Wakil Human Capital & Governance, saya membantu rekrutmen dan seleksi pengurus, menyusun target, jadwal, dan anggaran, serta menjadi panitia dan komite pengarah di berbagai acara himpunan dan kampus.',
      en: 'As Deputy for Human Capital & Governance, I helped recruit and select board members, set targets, schedules, and budgets, and served on committees and the steering team across association and campus events.',
      ja: '人材・ガバナンス担当の副責任者として、役員の採用・選考、目標・スケジュール・予算の策定を担い、学生会や学内イベントの運営委員・運営指導を務めました。',
    },
    tags: [
      { id: 'Organisasi', en: 'Organization', ja: '組織運営' },
      { id: 'Rekrutmen', en: 'Recruitment', ja: '採用' },
    ],
    photos: [
      {
        src: himabigAssembly,
        caption: {
          id: 'Memfasilitasi sesi di forum kampus',
          en: 'Facilitating a session at a campus assembly',
          ja: '学内フォーラムでの進行',
        },
      },
      {
        src: himabigSeminar,
        caption: {
          id: 'Panitia di acara pembekalan mahasiswa',
          en: 'On the committee at a student briefing',
          ja: '学生向けイベントの運営委員',
        },
      },
      {
        src: himabigField,
        caption: {
          id: 'Dokumentasi kegiatan lapangan',
          en: 'Documenting a field activity',
          ja: '現場活動の記録',
        },
      },
    ],
  },
  {
    key: 'pmk',
    kind: { id: 'UKM', en: 'Campus Unit', ja: 'サークル' },
    title: 'PMK ULBI',
    role: {
      id: 'Tim Musik Ibadah — Pianis & Bass',
      en: 'Worship Music Team — Pianist & Bassist',
      ja: '賛美チーム — ピアノ＆ベース',
    },
    org: {
      id: 'Persekutuan Mahasiswa Kristen ULBI',
      en: 'Christian Student Fellowship, ULBI',
      ja: 'ULBI キリスト教学生会',
    },
    period: '',
    desc: {
      id: 'Melayani di tim musik ibadah PMK sebagai pianis sekaligus pemain bass — mengiringi ibadah rutin dan ikut retret "United in His Spirit".',
      en: 'Served on PMK\'s worship music team as pianist and bassist — playing for regular services and joining the "United in His Spirit" retreat.',
      ja: 'PMKの賛美チームでピアノとベースを担当し、定期礼拝の伴奏や「United in His Spirit」リトリートに参加しました。',
    },
    tags: [
      { id: 'Piano', en: 'Piano', ja: 'ピアノ' },
      { id: 'Bass', en: 'Bass', ja: 'ベース' },
    ],
    photos: [
      {
        src: pmkPiano,
        caption: {
          id: 'Mengiringi ibadah dengan keyboard',
          en: 'Playing keyboard during a service',
          ja: '礼拝でキーボードを演奏',
        },
      },
      {
        src: pmkRetreat,
        caption: {
          id: 'Retret PMK "United in His Spirit"',
          en: 'PMK "United in His Spirit" retreat',
          ja: 'PMKリトリート「United in His Spirit」',
        },
      },
      {
        src: pmkCommunity,
        caption: {
          id: 'Bersama komunitas PMK',
          en: 'With the PMK community',
          ja: 'PMKの仲間と',
        },
      },
    ],
  },
]

const lightbox = ref(null)
useScrollLock(lightbox)

function openPhoto(photo) {
  lightbox.value = photo
}
function closeLightbox() {
  lightbox.value = null
}
</script>

<template>
  <section id="kampus" class="campus">
    <div class="container">
      <header class="section-head">
        <div class="section-head__meta">
          <span v-reveal class="section-label">
            <span class="section-label__num">02</span>
            {{ t({ id: 'Kampus', en: 'Campus', ja: 'キャンパス' }) }}
          </span>
          <span v-reveal="80" class="section-head__note">
            {{ t({
              id: `${String(activities.length).padStart(2, '0')} kegiatan`,
              en: `${String(activities.length).padStart(2, '0')} activities`,
              ja: `活動${activities.length}件`,
            }) }}<br />2022–2023
          </span>
        </div>
        <div class="section-head__main">
          <h2 :key="lang" v-type="'kampus'" class="section-title">
            <template v-if="lang === 'en'">
              Beyond the code, I stay <span class="serif-accent">involved</span>
            </template>
            <template v-else-if="lang === 'ja'">
              コードの外でも<span class="serif-accent">活動</span>を
            </template>
            <template v-else>
              Di luar kode, saya tetap <span class="serif-accent">berkegiatan</span>
            </template>
          </h2>
        </div>
      </header>

      <div class="campus__list">
        <article
          v-for="(a, i) in activities"
          :key="a.key"
          class="campus-item"
          :class="{ 'campus-item--reverse': i % 2 === 1 }"
          v-reveal="{ delay: 60 }"
        >
          <div class="campus-item__text">
            <span class="campus-item__kind">{{ t(a.kind) }}</span>
            <h3 class="campus-item__title">{{ a.title }}</h3>
            <p class="campus-item__role">{{ t(a.role) }}</p>
            <p class="campus-item__org">
              {{ t(a.org) }}<template v-if="a.period"> · <span class="campus-item__period">{{ a.period }}</span></template>
            </p>
            <p class="campus-item__desc">{{ t(a.desc) }}</p>
            <ul class="campus-item__tags">
              <li v-for="(tag, ti) in a.tags" :key="ti">{{ typeof tag === 'string' ? tag : t(tag) }}</li>
            </ul>
          </div>

          <div
            class="campus-item__gallery"
            :class="`campus-item__gallery--${a.photos.length}`"
          >
            <button
              v-for="(photo, pi) in a.photos"
              :key="pi"
              type="button"
              class="campus-photo"
              :class="{ 'campus-photo--feature': pi === 0 }"
              @click="openPhoto(photo)"
            >
              <img
                :src="photo.src"
                :alt="t(photo.caption)"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <span class="campus-photo__cap">{{ t(photo.caption) }}</span>
              <span class="campus-photo__zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12m4.2 10.2L20 20M11 8v6m-3-3h6"
                  />
                </svg>
              </span>
            </button>
          </div>
        </article>
      </div>
    </div>

    <Transition name="campus-lightbox">
      <div
        v-if="lightbox"
        class="campus-lightbox"
        role="dialog"
        aria-modal="true"
        @click="closeLightbox"
      >
        <button type="button" class="campus-lightbox__close" aria-label="Close" @click="closeLightbox">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <figure class="campus-lightbox__figure" @click.stop>
          <img :src="lightbox.src" :alt="t(lightbox.caption)" draggable="false" />
          <figcaption>{{ t(lightbox.caption) }}</figcaption>
        </figure>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.campus {
  padding-block: var(--section-y);
}

.campus__list {
  display: flex;
  flex-direction: column;
  gap: clamp(3rem, 6vw, 5rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.campus-item {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.15fr);
  gap: clamp(1.5rem, 4vw, 3.5rem);
  align-items: center;
}

.campus-item--reverse .campus-item__text {
  order: 2;
}

/* ---- text ---- */
.campus-item__kind {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-accent);
  background: var(--color-accent-soft);
  border: 1px solid color-mix(in srgb, var(--color-accent) 35%, transparent);
  border-radius: 999px;
  padding: 0.3rem 0.7rem;
}

.campus-item__title {
  font-family: var(--font-heading);
  font-size: clamp(1.7rem, 3.4vw, 2.4rem);
  line-height: 1.05;
  font-weight: 600;
  color: var(--color-text);
  margin: 0.9rem 0 0.35rem;
}

.campus-item__role {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 1.02rem;
  color: var(--color-primary);
  margin: 0;
}

.campus-item__org {
  font-size: 0.88rem;
  color: var(--color-text-soft);
  margin: 0.2rem 0 0;
}

.campus-item__period {
  font-family: var(--font-mono);
  font-size: 0.82rem;
}

.campus-item__desc {
  margin: 1.1rem 0 0;
  max-width: 44ch;
  line-height: 1.75;
  color: var(--color-text-soft);
}

.campus-item__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  list-style: none;
  padding: 0;
  margin: 1.2rem 0 0;
}

.campus-item__tags li {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  color: var(--color-text-soft);
  background: var(--color-surface-soft);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.28rem 0.6rem;
}

/* ---- gallery collage ---- */
.campus-item__gallery {
  display: grid;
  gap: 0.6rem;
}

.campus-item__gallery--3 {
  grid-template-columns: 1.45fr 1fr;
  grid-template-rows: repeat(2, 1fr);
  aspect-ratio: 16 / 11;
}

.campus-item__gallery--2 {
  grid-template-columns: 1.1fr 1fr;
  grid-template-rows: 1fr;
  aspect-ratio: 16 / 9;
}

.campus-item__gallery--3 .campus-photo--feature {
  grid-row: 1 / 3;
}

.campus-photo {
  position: relative;
  display: block;
  padding: 0;
  margin: 0;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface-soft);
  box-shadow: 0 3px 0 var(--color-border), var(--shadow-card);
  transition: transform 0.18s var(--ease-out), box-shadow 0.18s var(--ease-out);
}

.campus-photo:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 0 var(--color-border), 0 30px 50px -28px rgba(0, 0, 0, 0.5);
}

.campus-photo:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--color-border), var(--shadow-card);
  transition-duration: 0.06s;
}

.campus-photo:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.campus-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s var(--ease-out);
}

.campus-photo:hover img {
  transform: scale(1.05);
}

.campus-photo__cap {
  position: absolute;
  inset: auto 0 0 0;
  padding: 1.4rem 0.85rem 0.7rem;
  font-size: 0.74rem;
  line-height: 1.35;
  color: #fff;
  text-align: left;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0));
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.25s ease, transform 0.25s var(--ease-out);
  pointer-events: none;
}

.campus-photo:hover .campus-photo__cap,
.campus-photo:focus-visible .campus-photo__cap {
  opacity: 1;
  transform: translateY(0);
}

.campus-photo__zoom {
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  color: #fff;
  background: rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(4px);
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 0.2s ease, transform 0.2s var(--ease-out);
}

.campus-photo:hover .campus-photo__zoom,
.campus-photo:focus-visible .campus-photo__zoom {
  opacity: 1;
  transform: scale(1);
}

/* ---- lightbox ---- */
.campus-lightbox {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: grid;
  place-items: center;
  padding: clamp(1rem, 4vw, 3rem);
  background: rgba(8, 10, 14, 0.82);
  backdrop-filter: blur(6px);
}

.campus-lightbox__figure {
  margin: 0;
  max-width: min(92vw, 1100px);
  max-height: 86vh;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.campus-lightbox__figure img {
  display: block;
  max-width: 100%;
  max-height: 78vh;
  width: auto;
  height: auto;
  margin-inline: auto;
  border-radius: var(--radius-lg);
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.8);
}

.campus-lightbox__figure figcaption {
  text-align: center;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.85rem;
}

.campus-lightbox__close {
  position: absolute;
  top: clamp(0.8rem, 2vw, 1.5rem);
  right: clamp(0.8rem, 2vw, 1.5rem);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s var(--ease-out);
}

.campus-lightbox__close:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: rotate(90deg);
}

.campus-lightbox-enter-active,
.campus-lightbox-leave-active {
  transition: opacity 0.25s ease;
}
.campus-lightbox-enter-from,
.campus-lightbox-leave-to {
  opacity: 0;
}

/* ---- responsive ---- */
@media (max-width: 860px) {
  .campus-item {
    grid-template-columns: 1fr;
    gap: 1.4rem;
  }
  .campus-item--reverse .campus-item__text {
    order: 0;
  }
  .campus-item__gallery--2,
  .campus-item__gallery--3 {
    aspect-ratio: 16 / 10;
  }
}

@media (prefers-reduced-motion: reduce) {
  .campus-photo,
  .campus-photo img,
  .campus-photo__cap,
  .campus-photo__zoom {
    transition: none;
  }
}
</style>
