<h1 align="center">
  <img src=".github/logo.png" alt="The Refabricators" width="720">
</h1>

<div align="center">

[![github](https://cdn.jsdelivr.net/npm/@intergrav/devins-badges@3/assets/cozy/available/github_vector.svg)](https://github.com/The-Refabricators/www)

![fabric](https://cdn.jsdelivr.net/npm/@intergrav/devins-badges@3/assets/cozy/supported/fabric_vector.svg)

![minecraft](https://img.shields.io/badge/Minecraft-Fabric-62b47a?style=flat-square)
![astro](https://img.shields.io/badge/Astro-static-BC52EE?style=flat-square&logo=astro&logoColor=white)

[![Support the refabricator on Ko-fi](https://cdn.jsdelivr.net/npm/@intergrav/devins-badges@3/assets/cozy/donate/kofi-singular-alt_vector.svg)](https://ko-fi.com/xhyrom)

</div>

**The Refabricators website** is the home of our unofficial Fabric ports of
[Create](https://github.com/The-Refabricators/Create),
[Create Crafts & Additions](https://github.com/The-Refabricators/Create-Crafts-Additions),
[Industrial Foregoing](https://github.com/The-Refabricators/Industrial-Foregoing) and
[Create: Steam 'n' Rails](https://github.com/The-Refabricators/Railway).

<p align="center">
  <img src=".github/screenshot.png" alt="The Refabricators website: a bold pixel headline above a stepped parchment section with four port cards" width="720">
</p>

## What is this website?

It is a small static [Astro](https://astro.build) site for The Refabricators.
A calm typographic hero on a neutral charcoal background leads into a stepped
parchment edge, four text-only port cards, a short install guide and a footer
with links and credits. The only images are the official icon and favicons;
the pixel character comes from Silkscreen type, the stepped edge and the icon.
The site ships with **zero runtime JavaScript**, self-hosted fonts (Silkscreen,
IBM Plex Sans and IBM Plex Mono) and no trackers or remote requests.

## What is on the site?

- **Hero** – a big Silkscreen headline, a short note on what the ports are, and links to the mods below and the GitHub organization.
- **Mods** – one text-only card per port with an accent strip, version, title, short description, requirement line and Release / Source links. Each release page lists the supported Minecraft version and exact requirements.
- **Install** – a short, version-agnostic setup checklist and three steps: install Fabric, drop the jars in `mods`, launch.
- **Footer** – GitHub, website source, Ko-fi, the unofficial-ports disclaimer and upstream credit links.

## Building from source

Requires Node 22.12+ and Bun.

```bash
bun install
bun run dev        # local dev server
bun run build      # static build into dist/
bun run preview    # preview the production build
bun run check      # astro check (types + templates)
```

## Editing content

Port records live in `src/data/refabricators.ts`: names, versions, descriptions,
version-agnostic requirement lines, repository and release links, plus the
install checklist and upstream credits. All styles are in
`src/styles/global.css`; the charcoal and parchment tile textures are in
`public/textures/`.

`public/icon.png` is the official The Refabricators icon used for the header
and footer brand mark; `public/favicon.png` and `public/apple-touch-icon.png`
are generated from it. `public/og.png` is a 1200 × 630 capture of the hero and
`.github/screenshot.png` is the capture used above. Keep `.github/logo.png` as
the README title banner.

## Testing and verification

- `bun run build` and `bun run check` must pass cleanly.
- Page checked in headless Chrome at 1440×900, 1024×768, 768×1024, 390×844,
  360×800 and 320×640: no horizontal overflow, no console errors or failed
  requests, no remote runtime requests, all links at least 44 px tall and all
  text at AA contrast.
- Builds with `BASE_PATH=/www` and `SITE_URL` were verified to serve every
  asset from the right path. `prefers-reduced-motion` turns off hover motion
  and smooth scrolling.

## Structure

```text
.github/          logo.png (title banner) and screenshot.png
public/
  icon.png        official The Refabricators icon (brand mark)
  favicon.png, apple-touch-icon.png, og.png
  textures/       charcoal and parchment tiles
src/
  components/     Header, Hero, Steps, Mods, Install, Footer, Icon
  data/           refabricators.ts (port records, install checklist, credits)
  layouts/        BaseLayout.astro (metadata, fonts, base-aware assets)
  lib/            url.ts (base-aware asset helpers)
  pages/          index.astro
  styles/         global.css
```

## Hosting, base path and metadata

The default build targets the domain root (`base: "/"`), uses a
document-relative `og:image` (`og.png`) and omits canonical / `og:url`, so no
domain is hardcoded in the repository. Optional build-time variables:

```bash
BASE_PATH=/www bun run build                    # serve from a sub-path
SITE_URL=https://example.org/ bun run build     # canonical + absolute social URLs
SITE_URL=https://example.org/ BASE_PATH=/www bun run build
```

- `BASE_PATH` moves every public asset (icons, textures, OG image) through
  `asset()` in `src/lib/url.ts`.
- `SITE_URL` makes `BaseLayout.astro` emit `<link rel="canonical">`, `og:url`
  and absolute `og:image` / `twitter:image` URLs with alt text.
- Without `SITE_URL`, the social image stays relative; rebuild with it before
  launch if scrapers need an absolute URL.

## Licensing and credit

Site code and textures live in this repository. The Refabricators icon is the
organization's own mark; mod names and original artwork belong to their authors
and are used here only to identify the ports. The footer credits and links each
upstream project. The Refabricators is an unofficial community project, not
affiliated with Mojang, the original mod authors, or their teams.
