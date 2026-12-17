import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { lastModified } from "./src/lastmod.ts";

export default defineConfig({
  site: "https://oliverhennhoefer.github.io",
  integrations: [sitemap({
    // noindex pages (404, Impressum) stay out of the sitemap.
    filter: (page) => !["/404", "/impressum"].some((path) => new URL(page).pathname.startsWith(path)),
    // lastmod is the last commit, so it only moves when the content does.
    serialize: (item) => ({ ...item, lastmod: lastModified }),
  })],
  // The old sub-pages now live as sections of the home page index, which unfolds the one in the hash.
  redirects: {
    "/career/": "/#career",
    "/software/": "/#software",
    "/publications/": "/#research",
    "/skills/": "/#skills",
    "/life/": "/",
    "/classic/": "/",
  },
});
