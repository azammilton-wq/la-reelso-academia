// ---------- the page: "Tiny hole, big job" ----------
const CUE = {}; let VOC = null, CAM = [], DYN = [], SFX = [];
const C2 = { steel: '#b7c1c7', steelDk: '#8a959c', shackle: '#c9d0d4', plug: '#e6c370', brass: '#d9a648', brassDk: '#a8792c',
  water: '#9cc4d6', waterDk: '#6f9fb6', rust: '#a5532e', rustDk: '#7a3a22', ice: '#e2f0f5', iceDk: '#b8d5df', can: '#dc6a4c', canDk: '#a8492f', paper: '#f3eadb' };
function rrect(x0, y0, x1, y1, r, n = 6) {
  const P = [], arc = (cx, cy, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + Math.PI / 2 * i / n; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x1 - r, y0 + r, -Math.PI / 2); arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, Math.PI / 2); arc(x0 + r, y0 + r, Math.PI); return P;
}
const closeP = P => P.concat([P[0], P[1]]);
function buildPage() {
  R = mulberry(20261217);
  const ST = VOC.start, WD = VOC.words;
  const wt = (id, w) => { const x = WD[id].find(q => q[0].replace(/[.,?!']/g, '').toLowerCase() === w); return ST[id] + Math.max(0, x ? x[1] : 0); };

  // ================= A. the question and the upside-down lock (0–4.7 s) =================
  const q = TXT('why this hole?', 70, 200, 104, { f: 'CB', k: 0.8, jit: 0.5 }, 0.15, 1.25);
  const qc = q.T.chars, qx = i => 70 + qc[i].ox;
  BLOB([[qx(9) - 6, 142], [qx(12) + qc[12].adv + 6, 138], [qx(12) + qc[12].adv + 10, 206], [qx(9) - 10, 212]], C.mustard, { dx: 10, dy: 9, a: 0.86, amp: 2.2, ang: -0.1, sp: 12 }, 1.42, 0.16);
  // lock A, upside down: shackle hangs below, the bottom face (keyway + tiny hole) faces up
  const ax0 = 640, ax1 = 900, ay0 = 300, ay1 = 470;
  PEN([[ax0 - 20, ay0], [ax1 + 50, ay0]], { layer: 'light', w: 1.2, p: 0.5 }, 1.58, 0.05);
  PEN([[770, ay0 - 70], [770, 640]], { layer: 'light', w: 1.2, p: 0.5 }, 1.64, 0.05);
  const faceA = [[ax0, ay0], [ax0 + 34, ay0 - 40], [ax1 + 34, ay0 - 40], [ax1, ay0]];
  const bodyA = rrect(ax0, ay0, ax1, ay1, 16);
  PEN(closeP(bodyA), { w: 2.6, smooth: false, ta: 0.04, tb: 0.04 }, 1.72, 0.34);
  PEN([[ax0, ay0], [ax0 + 34, ay0 - 40], [ax1 + 34, ay0 - 40], [ax1 + 34, ay1 - 40], [ax1, ay1 - 10]], { w: 2.4, smooth: false, ta: 0.04, tb: 0.1 }, 2.08, 0.22);
  const shA = [[690, ay1], [690, 560], ...ell(770, 560, 80, 80, 0, Math.PI, 0, 24).slice(1), [850, ay1]];
  const shAi = [[722, ay1], [722, 560], ...ell(770, 560, 48, 48, 0, Math.PI, 0, 18).slice(1), [818, ay1]];
  PEN(shA, { w: 2.6, ta: 0.05, tb: 0.05 }, 2.32, 0.24);
  PEN(shAi, { w: 2.0, ta: 0.05, tb: 0.05 }, 2.58, 0.18);
  const slotA = ell(768, ay0 - 20, 44, 7, -0.05, 0, TAU, 24), holeA = ell(868, ay0 - 22, 7, 5, 0, 0, TAU, 14);
  PEN(closeP(slotA), { w: 2.0, ta: 0.05, tb: 0.05 }, 2.78, 0.1);
  PEN(closeP(holeA), { w: 2.2, ta: 0.05, tb: 0.05, wob: 0.2 }, 2.9, 0.06);
  const shAbody = shA.concat(shAi.slice().reverse());
  BLOB(bodyA, C2.steel, { dx: 8, dy: 6, a: 0.9, ang: -0.6, sp: 10 }, 3.0, 0.14);
  BLOB(faceA, C2.steelDk, { dx: 8, dy: 6, a: 0.55, ang: -0.3, sp: 9, holes: [slotA, holeA] }, 3.14, 0.06);
  BLOB(shAbody, C2.shackle, { dx: 7, dy: 5, a: 0.85, ang: 0.6, sp: 8, stop: 0.6 }, 3.2, 0.08);     // left half done: still drawing
  const th = wt('v01', 'hole');
  circleStroke(868, ay0 - 22, 30, { layer: 'coral', w: 4.4, a0: -2.2 }, th - 0.05, 0.22);
  arrow([[540, 220], [640, 200], [830, 255]], { w: 4.2, head: 20 }, th + 0.2, 0.3);
  CUE.holeA = [868, ay0 - 22];
  // B. not a second keyhole
  PEN([[768, ay0 - 30], [700, 120], [640, 96]], { layer: 'graph', w: 1.5, p: 0.75, ta: 0.1, tb: 0.3 }, ST.v02 + 0.05, 0.14);
  TXT('the key goes here', 400, 96, 42, { f: 'CM', k: 0.78 }, ST.v02 - 0.15, 0.5);
  TXT('not a keyhole!', 250, 450, 44, { f: 'CB', k: 0.85, layer: 'coral', rot: -0.04 }, wt('v02', 'keyhole') - 0.15, 0.45);

  // ================= C. the cutaway lock (6.6–12 s) =================
  const bx0 = 250, bx1 = 850, by0 = 900, by1 = 1480, cx0 = 300, cx1 = 800, cy0 = 960, cy1 = 1430;
  const T0 = ST.v03 - 0.7;
  PEN([[bx0 - 30, by0], [bx1 + 30, by0]], { layer: 'light', w: 1.3, p: 0.5 }, T0, 0.06);
  PEN([[bx0 - 30, by1], [bx1 + 30, by1]], { layer: 'light', w: 1.3, p: 0.5 }, T0 + 0.07, 0.06);
  PEN([[550, 560], [550, 1660]], { layer: 'light', w: 1.3, p: 0.5 }, T0 + 0.14, 0.07);
  const shO = [[330, by0], [330, 760], ...ell(550, 760, 220, 200, 0, Math.PI, TAU, 30).slice(1), [770, by0]];
  const shI = [[410, by0], [410, 770], ...ell(550, 770, 140, 130, 0, Math.PI, TAU, 26).slice(1), [690, by0]];
  PEN(shO, { w: 2.8, ta: 0.04, tb: 0.05 }, T0 + 0.25, 0.42);
  PEN(shI, { w: 2.4, ta: 0.04, tb: 0.05 }, T0 + 0.7, 0.34);
  const body = rrect(bx0, by0, bx1, by1, 34), cav = rrect(cx0, cy0, cx1, cy1, 16);
  PEN(closeP(body), { w: 2.9, smooth: false, ta: 0.03, tb: 0.03 }, T0 + 1.08, 0.5);
  PEN(closeP(cav), { w: 2.2, smooth: false, ta: 0.03, tb: 0.03 }, T0 + 1.62, 0.32);
  // hatching on the cut wall (construction-light)
  for (let k = 0; k < 9; k++) { const y = by0 + 40 + k * 60; PEN([[bx0 + 6, y + 18], [cx0 - 6, y - 10]], { layer: 'light', w: 1.2, p: 0.6 }, T0 + 1.96 + k * 0.012, 0.03); PEN([[cx1 + 6, y + 18], [bx1 - 6, y - 10]], { layer: 'light', w: 1.2, p: 0.6 }, T0 + 2.07 + k * 0.012, 0.03); }
  // plug and keyway
  const plug = rrect(470, 1000, 600, cy1, 22);
  PEN(closeP(plug), { w: 2.4, smooth: false, ta: 0.03, tb: 0.03 }, T0 + 2.2, 0.26);
  const slot = [[527, 1180], [545, 1180], [545, by1 + 2], [527, by1 + 2]];
  PEN([[527, by1], [527, 1180], [545, 1180], [545, by1]], { w: 1.8, smooth: false, ta: 0.05, tb: 0.05 }, T0 + 2.48, 0.12);
  // pin stacks: key pin (in the plug), driver pin, spring
  const rows = [1060, 1140, 1220, 1300], kp = [], dp = [];
  let t = T0 + 2.62;
  rows.forEach((y, i) => {
    const k0 = 548 + i * 6, K = rrect(k0, y - 13, 600, y + 13, 8), D = rrect(600, y - 13, 668, y + 13, 8);
    kp.push(K); dp.push(D);
    PEN(closeP(K), { w: 1.9, smooth: false, ta: 0.05, tb: 0.05 }, t, 0.07);
    PEN(closeP(D), { w: 1.9, smooth: false, ta: 0.05, tb: 0.05 }, t + 0.08, 0.07);
    const sp = []; for (let j = 0; j <= 12; j++) sp.push([668 + j * 10, y + (j % 2 ? -14 : 14) * (j === 0 || j === 12 ? 0 : 1)]);
    PEN(sp, { w: 1.6, smooth: false, ta: 0.05, tb: 0.05, p: 0.85 }, t + 0.16, 0.1);
    t += 0.28;
  });
  PEN([[600, 1010], [600, 1420]], { layer: 'light', w: 1.2, p: 0.55 }, t, 0.06);                        // shear line
  // colour as a pass
  const DRAIN = [[722, cy1 - 4], [742, cy1 - 4], [742, by1 + 6], [722, by1 + 6]];
  t = T0 + 3.85;
  BLOB(body, C2.steel, { dx: 9, dy: 7, a: 0.88, holes: [cav], ang: -0.5, sp: 12 }, t, 0.3);
  BLOB(shO.concat(shI.slice().reverse()), C2.shackle, { dx: 8, dy: 6, a: 0.85, ang: 0.7, sp: 10 }, t + 0.3, 0.2);
  BLOB(plug, C2.plug, { dx: 6, dy: 5, a: 0.85, holes: [slot], ang: 0.3, sp: 8 }, t + 0.5, 0.12);
  const pinCol = (P, col, dk, t0, d, o = {}) => { BLOB(P, col, { dx: 4, dy: 4, a: 0.92, amp: 0.8, ang: 0, sp: 6, ...o }, t0, d); };
  rows.forEach((y, i) => { pinCol(kp[i], C2.brass, 0, t + 0.62 + i * 0.05, 0.04); pinCol(dp[i], C2.brass, 0, t + 0.64 + i * 0.05, 0.04); });
  BLOB(rrect(cx0, cy0, 470, cy1, 12), C2.steelDk, { dx: 6, dy: 6, a: 0.18, ang: -0.5, sp: 14, stop: 0.55 }, t + 0.9, 0.12);   // a shadow block left half done
  CUE.rain = [ST.v03 + 1.3, ST.v03 + 4.2];
  arrow([[330 + 40, 640], [372, 760], [372, 880]], { w: 4.2, head: 18 }, wt('v03', 'top') - 0.1, 0.28);
  arrow([[770 - 40, 640], [728, 760], [728, 880]], { w: 4.2, head: 18 }, wt('v03', 'top') + 0.2, 0.28);

  // ================= D. water inside, the pins (12–16 s) =================
  const WL = 1196, pinsAll = kp.concat(dp);
  const waterP = [[cx0 + 2, WL], [cx1 - 2, WL], [cx1 - 2, cy1 - 2], [cx0 + 2, cy1 - 2]];
  BLOB(waterP, C2.water, { dx: 5, dy: 4, a: 0.85, cuts: [plug], ang: 0, sp: 9 }, ST.v04 - 0.05, 0.6);
  PEN(Array.from({ length: 22 }, (_, i) => [cx0 + 10 + i * 22.4, WL + (i % 2 ? 3 : -3)]), { w: 1.6, p: 0.8, ta: 0.1, tb: 0.1 }, ST.v04 + 0.55, 0.22);
  // swatch strip: water · rust · ice · dry
  const chip = i => rrect(130 + i * 220, 1830, 300 + i * 220, 1910, 12);
  const chipL = ['water', 'rust', 'ice', 'dry'];
  PEN([[110, 1805], [1000, 1805]], { layer: 'light', w: 1.2, p: 0.5 }, ST.v04 + 0.9, 0.1);
  const swatch = (i, col, t0) => { PEN(closeP(chip(i)), { w: 1.8, smooth: false, ta: 0.04, tb: 0.04 }, t0, 0.12); BLOB(chip(i), col, { dx: 8, dy: 7, a: 0.9, ang: -0.4, sp: 10 }, t0 + 0.13, 0.12);
    TXT(chipL[i], 150 + i * 220, 1975, 42, { f: 'CM', k: 0.8 }, t0 + 0.27, 0.22); };
  swatch(0, C2.water, ST.v04 + 1.0);
  const tp = wt('v04', 'pins');
  PEN([[820, 1050], [700, 1060]], { w: 1.5, p: 0.75, ta: 0.1, tb: 0.3 }, tp - 0.55, 0.1);
  TXT('springs', 830, 1062, 44, { f: 'CM', k: 0.8 }, tp - 0.42, 0.45);

  // ================= E. rust, then ice (16–21 s) =================
  const wet = [2, 3];
  const tr = wt('v05', 'rust');
  wet.forEach((i, n) => { pinCol(kp[i], C2.rust, 0, tr + n * 0.1, 0.12, { replace: true }); pinCol(dp[i], C2.rust, 0, tr + 0.05 + n * 0.1, 0.12, { replace: true }); });
  PEN([[820, 1262], [700, 1262]], { w: 1.5, p: 0.75, ta: 0.1, tb: 0.3 }, tr + 0.35, 0.08);
  TXT('rust', 830, 1274, 46, { f: 'CB', k: 0.85 }, tr + 0.45, 0.25);
  swatch(1, C2.rust, tr + 0.75);
  const tf = wt('v05', 'freezes');
  BLOB(waterP, C2.ice, { dx: 5, dy: 4, a: 0.95, cuts: [plug].concat(pinsAll), ang: 0.4, sp: 10, replace: true }, tf - 0.2, 0.45);
  [[[320, 1250], [380, 1300], [370, 1360], [420, 1410]], [[640, 1350], [700, 1320], [760, 1370]], [[350, 1220], [420, 1240]], [[700, 1400], [740, 1340], [790, 1330]]]
    .forEach((P, i) => PEN(P, { layer: 'light', w: 1.6, p: 0.9, smooth: false }, tf + 0.3 + i * 0.08, 0.08));
  PEN([[820, 1352], [780, 1352]], { w: 1.5, p: 0.75, ta: 0.1, tb: 0.3 }, tf + 0.66, 0.06);
  TXT('ice', 830, 1364, 46, { f: 'CB', k: 0.85 }, tf + 0.74, 0.2);
  swatch(2, C2.ice, tf + 1.0);

  // ================= F. the key won't turn (21–23 s) =================
  const tk = ST.v06 - 0.6;
  const bow = ell(536, 1585, 58, 52, 0, 0, TAU, 40), bowHole = ell(536, 1600, 16, 16, 0, 0, TAU, 16);
  PEN([[530, 1200], [530, 1532]], { w: 2.0, ta: 0.05, tb: 0.05 }, tk, 0.12);
  PEN([[542, 1200], [542, 1532]], { w: 2.0, ta: 0.05, tb: 0.05 }, tk + 0.12, 0.12);
  PEN(closeP(bow), { w: 2.4, ta: 0.05, tb: 0.05 }, tk + 0.26, 0.18);
  PEN(closeP(bowHole), { w: 1.8, ta: 0.05, tb: 0.05 }, tk + 0.45, 0.06);
  BLOB(bow, C2.brass, { dx: 6, dy: 5, a: 0.85, holes: [bowHole], ang: -0.6, sp: 8 }, tk + 0.52, 0.1);
  const tt = wt('v06', 'turn');
  arrow(ell(536, 1585, 100, 92, 0, -2.6, -1.2, 18), { w: 4.6, head: 20 }, tt - 0.15, 0.3);
  const xX = 660, xY = 1540;
  PEN([[xX - 30, xY - 30], [xX + 30, xY + 30]], { layer: 'coral', w: 6, ta: 0.05, tb: 0.1 }, tt + 0.22, 0.08);
  PEN([[xX + 30, xY - 30], [xX - 30, xY + 30]], { layer: 'coral', w: 6, ta: 0.05, tb: 0.1 }, tt + 0.32, 0.08);
  CUE.x = tt + 0.32;

  // ================= G. silence: the hole redrawn as a channel (22.9–25.2 s) =================
  const tg = ST.v06 + 1.9;
  OCC(DRAIN, tg + 0.3);
  PEN([[722, cy1 - 6], [722, by1 + 8]], { w: 2.6, ta: 0.05, tb: 0.05, wob: 0.3 }, tg + 0.35, 0.6);
  PEN([[742, cy1 - 6], [742, by1 + 8]], { w: 2.6, ta: 0.05, tb: 0.05, wob: 0.3 }, tg + 1.0, 0.6);
  CUE.channel = tg + 0.35;

  // ================= H. a drain (25.3–28 s) =================
  BLOB(waterP, C2.water, { dx: 5, dy: 4, a: 0.85, cuts: [plug].concat(pinsAll), ang: 0, sp: 9, replace: true }, ST.v07 + 0.1, 0.35);
  const td = wt('v07', 'drain');
  PEN([[742 + 12, by1 + 30], [800, 1560]], { layer: 'coral', w: 2.6, ta: 0.1, tb: 0.2 }, td - 0.2, 0.1);
  TXT('drain', 806, 1590, 56, { f: 'CB', k: 0.88, layer: 'coral' }, td - 0.08, 0.35);

  // ================= I. it drains, the pins dry back to brass (28–32 s) =================
  const t8 = ST.v08 + 0.1, levels = [1196, 1255, 1315, 1375, cy1 - 2];
  for (let k = 0; k < 4; k++) {
    const P = [[cx0 + 1, levels[k] - 6], [cx1 - 1, levels[k] - 6], [cx1 - 1, levels[k + 1] + (k === 3 ? 6 : 0)], [cx0 + 1, levels[k + 1] + (k === 3 ? 6 : 0)]];
    BLOB(P, '#ffffff', { dx: 5, dy: 4, a: 0.0, cuts: [plug].concat(pinsAll), ang: 0, sp: 9, replace: true }, t8 + k * 0.62, 0.5);
  }
  CUE.drain = [t8, t8 + 2.9];
  wet.forEach((i, n) => { pinCol(kp[i], C2.brass, 0, ST.v08 + 2.0 + n * 0.25, 0.2, { replace: true }); pinCol(dp[i], C2.brass, 0, ST.v08 + 2.1 + n * 0.25, 0.2, { replace: true }); });
  swatch(3, C2.brass, ST.v08 + 2.8);

  // ================= J. oil here (32.7–36.3 s) =================
  const to = ST.v09 + 0.15;
  const can = rrect(870, 1655, 995, 1765, 16);
  PEN(closeP(can), { w: 2.5, ta: 0.05, tb: 0.05 }, to, 0.3);
  PEN([[880, 1668], [600, 1505]], { w: 2.4, ta: 0.05, tb: 0.05 }, to + 0.32, 0.2);
  PEN([[890, 1690], [616, 1497]], { w: 2.0, ta: 0.05, tb: 0.05 }, to + 0.54, 0.18);
  PEN([[905, 1655], [910, 1625], [955, 1625], [960, 1655]], { w: 2.0, ta: 0.05, tb: 0.05 }, to + 0.74, 0.14);
  BLOB(can, C2.can, { dx: 8, dy: 6, a: 0.85, ang: -0.6, sp: 10, stop: 0.55 }, to + 0.92, 0.2);   // half coloured: still drawing
  const tsp = wt('v09', 'oil');
  for (let k = 0; k < 4; k++) PEN([[592 - k * 4, 1500 - k * 3], [576 - k * 8, 1492 - k * 6]], { layer: 'coral', w: 3.2, ta: 0.1, tb: 0.1 }, tsp + k * 0.09, 0.06);
  TXT('oil the', 1005, 1722, 44, { f: 'CB', k: 0.85 }, wt('v09', 'keyhole') - 0.35, 0.25);
  TXT('keyhole', 1005, 1772, 46, { f: 'CB', k: 0.85, layer: 'coral' }, wt('v09', 'keyhole') - 0.1, 0.3);

  // ================= K. the whole page, the title last (36.5– ) =================
  const T10 = ST.v10 - 0.1;
  const title = TXT('Tiny hole. Big job.', 80, 2150, 112, { f: 'CB', k: 0.82, jit: 0.5 }, T10, 1.3);
  const tc = title.T.chars, wx_ = (i0, i1) => [80 + tc[i0].ox - 6, 80 + tc[i1].ox + tc[i1].adv + 6];
  const [m0, m1] = wx_(11, 17);
  BLOB([[m0, 2084], [m1, 2080], [m1 + 4, 2156], [m0 - 4, 2162]], C.mustard, { dx: 12, dy: 10, a: 0.86, amp: 2.4, ang: -0.12, sp: 13 }, T10 + 1.4, 0.2);
  PEN([[84, 2186], [400, 2178], [700, 2188], [990, 2176]], { layer: 'coral', w: 5.5, ta: 0.06, tb: 0.25, wob: 1.1 }, T10 + 1.65, 0.16);
  CUE.done = T10 + 1.85;

  // ================= camera =================
  CAM = [
    { t: 0.00, x: 385, y: 215, z: 1.5, r: -2.0, k: 'd' },
    { t: 1.45, x: 392, y: 220, z: 1.45, r: -1.8, k: 'd' },
    { t: 2.35, x: 535, y: 330, z: 1.12, r: -1.2, k: 'g' },                 // pinch out: the lock
    { t: ST.v02 - 0.2, x: 545, y: 335, z: 1.14, r: -1.0, k: 'd' },
    { t: ST.v02 + 0.6, x: 600, y: 300, z: 1.28, r: -0.6, k: 'g' },
    { t: T0 - 0.15, x: 610, y: 305, z: 1.3, r: -0.5, k: 'd' },
    { t: T0 + 0.7, x: 550, y: 1080, z: 0.98, r: 2.6, k: 'g' },             // two-finger turn down the page to the big lock
    { t: ST.v04 - 0.7, x: 552, y: 1090, z: 1.0, r: 2.3, k: 'd' },
    { t: ST.v04 + 0.15, x: 620, y: 1230, z: 1.45, r: 1.0, k: 'g' },         // push into the cutaway
    { t: CUE.x - 0.02, x: 625, y: 1250, z: 1.5, r: 0.8, k: 'd' },
    { t: CUE.x + 0.14, x: 610, y: 1300, z: 1.78, r: 0.8, k: 'p' },         // the key won't turn: punch in
    { t: tg - 0.1, x: 610, y: 1290, z: 1.62, r: 0.6, k: 'g' },
    { t: tg + 1.7, x: 735, y: 1465, z: 3.1, r: 0.0, k: 'i' },              // the silence: an extreme push on the hole
    { t: ST.v07 + 1.6, x: 738, y: 1470, z: 2.9, r: 0.0, k: 'd' },
    { t: ST.v08 + 0.3, x: 640, y: 1400, z: 1.4, r: -1.0, k: 'g' },         // pull back: watch it drain
    { t: ST.v09 - 0.6, x: 648, y: 1405, z: 1.42, r: -1.0, k: 'd' },
    { t: ST.v09 + 0.3, x: 815, y: 1610, z: 1.45, r: -2.2, k: 'g' },        // pan right: the oil can
    { t: ST.v10 - 0.9, x: 818, y: 1612, z: 1.47, r: -2.0, k: 'd' },
    { t: ST.v10 - 0.05, x: 550, y: 1120, z: 0.84, r: 0.0, k: 'g' },        // the whole page
    { t: FULL, x: 550, y: 1118, z: 0.845, r: 0.0, k: 'd' }];
  CAM.forEach((b, i) => { if (i && (b.k === 'g' || b.k === 'p' || b.k === 'i') && b.t > CAM[i - 1].t) SFX.push({ t: CAM[i - 1].t, type: b.k === 'p' ? 'punch' : 'gesture', d: b.t - CAM[i - 1].t, pan: 0 }); });
  SFX.push({ t: CUE.rain[0], type: 'rain', d: CUE.rain[1] - CUE.rain[0], pan: 0 }, { t: CUE.channel, type: 'channel', d: 1.3, pan: 0 });

  // ---------- screen-space actors: rain on the lock, drops from the drain ----------
  DYN.push({ t0: CUE.rain[0], t1: CUE.rain[1], draw(t, c) {
    const u = t - CUE.rain[0], fade = clamp(u / 0.3) * clamp((CUE.rain[1] - t) / 0.4);
    ctx.save(); ctx.strokeStyle = 'rgba(111,159,182,0.75)'; ctx.lineCap = 'round'; ctx.globalAlpha = fade;
    for (let i = 0; i < 70; i++) { const sx = h2(i, 3) * 1300 - 110, sp = 900 + h2(i, 5) * 500, ph = h2(i, 9) * 3;
      const y = ((u + ph) * sp) % 2200 - 200, x = sx + y * 0.08; ctx.lineWidth = 2.5 + h2(i, 11) * 2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 5, y + 46); ctx.stroke(); }
    ctx.restore(); } });
  DYN.push({ t0: CUE.drain[0] - 0.1, t1: CUE.drain[1] + 1.4, draw(t, c) {
    ctx.save(); ctx.fillStyle = '#7fb0c8';
    for (let i = 0; i < 16; i++) { const s0 = CUE.drain[0] + i * 0.19, u = t - s0; if (u < 0 || u > 1.2) continue;
      const [X, Y] = toScreen(c, 732, 1488), y = Y + 0.5 * 2600 * u * u, r = (7 + h2(i, 4) * 4) * c.z / 1.4;
      ctx.globalAlpha = clamp(1 - (u - 0.8) / 0.4);
      ctx.beginPath(); ctx.moveTo(X, y - r * 2.2); ctx.quadraticCurveTo(X + r, y - r * 0.2, X, y + r); ctx.quadraticCurveTo(X - r, y - r * 0.2, X, y - r * 2.2); ctx.fill(); }
    ctx.restore(); } });
}
