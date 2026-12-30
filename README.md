<h1 align="center">
  <img src=".github/logo.png" alt="The Refabricators" width="720">
</h1>

**The Refabricators website** is the home of our unofficial Fabric ports of
classic tech mods, including
[Create](https://github.com/The-Refabricators/Create),
[Create Crafts & Additions](https://github.com/The-Refabricators/Create-Crafts-Additions),
[Industrial Foregoing](https://github.com/The-Refabricators/Industrial-Foregoing) and
[Create: Steam 'n' Rails](https://github.com/The-Refabricators/Railway).

<p align="center">
  <img src=".github/screenshot.png" alt="The Refabricators website: a bold pixel headline above a stepped parchment section with port cards, mod logos and a search toolbar" width="720">
</p>

## What is this website?

It is a small static [Astro](https://astro.build) site for The Refabricators,
styled with [Tailwind CSS v4](https://tailwindcss.com) utilities and theme
tokens. A calm typographic hero on a neutral charcoal background leads into a
stepped parchment edge, port cards, a short install guide and a footer with
links and credits. The only images are the official organization icon,
favicons and one small official mod mark per card; there are no banners or
thumbnails. The pixel character comes from Silkscreen type, the stepped edge
and the icons.

All content is rendered as static HTML and works without JavaScript. With
JavaScript enabled, one tiny Astro-bundled module reveals the search and
category filter toolbar above the cards. Fonts are self-hosted (Silkscreen, IBM
Plex Sans and IBM Plex Mono) and there are no trackers or remote requests.

## What is on the site?

- **Hero** – a big Silkscreen headline, a short note on what the ports are, and links to the mods below and the GitHub organization.
- **Mods** – one card per port with a small official mod mark in a charcoal inventory slot, a material accent strip, version, quiet kind label, title, short description, 2–3 feature chips, a derived requirement line and Release / Source links. The grid shows 2 columns for up to 4 ports, 3 for 5–9 and 4 for 10+, drops to 2 columns at 1200 px and below, and 1 column at 820 px and below. Each release page lists the supported Minecraft version and exact requirements.
- **Search and filters** (progressive enhancement) – an accessible toolbar above the grid with a search input and category chips generated from `filters`; search matches names, short names, descriptions, feature chips, category labels and versions, and combines with the active category. A polite live region reports the result count, and an inline empty state offers a clear/reset action. Without JavaScript the toolbar stays hidden and every card remains visible.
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

## Deploying

The site deploys to Cloudflare Workers as static assets. `wrangler.jsonc` points
Wrangler at `dist/` and names the Worker `the-refabricators-www`.

Log in to Cloudflare once, then build and deploy from your machine:

```bash
bunx wrangler login
bun run deploy
```

`bun run deploy` runs `bun run build` and then `wrangler deploy`.

GitHub Actions deploys on every push to `develop` and can also be started from
the Actions tab. Add these repository secrets in Settings > Secrets and
variables > Actions:

- `CLOUDFLARE_API_TOKEN`: API token created from the Edit Cloudflare Workers
  template.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare account id.

Add a `SITE_URL` repository variable (for example `https://example.org/`) to
emit canonical and absolute social URLs in workflow builds.

## Editing content

Port records live in `src/data/refabricators.ts`: names, versions, descriptions,
dependencies, feature chips, category ids, small logo paths, repository and
release links, upstream credits and accent keys, plus the `filters` list, the
`ACCENTS` palette and the install checklist. Search/filter behaviour lives in
`src/scripts/port-filter.ts`. Styling uses **Tailwind CSS v4** utilities directly
in the Astro components (via `@tailwindcss/vite`); `src/styles/tailwind.css` is
only the Tailwind entry with the font imports, `@theme` design tokens and a few
base rules (focus, selection, reduced motion) — there are no component CSS
classes. The charcoal and parchment tile textures are in `public/textures/`.

`public/icon.png` is the official The Refabricators icon used for the header
and footer brand mark; `public/favicon.png` and `public/apple-touch-icon.png`
are generated from it. `public/logos/` holds the official mod marks (from each
port's repository) optimized to 128 × 128 PNGs. `public/og.png` is a 1200 × 630
capture of the hero and `.github/screenshot.png` is the capture used above.
Keep `.github/logo.png` as the README title banner and `.github/FUNDING.yml`
for the Ko-fi link.

## Adding a port

Add one record to `ports` in `src/data/refabricators.ts`:

```ts
{
  id: "my-port", // unique slug, used as data-port and the card anchor
  name: "My Port Refabricated",
  shortName: "My Port", // optional label for dependency lines, defaults to name
  version: "1.0.0",
  description: "One or two sentences on what the port brings to Fabric.",
  dependsOn: ["create"], // optional port ids; Fabric API is implicit
  features: ["Machines & generators", "Power storage", "Automation"],
  categories: ["create-ecosystem", "energy"], // ids from filters below; first is the card kind
  logo: "logos/my-port.png", // 128 × 128 PNG in public/logos/
  repoUrl: "https://github.com/The-Refabricators/My-Port",
  releasesUrl: "https://github.com/The-Refabricators/My-Port/releases",
  upstream: { name: "My Port", url: "https://github.com/author/my-port" },
  accent: "emerald", // key from ACCENTS below
},
```

No component edits are needed: the card (logo slot, kind label, feature chips,
requirement line), grid column count, footer upstream credits, search index and
filter chips all adapt from `ports` and `filters`. `dependsOn` produces lines
such as `Requires Create + Fabric API`; records with no port dependencies show
`Requires Fabric API only`. Every port needs at least one category id.

To add a new filter, add an entry to `filters` (for example
`{ id: "logistics", label: "Logistics" }`) and reference its id in the
`categories` arrays of the matching ports. The chip appears in the toolbar
automatically; no script or component changes are required.

Pick an `accent` key from `ACCENTS`. Each entry has a decorative `strip` (top
bar, dot, slot detail, chip bullet and link underline) and an `ink` for text;
every ink keeps at least 4.5:1 contrast on the parchment surfaces (`#f2e9d5`
page, `#faf3e3` card).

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
  requests, no remote runtime requests, all links and toolbar controls at least
  44 px tall and all text at AA contrast.
- Search and filter interactions are checked with JavaScript (name, feature,
  version and multi-word queries, every chip, combined filter + search, empty
  state, clear/reset, Escape, keyboard activation and ARIA updates) and without
  JavaScript (toolbar hidden, all cards visible and usable).
- Portable builds with synthetic port lists verified that headings, copy,
  footer credits, search/filter and the grid adapt without component changes.
- Builds with `BASE_PATH=/www` and `SITE_URL` were verified to serve every
  asset from the right path. `prefers-reduced-motion` turns off hover motion
  and smooth scrolling.

## Structure

```text
.github/          logo.png (title banner), screenshot.png, FUNDING.yml
  workflows/      deploy.yml (Cloudflare Workers deploy)
wrangler.jsonc    Cloudflare Workers static assets config
public/
  icon.png        official The Refabricators icon (brand mark)
  favicon.png, apple-touch-icon.png, og.png
  logos/          official mod marks optimized to 128 px PNGs
  textures/       charcoal and parchment tiles
src/
  components/     Header, Hero, Steps, Mods, Install, Footer, Icon
  data/           refabricators.ts (port records, filters, ACCENTS, install checklist)
  layouts/        BaseLayout.astro (metadata, fonts, base-aware assets)
  lib/            url.ts (base-aware asset helpers)
  pages/          index.astro
  scripts/        port-filter.ts (search + category filters enhancement)
  styles/         tailwind.css (Tailwind v4 entry: fonts, @theme tokens, base rules)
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

- `BASE_PATH` moves every public asset (icons, textures, OG image, mod logos)
  through `asset()` in `src/lib/url.ts`.
- `SITE_URL` makes `BaseLayout.astro` emit `<link rel="canonical">`, `og:url`
  and absolute `og:image` / `twitter:image` URLs with alt text.
- Without `SITE_URL`, the social image stays relative; rebuild with it before
  launch if scrapers need an absolute URL.

## Licensing and credit

Site code and textures live in this repository. The Refabricators icon is the
organization's own mark; mod names and the small official mod marks belong to
their authors and are used here only to identify the ports. The footer credits
and links each upstream project. The Refabricators is an unofficial community
project, not affiliated with Mojang, the original mod authors, or their teams.
