export const SITE = {
  name: "The Refabricators",
  title: "The Refabricators — Fabric 1.21.1 mod ports",
  description:
    "Unofficial Fabric 1.21.1 ports of Create, Create Crafts & Additions, Industrial Foregoing and Create: Steam 'n' Rails. Blocks, namespaced IDs and recipes stay intact. Mekanism is next on the workbench.",
  orgUrl: "https://github.com/The-Refabricators",
  kofiUrl: "https://ko-fi.com/xhyrom",
} as const;

export type ModId =
  | "create"
  | "create-additions"
  | "industrial-foregoing"
  | "steam-n-rails"
  | "mekanism";

export interface Requirement {
  label: string;
  value: string;
}

export interface ModPort {
  id: ModId;
  name: string;
  shortName: string;
  status: "live" | "dev";
  version?: string;
  upstream: { name: string; version: string; url: string };
  repoUrl: string;
  releasesUrl?: string;
  releaseTag?: string;
  jar?: string;
  description: string;
  features: string[];
  /** Card requirement note; omit for add-ons, whose line is derived from dependsOn. */
  requirementLine?: string;
  /** Hard mod dependencies by id (Fabric API is implicit for every port). */
  dependsOn: ModId[];
  requirements: Requirement[];
  bundled: string[];
  optional: string[];
  overview: string[];
  installNote: string;
  /** Path relative to the site base, e.g. "logos/create.png". */
  logo: { src: string; alt: string };
  dialogImage?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
}

export const ports: ModPort[] = [
  {
    id: "create",
    name: "Create Refabricated",
    shortName: "Create",
    status: "live",
    version: "6.0.0.0",
    upstream: {
      name: "Create",
      version: "6.0.0.0",
      url: "https://github.com/Creators-of-Create/Create",
    },
    repoUrl: "https://github.com/The-Refabricators/Create",
    releasesUrl: "https://github.com/The-Refabricators/Create/releases",
    releaseTag: "v1.21.1-6.0.0.0",
    jar: "create-fabric-1.21.1-6.0.0.0+mc1.21.1.jar",
    description:
      "Create's kinetic contraptions, fluid logistics, trains and automation, rebuilt on Fabric with in-game Ponder documentation.",
    features: [
      "Kinetic contraptions",
      "Trains and fluid logistics",
      "Ponder docs in game",
    ],
    requirementLine: "Fabric API only — everything else bundled",
    dependsOn: [],
    requirements: [
      { label: "Minecraft", value: "1.21.1" },
      { label: "Java", value: "21" },
      { label: "Fabric Loader", value: "0.16.10+" },
      { label: "Fabric API", value: "0.116.1+" },
    ],
    bundled: [
      "Porting Lib",
      "Ponder",
      "Flywheel",
      "Registrate",
      "Forge Config API Port",
    ],
    optional: [
      "JEI",
      "EMI",
      "REI",
      "CC:Tweaked",
      "FTB Chunks / Teams / Library",
      "Mod Menu",
      "Trinkets (+ CCA)",
      "Sodium",
    ],
    overview: [
      "An unofficial Fabric 1.21.1 port of Create 6.0.0.0. Build machines out of shafts, cogwheels, belts, pumps, deployers and trains, and learn each mechanic in game with Ponder.",
      "Keeps the full 6.0.0.0 content set under the original create: ids, so existing blocks, items, fluids and recipes keep their identifiers. The port also reads legacy Create fluid NBT and old deployer item NBT from 1.20.1 structures and schematics.",
      "Fabric API is the only external mod dependency. The runtime libraries Create needs are bundled inside the jar.",
    ],
    installNote:
      "Drop create-fabric-1.21.1-6.0.0.0+mc1.21.1.jar into your mods folder alongside Fabric API. Fresh Fabric worlds and datapacks are supported.",
    logo: { src: "logos/create.png", alt: "Create Refabricated logo" },
  },
  {
    id: "create-additions",
    name: "Create Crafts & Additions Refabricated",
    shortName: "Create Crafts & Additions",
    status: "live",
    version: "1.7.2",
    upstream: {
      name: "Create Crafts & Additions",
      version: "1.7.2",
      url: "https://github.com/mrh0/createaddition",
    },
    repoUrl: "https://github.com/The-Refabricators/Create-Crafts-Additions",
    releasesUrl:
      "https://github.com/The-Refabricators/Create-Crafts-Additions/releases",
    releaseTag: "v1.21.1-1.7.2.0",
    jar: "createaddition-fabric-1.21.1-1.7.2.0+mc1.21.1.jar",
    description:
      "Connects Create kinetics with FE power: electric motors, alternators, modular accumulators, wires and the Tesla coil.",
    features: [
      "FE = 1 E conversion",
      "20 blocks · 154 recipes",
      "Accumulators, wires, Tesla coil",
    ],
    dependsOn: ["create"],
    requirements: [
      { label: "Minecraft", value: "1.21.1" },
      { label: "Java", value: "21" },
      { label: "Fabric Loader", value: "0.17.3+" },
      { label: "Fabric API", value: "0.116.19+1.21.1" },
    ],
    bundled: ["Graft", "Forge Config API Port", "Energy API"],
    optional: [
      "Industrial Foregoing Refabricated",
      "JEI",
      "REI",
      "CC:Tweaked",
      "EMI (charging step via Create's EMI integration)",
    ],
    overview: [
      "An unofficial Fabric 1.21.1 port of Create Crafts & Additions 1.7.2 for Create Refabricated. It connects Create's kinetic network with FE energy at 1 FE = 1 E.",
      "Electric motors turn shafts from stored FE, alternators generate FE from rotation, and the mod adds the modular accumulator, connectors and wires, electric pump, rolling mill, Tesla coil, liquid blaze burner, portable energy interface, redstone relay and digital adapter.",
      "Keeps the full 1.7.2 content set — 20 blocks, 48 items, 154 recipes, Ponder scenes, advancements and tags — under the original createaddition: ids.",
    ],
    installNote:
      "Drop createaddition-fabric-1.21.1-1.7.2.0+mc1.21.1.jar into your mods folder together with Create Refabricated 6.0.0.0 and Fabric API 0.116.19+1.21.1. Config defaults are written to config/createaddition-common.toml on first launch.",
    logo: {
      src: "logos/create-additions.png",
      alt: "Create Crafts & Additions Refabricated logo",
    },
  },
  {
    id: "industrial-foregoing",
    name: "Industrial Foregoing Refabricated",
    shortName: "Industrial Foregoing",
    status: "live",
    version: "3.6.40",
    upstream: {
      name: "Industrial Foregoing",
      version: "3.6.40",
      url: "https://github.com/InnovativeOnlineIndustries/Industrial-Foregoing",
    },
    repoUrl: "https://github.com/The-Refabricators/Industrial-Foregoing",
    releasesUrl:
      "https://github.com/The-Refabricators/Industrial-Foregoing/releases",
    releaseTag: "v1.21.1-3.6.40",
    jar: "industrialforegoing-fabric-1.21.1-3.6.40+mc1.21.1.jar",
    description:
      "Industrial Foregoing's machines, conveyors, generators, Infinity tools and backpack, running on Fabric with Titanium and Graft bundled.",
    features: [
      "Machines & generators",
      "Infinity tools & backpack",
      "Guide book, recipes, loot tables",
    ],
    requirementLine: "Fabric API only — Titanium and Graft bundled",
    dependsOn: [],
    requirements: [
      { label: "Minecraft", value: "1.21.1" },
      { label: "Java", value: "21" },
      { label: "Fabric Loader", value: "0.16.10+" },
      { label: "Fabric API", value: "Required for 1.21.1" },
    ],
    bundled: ["Titanium", "Graft", "Forge Config API Port", "Energy API"],
    optional: [
      "JEI",
      "EMI",
      "Jade",
      "Patchouli",
      "Trinkets (+ CCA)",
      "FTB Chunks (+ FTB Library / Teams, Architectury)",
    ],
    overview: [
      "An unofficial Fabric 1.21.1 port of Industrial Foregoing 3.6.40. Automate farming, mob spawning, ore processing, fluids, power generation and item or energy teleportation.",
      "Keeps the full 3.6.40 content set: machines, conveyors, transporters, generators, addons, Infinity tools, the Infinity Backpack, guide book, recipes, advancements and loot tables.",
      "Runs on Fabric API with the bundled Fabric ports of Titanium and Graft.",
    ],
    installNote:
      "Drop industrialforegoing-fabric-1.21.1-3.6.40+mc1.21.1.jar into your mods folder alongside Fabric API. Configs generate in config/industrialforegoing/ on first launch, and the Infinity Backpack opens with its own keybind.",
    logo: {
      src: "logos/industrial-foregoing.png",
      alt: "Industrial Foregoing Refabricated logo",
    },
    dialogImage: {
      src: "logos/industrial-foregoing-gui.png",
      alt: "A Dissolution Chamber machine interface from Industrial Foregoing Refabricated running in Minecraft 1.21.1",
      caption: "A Dissolution Chamber interface in game.",
      width: 960,
      height: 480,
    },
  },
  {
    id: "steam-n-rails",
    name: "Create: Steam 'n' Rails Refabricated",
    shortName: "Create: Steam 'n' Rails",
    status: "live",
    version: "1.8.2",
    upstream: {
      name: "Create: Steam 'n' Rails",
      version: "1.8.2",
      url: "https://github.com/Layers-of-Railways/Railway",
    },
    repoUrl: "https://github.com/The-Refabricators/Railway",
    releasesUrl: "https://github.com/The-Refabricators/Railway/releases",
    releaseTag: "v1.21.1-1.8.2",
    jar: "Steam_Rails-1.8.2+fabric-mc1.21.1.jar",
    description:
      "Extends Create's trains and steam with custom track gauges, monorails, semaphores, conductors, bogeys, paint and smokestacks.",
    features: [
      "Custom gauges and monorails",
      "Semaphores and conductors",
      "Bogeys, paint, smokestacks",
    ],
    dependsOn: ["create"],
    requirements: [
      { label: "Minecraft", value: "1.21.1" },
      { label: "Java", value: "21" },
      { label: "Fabric Loader", value: "0.16.10+" },
      { label: "Fabric API", value: "0.116.1+" },
    ],
    bundled: ["MixinExtras", "Fabric ASM"],
    optional: [
      "EMI",
      "JEI",
      "Simple Voice Chat (conductor spy positional audio)",
      "Sable",
      "Mod Menu",
      "Compat track recipes for Biomes O' Plenty, BYG, Blue Skies, Twilight Forest, TerraFirmaCraft, Nature's Spirit, Create: Dreams and Desires, Quark and Hex Casting",
    ],
    overview: [
      "An unofficial Fabric 1.21.1 port of Create: Steam 'n' Rails 1.8.2 for Create Refabricated 6.0.0.0. It extends Create's trains and steam systems.",
      "Custom track gauges and materials, monorails, phantom tracks, semaphores, conductors and spy possession, the bogey menu and custom bogeys, track casings, palettes and paint, fuel tanks, smokestacks and train utilities are all included.",
      "The mod id stays railways, with block, item, fluid, entity, recipe and advancement ids unchanged from upstream. MixinExtras and Fabric ASM are bundled inside the jar.",
    ],
    installNote:
      "Drop Steam_Rails-1.8.2+fabric-mc1.21.1.jar into your mods folder with Create Refabricated 6.0.0.0 and Fabric API 0.116.1+. Railway config files generate in config/ on first launch.",
    logo: {
      src: "logos/steam-n-rails.png",
      alt: "Create: Steam 'n' Rails Refabricated logo",
    },
  },
  {
    id: "mekanism",
    name: "Mekanism Refabricated",
    shortName: "Mekanism",
    status: "dev",
    upstream: {
      name: "Mekanism",
      version: "—",
      url: "https://github.com/mekanism/Mekanism",
    },
    repoUrl: SITE.orgUrl,
    description:
      "Mekanism is the next mod on the workbench: an unofficial Fabric 1.21.1 port in development. There is no public release, version or download yet.",
    features: [],
    requirementLine: "No public release yet — watch the GitHub org",
    dependsOn: [],
    requirements: [],
    bundled: [],
    optional: [],
    overview: [],
    installNote: "",
    logo: { src: "", alt: "" },
  },
];

export function portById(id: ModId): ModPort {
  const port = ports.find((p) => p.id === id);
  if (!port) throw new Error(`Unknown port: ${id}`);
  return port;
}

export const livePorts = ports.filter((p) => p.status === "live");

/** Drop the "Refabricated" suffix for compact prose. */
export function plainName(port: ModPort): string {
  return port.name.replace(/ Refabricated$/, "");
}

/** Read a requirement value from a port's requirement table. */
export function requirementOf(port: ModPort, label: string): string {
  return port.requirements.find((r) => r.label === label)?.value ?? "";
}

/** Requirements shown in the dialog: own requirements plus derived mod dependencies. */
export function requirementsFor(port: ModPort): Requirement[] {
  return [
    ...port.requirements,
    ...port.dependsOn.map((id) => {
      const dep = portById(id);
      return { label: dep.name, value: dep.version ?? "" };
    }),
  ];
}

/** "Create Refabricated 6.0.0.0 + Fabric API" for add-ons. */
function dependencyList(port: ModPort): string {
  const deps = port.dependsOn.map((id) => {
    const dep = portById(id);
    return `${dep.name} ${dep.version}`;
  });
  return [...deps, "Fabric API"].join(" + ");
}

export function externalDependencies(port: ModPort): string {
  return port.dependsOn.length > 0 ? dependencyList(port) : "Fabric API only";
}

export function cardRequirement(port: ModPort): string {
  if (port.dependsOn.length === 0) return port.requirementLine ?? "";
  return dependencyList(port);
}

/** One-line hint for loadout tiles and the manifest. */
export function loadoutNeed(port: ModPort): string {
  if (port.dependsOn.length === 0) return "Standalone · Fabric API only";
  return `Needs ${port.dependsOn
    .map((id) => {
      const dep = portById(id);
      return `${dep.name} ${dep.version}`;
    })
    .join(" + ")}`;
}

/** Order used by the loadout manifest: dependencies always come first. */
export const loadoutOrder: ModId[] = [
  "create",
  "create-additions",
  "industrial-foregoing",
  "steam-n-rails",
];

/** Newest requirements across all four ports; every one of them is satisfied by this set. */
export const baseStack = [
  { label: "Minecraft", value: requirementOf(portById("create"), "Minecraft") },
  { label: "Java", value: requirementOf(portById("create"), "Java") },
  {
    label: "Fabric Loader",
    value: requirementOf(portById("create-additions"), "Fabric Loader"),
  },
  {
    label: "Fabric API",
    value: requirementOf(portById("create-additions"), "Fabric API"),
  },
];

export function baseValue(label: string): string {
  return baseStack.find((item) => item.label === label)?.value ?? "";
}

/** Fabric Loader requirements grouped from lowest to highest, derived from the ports. */
export const loaderGroups = [
  ...new Set(livePorts.map((p) => requirementOf(p, "Fabric Loader"))),
]
  .sort((a, b) => parseFloat(a) - parseFloat(b))
  .map((value) => ({
    value,
    ports: livePorts.filter((p) => requirementOf(p, "Fabric Loader") === value),
  }));

export const loaderMin = loaderGroups[0];

export function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export const presets = [
  { id: "just-create", label: "Just Create", ids: ["create"] as ModId[] },
  {
    id: "create-stack",
    label: "Create stack",
    ids: ["create", "create-additions", "steam-n-rails"] as ModId[],
  },
  {
    id: "full-factory",
    label: "Full factory",
    ids: [
      "create",
      "create-additions",
      "industrial-foregoing",
      "steam-n-rails",
    ] as ModId[],
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

const create = portById("create");
const cca = portById("create-additions");
const snr = portById("steam-n-rails");

const loaderFaq = loaderGroups
  .map((group, index) => {
    const names = joinNames(group.ports.map(plainName));
    const verb = group.ports.length === 1 ? "asks" : "ask";
    const tail =
      index === loaderGroups.length - 1 && loaderGroups.length > 1
        ? `, which covers all four`
        : "";
    return `${names} ${verb} for ${group.value}${tail}`;
  })
  .join("; ");

export const faqs: FaqItem[] = [
  {
    q: "Is this official?",
    a: "No. These are unofficial community ports of open-source mods to Fabric 1.21.1. All credit for the original mods goes to their authors and teams. The Refabricators is not affiliated with Mojang, the original mod authors, or their teams.",
  },
  {
    q: "Do existing IDs, schematics and datapacks still work?",
    a: "Namespaced IDs are preserved, including create:, createaddition: and railways:, so blocks, items, fluids and recipes keep their identifiers. Create Refabricated also reads legacy Create fluid NBT and old deployer item NBT from 1.20.1 structures and schematics. Fresh Fabric worlds and datapacks are supported.",
  },
  {
    q: "What do I need to install?",
    a: `Minecraft ${baseValue("Minecraft")}, Java ${baseValue("Java")}, Fabric Loader and Fabric API ${baseValue("Fabric API")}. ${plainName(cca)} and ${plainName(snr)} also need ${create.name} ${create.version}. Fabric Loader: ${loaderFaq}. Everything else — Porting Lib, Ponder, Flywheel, Registrate, Titanium, Graft, the Energy API and friends — is bundled inside the jars.`,
  },
  {
    q: "Is Quilt supported?",
    a: 'Quilt has not been tested. The ports are built for Fabric Loader and Fabric API, and their READMEs list Quilt as "not tested" rather than supported. Use Fabric Loader.',
  },
  {
    q: "What about Mekanism?",
    a: "Mekanism Refabricated is in development. There is no public release, version number or download yet. It is the next project on the workbench; watch the GitHub org for the first release.",
  },
];

export interface Credit {
  name: string;
  role: string;
  url: string;
}

export const upstreamCredits: Credit[] = [
  {
    name: "Create",
    role: "Creators-of-Create/Create",
    url: "https://github.com/Creators-of-Create/Create",
  },
  {
    name: "Create Crafts & Additions",
    role: "mrh0/createaddition",
    url: "https://github.com/mrh0/createaddition",
  },
  {
    name: "Industrial Foregoing",
    role: "InnovativeOnlineIndustries/Industrial-Foregoing",
    url: "https://github.com/InnovativeOnlineIndustries/Industrial-Foregoing",
  },
  {
    name: "Create: Steam 'n' Rails",
    role: "Layers-of-Railways/Railway",
    url: "https://github.com/Layers-of-Railways/Railway",
  },
  {
    name: "Mekanism",
    role: "mekanism/Mekanism",
    url: "https://github.com/mekanism/Mekanism",
  },
];

export const navLinks = [
  { label: "Mods", href: "#mods" },
  { label: "Loadout", href: "#loadout" },
  { label: "Wiring", href: "#wiring" },
  { label: "FAQ", href: "#faq" },
];

/** Payload embedded in the page for the loadout builder script. */
export function loadoutPayload() {
  return {
    order: loadoutOrder,
    base: baseStack,
    presets: presets.map((p) => ({ id: p.id, label: p.label, ids: p.ids })),
    mods: livePorts.map((p) => ({
      id: p.id as string,
      name: p.name,
      version: p.version ?? "",
      jar: p.jar ?? "",
      releaseUrl: p.releasesUrl ?? SITE.orgUrl,
      dependsOn: p.dependsOn as string[],
      needs: loadoutNeed(p),
    })),
  };
}
