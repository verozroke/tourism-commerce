/** @type {import('tailwindcss').Config} */
const token = name => `hsl(var(--${name}) / <alpha-value>)`

module.exports = {
  darkMode: 'class',
  important: true, // Vuetify styles are loaded in an unknown order
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './providers/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './constants/**/*.ts',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        oxford: '#1D293F',
        seagreen: '#28B0A6',
        yellowred: '#F5A623',
        celeste: '#BCF0EC',
        ink: token('ink'),
        border: token('border'),
        background: token('background'),
        foreground: token('foreground'),
        muted: { DEFAULT: token('muted'), foreground: token('muted-foreground') },
        card: token('card'),
      },
      borderColor: { DEFAULT: 'hsl(var(--border))' },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
