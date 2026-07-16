export default defineNuxtConfig({
  features: {
    inlineStyles: true,
  },

  vite: {
    css: {
      modules: {
        generateScopedName: '_[hash:base64:8]',
      },
    },
  },
})
