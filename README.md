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
  and header scroll-spy.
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
bunx astro check   # type / template check
```

## Structure

```text
public/
  favicon.svg, apple-touch-icon.png, og.png
  logos/            optimized official mod logos + Industrial Foregoing GUI shot
  textures/         deepslate tile background
src/
  pages/index.astro
  layouts/BaseLayout.astro      metadata, fonts, skip link
  components/refab/             Header, Hero, ModCard, ModDialog, Mods,
                                Loadout, Wiring, Faq, Footer, icons
  data/refabricators.ts         single source of truth for all mod copy
  lib/pixel.ts, lib/scenes.ts   pixel-art renderer and scenes
  scripts/refab.ts              client behaviour
  styles/global.css             every page style
```

## Editing content

Mod versions, requirements, bundled libraries, optional integrations, FAQ
answers and credits all live in `src/data/refabricators.ts`. The loadout
manifest, dependency wiring and dialog copy are generated from that file, so a
version bump only needs one edit.

Mekanism Refabricated is intentionally marked as in development: it has no
version, jar, release link and cannot be selected in the loadout builder until
there is a real release to point to.

## Assets and metadata

- Official mod logos were resized from each project's `.github/` artwork and
  belong to their respective authors; see the footer credits.
- `public/og.png` (1200 × 630) is a screenshot of the hero in `?og=1` mode — the
  page frames a social card when that query parameter is present.
- The site is built for the root of a domain. Canonical URL and absolute
  `og:image` / `og:url` are intentionally omitted while hosting is undecided. If
  it is served from a sub-path (for example a GitHub Pages project site),
  set `base` in `astro.config.mjs` and make the OG URLs absolute at that time.
