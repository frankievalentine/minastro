// @ts-check

import cloudflare from "@astrojs/cloudflare";
import partytown from "@astrojs/partytown";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { commentReview } from "./src/plugins/comment-review.ts";
import { siteConfig } from "./src/site.config.ts";

// https://astro.build/config
export default defineConfig({
  site: siteConfig.url,
  integrations: [
    react(),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
    emdash({
      siteUrl: siteConfig.url,
      allowedOrigins: [],
      // Cache-safe live editing: public HTML stays identical for all visitors
      // (shared caches remain effective); editors get an "Edit" pill from a
      // bootstrap script and a fresh, never-cached `_edit` render.
      toolbar: "client",
      // Sessions plus coalescing batch reads issued together (such as the
      // layout's parallel settings/menu/collection queries) into one D1
      // round trip, with or without read replication. `coalesce` is
      // experimental: await a read before a write that must not affect it.
      database: d1({ binding: "DB", session: "auto", coalesce: true }),
      storage: r2({ binding: "MEDIA" }),
      plugins: [commentReview()],
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: "catppuccin-latte",
        dark: "catppuccin-mocha",
      },
      defaultColor: false,
    },
  },
  output: "server",
  adapter: cloudflare({
    imageService: "passthrough",
  }),
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // Only the RSS route imports @astrojs/rss, so Vite discovers it lazily on
      // the first /rss.xml request and reloads the SSR runtime mid-flight.
      // Pre-declaring it keeps a cold dev start free of re-optimization reloads.
      include: ["@astrojs/rss"],
    },
  },
});
