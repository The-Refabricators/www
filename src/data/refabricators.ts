export const SITE = {
  name: "The Refabricators",
  title: "The Refabricators — Fabric mod ports",
  description:
    "Unofficial Fabric ports of Create, Create Crafts & Additions, Industrial Foregoing and Create: Steam 'n' Rails. Blocks, namespaced IDs and recipes stay intact, and runtime libraries are bundled.",
  orgUrl: "https://github.com/The-Refabricators",
  sourceUrl: "https://github.com/The-Refabricators/www",
  kofiUrl: "https://ko-fi.com/xhyrom",
} as const;

export type ModId =
  | "create"
  | "create-additions"
  | "industrial-foregoing"
  | "steam-n-rails";

export interface ModPort {
  id: ModId;
  name: string;
  version: string;
  repoUrl: string;
  releasesUrl: string;
  description: string;
  /** Version-agnostic requirement line shown on the card. */
  requirementLine: string;
}

export const ports: ModPort[] = [
  {
    id: "create",
    name: "Create Refabricated",
    version: "6.0.0.0",
    repoUrl: "https://github.com/The-Refabricators/Create",
    releasesUrl: "https://github.com/The-Refabricators/Create/releases",
    description:
      "Create's kinetic contraptions, fluid logistics, trains and automation, rebuilt on Fabric with in-game Ponder documentation.",
    requirementLine: "Fabric API only",
  },
  {
    id: "create-additions",
    name: "Create Crafts & Additions Refabricated",
    version: "1.7.2",
    repoUrl: "https://github.com/The-Refabricators/Create-Crafts-Additions",
    releasesUrl:
      "https://github.com/The-Refabricators/Create-Crafts-Additions/releases",
    description:
      "Connects Create kinetics with FE power: electric motors, alternators, modular accumulators, wires and the Tesla coil.",
    requirementLine: "Create + Fabric API",
  },
  {
    id: "industrial-foregoing",
    name: "Industrial Foregoing Refabricated",
    version: "3.6.40",
    repoUrl: "https://github.com/The-Refabricators/Industrial-Foregoing",
    releasesUrl:
      "https://github.com/The-Refabricators/Industrial-Foregoing/releases",
    description:
      "Industrial Foregoing's machines, conveyors, generators, Infinity tools and backpack, running on Fabric with Titanium and Graft bundled.",
    requirementLine: "Fabric API only",
  },
  {
    id: "steam-n-rails",
    name: "Create: Steam 'n' Rails Refabricated",
    version: "1.8.2",
    repoUrl: "https://github.com/The-Refabricators/Railway",
    releasesUrl: "https://github.com/The-Refabricators/Railway/releases",
    description:
      "Extends Create's trains and steam with custom track gauges, monorails, semaphores, conductors, bogeys, paint and smokestacks.",
    requirementLine: "Create + Fabric API",
  },
];

/** Version-agnostic base setup shown in the install section. */
export const setupItems = [
  { label: "Minecraft", value: "Per release page" },
  { label: "Fabric Loader", value: "Matching your game" },
  { label: "Fabric API", value: "Matching your game" },
  { label: "Java", value: "21" },
];

export const upstreamCredits = [
  { name: "Create", url: "https://github.com/Creators-of-Create/Create" },
  {
    name: "Create Crafts & Additions",
    url: "https://github.com/mrh0/createaddition",
  },
  {
    name: "Industrial Foregoing",
    url: "https://github.com/InnovativeOnlineIndustries/Industrial-Foregoing",
  },
  {
    name: "Create: Steam 'n' Rails",
    url: "https://github.com/Layers-of-Railways/Railway",
  },
];

export const navLinks = [
  { label: "Mods", href: "#mods" },
  { label: "Install", href: "#install" },
];
