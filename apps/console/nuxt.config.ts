export default defineNuxtConfig({
  extends: ['./../../layers/console'],
  runtimeConfig: {
    public: {
      modules: ['console'],
    },
  },
})