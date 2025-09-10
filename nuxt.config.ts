// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  modules: [
    "@nuxt/image",
    "@nuxt/ui",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "nuxt-csurf",
    "nuxt-maplibre",
  ],

  app: {
    head: {
      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "/images/favicon-web.ico",
        },
      ],
    },
  },

  css: ["@/assets/css/main.css"],

  appConfig: {
    title: "LogTravel",
    description: "More than just a travel blog.",
  },

  runtimeConfig: {
    public: {
      BASE_URL: process.env.BASE_URL,
      MAPTILER_API_KEY: process.env.MAPTILER_API_KEY,
    },
  },
});
