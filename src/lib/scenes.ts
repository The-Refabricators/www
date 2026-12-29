import { cog, cogRows, rect, sprite, wheel } from "./pixel";

export interface Scene {
  viewBox: string;
  defs: string;
  body: string;
}

/* ------------------------------------------------------------------ */
/* Brand mark: brass cog with a lit Fabric-cyan core                   */
/* ------------------------------------------------------------------ */

const MARK_PALETTE: Record<string, string> = {
  O: "#1c1205",
  H: "#ffd76e",
  B: "#e8a33c",
  L: "#a5651b",
  D: "#5e390b",
};

export function brandMark(): Scene {
  const rows = cogRows(7, 8, 2);
  let body = sprite(rows, MARK_PALETTE, 0, 0);
  // lit core in the axle hole
  body += rect(6, 6, 3, 3, "#4fd6e6");
  body += rect(6, 6, 2, 1, "#d6fbff");
  body += rect(8, 8, 1, 1, "#1f8a9c");
  return { viewBox: "0 0 15 15", defs: "", body };
}

/* ------------------------------------------------------------------ */
/* Hero: cutaway machine bay, 300 x 210 pixel grid                     */
/* ------------------------------------------------------------------ */

export function heroBay(): Scene {
  const defs = `
  <pattern id="rfBayWall" width="36" height="24" patternUnits="userSpaceOnUse">
    <rect width="36" height="24" fill="#0b1220"/>
    <rect x="1" y="1" width="16" height="10" fill="#0e1729"/>
    <rect x="19" y="1" width="16" height="10" fill="#0c1424"/>
    <rect x="10" y="13" width="16" height="10" fill="#0d1525"/>
    <rect x="28" y="13" width="8" height="10" fill="#0e1729"/>
    <rect x="0" y="13" width="8" height="10" fill="#0c1424"/>
    <rect x="1" y="1" width="16" height="1" fill="#131f35" opacity=".65"/>
    <rect x="19" y="1" width="16" height="1" fill="#111b30" opacity=".65"/>
    <rect x="10" y="13" width="16" height="1" fill="#111c30" opacity=".65"/>
    <rect x="0" y="0" width="36" height="1" fill="#070c16"/>
    <rect x="0" y="12" width="36" height="1" fill="#070c16"/>
    <rect x="0" y="0" width="1" height="12" fill="#070c16"/>
    <rect x="18" y="0" width="1" height="12" fill="#070c16"/>
    <rect x="9" y="12" width="1" height="12" fill="#070c16"/>
    <rect x="27" y="12" width="1" height="12" fill="#070c16"/>
  </pattern>
  <pattern id="rfBayFloor" width="20" height="12" patternUnits="userSpaceOnUse">
    <rect width="20" height="12" fill="#131c2d"/>
    <rect x="1" y="1" width="18" height="1" fill="#1c2940"/>
    <rect x="1" y="1" width="1" height="10" fill="#1a263c"/>
    <rect x="0" y="11" width="20" height="1" fill="#0a101b"/>
    <rect x="19" y="0" width="1" height="12" fill="#0a101b"/>
  </pattern>
  <pattern id="rfBeltChevron" width="16" height="6" patternUnits="userSpaceOnUse">
    <rect x="2" y="0" width="2" height="1" fill="#9a7434"/>
    <rect x="4" y="1" width="2" height="1" fill="#9a7434"/>
    <rect x="6" y="2" width="2" height="1" fill="#9a7434"/>
    <rect x="8" y="3" width="2" height="1" fill="#9a7434"/>
    <rect x="6" y="4" width="2" height="1" fill="#9a7434"/>
    <rect x="4" y="5" width="2" height="1" fill="#9a7434"/>
  </pattern>
  <pattern id="rfHazard" width="12" height="6" patternUnits="userSpaceOnUse">
    <rect width="12" height="6" fill="#0a0f18"/>
    <rect x="0" y="0" width="6" height="1" fill="#c98a2e"/>
    <rect x="2" y="1" width="6" height="1" fill="#c98a2e"/>
    <rect x="4" y="2" width="6" height="1" fill="#c98a2e"/>
    <rect x="6" y="3" width="6" height="1" fill="#c98a2e"/>
    <rect x="8" y="4" width="4" height="1" fill="#c98a2e"/>
    <rect x="0" y="4" width="2" height="1" fill="#c98a2e"/>
    <rect x="10" y="5" width="2" height="1" fill="#c98a2e"/>
    <rect x="0" y="5" width="4" height="1" fill="#c98a2e"/>
  </pattern>
  <clipPath id="rfBeltClip"><rect x="8" y="164" width="204" height="6"/></clipPath>
  `;

  let s = "";

  /* ---------------- wall, floor, ceiling ---------------- */
  s += rect(0, 0, 300, 176, "url(#rfBayWall)");

  // sparse ore flecks in the deepslate wall
  const flecks: [number, number, string][] = [
    [14, 44, "#2f7f96"],
    [28, 64, "#8a6326"],
    [8, 118, "#2f7f96"],
    [56, 132, "#8a6326"],
    [92, 70, "#2f7f96"],
    [146, 42, "#2f7f96"],
    [200, 128, "#3f66b0"],
    [220, 150, "#3f66b0"],
    [284, 140, "#8a6326"],
    [30, 156, "#3f66b0"],
    [150, 146, "#2f7f96"],
    [206, 60, "#3a4f7a"],
  ];
  for (const [fx, fy, fc] of flecks) {
    s += rect(fx, fy, 2, 2, fc, 'opacity=".7"');
    s += rect(fx + 2, fy + 2, 1, 1, fc, 'opacity=".45"');
  }

  // floor
  s += rect(0, 176, 300, 34, "url(#rfBayFloor)");
  s += rect(0, 176, 300, 2, "#33486a");
  s += rect(0, 176, 300, 1, "#4d668c");
  s += rect(0, 178, 300, 1, "#0a101b");
  // reflections on the polished floor
  s += rect(116, 181, 4, 10, "#4fd6e6", 'opacity=".22"');
  s += rect(112, 182, 2, 6, "#4fd6e6", 'opacity=".14"');
  s += rect(172, 181, 4, 8, "#4fd6e6", 'opacity=".2"');
  s += rect(246, 181, 20, 3, "#c9423c", 'opacity=".24"');
  s += rect(252, 184, 10, 2, "#c9423c", 'opacity=".14"');
  s += rect(78, 181, 8, 5, "#e8a33c", 'opacity=".22"');
  // hazard strip
  s += rect(0, 199, 300, 1, "#05080e");
  s += rect(0, 200, 300, 8, "url(#rfHazard)");
  s += rect(0, 208, 300, 2, "#060a11");

  // ceiling beam
  s += rect(0, 0, 300, 8, "#1a2840");
  s += rect(0, 0, 300, 1, "#3c5478");
  s += rect(0, 1, 300, 1, "#2a3d5c");
  s += rect(0, 7, 300, 1, "#0a101b");
  for (let x = 10; x < 300; x += 24) s += rect(x, 3, 2, 2, "#0e1728");

  // conduit
  s += rect(0, 10, 300, 6, "#2b3d5a");
  s += rect(0, 10, 300, 1, "#5b769c");
  s += rect(0, 15, 300, 1, "#0c1322");
  for (const x of [40, 146, 222, 286]) {
    s += rect(x, 9, 4, 8, "#3f5678");
    s += rect(x, 9, 1, 8, "#8ea9cc");
    s += rect(x + 3, 9, 1, 8, "#16243a");
  }

  /* ---------------- lamps and hard pixel light cones ---------------- */
  // warm lamp over Create / CCA
  s += rect(105, 16, 2, 6, "#3f5678");
  s += rect(101, 22, 10, 2, "#5b769c");
  s += rect(100, 24, 12, 2, "#33486a");
  s += rect(102, 26, 8, 2, "#1b2a42");
  s += rect(104, 28, 4, 2, "#ffe6a3");
  s += rect(103, 29, 6, 1, "#ffd166");
  for (let i = 0; i < 12; i++) {
    const y = 30 + i * 11;
    const half = 10 + i * 5;
    s += rect(106 - half, y, half * 2, 11, "#ffd98a", 'opacity=".028"');
    s += rect(
      106 - half + 6,
      y,
      (half - 6) * 2,
      11,
      "#ffd98a",
      'opacity=".05"',
    );
  }
  // cool lamp over the laser
  s += rect(172, 16, 2, 6, "#3f5678");
  s += rect(167, 22, 12, 2, "#5b769c");
  s += rect(166, 24, 14, 2, "#33486a");
  s += rect(168, 26, 10, 2, "#1b2a42");
  s += rect(171, 28, 4, 2, "#c8f7ff");
  s += rect(170, 29, 6, 1, "#8fe6ff");
  for (let i = 0; i < 4; i++) {
    const y = 30 + i * 8;
    const half = 9 + i * 4;
    s += rect(173 - half, y, half * 2, 8, "#7fe4ff", 'opacity=".035"');
    s += rect(173 - half + 5, y, (half - 5) * 2, 8, "#7fe4ff", 'opacity=".06"');
  }

  /* ---------------- Mekanism energy core module ---------------- */
  // soft teal glow on the wall behind the unit
  s += rect(218, 20, 84, 92, "#3fe0a0", 'opacity=".04"');
  s += rect(226, 30, 68, 70, "#3fe0a0", 'opacity=".035"');
  // ceiling cable into the unit
  s += rect(257, 16, 6, 8, "#132436");
  s += rect(258, 16, 2, 8, "#2f8f74");
  s += rect(259, 16, 1, 8, "#7df0c6");
  s += rect(261, 16, 1, 8, "#0a141f");
  s += rect(254, 21, 12, 3, "#3a5278");
  s += rect(254, 21, 12, 1, "#8ea9cc");
  // blue steel casing with gold corner brackets
  s += rect(224, 24, 72, 82, "#05080e");
  s += rect(225, 25, 70, 80, "#243c5c");
  s += rect(225, 25, 70, 2, "#3f618f");
  s += rect(225, 25, 2, 80, "#355380");
  s += rect(225, 103, 70, 2, "#12233a");
  s += rect(293, 25, 2, 80, "#12233a");
  for (const [bx, by, hx, hy] of [
    [225, 25, 1, 1],
    [284, 25, -1, 1],
    [225, 102, 1, -1],
    [284, 102, -1, -1],
  ] as [number, number, number, number][]) {
    const x0 = Math.min(bx, bx + hx * 11);
    const y0 = Math.min(by, by + hy * 3);
    s += rect(x0, y0, 11, 3, "#e8c35a");
    const vx = Math.min(bx, bx + hx * 3);
    const vy = Math.min(by, by + hy * 11);
    s += rect(vx, vy, 3, 11, "#e8c35a");
    s += rect(x0, Math.min(by, by + hy), 9, 1, "#fff0b0");
    s += rect(Math.min(bx, bx + hx), vy, 1, 9, "#fff0b0");
    s += rect(x0 + 7, Math.max(y0, y0 + hy * 2), 4, 1, "#8a6424");
    s += rect(Math.max(vx, vx + hx * 2), vy + 7, 1, 4, "#8a6424");
  }

  // inner chamber + glow
  s += rect(232, 31, 56, 58, "#081520");
  s += rect(232, 31, 56, 2, "#050d15");
  s += rect(232, 31, 1, 58, "#050d15");
  s += rect(288, 32, 1, 57, "#12283a");
  s += rect(244, 36, 32, 48, "#0a2430");
  s += rect(250, 42, 20, 34, "#0d2a35");

  // side energy conduits
  for (const cx of [235, 277]) {
    s += rect(cx - 1, 36, 10, 3, "#3a5278");
    s += rect(cx - 1, 36, 10, 1, "#8ea9cc");
    s += rect(cx - 1, 81, 10, 3, "#3a5278");
    s += rect(cx - 1, 81, 10, 1, "#8ea9cc");
    s += rect(cx, 39, 8, 42, "#102436");
    s += rect(cx, 39, 1, 42, "#1c3a55");
    s += rect(cx + 7, 39, 1, 42, "#0a1624");
    const lineX = cx === 235 ? 237 : 280;
    s += rect(lineX, 40, 3, 40, "#0f3a33");
    s += rect(lineX, 40, 1, 40, "#1f8a6c");
    for (const y of [42, 49, 56, 63, 70, 77]) {
      s += rect(lineX, y, 3, 2, "#3fe0a0");
      s += rect(lineX, y, 1, 1, "#c9ffe6");
    }
  }

  // octagonal atom chamber
  s += rect(250, 44, 20, 1, "#1e4258");
  s += rect(248, 45, 24, 1, "#1e4258");
  s += rect(246, 46, 28, 27, "#12293a");
  s += rect(248, 73, 24, 1, "#0c1c2b");
  s += rect(250, 74, 20, 1, "#0a1826");
  s += rect(246, 46, 1, 27, "#1e4258");
  s += rect(247, 45, 1, 1, "#2b5670");
  s += rect(273, 46, 1, 27, "#0a1826");

  // atom orbit rings
  const ring = (
    rx: number,
    ry: number,
    color: string,
    skip: number,
    phase = 0,
  ) => {
    let out = "";
    const n = 48;
    for (let i = 0; i < n; i++) {
      if (i % skip === phase) continue;
      const t = (i / n) * Math.PI * 2;
      const x = Math.round(260 + rx * Math.cos(t));
      const y = Math.round(59 + ry * Math.sin(t));
      out += rect(x, y, 1, 1, color);
    }
    return out;
  };
  s += ring(16, 8, "#2fbf95", 3, 0);
  s += ring(8, 14, "#7fd8ff", 3, 1);

  // glowing core cube
  s += rect(246, 45, 28, 28, "#1f8a6c", 'opacity=".25"');
  s += rect(249, 48, 22, 22, "#3fe0a0", 'opacity=".22"');
  s += rect(251, 50, 18, 18, "#0f5c46");
  s += `<g class="rf-core-pulse">`;
  s += rect(252, 51, 16, 16, "#2fd494");
  s += rect(254, 53, 12, 12, "#7df0c6");
  s += rect(256, 55, 8, 8, "#c9ffe6");
  s += rect(258, 57, 4, 4, "#ffffff");
  s += `</g>`;
  s += rect(266, 63, 2, 2, "#1f9a75");
  s += rect(252, 65, 2, 2, "#1f9a75");

  // gold clamp arms
  s += rect(256, 38, 8, 6, "#e8c35a");
  s += rect(256, 38, 8, 1, "#fff0b0");
  s += rect(256, 43, 8, 1, "#8a6424");
  s += rect(256, 74, 8, 6, "#e8c35a");
  s += rect(256, 74, 8, 1, "#fff0b0");
  s += rect(256, 79, 8, 1, "#8a6424");
  s += rect(242, 55, 5, 8, "#e8c35a");
  s += rect(242, 55, 5, 1, "#fff0b0");
  s += rect(246, 56, 1, 7, "#8a6424");
  s += rect(273, 55, 5, 8, "#e8c35a");
  s += rect(273, 55, 5, 1, "#fff0b0");
  s += rect(273, 56, 1, 7, "#8a6424");

  // electrons and sparks
  s += `<g class="rf-core-dot rf-core-dot--a">${rect(275, 57, 2, 2, "#7fd8ff")}${rect(243, 63, 2, 2, "#7fd8ff")}</g>`;
  s += `<g class="rf-core-dot rf-core-dot--b">${rect(259, 44, 2, 2, "#c9ffe6")}${rect(262, 72, 2, 2, "#c9ffe6")}</g>`;
  s += `<g class="rf-spark rf-spark--6">${rect(247, 48, 2, 2, "#c9ffe6")}</g>`;
  s += `<g class="rf-spark rf-spark--7">${rect(271, 46, 2, 2, "#7fd8ff")}</g>`;
  s += `<g class="rf-spark rf-spark--8">${rect(248, 70, 2, 2, "#fff0b0")}</g>`;
  s += `<g class="rf-spark rf-spark--9">${rect(270, 69, 2, 2, "#c9ffe6")}</g>`;

  // label plate
  s += rect(236, 91, 48, 12, "#0b1522");
  s += rect(236, 91, 48, 1, "#1f3a57");
  s += rect(236, 91, 1, 12, "#1f3a57");
  s += rect(283, 92, 1, 11, "#050b12");
  s += rect(239, 96, 2, 2, "#3fe0a0");
  s += rect(239, 96, 1, 1, "#c9ffe6");
  s += rect(279, 96, 2, 2, "#7fd8ff");
  s += `<text x="260" y="99.5" text-anchor="middle" font-family="Silkscreen, monospace" font-size="5.5" fill="#b8ffe4">MEKANISM</text>`;

  // wall vent
  s += rect(198, 33, 20, 18, "#0a101b");
  s += rect(198, 33, 20, 1, "#1c2b45");
  for (let i = 0; i < 4; i++) {
    s += rect(200, 36 + i * 3, 16, 2, "#1b2a42");
    s += rect(200, 36 + i * 3, 16, 1, "#33486a");
  }

  /* ---------------- Station 1: Create (kinetics + press) ---------------- */
  // support column and mount plate
  s += rect(34, 16, 4, 66, "#24344d");
  s += rect(34, 16, 1, 66, "#46608a");
  s += rect(37, 16, 1, 66, "#111a2b");
  s += rect(30, 80, 12, 5, "#3f5678");
  s += rect(30, 80, 12, 1, "#8ea9cc");
  s += rect(28, 88, 26, 26, "#15233a");
  s += rect(28, 88, 26, 1, "#2b4062");
  s += rect(28, 88, 1, 26, "#2b4062");
  s += rect(51, 90, 2, 22, "#0c1424");
  // big cog (rotates), hub stays put
  s += `<g class="rf-cog rf-cog--big">${cog(36, 100, 16, 8, 4)}</g>`;
  s += rect(34, 98, 4, 4, "#3f5678");
  s += rect(34, 98, 4, 1, "#9fb2c8");
  s += rect(34, 98, 1, 4, "#7f9bc2");
  s += rect(36, 100, 2, 2, "#16243a");
  // meshing small cog (turns the other way)
  s += `<g class="rf-cog rf-cog--small">${cog(58, 108, 10, 8, 2)}</g>`;
  s += rect(57, 107, 3, 3, "#3f5678");
  s += rect(57, 107, 3, 1, "#9fb2c8");
  s += rect(58, 108, 1, 1, "#16243a");

  // steam vent pipe above the press
  s += rect(78, 58, 10, 2, "#5b769c");
  s += rect(78, 58, 10, 1, "#9fb2c8");
  s += rect(80, 60, 6, 16, "#b9662f");
  s += rect(80, 60, 2, 16, "#e89a5a");
  s += rect(84, 60, 2, 16, "#7a3c18");
  s += rect(78, 62, 10, 3, "#e89a5a");
  s += rect(78, 65, 10, 1, "#7a3c18");

  // press frame
  for (const px of [70, 88]) {
    s += rect(px, 82, 4, 94, "#e8a33c");
    s += rect(px, 82, 1, 94, "#ffd76e");
    s += rect(px + 2, 82, 1, 94, "#9a5f14");
    s += rect(px + 3, 82, 1, 94, "#6b3f0e");
    for (const by of [96, 132, 158]) s += rect(px, by, 4, 2, "#7a4a12");
  }
  s += rect(66, 76, 28, 10, "#e8a33c");
  s += rect(66, 76, 28, 2, "#ffd76e");
  s += rect(66, 84, 28, 2, "#9a5f14");
  s += rect(66, 76, 1, 10, "#ffd76e");
  s += rect(93, 76, 1, 10, "#7a4a12");
  s += rect(68, 79, 2, 2, "#5e390b");
  s += rect(90, 79, 2, 2, "#5e390b");
  s += rect(76, 70, 8, 6, "#3f5678");
  s += rect(76, 70, 8, 1, "#8ea9cc");
  s += rect(82, 71, 2, 5, "#16243a");
  s += rect(79, 72, 2, 2, "#16243a");

  // moving press assembly
  s += `<g class="rf-press">`;
  s += rect(78, 86, 6, 50, "#3f5678");
  s += rect(78, 86, 2, 50, "#8ea9cc");
  s += rect(83, 86, 1, 50, "#16243a");
  for (const py of [94, 108, 122]) s += rect(80, py, 2, 2, "#16243a");
  s += rect(68, 136, 24, 10, "#e8a33c");
  s += rect(68, 136, 24, 2, "#ffd76e");
  s += rect(68, 144, 24, 2, "#9a5f14");
  s += rect(68, 136, 1, 10, "#ffd76e");
  s += rect(91, 136, 1, 10, "#7a4a12");
  s += rect(76, 139, 8, 4, "#5e390b");
  s += rect(72, 146, 16, 3, "#33486a");
  s += rect(72, 146, 16, 1, "#8ea9cc");
  s += rect(74, 149, 2, 1, "#16243a");
  s += rect(79, 149, 4, 1, "#16243a");
  s += rect(85, 149, 2, 1, "#16243a");
  s += `</g>`;

  /* ---------------- Station 2: Create Crafts & Additions (FE coil) ---------------- */
  s += rect(104, 96, 24, 24, "#4fd6e6", 'opacity=".06"');
  s += rect(108, 100, 16, 16, "#4fd6e6", 'opacity=".08"');
  // pedestal
  s += rect(98, 172, 38, 4, "#16243a");
  s += rect(98, 172, 38, 1, "#46608a");
  s += rect(100, 148, 34, 24, "#1d2c46");
  s += rect(100, 148, 34, 1, "#46608a");
  s += rect(100, 148, 1, 24, "#33486a");
  s += rect(133, 148, 1, 24, "#0d1626");
  s += rect(100, 171, 34, 1, "#0b111d");
  s += rect(98, 144, 38, 4, "#3f5678");
  s += rect(98, 144, 38, 1, "#8ea9cc");
  s += rect(98, 147, 38, 1, "#16243a");
  // charge window
  s += rect(105, 152, 24, 16, "#07101d");
  s += rect(105, 152, 24, 1, "#2b4062");
  s += rect(105, 152, 1, 16, "#16243a");
  const bars: [number, number, string][] = [
    [161, 5, "#4fd6e6"],
    [157, 9, "#ffd23f"],
    [159, 7, "#4fd6e6"],
    [162, 4, "#2b9fb4"],
  ];
  bars.forEach(([top, , color], i) => {
    const bx = 107 + i * 5;
    s += rect(bx, top, 4, 167 - top, color);
    s += rect(bx, top, 4, 1, "#e6fdff", 'opacity=".7"');
  });
  s += rect(105, 167, 24, 1, "#16243a");
  // coil column
  s += rect(106, 138, 26, 6, "#16243a");
  s += rect(106, 138, 26, 1, "#46608a");
  s += rect(113, 110, 8, 30, "#141c2c");
  s += rect(113, 110, 2, 30, "#2b3d5a");
  for (const y of [112, 117, 122, 127, 132]) {
    s += rect(107, y, 20, 3, "#b9662f");
    s += rect(107, y, 20, 1, "#e89a5a");
    s += rect(107, y + 2, 20, 1, "#7a3c18");
    s += rect(125, y + 1, 2, 2, "#5e2c10");
    s += rect(114, y + 3, 7, 2, "#1f8a9c");
    s += rect(116, y + 3, 3, 2, "#8fe6ff");
  }
  s += rect(108, 106, 18, 4, "#3f5678");
  s += rect(108, 106, 18, 1, "#8ea9cc");
  s += rect(108, 109, 18, 1, "#16243a");
  // orb
  s += rect(113, 99, 8, 1, "#4fd6e6");
  s += rect(111, 100, 12, 5, "#4fd6e6");
  s += rect(113, 105, 8, 1, "#4fd6e6");
  s += rect(113, 100, 5, 2, "#d6fbff");
  s += rect(115, 102, 4, 2, "#8fe6ff");
  s += rect(112, 104, 7, 1, "#1f8a9c");
  // side terminal post
  s += rect(136, 122, 4, 54, "#33486a");
  s += rect(136, 122, 1, 54, "#8ea9cc");
  s += rect(139, 122, 1, 54, "#16243a");
  s += rect(135, 118, 6, 4, "#ffd23f");
  s += rect(135, 118, 6, 1, "#fff2a8");
  s += rect(135, 121, 6, 1, "#b98f1e");
  s += rect(136, 148, 4, 2, "#16243a");
  s += rect(136, 158, 4, 2, "#16243a");

  /* ---------------- Station 3: Industrial Foregoing (laser drill) ---------------- */
  // hangers
  for (const hx of [157, 189]) {
    s += rect(hx, 16, 3, 44, "#33486a");
    s += rect(hx, 16, 1, 44, "#5b769c");
    s += rect(hx + 2, 16, 1, 44, "#16243a");
    s += rect(hx, 24, 3, 2, "#16243a");
    s += rect(hx, 50, 3, 2, "#16243a");
  }
  // housing
  s += rect(149, 60, 50, 40, "#0a1424");
  s += rect(151, 62, 8, 36, "#efe2c0");
  s += rect(151, 62, 8, 1, "#fff6dc");
  s += rect(158, 63, 1, 35, "#b8a67c");
  s += rect(151, 96, 8, 2, "#b8a67c");
  s += rect(189, 62, 8, 36, "#efe2c0");
  s += rect(189, 62, 8, 1, "#fff6dc");
  s += rect(189, 63, 1, 35, "#b8a67c");
  s += rect(189, 96, 8, 2, "#b8a67c");
  s += rect(151, 62, 46, 4, "#2b4a80");
  s += rect(151, 62, 46, 1, "#5d86c9");
  s += rect(151, 95, 46, 3, "#16243a");
  s += rect(151, 95, 46, 1, "#2b4a80");
  s += rect(159, 66, 30, 29, "#14233d");
  s += rect(159, 66, 30, 2, "#4f8fe8");
  s += rect(159, 66, 30, 1, "#8fc0ff");
  // screen
  s += rect(163, 70, 18, 12, "#071322");
  s += rect(163, 70, 18, 1, "#2b4a80");
  s += rect(163, 70, 1, 12, "#2b4a80");
  s += rect(165, 77, 2, 4, "#4fd6e6");
  s += rect(169, 74, 2, 7, "#8fc0ff");
  s += rect(173, 76, 2, 5, "#efe2c0");
  s += rect(177, 72, 2, 9, "#4fd6e6");
  s += rect(177, 72, 2, 1, "#d6fbff");
  // indicator lights
  s += rect(163, 86, 4, 4, "#4fd6e6");
  s += rect(163, 86, 4, 1, "#d6fbff");
  s += rect(171, 86, 4, 4, "#efe2c0");
  s += rect(171, 86, 4, 1, "#fff6dc");
  s += rect(179, 86, 4, 4, "#4f8fe8");
  s += rect(179, 86, 4, 1, "#b9d6ff");
  // bolts
  for (const [bx, by] of [
    [151, 63],
    [195, 63],
    [151, 93],
    [195, 93],
  ]) {
    s += rect(bx, by, 2, 2, "#8a7a55");
  }
  // nozzle
  s += rect(166, 100, 16, 8, "#33486a");
  s += rect(166, 100, 16, 1, "#8ea9cc");
  s += rect(166, 100, 1, 8, "#5b769c");
  s += rect(181, 100, 1, 8, "#16243a");
  s += rect(168, 104, 12, 3, "#b9662f");
  s += rect(168, 104, 12, 1, "#e89a5a");
  s += rect(168, 106, 12, 1, "#7a3c18");

  /* ---------------- conveyor ---------------- */
  s += rect(6, 162, 208, 2, "#3f5678");
  s += rect(6, 162, 208, 1, "#8ea9cc");
  s += rect(6, 164, 208, 6, "#1a2436");
  s += rect(6, 170, 208, 1, "#46608a");
  s += rect(6, 171, 208, 4, "#24344d");
  s += rect(6, 175, 208, 1, "#101a2b");
  s += `<g clip-path="url(#rfBeltClip)"><g class="rf-belt-move">${rect(-16, 164, 240, 6, "url(#rfBeltChevron)")}</g></g>`;
  for (let x = 16; x < 206; x += 24) {
    s += rect(x, 171, 4, 4, "#3f5678");
    s += rect(x, 171, 4, 1, "#7f9bc2");
    s += rect(x + 1, 173, 2, 2, "#0f1829");
  }
  s += rect(4, 160, 6, 16, "#33486a");
  s += rect(4, 160, 1, 16, "#8ea9cc");
  s += rect(8, 160, 1, 16, "#16243a");
  s += rect(210, 160, 6, 16, "#33486a");
  s += rect(210, 160, 1, 16, "#8ea9cc");
  s += rect(214, 160, 1, 16, "#16243a");
  s += rect(4, 161, 6, 12, "#16243a", 'opacity=".35"');

  /* ---------------- items riding the belt ---------------- */
  // brass casing under the press
  s += rect(71, 149, 18, 13, "#2a1a06");
  s += rect(72, 150, 16, 12, "#e8a33c");
  s += rect(72, 150, 16, 2, "#ffd76e");
  s += rect(72, 150, 1, 12, "#ffd76e", 'opacity=".7"');
  s += rect(87, 152, 1, 10, "#7a4a12");
  s += rect(72, 159, 16, 3, "#9a5f14");
  s += rect(77, 153, 6, 4, "#5e390b");
  s += rect(78, 154, 2, 1, "#ffd76e");
  // battery under the coil
  s += rect(107, 145, 3, 3, "#0a0f18");
  s += rect(108, 146, 2, 2, "#c9d4e3");
  s += rect(119, 145, 3, 3, "#0a0f18");
  s += rect(120, 146, 2, 2, "#c9d4e3");
  s += rect(108, 147, 16, 3, "#3f5678");
  s += rect(108, 147, 16, 1, "#8ea9cc");
  s += rect(105, 149, 22, 14, "#0a0f18");
  s += rect(106, 150, 20, 12, "#c9d4e3");
  s += rect(106, 150, 20, 2, "#f4f7fc");
  s += rect(106, 160, 20, 2, "#8ea9cc");
  s += rect(108, 153, 4, 6, "#4fd6e6");
  s += rect(113, 153, 4, 6, "#4fd6e6");
  s += rect(118, 153, 4, 6, "#ffd23f");
  s += rect(108, 153, 4, 1, "#d6fbff");
  s += rect(113, 153, 4, 1, "#d6fbff");
  s += rect(118, 153, 4, 1, "#fff2a8");
  s += rect(123, 152, 2, 8, "#8ea9cc");
  // ore block under the laser
  s += rect(163, 146, 22, 16, "#0a0f18");
  s += rect(164, 147, 20, 14, "#3a4a63");
  s += rect(164, 147, 20, 2, "#60789b");
  s += rect(164, 147, 2, 14, "#4d6285");
  s += rect(164, 159, 20, 2, "#243149");
  s += rect(182, 147, 2, 14, "#243149");
  s += rect(167, 150, 4, 3, "#6aa5f2");
  s += rect(167, 150, 2, 1, "#b9d6ff");
  s += rect(175, 151, 4, 3, "#efe2c0");
  s += rect(175, 151, 2, 1, "#fff6dc");
  s += rect(171, 155, 3, 3, "#4fd6e6");
  s += rect(178, 156, 4, 3, "#6aa5f2");
  s += rect(168, 158, 2, 2, "#b9d6ff");

  /* ---------------- Station 4: Steam 'n' Rails (semaphore + locomotive) ---------------- */
  // semaphore post
  s += rect(212, 170, 12, 6, "#1b2a42");
  s += rect(212, 170, 12, 1, "#46608a");
  s += rect(216, 100, 4, 72, "#7b8ea8");
  s += rect(216, 100, 1, 72, "#c9d4e3");
  s += rect(219, 100, 1, 72, "#3f5372");
  s += rect(215, 97, 6, 3, "#c9423c");
  s += rect(215, 97, 6, 1, "#f07064");
  // lamp housing
  s += rect(213, 118, 10, 10, "#16243a");
  s += rect(213, 118, 10, 1, "#46608a");
  s += rect(213, 127, 10, 1, "#0a0f18");
  s += `<g class="rf-lamp-green">${rect(216, 121, 4, 4, "#5ee06a")}${rect(216, 121, 2, 1, "#d6ffd9")}</g>`;
  s += `<g class="rf-lamp-red">${rect(216, 121, 4, 4, "#f0604d")}${rect(216, 121, 2, 1, "#ffd0c8")}</g>`;
  // semaphore arm, two stepped positions
  s += `<g class="rf-sem-a">${rect(199, 107, 2, 8, "#33486a")}${rect(200, 108, 18, 6, "#c9423c")}${rect(200, 108, 18, 2, "#f07064")}${rect(200, 112, 18, 2, "#7c2226")}${rect(205, 110, 4, 2, "#efe2c0")}${rect(216, 108, 4, 6, "#33486a")}${rect(216, 108, 4, 1, "#8ea9cc")}</g>`;
  s += `<g class="rf-sem-b">${rect(215, 86, 8, 2, "#33486a")}${rect(215, 86, 8, 1, "#8ea9cc")}${rect(216, 88, 6, 22, "#c9423c")}${rect(216, 88, 2, 22, "#f07064")}${rect(220, 88, 2, 22, "#7c2226")}${rect(218, 94, 2, 4, "#efe2c0")}${rect(216, 106, 4, 4, "#33486a")}</g>`;

  // rails
  s += rect(224, 171, 74, 5, "#1b2638");
  s += rect(224, 171, 74, 1, "#33486a");
  for (let x = 226; x < 296; x += 10) {
    s += rect(x, 173, 6, 3, "#5b4636");
    s += rect(x, 173, 6, 1, "#7a614b");
  }
  s += rect(224, 170, 74, 2, "#9fb2c8");
  s += rect(224, 170, 74, 1, "#d5dfec");
  s += rect(224, 172, 74, 2, "#566b85");
  s += rect(224, 174, 74, 2, "#0b111d");

  // cowcatcher
  s += rect(224, 166, 4, 4, "#33486a");
  s += rect(224, 166, 4, 1, "#8ea9cc");
  s += rect(228, 162, 4, 8, "#3f5678");
  s += rect(228, 162, 4, 1, "#8ea9cc");
  s += rect(232, 160, 4, 10, "#46608a");
  s += rect(232, 160, 1, 10, "#8ea9cc");

  // boiler
  s += rect(236, 139, 44, 22, "#2a0a0c");
  s += rect(237, 140, 42, 20, "#c9423c");
  s += rect(237, 140, 42, 3, "#e8655a");
  s += rect(237, 140, 42, 1, "#ff9286");
  s += rect(237, 156, 42, 4, "#8a2a2c");
  s += rect(237, 159, 42, 1, "#5e1a1e");
  s += rect(235, 140, 3, 20, "#566b85");
  s += rect(235, 140, 1, 20, "#9fb2c8");
  // bands
  for (const bx of [249, 263]) {
    s += rect(bx, 140, 4, 20, "#9fb2c8");
    s += rect(bx, 140, 1, 20, "#d5dfec");
    s += rect(bx + 3, 140, 1, 20, "#566b85");
    s += rect(bx, 140, 4, 1, "#566b85", 'opacity=".4"');
  }
  // headlamp
  s += rect(236, 145, 4, 5, "#16243a");
  s += rect(237, 146, 3, 3, "#ffe6a3");
  s += rect(237, 146, 2, 1, "#fff8d6");
  // chimney
  s += rect(243, 135, 8, 6, "#7c2226");
  s += rect(243, 135, 2, 6, "#c9423c");
  s += rect(244, 129, 6, 7, "#8a2a2c");
  s += rect(244, 129, 2, 7, "#c9423c");
  s += rect(249, 129, 1, 7, "#5e1a1e");
  s += rect(240, 124, 14, 6, "#c9423c");
  s += rect(240, 124, 14, 2, "#f07064");
  s += rect(240, 124, 14, 1, "#ff9286");
  s += rect(240, 128, 14, 2, "#7c2226");
  s += rect(242, 124, 10, 2, "#2a0a0c");
  // cab
  s += rect(274, 121, 22, 5, "#33486a");
  s += rect(274, 121, 22, 1, "#8ea9cc");
  s += rect(274, 125, 22, 1, "#16243a");
  s += rect(275, 126, 20, 36, "#2a0a0c");
  s += rect(276, 127, 18, 34, "#c9423c");
  s += rect(276, 127, 18, 2, "#e8655a");
  s += rect(276, 158, 18, 3, "#7c2226");
  s += rect(280, 130, 10, 15, "#9fb2c8");
  s += rect(280, 130, 10, 1, "#d5dfec");
  s += rect(281, 131, 8, 12, "#8fe6ff");
  s += rect(282, 132, 3, 4, "#d6fbff");
  s += rect(281, 141, 8, 2, "#4fb6cc");
  s += rect(284, 132, 1, 10, "#566b85");
  s += rect(280, 148, 10, 6, "#efe2c0");
  s += rect(280, 148, 10, 1, "#fff6dc");
  s += rect(280, 153, 10, 1, "#b8a67c");
  s += rect(284, 150, 2, 3, "#451317");
  s += rect(283, 150, 1, 1, "#451317");
  s += rect(283, 152, 4, 1, "#451317");

  // wheels and coupling rod
  s += wheel(246, 164, 7);
  s += wheel(262, 164, 7);
  s += wheel(284, 166, 5);
  s += rect(246, 163, 17, 2, "#d5dfec");
  s += rect(246, 164, 17, 1, "#566b85");
  s += rect(245, 162, 2, 3, "#ffd76e");
  s += rect(261, 162, 2, 3, "#ffd76e");

  /* ---------------- animated overlays ---------------- */
  // press sparks
  s += `<g class="rf-sparks">`;
  s += `<g class="rf-spark rf-spark--1">${rect(67, 147, 2, 2, "#ffd76e")}${rect(65, 144, 1, 1, "#fff2a8")}</g>`;
  s += `<g class="rf-spark rf-spark--2">${rect(91, 146, 2, 2, "#fff2a8")}${rect(93, 143, 1, 1, "#ffd76e")}</g>`;
  s += `<g class="rf-spark rf-spark--3">${rect(74, 142, 2, 2, "#ffd76e")}${rect(72, 139, 1, 1, "#fff2a8")}</g>`;
  s += `<g class="rf-spark rf-spark--4">${rect(87, 140, 2, 2, "#e8a33c")}${rect(89, 137, 1, 1, "#ffd76e")}</g>`;
  s += `</g>`;
  // coil lightning, two alternating frames
  const boltA = [
    [124, 101, 3, 2],
    [127, 102, 2, 2],
    [128, 104, 2, 2],
    [129, 106, 3, 2],
    [132, 107, 2, 2],
    [132, 109, 2, 2],
    [134, 110, 3, 2],
    [135, 112, 2, 2],
    [136, 114, 2, 2],
    [136, 116, 2, 3],
    // upper crackle
    [113, 97, 2, 2],
    [115, 95, 2, 2],
    [117, 94, 2, 1],
    [110, 97, 2, 1],
    [107, 95, 1, 2],
    [105, 94, 1, 1],
  ];
  const boltB = [
    [124, 104, 3, 2],
    [127, 105, 2, 2],
    [128, 107, 3, 2],
    [131, 108, 2, 2],
    [133, 109, 2, 2],
    [134, 111, 2, 2],
    [136, 113, 2, 2],
    [137, 115, 2, 4],
    // crackle
    [114, 98, 2, 1],
    [116, 96, 1, 1],
    [112, 96, 1, 1],
    [122, 98, 2, 1],
  ];
  const bolt = (rects: number[][], cls: string) =>
    `<g class="rf-bolt ${cls}">` +
    rects.map(([x, y, w, h]) => rect(x, y, w, h, "#ffd23f")).join("") +
    `</g>`;
  s += bolt(boltA, "rf-bolt--a");
  s += bolt(boltB, "rf-bolt--b");
  s += `<g class="rf-spark rf-spark--5">${rect(121, 96, 2, 2, "#fff2a8")}</g>`;
  s += `<g class="rf-spark rf-spark--6">${rect(140, 114, 2, 2, "#fff2a8")}</g>`;

  // laser beam
  s += `<g class="rf-beam">`;
  s += rect(167, 110, 14, 40, "#4fd6e6", 'opacity=".2"');
  s += rect(170, 110, 8, 40, "#4fd6e6", 'opacity=".42"');
  s += rect(173, 110, 2, 40, "#e6fdff");
  s += rect(166, 111, 16, 2, "#d6fbff", 'opacity=".85"');
  s += rect(172, 108, 4, 5, "#e6fdff");
  s += rect(169, 146, 12, 2, "#9ff6ff", 'opacity=".85"');
  s += `</g>`;
  // laser sparks
  s += `<g class="rf-spark rf-spark--7">${rect(162, 142, 2, 2, "#b8f6ff")}${rect(159, 138, 1, 1, "#efe2c0")}</g>`;
  s += `<g class="rf-spark rf-spark--8">${rect(186, 140, 2, 2, "#efe2c0")}${rect(189, 136, 1, 1, "#b8f6ff")}</g>`;
  s += `<g class="rf-spark rf-spark--9">${rect(168, 136, 2, 2, "#8fc0ff")}${rect(166, 132, 1, 1, "#d6fbff")}</g>`;

  // steam clouds from press vent and chimney
  const CLOUD_ROWS = [
    "...HHH...",
    "..HHHHH..",
    ".LHHHHHD.",
    "LHHHHHHDD",
    ".LLHHHDD.",
    "....DD...",
  ];
  const CLOUD_PALETTE: Record<string, string> = {
    H: "#e3ebf5",
    L: "#b9c7dc",
    D: "#8597b0",
  };
  const cloudSvg = (ox: number, oy: number) =>
    sprite(CLOUD_ROWS, CLOUD_PALETTE, ox, oy);

  s += `<g class="rf-steam rf-steam--1">${cloudSvg(78, 47)}</g>`;
  s += `<g class="rf-steam rf-steam--2">${cloudSvg(78, 47)}</g>`;
  s += `<g class="rf-steam rf-steam--3">${cloudSvg(78, 47)}</g>`;
  s += `<g class="rf-steam rf-steam--4">${cloudSvg(240, 116)}</g>`;
  s += `<g class="rf-steam rf-steam--5">${cloudSvg(240, 116)}</g>`;
  s += `<g class="rf-steam rf-steam--6">${cloudSvg(240, 116)}</g>`;

  return { viewBox: "0 0 300 210", defs, body: s };
}

/* ------------------------------------------------------------------ */
/* Card scenes — smaller original vignettes in the same pixel language  */
/* ------------------------------------------------------------------ */

function roomBg(
  id: string,
  w: number,
  h: number,
  wallA: string,
  wallB: string,
  seam: string,
  floorH: number,
  floorA: string,
  floorHi: string,
): { defs: string; body: string } {
  const floorY = h - floorH;
  const defs = `
  <pattern id="${id}-wall" width="24" height="16" patternUnits="userSpaceOnUse">
    <rect width="24" height="16" fill="${wallA}"/>
    <rect x="1" y="1" width="10" height="6" fill="${wallB}"/>
    <rect x="13" y="1" width="10" height="6" fill="${wallA}"/>
    <rect x="7" y="9" width="10" height="6" fill="${wallB}"/>
    <rect x="19" y="9" width="5" height="6" fill="${wallA}"/>
    <rect x="0" y="9" width="5" height="6" fill="${wallA}"/>
    <rect x="0" y="0" width="24" height="1" fill="${seam}"/>
    <rect x="0" y="8" width="24" height="1" fill="${seam}"/>
    <rect x="0" y="0" width="1" height="8" fill="${seam}"/>
    <rect x="12" y="0" width="1" height="8" fill="${seam}"/>
    <rect x="6" y="8" width="1" height="8" fill="${seam}"/>
    <rect x="18" y="8" width="1" height="8" fill="${seam}"/>
  </pattern>
  <pattern id="${id}-floor" width="16" height="8" patternUnits="userSpaceOnUse">
    <rect width="16" height="8" fill="${floorA}"/>
    <rect x="1" y="1" width="14" height="1" fill="${floorHi}"/>
    <rect x="0" y="7" width="16" height="1" fill="${seam}"/>
    <rect x="15" y="0" width="1" height="8" fill="${seam}"/>
  </pattern>`;
  const body =
    rect(0, 0, w, floorY, `url(#${id}-wall)`) +
    rect(0, floorY, w, floorH, `url(#${id}-floor)`) +
    rect(0, floorY, w, 1, floorHi) +
    rect(0, floorY + 1, w, 1, seam);
  return { defs, body };
}

/* ---- Create card art: 360 x 92 ---- */
export function createScene(): Scene {
  const id = "rfScCreate";
  const bg = roomBg(
    id,
    360,
    92,
    "#17110a",
    "#1c150c",
    "#0c0804",
    12,
    "#15100b",
    "#2b2116",
  );
  let s = bg.body;
  // warm lamp light
  for (let i = 0; i < 5; i++) {
    const half = 12 + i * 9;
    s += rect(
      176 - half,
      14 + i * 14,
      half * 2,
      14,
      "#ffd98a",
      'opacity=".035"',
    );
  }
  s += rect(170, 0, 12, 3, "#3f5678");
  s += rect(174, 3, 4, 4, "#5b769c");
  s += rect(172, 7, 8, 2, "#ffe6a3");
  // big cog + small cog
  s += `<g class="rf-sc-cog">${cog(50, 44, 24, 8, 6)}</g>`;
  s += rect(47, 41, 6, 6, "#3f5678");
  s += rect(47, 41, 6, 2, "#9fb2c8");
  s += rect(49, 43, 2, 2, "#16243a");
  s += `<g class="rf-sc-cog rf-sc-cog--rev">${cog(90, 58, 16, 8, 4)}</g>`;
  s += rect(88, 56, 5, 5, "#3f5678");
  s += rect(88, 56, 5, 1, "#9fb2c8");
  // shaft from big cog to press
  s += rect(74, 40, 70, 4, "#3f5678");
  s += rect(74, 40, 70, 1, "#8ea9cc");
  s += rect(74, 43, 70, 1, "#16243a");
  s += rect(100, 36, 4, 12, "#33486a");
  s += rect(100, 36, 4, 1, "#8ea9cc");
  // press
  s += rect(140, 24, 4, 56, "#e8a33c");
  s += rect(140, 24, 1, 56, "#ffd76e");
  s += rect(143, 24, 1, 56, "#7a4a12");
  s += rect(180, 24, 4, 56, "#e8a33c");
  s += rect(180, 24, 1, 56, "#ffd76e");
  s += rect(183, 24, 1, 56, "#7a4a12");
  s += rect(136, 20, 52, 8, "#e8a33c");
  s += rect(136, 20, 52, 2, "#ffd76e");
  s += rect(136, 26, 52, 2, "#9a5f14");
  s += rect(154, 14, 16, 6, "#3f5678");
  s += rect(154, 14, 16, 1, "#8ea9cc");
  s += `<g class="rf-sc-press">`;
  s += rect(158, 28, 8, 28, "#3f5678");
  s += rect(158, 28, 2, 28, "#8ea9cc");
  s += rect(156, 56, 12, 6, "#33486a");
  s += rect(156, 56, 12, 1, "#8ea9cc");
  s += rect(148, 62, 28, 9, "#e8a33c");
  s += rect(148, 62, 28, 2, "#ffd76e");
  s += rect(148, 69, 28, 2, "#9a5f14");
  s += rect(152, 71, 20, 3, "#33486a");
  s += rect(152, 71, 20, 1, "#8ea9cc");
  s += `</g>`;
  // conveyor
  s += rect(20, 74, 232, 6, "#1a2436");
  s += rect(20, 72, 232, 2, "#3f5678");
  s += rect(20, 72, 232, 1, "#8ea9cc");
  s += rect(20, 80, 232, 4, "#24344d");
  s += rect(20, 83, 232, 1, "#101a2b");
  for (let x = 28; x < 248; x += 24) {
    s += rect(x, 74, 2, 2, "#9a7434");
    s += rect(x + 2, 75, 2, 2, "#9a7434");
    s += rect(x + 4, 76, 2, 2, "#9a7434");
  }
  // casing + sparks
  s += rect(150, 62, 24, 13, "#2a1a06");
  s += rect(151, 63, 22, 11, "#e8a33c");
  s += rect(151, 63, 22, 2, "#ffd76e");
  s += rect(151, 71, 22, 3, "#9a5f14");
  s += rect(158, 66, 8, 4, "#5e390b");
  s += `<g class="rf-sc-spark">${rect(144, 64, 3, 3, "#ffd76e")}${rect(182, 62, 3, 3, "#fff2a8")}${rect(176, 56, 2, 2, "#ffd76e")}</g>`;
  // feed pipe dropping brass ingots into a funnel
  s += rect(292, 0, 8, 38, "#b9662f");
  s += rect(292, 0, 2, 38, "#e89a5a");
  s += rect(298, 0, 2, 38, "#7a3c18");
  s += rect(288, 14, 16, 4, "#e89a5a");
  s += rect(288, 14, 16, 1, "#ffd98a");
  s += rect(288, 17, 16, 1, "#7a3c18");
  s += rect(286, 34, 20, 4, "#3f5678");
  s += rect(286, 34, 20, 1, "#8ea9cc");
  s += rect(286, 37, 20, 1, "#16243a");
  // brass funnel
  s += rect(282, 44, 34, 5, "#2a1a06");
  s += rect(283, 45, 32, 3, "#e8a33c");
  s += rect(283, 45, 32, 1, "#ffd76e");
  s += rect(286, 48, 26, 4, "#b9791f");
  s += rect(290, 52, 18, 5, "#e8a33c");
  s += rect(290, 52, 18, 1, "#ffd76e");
  s += rect(294, 57, 10, 10, "#b9791f");
  s += rect(294, 57, 10, 1, "#ffd76e");
  s += rect(294, 65, 10, 2, "#7a4a12");
  s += rect(296, 67, 6, 3, "#e8a33c");
  s += rect(296, 67, 6, 1, "#ffd76e");
  // falling ingot + stack
  s += rect(291, 72, 16, 6, "#2a1a06");
  s += rect(292, 73, 14, 4, "#ffd76e");
  s += rect(292, 76, 14, 1, "#9a5f14");
  s += rect(306, 70, 18, 8, "#2a1a06");
  s += rect(307, 71, 16, 6, "#e8a33c");
  s += rect(307, 71, 16, 2, "#ffd76e");
  s += rect(307, 76, 16, 1, "#9a5f14");
  s += rect(320, 66, 14, 12, "#2a1a06");
  s += rect(321, 67, 12, 10, "#b9791f");
  s += rect(321, 67, 12, 2, "#e8a33c");
  s += rect(321, 67, 11, 1, "#ffd76e");
  return { viewBox: "0 0 360 92", defs: bg.defs, body: s };
}

/* ---- Create Crafts & Additions card art: 280 x 100 ---- */
export function ccaScene(): Scene {
  const id = "rfScCca";
  const bg = roomBg(
    id,
    280,
    100,
    "#07141f",
    "#0a1b29",
    "#030a12",
    12,
    "#08131e",
    "#1a3345",
  );
  let s = bg.body;
  // cool light pool around coil
  s += rect(96, 10, 76, 70, "#4fd6e6", 'opacity=".045"');
  s += rect(108, 18, 52, 58, "#4fd6e6", 'opacity=".05"');
  // ceiling conduit
  s += rect(0, 6, 280, 4, "#24344d");
  s += rect(0, 6, 280, 1, "#5b769c");
  // accumulator block on the left
  s += rect(20, 46, 44, 38, "#0a0f18");
  s += rect(21, 47, 42, 36, "#1d2c46");
  s += rect(21, 47, 42, 2, "#46608a");
  s += rect(21, 47, 2, 36, "#33486a");
  s += rect(25, 54, 34, 22, "#07101d");
  s += rect(25, 54, 34, 1, "#2b4062");
  const bars: [number, number, string][] = [
    [59, 6, "#4fd6e6"],
    [55, 10, "#ffd23f"],
    [57, 8, "#4fd6e6"],
    [61, 4, "#2b9fb4"],
  ];
  bars.forEach(([top, , color], i) => {
    const bx = 28 + i * 7;
    s += rect(bx, top, 5, 75 - top, color);
    s += rect(bx, top, 5, 1, "#e6fdff", 'opacity=".7"');
  });
  s += rect(25, 75, 34, 1, "#16243a");
  s += rect(38, 42, 8, 5, "#3f5678");
  s += rect(38, 42, 8, 1, "#8ea9cc");
  // small capacitor on far left
  s += rect(8, 58, 6, 26, "#0a0f18");
  s += rect(9, 59, 4, 24, "#c9d4e3");
  s += rect(9, 59, 4, 2, "#f4f7fc");
  s += rect(9, 70, 4, 6, "#4fd6e6");
  s += rect(10, 54, 2, 5, "#9fb2c8");
  // tesla coil tower
  s += rect(90, 80, 44, 8, "#16243a");
  s += rect(90, 80, 44, 1, "#46608a");
  s += rect(94, 62, 36, 18, "#1d2c46");
  s += rect(94, 62, 36, 1, "#46608a");
  s += rect(94, 62, 2, 18, "#33486a");
  s += rect(128, 62, 2, 18, "#0d1626");
  s += rect(100, 66, 24, 10, "#07101d");
  s += rect(103, 71, 5, 4, "#4fd6e6");
  s += rect(110, 68, 5, 7, "#ffd23f");
  s += rect(117, 70, 4, 5, "#4fd6e6");
  s += rect(92, 58, 40, 4, "#3f5678");
  s += rect(92, 58, 40, 1, "#8ea9cc");
  s += rect(106, 22, 12, 36, "#141c2c");
  s += rect(106, 22, 2, 36, "#2b3d5a");
  for (const y of [26, 32, 38, 44, 50]) {
    s += rect(100, y, 24, 4, "#b9662f");
    s += rect(100, y, 24, 1, "#e89a5a");
    s += rect(100, y + 3, 24, 1, "#7a3c18");
    s += rect(108, y + 4, 8, 2, "#1f8a9c");
    s += rect(110, y + 4, 4, 2, "#8fe6ff");
  }
  s += rect(102, 16, 20, 5, "#3f5678");
  s += rect(102, 16, 20, 1, "#8ea9cc");
  // glowing orb
  s += rect(108, 8, 8, 1, "#4fd6e6");
  s += rect(106, 9, 12, 6, "#4fd6e6");
  s += rect(108, 15, 8, 1, "#4fd6e6");
  s += rect(108, 9, 5, 2, "#d6fbff");
  s += rect(110, 11, 4, 2, "#8fe6ff");
  s += rect(107, 14, 7, 1, "#1f8a9c");
  // terminal post on the right
  s += rect(198, 30, 5, 56, "#33486a");
  s += rect(198, 30, 1, 56, "#8ea9cc");
  s += rect(202, 30, 1, 56, "#16243a");
  s += rect(196, 24, 9, 6, "#ffd23f");
  s += rect(196, 24, 9, 1, "#fff2a8");
  s += rect(196, 29, 9, 1, "#b98f1e");
  // right machine: electric motor
  s += rect(214, 54, 50, 30, "#0a0f18");
  s += rect(215, 55, 48, 28, "#2b3a52");
  s += rect(215, 55, 48, 2, "#5b769c");
  s += rect(215, 55, 2, 28, "#46608a");
  s += rect(222, 61, 20, 16, "#c9d4e3");
  s += rect(222, 61, 20, 2, "#f4f7fc");
  s += rect(225, 65, 4, 9, "#4fd6e6");
  s += rect(231, 63, 4, 11, "#ffd23f");
  s += rect(237, 65, 3, 9, "#4fd6e6");
  s += rect(246, 62, 4, 16, "#16243a");
  s += rect(250, 66, 8, 8, "#3f5678");
  s += rect(250, 66, 8, 1, "#8ea9cc");
  s += rect(254, 69, 12, 2, "#9fb2c8");
  s += rect(263, 63, 8, 14, "#33486a");
  s += rect(263, 63, 8, 1, "#8ea9cc");
  s += rect(258, 68, 8, 4, "#e8a33c");
  // floor cable
  s += rect(14, 86, 250, 2, "#16243a");
  s += rect(14, 86, 250, 1, "#33486a");
  for (let x = 26; x < 260; x += 34) s += rect(x, 85, 8, 4, "#3f5678");
  // lightning, two animated frames
  const arcA = [
    [118, 8, 4, 2],
    [122, 6, 3, 2],
    [125, 5, 2, 3],
    [128, 7, 3, 2],
    [126, 10, 3, 2],
    [129, 12, 3, 2],
    [132, 14, 3, 2],
    [135, 13, 3, 2],
    [138, 15, 3, 2],
    [141, 17, 3, 2],
    [144, 16, 3, 2],
    [147, 18, 3, 2],
    [150, 20, 3, 2],
    [153, 19, 3, 2],
    [156, 20, 3, 2],
    [159, 22, 4, 2],
    [163, 21, 4, 2],
    [167, 23, 4, 3],
    [171, 22, 4, 2],
    [175, 24, 4, 2],
    [179, 23, 4, 2],
    [183, 25, 4, 2],
    [187, 24, 5, 2],
    [192, 26, 6, 2],
    // left arc to capacitor
    [104, 9, 4, 2],
    [100, 8, 4, 2],
    [97, 10, 3, 2],
    [94, 12, 3, 2],
    [92, 16, 2, 3],
    [86, 20, 4, 2],
    [82, 22, 4, 2],
    [78, 26, 4, 2],
    [74, 28, 4, 2],
    [70, 32, 4, 2],
    [66, 34, 4, 2],
    [62, 36, 4, 2],
    [58, 40, 4, 2],
    [52, 42, 4, 2],
    [48, 44, 4, 2],
  ];
  const arcB = [
    [118, 6, 4, 2],
    [121, 5, 3, 2],
    [124, 3, 3, 2],
    [127, 4, 3, 2],
    [130, 6, 3, 2],
    [133, 8, 3, 2],
    [136, 9, 3, 2],
    [139, 11, 3, 2],
    [142, 10, 3, 2],
    [145, 12, 3, 2],
    [148, 14, 3, 2],
    [151, 13, 3, 2],
    [154, 15, 3, 2],
    [157, 17, 3, 2],
    [160, 18, 3, 2],
    [163, 17, 3, 2],
    [166, 19, 4, 2],
    [170, 21, 4, 2],
    [174, 22, 4, 2],
    [178, 21, 4, 2],
    [182, 23, 4, 2],
    [186, 24, 5, 2],
    [191, 25, 7, 2],
    // left branch
    [104, 7, 4, 2],
    [101, 5, 4, 2],
    [97, 6, 4, 2],
    [93, 8, 4, 2],
    [90, 10, 3, 2],
    [88, 14, 2, 3],
    [84, 18, 4, 2],
    [80, 19, 4, 2],
    [76, 23, 4, 2],
    [72, 26, 4, 2],
    [68, 30, 4, 2],
    [64, 32, 4, 2],
    [60, 34, 4, 2],
    [56, 38, 4, 2],
    [50, 40, 4, 2],
    [46, 44, 4, 2],
  ];
  const arc = (rects: number[][]) =>
    rects.map(([x, y, w, h]) => rect(x, y, w, h, "#ffd23f")).join("") +
    rects
      .filter((_, i) => i % 3 === 0)
      .map(([x, y, w]) => rect(x, y, Math.max(1, w - 1), 1, "#fff8c9"))
      .join("");
  s += `<g class="rf-sc-bolt rf-sc-bolt--a">${arc(arcA)}</g>`;
  s += `<g class="rf-sc-bolt rf-sc-bolt--b">${arc(arcB)}</g>`;
  return { viewBox: "0 0 280 100", defs: bg.defs, body: s };
}

/* ---- Industrial Foregoing card art: 280 x 100 ---- */
export function ifScene(): Scene {
  const id = "rfScIf";
  const bg = roomBg(
    id,
    280,
    100,
    "#0a1322",
    "#0d1930",
    "#050a13",
    12,
    "#0a1424",
    "#223a5c",
  );
  let s = bg.body;
  // light pool
  s += rect(104, 10, 60, 74, "#6aa5f2", 'opacity=".05"');
  // ceiling rail
  s += rect(0, 6, 280, 4, "#24344d");
  s += rect(0, 6, 280, 1, "#5b769c");
  for (const hx of [120, 156]) {
    s += rect(hx, 10, 4, 18, "#33486a");
    s += rect(hx, 10, 1, 18, "#5b769c");
    s += rect(hx, 14, 4, 2, "#16243a");
  }
  // drill housing
  s += rect(100, 26, 80, 40, "#0a1424");
  s += rect(103, 28, 12, 36, "#efe2c0");
  s += rect(103, 28, 12, 1, "#fff6dc");
  s += rect(114, 29, 1, 35, "#b8a67c");
  s += rect(103, 62, 12, 2, "#b8a67c");
  s += rect(165, 28, 12, 36, "#efe2c0");
  s += rect(165, 28, 12, 1, "#fff6dc");
  s += rect(165, 29, 1, 35, "#b8a67c");
  s += rect(165, 62, 12, 2, "#b8a67c");
  s += rect(103, 28, 74, 5, "#2b4a80");
  s += rect(103, 28, 74, 1, "#5d86c9");
  s += rect(103, 63, 74, 3, "#16243a");
  s += rect(103, 63, 74, 1, "#2b4a80");
  s += rect(115, 33, 50, 30, "#14233d");
  s += rect(115, 33, 50, 2, "#4f8fe8");
  s += rect(115, 33, 50, 1, "#8fc0ff");
  // screen
  s += rect(120, 38, 26, 16, "#071322");
  s += rect(120, 38, 26, 1, "#2b4a80");
  s += rect(120, 38, 1, 16, "#2b4a80");
  s += rect(123, 47, 3, 6, "#4fd6e6");
  s += rect(128, 44, 3, 9, "#8fc0ff");
  s += rect(133, 46, 3, 7, "#efe2c0");
  s += rect(138, 41, 3, 12, "#4fd6e6");
  s += rect(138, 41, 3, 1, "#d6fbff");
  // lights
  s += rect(151, 40, 5, 5, "#4fd6e6");
  s += rect(151, 40, 5, 1, "#d6fbff");
  s += rect(158, 40, 5, 5, "#efe2c0");
  s += rect(158, 40, 5, 1, "#fff6dc");
  s += rect(151, 48, 5, 5, "#6aa5f2");
  s += rect(151, 48, 5, 1, "#b9d6ff");
  s += rect(158, 48, 5, 5, "#4fd6e6");
  s += rect(158, 48, 5, 1, "#d6fbff");
  // nozzle
  s += rect(126, 66, 28, 12, "#33486a");
  s += rect(126, 66, 28, 1, "#8ea9cc");
  s += rect(126, 66, 1, 12, "#5b769c");
  s += rect(153, 66, 1, 12, "#16243a");
  s += rect(129, 72, 22, 5, "#b9662f");
  s += rect(129, 72, 22, 1, "#e89a5a");
  s += rect(129, 76, 22, 1, "#7a3c18");
  // ore block being drilled
  s += rect(118, 80, 44, 16, "#0a0f18");
  s += rect(119, 81, 42, 14, "#3a4a63");
  s += rect(119, 81, 42, 2, "#60789b");
  s += rect(119, 81, 2, 14, "#4d6285");
  s += rect(119, 93, 42, 2, "#243149");
  s += rect(159, 81, 2, 14, "#243149");
  s += rect(123, 85, 7, 4, "#6aa5f2");
  s += rect(123, 85, 3, 1, "#b9d6ff");
  s += rect(139, 86, 7, 4, "#efe2c0");
  s += rect(139, 86, 3, 1, "#fff6dc");
  s += rect(131, 90, 6, 4, "#4fd6e6");
  s += rect(149, 90, 7, 4, "#6aa5f2");
  s += rect(126, 91, 3, 3, "#b9d6ff");
  // conveyor
  s += rect(36, 84, 208, 5, "#1a2436");
  s += rect(36, 82, 208, 2, "#3f5678");
  s += rect(36, 82, 208, 1, "#8ea9cc");
  s += rect(36, 89, 208, 3, "#24344d");
  s += rect(36, 91, 208, 1, "#101a2b");
  for (let x = 44; x < 240; x += 24) {
    s += rect(x, 84, 2, 2, "#4f8fe8", 'opacity=".7"');
    s += rect(x + 2, 85, 2, 2, "#4f8fe8", 'opacity=".7"');
    s += rect(x + 4, 86, 2, 2, "#4f8fe8", 'opacity=".7"');
  }
  s += rect(36, 80, 6, 12, "#33486a");
  s += rect(36, 80, 1, 12, "#8ea9cc");
  s += rect(238, 80, 6, 12, "#33486a");
  s += rect(238, 80, 1, 12, "#8ea9cc");
  // secondary machine cube on the right (IF style cream/blue block)
  s += rect(190, 50, 40, 34, "#0a0f18");
  s += rect(191, 51, 38, 32, "#1d2c46");
  s += rect(191, 51, 38, 3, "#efe2c0");
  s += rect(191, 54, 38, 1, "#b8a67c");
  s += rect(191, 51, 3, 32, "#efe2c0");
  s += rect(193, 56, 1, 26, "#b8a67c");
  s += rect(197, 58, 22, 18, "#071322");
  s += rect(197, 58, 22, 1, "#4f8fe8");
  s += rect(200, 64, 4, 9, "#4fd6e6");
  s += rect(206, 61, 4, 12, "#ffd23f");
  s += rect(212, 66, 4, 7, "#6aa5f2");
  s += rect(223, 56, 4, 4, "#efe2c0");
  s += rect(223, 62, 4, 4, "#4fd6e6");
  s += rect(223, 68, 4, 4, "#6aa5f2");
  // beam (drilled ore top sits at y=81, beam starts at nozzle base y=78)
  s += `<g class="rf-sc-beam">${rect(131, 76, 18, 6, "#4fd6e6", 'opacity=".22"')}${rect(134, 76, 12, 6, "#4fd6e6", 'opacity=".45"')}${rect(138, 76, 4, 6, "#e6fdff")}${rect(130, 78, 20, 1, "#d6fbff", 'opacity=".8"')}${rect(133, 81, 14, 2, "#9ff6ff", 'opacity=".85"')}</g>`;
  s += `<g class="rf-sc-spark">${rect(114, 76, 3, 3, "#b8f6ff")}${rect(162, 74, 3, 3, "#efe2c0")}${rect(168, 82, 2, 2, "#b8f6ff")}</g>`;
  return { viewBox: "0 0 280 100", defs: bg.defs, body: s };
}

/* ---- Steam 'n' Rails card art: 360 x 92 ---- */
export function snrScene(): Scene {
  const id = "rfScSnr";
  const bg = roomBg(
    id,
    360,
    92,
    "#170c10",
    "#1d1014",
    "#0b0507",
    12,
    "#150c0f",
    "#382027",
  );
  let s = bg.body;
  // dusk platform roof on the left
  s += rect(0, 0, 118, 5, "#24344d");
  s += rect(0, 0, 118, 1, "#5b769c");
  s += rect(0, 5, 118, 2, "#0f1829");
  for (const px of [10, 56, 108]) {
    s += rect(px, 7, 4, 74, "#24344d");
    s += rect(px, 7, 1, 74, "#46608a");
    s += rect(px, 20, 4, 2, "#16243a");
  }
  // signal lamp on post (left)
  s += rect(14, 52, 4, 30, "#7b8ea8");
  s += rect(14, 52, 1, 30, "#c9d4e3");
  s += rect(13, 48, 6, 4, "#c9423c");
  s += rect(13, 48, 6, 1, "#f07064");
  s += `<g class="rf-sc-sem-a">${rect(18, 56, 22, 5, "#c9423c")}${rect(18, 56, 22, 2, "#f07064")}${rect(18, 59, 22, 2, "#7c2226")}${rect(26, 57, 5, 2, "#efe2c0")}</g>`;
  s += `<g class="rf-sc-sem-b">${rect(16, 28, 6, 26, "#c9423c")}${rect(16, 28, 2, 26, "#f07064")}${rect(20, 28, 2, 26, "#7c2226")}${rect(17, 36, 2, 5, "#efe2c0")}</g>`;
  s += rect(13, 60, 7, 7, "#16243a");
  s += rect(14, 62, 5, 4, "#ffd23f");
  s += rect(15, 63, 3, 2, "#fff8d6");
  // rails across
  s += rect(0, 80, 360, 12, "#1b2638");
  s += rect(0, 80, 360, 2, "#9fb2c8");
  s += rect(0, 80, 360, 1, "#d5dfec");
  s += rect(0, 82, 360, 2, "#566b85");
  for (let x = 6; x < 356; x += 14) {
    s += rect(x, 84, 8, 4, "#5b4636");
    s += rect(x, 84, 8, 1, "#7a614b");
  }
  s += rect(0, 88, 360, 2, "#0b111d");
  // locomotive
  // cowcatcher
  s += rect(96, 74, 5, 7, "#33486a");
  s += rect(96, 74, 5, 1, "#8ea9cc");
  s += rect(101, 69, 5, 12, "#3f5678");
  s += rect(101, 69, 5, 1, "#8ea9cc");
  s += rect(106, 66, 5, 15, "#46608a");
  s += rect(106, 66, 1, 15, "#8ea9cc");
  // boiler
  s += rect(110, 42, 130, 30, "#2a0a0c");
  s += rect(111, 43, 128, 28, "#c9423c");
  s += rect(111, 43, 128, 4, "#e8655a");
  s += rect(111, 43, 128, 1, "#ff9286");
  s += rect(111, 65, 128, 6, "#8a2a2c");
  s += rect(111, 70, 128, 1, "#5e1a1e");
  // front ring + headlamp
  s += rect(108, 43, 4, 28, "#566b85");
  s += rect(108, 43, 1, 28, "#9fb2c8");
  s += rect(113, 52, 6, 7, "#16243a");
  s += rect(114, 53, 5, 5, "#ffe6a3");
  s += rect(114, 53, 3, 2, "#fff8d6");
  // bands
  for (const bx of [136, 160, 184, 208]) {
    s += rect(bx, 43, 5, 28, "#9fb2c8");
    s += rect(bx, 43, 1, 28, "#d5dfec");
    s += rect(bx + 4, 43, 1, 28, "#566b85");
  }
  // chimney
  s += rect(190, 36, 12, 8, "#7c2226");
  s += rect(190, 36, 3, 8, "#c9423c");
  s += rect(192, 28, 8, 9, "#8a2a2c");
  s += rect(192, 28, 3, 9, "#c9423c");
  s += rect(198, 28, 2, 9, "#5e1a1e");
  s += rect(186, 20, 20, 8, "#c9423c");
  s += rect(186, 20, 20, 2, "#f07064");
  s += rect(186, 20, 20, 1, "#ff9286");
  s += rect(186, 26, 20, 2, "#7c2226");
  s += rect(189, 20, 14, 2, "#2a0a0c");
  // cab
  s += rect(238, 22, 34, 7, "#33486a");
  s += rect(238, 22, 34, 2, "#8ea9cc");
  s += rect(238, 28, 34, 1, "#16243a");
  s += rect(240, 29, 30, 46, "#2a0a0c");
  s += rect(241, 30, 28, 44, "#c9423c");
  s += rect(241, 30, 28, 3, "#e8655a");
  s += rect(241, 69, 28, 5, "#7c2226");
  s += rect(246, 35, 16, 20, "#9fb2c8");
  s += rect(246, 35, 16, 2, "#d5dfec");
  s += rect(248, 37, 12, 16, "#8fe6ff");
  s += rect(249, 38, 5, 5, "#d6fbff");
  s += rect(248, 50, 12, 3, "#4fb6cc");
  s += rect(253, 38, 2, 15, "#566b85");
  s += rect(246, 60, 16, 9, "#efe2c0");
  s += rect(246, 60, 16, 1, "#fff6dc");
  s += rect(246, 67, 16, 2, "#b8a67c");
  s += rect(252, 62, 4, 5, "#451317");
  s += rect(251, 62, 2, 2, "#451317");
  s += rect(251, 66, 6, 1, "#451317");
  // wheels
  s += wheel(124, 72, 12);
  s += wheel(150, 72, 12);
  s += wheel(178, 72, 12);
  s += wheel(226, 72, 12);
  s += wheel(256, 74, 8);
  // coupling rods
  s += rect(124, 71, 103, 3, "#d5dfec");
  s += rect(124, 73, 103, 1, "#566b85");
  for (const rx of [123, 149, 177, 225]) {
    s += rect(rx, 69, 3, 5, "#ffd76e");
    s += rect(rx, 69, 3, 1, "#fff2a8");
  }
  // steam puffs
  const puff: [number, number, string][] = [
    [3, 0, "#cfd9e8"],
    [4, 0, "#cfd9e8"],
    [2, 1, "#8c9db5"],
    [3, 1, "#dfe7f2"],
    [4, 1, "#f4f7fc"],
    [5, 1, "#dfe7f2"],
    [6, 1, "#cfd9e8"],
    [1, 2, "#8c9db5"],
    [2, 2, "#dfe7f2"],
    [3, 2, "#f4f7fc"],
    [4, 2, "#f4f7fc"],
    [5, 2, "#dfe7f2"],
    [6, 2, "#cfd9e8"],
    [7, 2, "#8c9db5"],
    [2, 3, "#cfd9e8"],
    [3, 3, "#dfe7f2"],
    [4, 3, "#dfe7f2"],
    [5, 3, "#cfd9e8"],
    [6, 3, "#8c9db5"],
    [8, 3, "#8c9db5"],
    [3, 4, "#8c9db5"],
    [4, 4, "#8c9db5"],
  ];
  const puffSvg = puff
    .map(([x, y, c]) => rect(191 + x, 12 + y, 1, 1, c))
    .join("");
  s += `<g class="rf-sc-steam rf-sc-steam--1">${puffSvg}</g>`;
  s += `<g class="rf-sc-steam rf-sc-steam--2">${puffSvg}</g>`;
  s += `<g class="rf-sc-steam rf-sc-steam--3">${puffSvg}</g>`;
  return { viewBox: "0 0 360 92", defs: bg.defs, body: s };
}

/* ---- Mekanism card art: 300 x 180 energy core bay ---- */
export function mekScene(): Scene {
  const id = "rfScMek";
  const bg = roomBg(
    id,
    300,
    180,
    "#0a1622",
    "#0d1d2d",
    "#050b12",
    22,
    "#0a1420",
    "#213c54",
  );
  let s = bg.body;
  const defs =
    bg.defs +
    `
  <clipPath id="${id}-cableL"><rect x="78" y="92" width="36" height="3"/></clipPath>
  <clipPath id="${id}-cableR"><rect x="182" y="92" width="40" height="3"/></clipPath>
  `;

  /* ---- upper wall: ceiling beam, conduit and hanging power lines ---- */
  s += rect(0, 0, 300, 8, "#16273b");
  s += rect(0, 0, 300, 1, "#3c5478");
  s += rect(0, 1, 300, 1, "#253b57");
  s += rect(0, 7, 300, 1, "#0a101b");
  for (let x = 12; x < 300; x += 24) s += rect(x, 3, 2, 2, "#0c1626");
  s += rect(0, 12, 300, 6, "#243a55");
  s += rect(0, 12, 300, 1, "#5b769c");
  s += rect(0, 17, 300, 1, "#0c1322");
  for (const x of [30, 132, 218, 286]) {
    s += rect(x, 11, 4, 8, "#3f5678");
    s += rect(x, 11, 1, 8, "#8ea9cc");
    s += rect(x + 3, 11, 1, 8, "#16243a");
  }
  // wall vents in the upper band
  for (const vx of [16, 266]) {
    s += rect(vx, 25, 20, 16, "#0a101b");
    s += rect(vx, 25, 20, 1, "#1c2b45");
    for (let i = 0; i < 3; i++) {
      s += rect(vx + 2, 28 + i * 4, 16, 2, "#1b2a42");
      s += rect(vx + 2, 28 + i * 4, 16, 1, "#33486a");
    }
  }
  // power drops from the conduit to the core and both machines
  const drop = (x: number, top: number, bottom: number) => {
    let out = "";
    out += rect(x, top, 4, bottom - top, "#132436");
    out += rect(x + 1, top, 2, bottom - top, "#2f8f74");
    out += rect(x + 2, top, 1, bottom - top, "#1f8a6c");
    for (let y = top + 6; y < bottom - 4; y += 14) {
      out += rect(x + 1, y, 2, 3, "#3fe0a0");
      out += rect(x + 1, y, 1, 1, "#c9ffe6");
    }
    out += rect(x - 2, top + 24, 8, 4, "#3a5278");
    out += rect(x - 2, top + 24, 8, 1, "#8ea9cc");
    out += rect(x - 2, top + 27, 8, 1, "#16243a");
    return out;
  };
  s += drop(68, 18, 107);
  s += drop(148, 18, 64);
  s += drop(248, 18, 112);

  /* ---- lower scene (local coordinates, shifted onto the floor) ---- */
  s += `<g transform="translate(0, 54)">`;

  // wall glow behind the core
  s += rect(94, 14, 112, 88, "#3fe0a0", 'opacity=".045"');
  s += rect(112, 24, 76, 68, "#3fe0a0", 'opacity=".055"');

  /* ---- left machine block ---- */
  s += rect(18, 61, 62, 42, "#050b12");
  s += rect(19, 62, 60, 40, "#1d3350");
  s += rect(19, 62, 60, 2, "#355380");
  s += rect(19, 62, 2, 40, "#2b4a70");
  s += rect(77, 64, 2, 38, "#0e1c2e");
  s += rect(19, 99, 60, 3, "#0e1c2e");
  s += rect(19, 62, 60, 5, "#e8c35a");
  s += rect(19, 62, 60, 1, "#fff0b0");
  s += rect(19, 66, 60, 1, "#8a6424");
  s += rect(23, 70, 32, 24, "#07131f");
  s += rect(23, 70, 32, 1, "#2f5273");
  s += rect(23, 70, 1, 24, "#2f5273");
  s += rect(26, 84, 3, 7, "#3fe0a0");
  s += rect(30, 79, 3, 12, "#7fd8ff");
  s += rect(34, 82, 3, 9, "#e8c35a");
  s += rect(38, 76, 3, 15, "#3fe0a0");
  s += rect(42, 81, 3, 10, "#7df0c6");
  s += rect(46, 86, 3, 5, "#e8c35a");
  s += rect(38, 76, 3, 1, "#c9ffe6");
  s += rect(42, 81, 3, 1, "#c9ffe6");
  s += rect(30, 79, 3, 1, "#d6fbff");
  s += rect(59, 72, 4, 4, "#3fe0a0");
  s += rect(59, 72, 4, 1, "#c9ffe6");
  s += rect(59, 79, 4, 4, "#7fd8ff");
  s += rect(59, 79, 4, 1, "#d6fbff");
  s += rect(59, 86, 4, 4, "#e8c35a");
  s += rect(59, 86, 4, 1, "#fff0b0");
  s += rect(59, 93, 14, 2, "#0e1c2e");
  s += rect(59, 97, 14, 2, "#0e1c2e");
  s += rect(65, 52, 7, 10, "#132436");
  s += rect(67, 52, 2, 10, "#2f8f74");
  s += rect(65, 52, 7, 1, "#3a5278");

  /* ---- right machine block with chemical tank ---- */
  s += rect(222, 57, 62, 46, "#050b12");
  s += rect(223, 58, 60, 42, "#1d3350");
  s += rect(223, 58, 60, 2, "#355380");
  s += rect(223, 58, 2, 42, "#2b4a70");
  s += rect(281, 60, 2, 40, "#0e1c2e");
  s += rect(223, 97, 60, 3, "#0e1c2e");
  s += rect(223, 58, 60, 5, "#e8c35a");
  s += rect(223, 58, 60, 1, "#fff0b0");
  s += rect(223, 62, 60, 1, "#8a6424");
  // monitor
  s += rect(228, 67, 24, 22, "#07131f");
  s += rect(228, 67, 24, 1, "#2f5273");
  s += rect(228, 67, 1, 22, "#2f5273");
  s += rect(231, 80, 3, 6, "#3fe0a0");
  s += rect(235, 76, 3, 10, "#7fd8ff");
  s += rect(239, 78, 3, 8, "#e8c35a");
  s += rect(243, 74, 3, 12, "#3fe0a0");
  s += rect(247, 79, 3, 7, "#7df0c6");
  s += rect(243, 74, 3, 1, "#c9ffe6");
  s += rect(235, 76, 3, 1, "#d6fbff");
  // indicator row
  s += rect(229, 92, 4, 3, "#3fe0a0");
  s += rect(236, 92, 4, 3, "#7fd8ff");
  s += rect(243, 92, 4, 3, "#e8c35a");
  // chemical tank
  s += rect(256, 65, 20, 34, "#0e1c2e");
  s += rect(257, 66, 18, 32, "#2f5273");
  s += rect(258, 67, 16, 30, "#0b1c2a");
  s += rect(260, 79, 12, 18, "#2fd494");
  s += rect(260, 79, 12, 2, "#7df0c6");
  s += rect(262, 84, 2, 2, "#c9ffe6");
  s += rect(266, 89, 2, 2, "#c9ffe6");
  s += rect(261, 93, 2, 2, "#1f9a75");
  s += rect(259, 68, 2, 28, "#7fd8ff", 'opacity=".3"');
  s += rect(265, 63, 2, 2, "#9fb2c8");
  s += rect(256, 65, 20, 1, "#8ea9cc");
  s += rect(217, 88, 7, 7, "#132436");
  s += rect(217, 90, 7, 2, "#2f8f74");

  /* ---- center energy core unit ---- */
  // feed cable from the upper drop
  s += rect(148, 0, 4, 25, "#132436");
  s += rect(149, 0, 2, 25, "#2f8f74");
  s += rect(150, 0, 1, 25, "#1f8a6c");
  s += rect(144, 8, 12, 3, "#3a5278");
  s += rect(144, 8, 12, 1, "#8ea9cc");
  // emitter cap
  s += rect(142, 24, 16, 9, "#050b12");
  s += rect(143, 25, 14, 7, "#3a5278");
  s += rect(143, 25, 14, 1, "#8ea9cc");
  s += rect(147, 29, 6, 2, "#3fe0a0");
  s += rect(147, 31, 6, 2, "#1b3350");
  // plinth
  s += rect(112, 99, 76, 8, "#050b12");
  s += rect(114, 96, 72, 6, "#243c5c");
  s += rect(114, 96, 72, 1, "#3f618f");
  s += rect(114, 100, 72, 2, "#12233a");
  s += rect(118, 96, 6, 6, "#e8c35a");
  s += rect(176, 96, 6, 6, "#e8c35a");
  s += rect(118, 96, 6, 1, "#fff0b0");
  s += rect(176, 96, 6, 1, "#fff0b0");
  // lower housing
  s += rect(124, 82, 52, 16, "#050b12");
  s += rect(125, 83, 50, 14, "#243c5c");
  s += rect(125, 83, 50, 1, "#3f618f");
  s += rect(125, 88, 50, 3, "#e8c35a");
  s += rect(125, 88, 50, 1, "#fff0b0");
  s += rect(125, 90, 50, 1, "#8a6424");
  for (const vx of [130, 138, 146, 154, 162]) {
    s += rect(vx, 93, 5, 2, "#0e1c2e");
  }
  s += rect(167, 92, 4, 4, "#3fe0a0");
  s += rect(167, 92, 4, 1, "#c9ffe6");
  // core chamber frame
  s += rect(124, 32, 52, 52, "#050b12");
  s += rect(125, 33, 50, 50, "#1b3350");
  s += rect(125, 33, 50, 1, "#3f618f");
  s += rect(125, 33, 50, 5, "#e8c35a");
  s += rect(125, 33, 50, 1, "#fff0b0");
  s += rect(125, 37, 50, 1, "#8a6424");
  s += rect(125, 38, 5, 44, "#e8c35a");
  s += rect(125, 38, 1, 44, "#fff0b0");
  s += rect(129, 39, 1, 43, "#8a6424");
  s += rect(170, 38, 5, 44, "#e8c35a");
  s += rect(174, 38, 1, 44, "#8a6424");
  s += rect(170, 38, 1, 44, "#fff0b0");
  // glass interior
  s += rect(130, 39, 40, 43, "#07131f");
  s += rect(132, 41, 36, 39, "#0b2a33");
  s += rect(138, 47, 24, 27, "#0f3440");
  // atom rings around the core
  const ring = (
    rx: number,
    ry: number,
    color: string,
    skip: number,
    phase = 0,
  ) => {
    let out = "";
    const n = 52;
    for (let i = 0; i < n; i++) {
      if (i % skip === phase) continue;
      const t = (i / n) * Math.PI * 2;
      const x = Math.round(150 + rx * Math.cos(t));
      const y = Math.round(60 + ry * Math.sin(t));
      out += rect(x, y, 1, 1, color);
    }
    return out;
  };
  s += ring(17, 9, "#2fbf95", 3, 0);
  s += ring(8, 15, "#7fd8ff", 3, 1);
  // glowing core cube (pulses in stepped frames)
  s += rect(137, 47, 26, 26, "#1f8a6c", 'opacity=".28"');
  s += rect(140, 50, 20, 20, "#3fe0a0", 'opacity=".22"');
  s += rect(141, 51, 18, 18, "#0f5c46");
  s += `<g class="rf-sc-core">`;
  s += rect(142, 52, 16, 16, "#2fd494");
  s += rect(144, 54, 12, 12, "#7df0c6");
  s += rect(146, 56, 8, 8, "#c9ffe6");
  s += rect(148, 58, 4, 4, "#ffffff");
  s += `</g>`;
  s += rect(156, 64, 2, 2, "#1f9a75");
  s += rect(142, 66, 2, 2, "#1f9a75");
  // gold clamps
  s += rect(146, 39, 8, 4, "#e8c35a");
  s += rect(146, 39, 8, 1, "#fff0b0");
  s += rect(146, 42, 8, 1, "#8a6424");
  s += rect(146, 78, 8, 4, "#e8c35a");
  s += rect(146, 78, 8, 1, "#fff0b0");
  s += rect(146, 81, 8, 1, "#8a6424");
  s += rect(130, 56, 4, 8, "#e8c35a");
  s += rect(130, 56, 4, 1, "#fff0b0");
  s += rect(133, 57, 1, 7, "#8a6424");
  s += rect(166, 56, 4, 8, "#e8c35a");
  s += rect(166, 56, 4, 1, "#fff0b0");
  s += rect(166, 57, 1, 7, "#8a6424");
  // electrons
  s += `<g class="rf-sc-dot rf-sc-dot--a">${rect(166, 58, 2, 2, "#7fd8ff")}${rect(134, 64, 2, 2, "#7fd8ff")}</g>`;
  s += `<g class="rf-sc-dot rf-sc-dot--b">${rect(149, 45, 2, 2, "#c9ffe6")}${rect(152, 74, 2, 2, "#c9ffe6")}</g>`;
  // glass shine
  s += rect(132, 42, 1, 30, "#7fd8ff", 'opacity=".28"');
  s += rect(133, 42, 1, 8, "#d6fbff", 'opacity=".35"');

  /* ---- cables to the side machines, with a flowing pulse ---- */
  s += rect(78, 92, 36, 3, "#132436");
  s += rect(78, 93, 36, 1, "#2f8f74");
  s += `<g clip-path="url(#${id}-cableL)"><g class="rf-sc-flow">${rect(74, 92, 6, 3, "#3fe0a0")}${rect(75, 92, 2, 1, "#eafff6")}</g></g>`;
  s += rect(182, 92, 40, 3, "#132436");
  s += rect(182, 93, 40, 1, "#2f8f74");
  s += `<g clip-path="url(#${id}-cableR)"><g class="rf-sc-flow rf-sc-flow--rev">${rect(224, 92, 6, 3, "#3fe0a0")}${rect(226, 92, 2, 1, "#eafff6")}</g></g>`;
  // cable sockets at the machine housings
  for (const sx of [76, 180, 219]) {
    s += rect(sx, 90, 4, 7, "#3a5278");
    s += rect(sx, 90, 4, 1, "#8ea9cc");
  }

  // floor reflections
  s += rect(140, 106, 20, 4, "#3fe0a0", 'opacity=".2"');
  s += rect(146, 108, 8, 2, "#7df0c6", 'opacity=".14"');
  s += rect(36, 105, 18, 3, "#3fe0a0", 'opacity=".12"');
  s += rect(242, 105, 18, 3, "#3fe0a0", 'opacity=".12"');

  // sparks around the core
  s += `<g class="rf-sc-spark">${rect(131, 47, 2, 2, "#c9ffe6")}${rect(168, 45, 2, 2, "#7fd8ff")}${rect(133, 72, 2, 2, "#fff0b0")}${rect(166, 70, 2, 2, "#c9ffe6")}</g>`;

  s += `</g>`;

  return { viewBox: "0 0 300 180", defs, body: s };
}
