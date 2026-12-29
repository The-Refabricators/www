/**
 * Tiny pixel-art toolkit: turns pixel maps and small procedural sprites into
 * crisp inline SVG rects. Everything stays on the integer grid so scenes can be
 * scaled without blurring.
 */

export type Palette = Record<string, string>;

export function rect(
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  attrs = "",
): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${attrs ? " " + attrs : ""}/>`;
}

/** Render an ASCII pixel map. Unknown characters are transparent. */
export function sprite(
  rows: string[],
  palette: Palette,
  ox = 0,
  oy = 0,
  attrs = "",
): string {
  let out = "";
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const fill = palette[row[x]];
      if (!fill) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < row.length && row[x + w] === row[x]) w++;
      out += rect(ox + x, oy + y, w, 1, fill, attrs);
      x += w;
    }
  }
  return out;
}

const COG_PALETTE: Palette = {
  O: "#201405",
  H: "#ffd76e",
  B: "#e8a33c",
  L: "#a5651b",
  D: "#7a4a12",
};

/**
 * Procedural pixel cogwheel. Charcoal outline, brass body shaded from the
 * top-left. Teeth are aligned to 8 directions so 45 degree step turns stay
 * pixel-perfect.
 */
export function cogRows(radius: number, teeth: number, hole: number): string[] {
  const size = radius * 2 + 1;
  const c = radius;
  const bodyR = radius - Math.max(2, Math.round(radius * 0.26));
  const grid: string[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => "."),
  );

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - c;
      const dy = y - c;
      const rr = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const tooth =
        rr > bodyR - 0.9 && rr <= radius && Math.cos(teeth * ang) > 0.05;
      const body = rr <= bodyR;
      if (!tooth && !body) continue;
      if (rr <= hole) {
        grid[y][x] = ".";
        continue;
      }
      if (rr <= hole + 1.35) {
        grid[y][x] = "D";
        continue;
      }
      const shade = dx * 0.72 + dy;
      if (shade < -radius * 0.42) grid[y][x] = "H";
      else if (shade > radius * 0.22) grid[y][x] = "L";
      else grid[y][x] = "B";
    }
  }

  // 1px dark outline around the silhouette (not inside the centre hole).
  const filled = grid.map((row) => row.map((ch) => ch !== "."));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (filled[y][x]) continue;
      const rr = Math.hypot(x - c, y - c);
      if (rr <= hole + 2.2) continue;
      let near = false;
      for (let oy = -1; oy <= 1 && !near; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          if (filled[y + oy]?.[x + ox]) {
            near = true;
            break;
          }
        }
      }
      if (near) grid[y][x] = "O";
    }
  }

  return grid.map((row) => row.join(""));
}

export function cog(
  cx: number,
  cy: number,
  radius: number,
  teeth: number,
  hole: number,
  attrs = "",
): string {
  const rows = cogRows(radius, teeth, hole);
  return sprite(rows, COG_PALETTE, cx - radius, cy - radius, attrs);
}

const WHEEL_PALETTE: Palette = {
  O: "#0a0f18",
  T: "#24344d",
  t: "#3d5478",
  R: "#9fb2c8",
  r: "#d5dfec",
  H: "#e8a33c",
  h: "#ffd76e",
};

/** Procedural spoked wheel for locomotives and rolling stock. */
export function wheelRows(radius: number): string[] {
  const size = radius * 2 + 1;
  const c = radius;
  const grid: string[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => "."),
  );
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - c;
      const dy = y - c;
      const rr = Math.hypot(dx, dy);
      if (rr > radius) continue;
      if (rr > radius - 1.6) {
        grid[y][x] = dx + dy < -radius * 0.3 ? "t" : "T";
      } else if (rr > radius - 3.2) {
        grid[y][x] = dx + dy < -radius * 0.2 ? "r" : "R";
      } else if (rr <= Math.max(1.6, radius * 0.28)) {
        grid[y][x] = dx + dy < 0 ? "h" : "H";
      } else if (Math.abs(dx) <= 0.9 || Math.abs(dy) <= 0.9) {
        grid[y][x] = "R";
      }
    }
  }
  // outline
  const filled = grid.map((row) => row.map((ch) => ch !== "."));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (filled[y][x]) continue;
      let near = false;
      for (let oy = -1; oy <= 1 && !near; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          if (filled[y + oy]?.[x + ox]) {
            near = true;
            break;
          }
        }
      }
      if (near) grid[y][x] = "O";
    }
  }
  return grid.map((row) => row.join(""));
}

export function wheel(
  cx: number,
  cy: number,
  radius: number,
  attrs = "",
): string {
  const rows = wheelRows(radius);
  return sprite(rows, WHEEL_PALETTE, cx - radius, cy - radius, attrs);
}

/** Generate a stepped diagonal stripe pattern for hazard tape / belt marks. */
export function hazardStripe(
  x: number,
  y: number,
  w: number,
  h: number,
  a: string,
  b: string,
  step = 8,
): string {
  let out = rect(x, y, w, h, a);
  for (let i = -h; i < w + h; i += step * 2) {
    // draw 45-degree stripe as stepped 2px columns clipped to the band
    for (let cx = 0; cx < h; cx++) {
      const sx = x + i + cx;
      const px = Math.max(x, sx);
      const px2 = Math.min(x + w, sx + Math.min(4, step - 1));
      if (px2 > px) out += rect(px, y + cx, px2 - px, 1, b);
    }
  }
  return out;
}
