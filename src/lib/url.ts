/**
 * Base-aware URL helpers. The site can be served from the domain root (the
 * default) or from a sub-path by setting BASE_PATH at build time, e.g.
 * `BASE_PATH=/www bun run build`.
 */
const rawBase = import.meta.env.BASE_URL || "/";
export const BASE = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

/** Resolve a public-folder asset (for example "logos/create.png") under the site base. */
export function asset(path: string): string {
  return `${BASE}${path.replace(/^\/+/, "")}`;
}

/**
 * Absolute URL for an asset, or null when no site URL is configured. Set
 * SITE_URL at build time (for example SITE_URL=https://example.org/) to emit
 * canonical, og:url and absolute og:image / twitter:image URLs.
 */
export function absoluteUrl(path = ""): string | null {
  const site = import.meta.env.SITE;
  if (!site) return null;
  return new URL(asset(path), site).href;
}
