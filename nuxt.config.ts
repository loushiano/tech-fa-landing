// https://nuxt.com/docs/api/configuration/nuxt-config
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineNuxtConfig } from "nuxt/config";

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss"],
  runtimeConfig: {
    public: {
      chatWidgetAppName:
        process.env.NUXT_PUBLIC_CHAT_WIDGET_APP_NAME ||
        process.env.VITE_CHAT_WIDGET_APP_NAME ||
        "",
      chatWidgetSecret:
        process.env.NUXT_PUBLIC_CHAT_WIDGET_SECRET ||
        process.env.VITE_CHAT_WIDGET_SECRET ||
        "",
      chatWidgetOpenApiEndpoint:
        process.env.NUXT_PUBLIC_CHAT_WIDGET_OPEN_API_ENDPOINT ||
        process.env.VITE_CHAT_WIDGET_OPEN_API_ENDPOINT ||
        "",
    },
  },

  devServer: {
    port: 8000,
  },

  nitro: {
    serverAssets: [
      {
        baseName: "blogs",
        // Nitro resolves this from server/, so a relative ./content/blog misses the posts.
        dir: resolve(rootDir, "content/blog"),
      },
    ],
  },

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "Tech FA | Your AI-Powered Software Factory",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Tech FA builds every tool your business needs, from dashboards and bookings to AI automations, then keeps improving them for pennies per task instead of consulting fees.",
        },
        {
          name: "keywords",
          content:
            "Tech FA, software factory, AI automation, custom business software, online bookings, business dashboards, AI integration",
        },
        { name: "author", content: "Tech FA" },
        { name: "robots", content: "index, follow" },

        // Open Graph
        {
          property: "og:title",
          content: "Tech FA | Your AI-Powered Software Factory",
        },
        {
          property: "og:description",
          content:
            "Tech FA builds every tool your business needs, from dashboards and bookings to AI automations, then keeps improving them for pennies per task instead of consulting fees.",
        },
        { property: "og:image", content: "https://tech-fa.ca/new-logo-white.png" },
        { property: "og:url", content: "https://tech-fa.ca/" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Tech FA" },
        { property: "og:locale", content: "en_US" },

        // Twitter Card
        { name: "twitter:card", content: "summary" },
        {
          name: "twitter:title",
          content: "Tech FA | Your AI-Powered Software Factory",
        },
        {
          name: "twitter:description",
          content:
            "Every tool your business needs. Pay for tasks, not consulting hours.",
        },
        { name: "twitter:image", content: "https://tech-fa.ca/new-logo-white.png" },

        // Additional SEO
        { name: "theme-color", content: "#0071E3" },
        { name: "msapplication-TileColor", content: "#1E40AF" },
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/new-logo-mark.png" },
        { rel: "canonical", href: "https://tech-fa.ca/" },
      ],
    },
  },
});
