import { fileURLToPath } from "node:url";

// https://nuxt.com/docs/getting-started/layers
export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",

  modules: ["@nuxt/ui"],

  css: [
    fileURLToPath(new URL("./assets/codicons/codicon.css", import.meta.url)),
    fileURLToPath(new URL("./assets/css/unihub.css", import.meta.url)),
  ],

  // Client-only SPA mode default for zero-Node.js distribution
  ssr: false,

  components: [{ path: fileURLToPath(new URL("./components", import.meta.url)), pathPrefix: false }],

  typescript: {
    strict: true,
  },
});
