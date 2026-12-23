import { watch } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { SITE_URL, pages } from './pages'
import { projectPages } from './projectPages'
import { lang } from '../composables/useLang'

const routes = pages.map((page) =>
  page.name === 'home'
    ? { path: page.path, name: page.name, component: HomeView, meta: page }
    : {
        path: page.path,
        name: page.name,
        component: () => import('../views/SectionView.vue'),
        props: { section: page.sectionId },
        meta: page,
      },
)

const projectRoutes = projectPages.map((page) => ({
  path: page.path,
  name: page.name,
  component: () => import('../views/ProjectDetailView.vue'),
  props: { slug: page.slug },
  meta: page,
}))

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...routes,
    ...projectRoutes,
    { path: '/about', redirect: '/tentang' },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        notFound: true,
        title: '404 — Halaman tidak ditemukan · Jose Elio Parhusip',
        description: 'Halaman yang kamu cari tidak ada atau sudah dipindahkan.',
        en: {
          title: '404 — Page not found · Jose Elio Parhusip',
          description: 'The page you are looking for does not exist or has been moved.',
        },
      },
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

function setMeta(selector, attr, value) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

function applyMeta(to) {
  const page = to.meta
  if (!page?.title) return
  setMeta('meta[name="robots"]', 'content', page.notFound ? 'noindex, follow' : 'index, follow')
  const text = lang.value !== 'id' && page[lang.value] ? { ...page, ...page[lang.value] } : page
  document.title = text.title
  if (page.notFound) return

  const url = SITE_URL + (page.path === '/' ? '/' : page.path)
  setMeta('meta[name="description"]', 'content', text.description)
  setMeta('link[rel="canonical"]', 'href', url)
  setMeta('meta[property="og:title"]', 'content', text.title)
  setMeta('meta[property="og:description"]', 'content', text.description)
  setMeta('meta[property="og:url"]', 'content', url)
}

router.afterEach(applyMeta)
watch(lang, () => applyMeta(router.currentRoute.value))

export default router
