import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const brand = { primary: '#28B0A6', 'on-primary': '#12203A', error: '#C4314B', 'on-error': '#FFFFFF' }

export default defineNuxtPlugin(nuxtApp => {
  const vuetify = createVuetify({
    ssr: true,
    components,
    directives,
    theme: {
      defaultTheme: 'light',
      themes: {
        light: { dark: false, colors: { ...brand, background: '#FFFFFF', surface: '#FFFFFF', 'on-surface': '#1D293F', 'on-background': '#1D293F' } },
        dark: { dark: true, colors: { ...brand, error: '#F2778C', background: '#101824', surface: '#17202F', 'on-surface': '#EBF0F2', 'on-background': '#EBF0F2' } },
      },
    },
    defaults: {
      VBtn: { rounded: 'lg', variant: 'flat', size: 'large' },
      VTextField: { variant: 'outlined', color: 'primary', rounded: 'lg' },
      VTextarea: { variant: 'outlined', color: 'primary', rounded: 'lg' },
      VCheckbox: { color: 'primary' },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})
