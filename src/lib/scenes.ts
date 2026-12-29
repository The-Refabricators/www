import { cog, rect, wheel } from "./pixel";

export interface Scene {
  viewBox: string;
  defs: string;
  body: string;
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
