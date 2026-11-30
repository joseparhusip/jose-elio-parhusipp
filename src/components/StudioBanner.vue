<script setup>
import { vReveal } from '@/directives/reveal'
import { t } from '@/composables/useLang'

// Forvex is Jose's studio; client work, prices and the inquiry form live on its own site.
const STUDIO_URL = 'https://forvex.joseparhusip.com'

const services = [
  { id: 'Website', en: 'Websites', ja: 'Webサイト' },
  { id: 'Aplikasi mobile', en: 'Mobile apps', ja: 'モバイルアプリ' },
  { id: 'Dashboard', en: 'Dashboards', ja: 'ダッシュボード' },
  { id: 'Data & analitik', en: 'Data & analytics', ja: 'データ分析' },
  { id: 'Desain UI/UX', en: 'UI/UX design', ja: 'UI/UXデザイン' },
]
</script>

<template>
  <section class="studio" aria-labelledby="studio-title">
    <div class="container">
      <div class="studio__inner">
      <div class="studio__meta">
        <span v-reveal class="section-label">
          <span class="section-label__num">→</span> {{ t({ id: 'Jasa', en: 'Work with me', ja: 'ご依頼' }) }}
        </span>
        <p class="studio__brand">
          <svg class="studio__mark" viewBox="170 170 660 660" aria-hidden="true" focusable="false">
            <g fill="currentColor" stroke="currentColor" stroke-width="52" stroke-linejoin="round">
              <path d="M343 336.8L506.2 500L343 663.2L294.8 615L409.8 500L294.8 385Z" />
              <path d="M438.8 281L487 232.8L680.2 426L583.8 426Z" />
              <path d="M583.8 574L680.2 574L487 767.2L438.8 719Z" />
            </g>
          </svg>
          <span>Forvex</span>
        </p>
        <p class="section-head__note">forvex.joseparhusip.com</p>
      </div>

      <div class="studio__main">
        <h2 id="studio-title" v-reveal class="studio__title">
          {{ t({ id: 'Butuh dibuatkan', en: 'Need something like this', ja: 'このようなものを' }) }}
          <span class="serif-accent">{{ t({ id: 'untuk bisnismu?', en: 'built for you?', ja: '作りませんか?' }) }}</span>
        </h2>
        <p v-reveal class="studio__lead">
          {{
            t({
              id: 'Selain portofolio ini, saya menjalankan Forvex, studio kecil yang mengerjakan website, aplikasi mobile, dan dashboard untuk bisnis. Daftar layanan, harga awal, dan formulir permintaan proyek ada di situsnya sendiri.',
              en: 'Besides this portfolio, I run Forvex, a small studio that builds websites, mobile apps and dashboards for businesses. Services, starting prices and the project inquiry form are on its own site.',
              ja: 'このポートフォリオとは別に、企業向けのWebサイト、モバイルアプリ、ダッシュボードを制作する小さなスタジオ「Forvex」を運営しています。サービス内容、目安料金、ご依頼フォームは専用サイトにまとめています。',
            })
          }}
        </p>

        <ul class="studio__services" :aria-label="t({ id: 'Layanan Forvex', en: 'Forvex services', ja: 'Forvexのサービス' })">
          <li v-for="item in services" :key="item.en" class="mono-meta">{{ t(item) }}</li>
        </ul>

        <div class="studio__actions">
          <a :href="STUDIO_URL" class="btn btn--primary" target="_blank" rel="noopener noreferrer">
            {{ t({ id: 'Kunjungi Forvex', en: 'Visit Forvex', ja: 'Forvexを見る' }) }}
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M8 7h9v9" />
            </svg>
            <span class="visually-hidden">{{ t({ id: '(tab baru)', en: '(opens in a new tab)', ja: '(新しいタブで開きます)' }) }}</span>
          </a>
          <a :href="`${STUDIO_URL}/#pricing`" class="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            {{ t({ id: 'Lihat harga', en: 'See prices', ja: '料金を見る' }) }}
            <span class="visually-hidden">{{ t({ id: '(tab baru)', en: '(opens in a new tab)', ja: '(新しいタブで開きます)' }) }}</span>
          </a>
        </div>
      </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.studio {
  padding-block: var(--section-y-tight);
}

.studio__inner {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  gap: 1.25rem clamp(1.5rem, 4vw, 3rem);
  padding-top: 1.1rem;
  padding-bottom: clamp(2rem, 4vw, 2.75rem);
  border-top: 1px solid var(--color-rule);
  border-bottom: 1px solid var(--color-rule);
  box-sizing: border-box;
}

.studio__meta {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.studio__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.4rem 0 0;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.35rem;
  letter-spacing: -0.02em;
  color: var(--color-text);
}

.studio__mark {
  width: 1.6rem;
  height: 1.6rem;
  flex-shrink: 0;
}

.studio__title {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: clamp(1.7rem, 3.4vw, 2.6rem);
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--color-text);
  margin: 0;
  text-wrap: balance;
}

.studio__lead {
  font-size: clamp(1rem, 1.4vw, 1.06rem);
  line-height: 1.7;
  color: var(--color-text-soft);
  max-width: 40rem;
  margin: 1rem 0 0;
  text-wrap: pretty;
}

.studio__services {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1.25rem;
  margin: 1.25rem 0 0;
  padding: 0;
  list-style: none;
}

.studio__services li {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.studio__services li::before {
  content: '';
  width: 4px;
  height: 4px;
  flex-shrink: 0;
  background: var(--color-text-soft);
  transform: rotate(45deg);
}

.studio__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 760px) {
  .studio__inner {
    grid-template-columns: 1fr;
  }

  .studio__actions .btn {
    flex: 1 1 100%;
  }
}
</style>
