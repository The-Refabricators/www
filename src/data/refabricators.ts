export const SITE = {
  name: "The Refabricators",
  title: "The Refabricators — Fabric mod ports",
  description:
    "Unofficial Fabric ports of classic tech mods. Same blocks, recipes and namespaced IDs, rebuilt on Fabric with runtime libraries bundled.",
  orgUrl: "https://github.com/The-Refabricators",
  sourceUrl: "https://github.com/The-Refabricators/www",
  kofiUrl: "https://ko-fi.com/xhyrom",
} as const;

/**
 * Curated Minecraft-material palette for port cards. `strip` is the decorative
 * top bar, dot and link underline; `ink` is used for text and must keep at
 * least 4.5:1 contrast on the parchment surfaces (--paper / --paper-2).
 */
export const ACCENTS = {
  brass: { strip: "#e8a33d", ink: "#7d4e0b" },
  diamond: { strip: "#4f9f96", ink: "#1f615c" },
  lapis: { strip: "#4a6fa5", ink: "#2b4a7a" },
  redstone: { strip: "#b84a40", ink: "#8a2f28" },
  emerald: { strip: "#3f8f5f", ink: "#1f5a3a" },
  amethyst: { strip: "#8a6bb5", ink: "#5a3f86" },
  copper: { strip: "#b5713f", ink: "#7a451f" },
  gold: { strip: "#d9b23c", ink: "#6f520c" },
  netherite: { strip: "#4a4644", ink: "#2e2a28" },
  iron: { strip: "#9aa1a8", ink: "#4a525a" },
  quartz: { strip: "#d8d2c4", ink: "#5b564d" },
} as const;

export type AccentKey = keyof typeof ACCENTS;

export interface Upstream {
  name: string;
  url: string;
}

export interface Port {
  /** Unique slug, also emitted as data-mod on the card. */
  id: string;
  name: string;
  /** Short label used when other ports list this one in dependsOn. */
  shortName?: string;
  version: string;
  description: string;
  /** Port ids required in addition to Fabric API. */
  dependsOn?: string[];
  repoUrl: string;
  releasesUrl: string;
  upstream: Upstream;
  accent: AccentKey;
}

export const ports: Port[] = [
  {
    id: "create",
    name: "Create Refabricated",
    shortName: "Create",
    version: "6.0.0.0",
    description:
      "Create's kinetic contraptions, fluid logistics, trains and automation, rebuilt on Fabric with in-game Ponder documentation.",
    repoUrl: "https://github.com/The-Refabricators/Create",
    releasesUrl: "https://github.com/The-Refabricators/Create/releases",
    upstream: {
      name: "Create",
      url: "https://github.com/Creators-of-Create/Create",
    },
    accent: "brass",
  },
  {
    id: "create-additions",
    name: "Create Crafts & Additions Refabricated",
    shortName: "Create Crafts & Additions",
    version: "1.7.2",
    dependsOn: ["create"],
    description:
      "Connects Create kinetics with FE power: electric motors, alternators, modular accumulators, wires and the Tesla coil.",
    repoUrl: "https://github.com/The-Refabricators/Create-Crafts-Additions",
    releasesUrl:
      "https://github.com/The-Refabricators/Create-Crafts-Additions/releases",
    upstream: {
      name: "Create Crafts & Additions",
      url: "https://github.com/mrh0/createaddition",
    },
    accent: "diamond",
  },
  {
    id: "industrial-foregoing",
    name: "Industrial Foregoing Refabricated",
    shortName: "Industrial Foregoing",
    version: "3.6.40",
    description:
      "Industrial Foregoing's machines, conveyors, generators, Infinity tools and backpack, running on Fabric with Titanium and Graft bundled.",
    repoUrl: "https://github.com/The-Refabricators/Industrial-Foregoing",
    releasesUrl:
      "https://github.com/The-Refabricators/Industrial-Foregoing/releases",
    upstream: {
      name: "Industrial Foregoing",
      url: "https://github.com/InnovativeOnlineIndustries/Industrial-Foregoing",
    },
    accent: "lapis",
  },
  {
    id: "steam-n-rails",
    name: "Create: Steam 'n' Rails Refabricated",
    shortName: "Create: Steam 'n' Rails",
    version: "1.8.2",
    dependsOn: ["create"],
    description:
      "Extends Create's trains and steam with custom track gauges, monorails, semaphores, conductors, bogeys, paint and smokestacks.",
    repoUrl: "https://github.com/The-Refabricators/Railway",
    releasesUrl: "https://github.com/The-Refabricators/Railway/releases",
    upstream: {
      name: "Create: Steam 'n' Rails",
      url: "https://github.com/Layers-of-Railways/Railway",
    },
    accent: "redstone",
  },
];

/** Requirement line derived from dependsOn; Fabric API is always implicit. */
export function requirementFor(port: Port): string {
  const dependencies = (port.dependsOn ?? []).map((id) => {
    const dependency = ports.find((candidate) => candidate.id === id);
    if (!dependency) {
      throw new Error(`Port "${port.id}" depends on unknown port "${id}".`);
    }
    return dependency.shortName ?? dependency.name;
  });

  return dependencies.length > 0
    ? `${dependencies.join(" + ")} + Fabric API`
    : "Fabric API only";
}

/** Wide-screen card columns: roomy 2-up for 1–4 ports, 3 for 5–9, 4 for 10+. */
export function gridColumns(count: number): number {
  if (count <= 4) return 2;
  if (count <= 9) return 3;
  return 4;
}

/** Version-agnostic base setup shown in the install section. */
export const setupItems = [
  { label: "Minecraft", value: "Per release page" },
  { label: "Fabric Loader", value: "Matching your game" },
  { label: "Fabric API", value: "Matching your game" },
  { label: "Java", value: "21" },
];

export const navLinks = [
  { label: "Mods", href: "#mods" },
  { label: "Install", href: "#install" },
];
