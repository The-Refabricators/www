# The Refabricators — website

Source for the official website of The Refabricators: unofficial Fabric 1.21.1
ports of Create, Create Crafts & Additions, Industrial Foregoing and
Create: Steam 'n' Rails, with Mekanism Refabricated on the workbench.

Live content: hero machine bay, mod cards with accessible detail dialogs, a
loadout builder with dependency resolution and a copyable install list, a
dependency wiring schematic, FAQ and credits.

## Stack

- [Astro 6](https://astro.build) static build, one page, no UI framework at runtime.
- Handcrafted CSS in `src/styles/global.css` (`.rf-*` namespaced, pixel bevels
  and hard shadows, no border radius).
- One small vanilla TypeScript module (`src/scripts/refab.ts`) for the native
  `<dialog>` details, the loadout builder, copy-to-clipboard, wiring highlight
  and header scroll-spy. Without JavaScript the page falls back to a static
  starter loadout, plain FAQ and non-interactive mod cards.
- Self-hosted fonts bundled from `@fontsource`: Silkscreen (display), IBM Plex
  Sans (body), IBM Plex Mono (versions, jar names, data). No remote requests.
- Original pixel art is generated as inline SVG from `src/lib/pixel.ts` and
  `src/lib/scenes.ts` on an integer grid (`shape-rendering="crispEdges"`).

## Develop

Requires Node 22.12+ and Bun.

```bash
bun install
bun run dev        # local dev server
bun run build      # static build into dist/
bun run preview    # preview the production build
bun run check      # astro check (types + templates)
```

## Structure

```text
public/
  favicon.svg, apple-touch-icon.png, og.png
  logos/            optimized official mod logos + Industrial Foregoing GUI shot
  textures/         deepslate tile background
src/
  pages/index.astro
  layouts/BaseLayout.astro      metadata, fonts, skip link, base-aware assets
  components/refab/             Header, Hero, ModCard, ModDialog, Mods,
                                Loadout, Wiring, Faq, Footer, icons
  data/refabricators.ts         mod records, base stack, presets, FAQ, credits
  lib/pixel.ts, lib/scenes.ts   pixel-art renderer and scenes
  lib/url.ts                    BASE_PATH-aware asset and absolute-URL helpers
  scripts/refab.ts              client behaviour
  styles/global.css             every page style
```

## Editing content

`src/data/refabricators.ts` holds the mod records (versions, release tags, jar
names, requirement tables, bundled libraries, optional integrations, logo and
screenshot paths, dependency ids), the base stack, presets, FAQ and credits.

These are derived from those records at build time, so bumping a version in
`ports` updates them everywhere:

- Mod cards: version chip, dependency requirement line, dialog requirements
  (the `Create Refabricated` row is generated from `dependsOn`+`version`),
  external dependency summary and loadout hint.
- Loadout: tile hints, manifest items, dependency resolution and the
  copy-to-clipboard checklist (`src/scripts/refab.ts` receives the data through
  `loadoutPayload()`).
- Wiring schematic and mobile tree: versions, requirement labels, "needs"
  lines, base bus values and loader notes. `baseStack` is computed from the
  ports' requirement tables.
- FAQ answer "What do I need to install?" (base stack, loader groups and
  add-on dependency versions).

Still written by hand (update these when a release changes): release tags, jar
filenames, requirement tables themselves, prose such as `description`,
`overview`, `installNote`, `features`, optional/bundled lists, the other FAQ
answers, footer credits and the section descriptions in the Astro components.

Mekanism Refabricated is intentionally marked as in development: it has no
version, jar or release link and cannot be selected in the loadout builder
until there is a real release to point to.

## Hosting, base path and metadata

The default build is host-agnostic: it targets the domain root (`base: "/"`),
uses root-relative paths for its own assets, emits a document-relative
`og:image` (`og.png`) and omits canonical / `og:url` because no final domain
has been chosen. Do not hardcode a domain in the repo.

Optional build-time environment variables:

```bash
# Serve from a sub-path, e.g. a GitHub Pages project site:
BASE_PATH=/www bun run build        # assets, links, OG image, texture all move under /www/

# Known production origin: adds canonical, og:url and absolute og:image/twitter:image:
SITE_URL=https://example.org/ bun run build
SITE_URL=https://example.org/ BASE_PATH=/www bun run build
```

- **Sub-path deploy:** set `BASE_PATH` to the deploy path (for example `/www`).
  All public assets go through `src/lib/url.ts` (`asset()`), so logos, icons,
  the deepslate texture and the manifest remain under that prefix.
- **Canonical / social URLs:** when `SITE_URL` is set, `BaseLayout.astro` emits
  `<link rel="canonical">`, `og:url` and absolute `og:image` / `twitter:image`
  URLs (with `og:image:alt` and `twitter:image:alt`). When it is unset, the
  image tags fall back to the relative `og.png` so the build stays portable.
- **Launch step when deploying without `SITE_URL`:** most social scrapers need
  an absolute image URL — rebuild with `SITE_URL` (and `BASE_PATH` if needed)
  before announcing the site, or accept the relative image in previews.

## Assets

- Official mod logos and the Industrial Foregoing GUI screenshot were resized
  from each project's `.github/` artwork (the GUI screenshot is cropped to
  remove the debug overlay); they belong to their respective authors; see the
  footer credits.
- `public/og.png` (1200 × 630) is a screenshot of the hero in `?og=1` mode — the
  page frames a social card only when the query parameter is exactly `1`.
