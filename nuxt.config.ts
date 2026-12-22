const demo = process.env.NUXT_PUBLIC_DEMO === 'true'
// For a static page without its own address (a file preview, a folder on GitHub Pages)
const hashMode = process.env.HASH_ROUTER === 'true'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Tailwind goes last, so its responsive classes win over Vuetify
  css: ['~/assets/vuetify.scss', '~/assets/main.css'],
  // The demo keeps its data in the browser, there is nothing to render on a server
  ssr: !demo,
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      // true: sample data instead of the API, see demo/README.md
      demo,
      // The address of tourism-commerce-backend
      apiUrl: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:4000',
    },
  },
  router: {
    options: { hashMode },
  },
  // Such a page is one bundle: no chunks to preload
  vite: hashMode ? { build: { cssCodeSplit: false, modulePreload: false } } : {},
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  build: {
    transpile: ['vuetify'],
  },
  modules: ['@pinia/nuxt'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Touri',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Small group tours across Kazakhstan and Central Asia with local guides.' },
        { name: 'theme-color', content: '#28b0a6' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap' },
      ],
    },
  },
})
