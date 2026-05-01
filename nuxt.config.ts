// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/styles/main.css'],
  vite: {
    optimizeDeps: {
      include: ['@vue/devtools-core', '@vue/devtools-kit', 'lucide-vue-next',
        'gsap',
        'gsap/ScrollTrigger',
        'gsap/ScrollSmoother',]
    }
  },
  app: {
    head: {
      title: 'Kasun & Sachini | Wedding Invitation',
      link: [
        
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Manrope:wght@300;400;600&family=Great+Vibes&display=swap' },
      ],
      meta: [
        { name: 'theme-color', content: '#9a1543', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#9a1543', media: '(prefers-color-scheme: dark)' },
        { name: 'description', content: 'We invite you to join us as we celebrate our love and union. Kasun & Sachini Wedding - June 4th, 2026.' },
        { property: 'og:title', content: 'Kasun & Sachini | Wedding Invitation' },
        { property: 'og:description', content: 'We invite you to join us as we celebrate our love and union. Kasun & Sachini Wedding - June 4th, 2026.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://kasunsachi.site/' },
        { property: 'og:image', content: 'https://kasunsachi.site/images/rings-prev.jpg' }
      ],
    }
  },

})
