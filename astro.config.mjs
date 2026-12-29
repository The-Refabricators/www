// @ts-check
import { defineConfig } from "astro/config";

// Hosting is undecided: the default build is host-agnostic (base "/", relative
// OG image, no canonical). Optional build-time environment variables:
//   BASE_PATH=/www                          serve from a sub-path
//   SITE_URL=https://example.org[/www/]     emit canonical, og:url and absolute
//                                           og:image / twitter:image URLs
const site = process.env.SITE_URL || undefined;
const base = process.env.BASE_PATH || "/";

// https://astro.build/config
export default defineConfig({
  ...(site ? { site } : {}),
  base,
  output: "static",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
  devToolbar: { enabled: false },
});
