<script setup>
import { computed, defineAsyncComponent } from 'vue'
import StudioBanner from '@/components/StudioBanner.vue'

const props = defineProps({
  section: { type: String, required: true },
})

const sections = {
  tentang: defineAsyncComponent(() => import('@/components/AboutSection.vue')),
  pengalaman: defineAsyncComponent(() => import('@/components/ExperienceSection.vue')),
  proyek: defineAsyncComponent(() => import('@/components/ProjectsSection.vue')),
  sertifikat: defineAsyncComponent(() => import('@/components/CertificatesSection.vue')),
  kampus: defineAsyncComponent(() => import('@/components/CampusSection.vue')),
  kontak: defineAsyncComponent(() => import('@/components/ContactSection.vue')),
}

const current = computed(() => sections[props.section])
</script>

<template>
  <main class="section-page">
    <component :is="current" />
    <StudioBanner v-if="section === 'proyek'" />
  </main>
</template>

<style scoped>
.section-page {
  min-height: 70vh;
}
</style>
