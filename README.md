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
classic tech mods, including
[Create](https://github.com/The-Refabricators/Create),
[Create Crafts & Additions](https://github.com/The-Refabricators/Create-Crafts-Additions),
[Industrial Foregoing](https://github.com/The-Refabricators/Industrial-Foregoing) and
[Create: Steam 'n' Rails](https://github.com/The-Refabricators/Railway).

<p align="center">
  <img src=".github/screenshot.png" alt="The Refabricators website: a bold pixel headline above a stepped parchment section with text-only port cards" width="720">
</p>

## What is this website?

It is a small static [Astro](https://astro.build) site for The Refabricators.
A calm typographic hero on a neutral charcoal background leads into a stepped
parchment edge, text-only port cards, a short install guide and a footer with
links and credits. The only images are the official icon and favicons; the
pixel character comes from Silkscreen type, the stepped edge and the icon. The
site ships with **zero runtime JavaScript**, self-hosted fonts (Silkscreen, IBM
Plex Sans and IBM Plex Mono) and no trackers or remote requests.

## What is on the site?

- **Hero** – a big Silkscreen headline, a short note on what the ports are, and links to the mods below and the GitHub organization.
- **Mods** – one text-only card per port with a material accent strip, version, title, short description, derived requirement line and Release / Source links. The grid shows 2 columns for up to 4 ports, 3 for 5–9 and 4 for 10+, drops to 2 columns at 1200 px and below, and 1 column at 820 px and below. Each release page lists the supported Minecraft version and exact requirements.
- **Install** – a version-agnostic base setup checklist and three steps: install Fabric, drop the jars in `mods`, launch. Dependency wording is generic and points at each card's requirement line.
- **Footer** – GitHub, website source, Ko-fi, the unofficial-ports disclaimer and one upstream credit link per port.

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
dependencies, repository and release links, upstream credits and accent keys,
plus the install checklist. All styles are in `src/styles/global.css`; the
charcoal and parchment tile textures are in `public/textures/`.

`public/icon.png` is the official The Refabricators icon used for the header
and footer brand mark; `public/favicon.png` and `public/apple-touch-icon.png`
are generated from it. `public/og.png` is a 1200 × 630 capture of the hero and
`.github/screenshot.png` is the capture used above. Keep `.github/logo.png` as
the README title banner.

## Adding a port

Add one record to `ports` in `src/data/refabricators.ts`:

```ts
{
  id: "my-port", // unique slug, used as data-mod
  name: "My Port Refabricated",
  shortName: "My Port", // optional label for dependency lines, defaults to name
  version: "1.0.0",
  description: "One or two sentences on what the port brings to Fabric.",
  dependsOn: ["create"], // optional port ids; Fabric API is implicit
  repoUrl: "https://github.com/The-Refabricators/My-Port",
  releasesUrl: "https://github.com/The-Refabricators/My-Port/releases",
  upstream: { name: "My Port", url: "https://github.com/author/my-port" },
  accent: "emerald", // key from ACCENTS below
},
```

No component edits are needed: the card grid, requirement line, grid column
count, footer upstream credits and any collection copy adapt from `ports`
automatically. `dependsOn` produces lines such as `Create + Fabric API`;
records with no port dependencies show `Fabric API only`.

Pick an `accent` key from `ACCENTS`. Each entry has a decorative `strip` (top
bar, dot, link underline) and an `ink` for text; every ink keeps at least 4.5:1
contrast on the parchment surfaces (`#f2e9d5` page, `#faf3e3` card).

| Key | Material | Strip | Ink | Ink on parchment |
| --- | --- | --- | --- | --- |
| `brass` | Brass | `#e8a33d` | `#7d4e0b` | 5.86:1 |
| `diamond` | Diamond / oxidized copper | `#4f9f96` | `#1f615c` | 5.95:1 |
| `lapis` | Lapis lazuli | `#4a6fa5` | `#2b4a7a` | 7.36:1 |
| `redstone` | Redstone / brick | `#b84a40` | `#8a2f28` | 6.91:1 |
| `emerald` | Emerald | `#3f8f5f` | `#1f5a3a` | 6.74:1 |
| `amethyst` | Amethyst | `#8a6bb5` | `#5a3f86` | 6.98:1 |
| `copper` | Copper | `#b5713f` | `#7a451f` | 6.44:1 |
| `gold` | Gold | `#d9b23c` | `#6f520c` | 6.02:1 |
| `netherite` | Netherite | `#4a4644` | `#2e2a28` | 11.77:1 |
| `iron` | Iron | `#9aa1a8` | `#4a525a` | 6.57:1 |
| `quartz` | Quartz | `#d8d2c4` | `#5b564d` | 6.03:1 |

## Testing and verification

- `bun run build` and `bun run check` must pass cleanly.
- Page checked in headless Chrome at 1440×900, 1024×768, 768×1024, 390×844,
  360×800 and 320×640: no horizontal overflow, no console errors or failed
  requests, no remote runtime requests, all links at least 44 px tall and all
  text at AA contrast.
- Portable builds with synthetic port lists verified that headings, copy,
  footer credits and the grid adapt without component changes.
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
  data/           refabricators.ts (port records, ACCENTS palette, install checklist)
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
