export default defineNuxtConfig({
  extends: ['./../../layers/admin'],
  runtimeConfig: {
    public: {
      modules: ['admin'],
    },
  },
})