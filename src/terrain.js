// Island shape, shared by the rules and the graphics. No rendering code in here.
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v);
};
export const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1, y * 2.1) * .3 + noise(x * 4.3, y * 4.3) * .15;
export function makeRng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

export const VX = -28, VZ = -34;                 // volcano
export const MANSION = { x: 25, z: -14 };
export const DOCK = { x: 2, z: 30 };             // where goods are stored
export const FERTILE = { x: -44, z: 10, rx: 15, rz: 11 };

function H0(x, z) {
  const n = fbm(x * .05 + 9, z * .05 + 4);
  const d = Math.hypot(x / 78, z / 56) + (n - .5) * .28;
  const land = ss(1.0, .74, d);
  let h = -6 + land * 9;
  h = lerp(h, -5, ss(24, 13, Math.hypot((x - 2) / 1.3, z - 53)));
  const r = Math.hypot(x - VX, z - VZ), a = Math.atan2(z - VZ, x - VX);
  const ridge = 1 + (noise(a * 3.2 + 20, r * .06) - .5) * .5 * ss(3, 14, r);
  let v = 46 * Math.pow(Math.max(0, 1 - r / 40), 1.55) * ridge;
  if (r < 7) v = Math.min(v, 28 + r * .55);
  const hill = ss(24, 11, Math.hypot(x - 25, z + 13)) * 9;
  return h + (v + hill) * land + (fbm(x * .13, z * .13) - .5) * 1.3 * land;
}
const padH = H0(25, -13);
export function H(x, z) {
  const h = H0(x, z), d = Math.hypot(x - 25, z + 13);
  return d < 19 ? lerp(h, padH, ss(19, 12, d)) : h;
}
export const roads = [
  [[2, 27], [2, 21], [3, 12], [1, 4], [8, 1], [17, 3], [25, 0], [25, -4]],
  [[3, 12], [-10, 13], [-20, 9], [-32, 9], [-42, 12]],
  [[3, 12], [16, 13], [30, 13], [44, 6], [52, 2]],
];
export function roadDist(x, z) {
  let m = 99;
  for (const r of roads) for (let i = 0; i < r.length - 1; i++) {
    const [ax, az] = r[i], [bx, bz] = r[i + 1], dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1);
    m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return m;
}
// bananas like it low and warm
export const grove = (x, z) => clamp(1.15 - (H(x, z) - 1) / 9, 0, 1);
export const fertile = (x, z) => Math.hypot((x - FERTILE.x) / FERTILE.rx, (z - FERTILE.z) / FERTILE.rz) < 1;

// ---- navigation grid ----
export const CS = 2, GW = 96, GH = 76, X0 = -96, Z0 = -76, NC = GW * GH;
export const cellAt = (x, z) => clamp(Math.floor((z - Z0) / CS), 0, GH - 1) * GW + clamp(Math.floor((x - X0) / CS), 0, GW - 1);
export const cellX = c => X0 + (c % GW + .5) * CS;
export const cellZ = c => Z0 + (Math.floor(c / GW) + .5) * CS;
export const DECK_Y = 1.53;
export const LAND = new Uint8Array(NC), DECK = new Uint8Array(NC), CH = new Float32Array(NC);
for (let c = 0; c < NC; c++) CH[c] = H(cellX(c), cellZ(c));
for (let c = 0; c < NC; c++) {
  const x = cellX(c), z = cellZ(c);
  if ((x > 0 && x < 4 && z > 26 && z < 50) || (x > -8 && x < 8 && z > 44 && z < 50)) { DECK[c] = 1; LAND[c] = 1; continue; }
  const i = c % GW, j = Math.floor(c / GW);
  if (i < 1 || j < 1 || i > GW - 2 || j > GH - 2 || CH[c] < .35) continue;
  LAND[c] = Math.max(Math.abs(CH[c + 1] - CH[c - 1]), Math.abs(CH[c + GW] - CH[c - GW])) < 5.6 ? 1 : 0;
}
export const groundY = (x, z) => DECK[cellAt(x, z)] ? Math.max(DECK_Y, H(x, z)) : H(x, z);
// first dry spot walking from the sea (a) toward land (b)
export function shore(ax, az, bx, bz) {
  for (let t = 0; t <= 1; t += .005) { const x = lerp(ax, bx, t), z = lerp(az, bz, t); if (H(x, z) > .55 && LAND[cellAt(x, z)]) return { x, z }; }
  return { x: bx, z: bz };
}

// ---- gold: where the veins are; nothing much grows on them ----
export const VEINS = [[12, -36, 13, 1], [-46, -17, 10, .72], [-6, -21, 9, .45]]; // x, z, reach, richness
const bare = (x, z) => (x > -2 && x < 25 && z < -17 && Math.hypot((x - 11) / 14, (z + 33) / 18) < 1) || Math.hypot(x + 46, z + 15) < 7.5 || Math.hypot(x + 6, z + 19) < 6.5;

// ---- trees (used for looks and for siting lumber camps) ----
export const TREES = [], PALMS = [];
{
  const rnd = makeRng(41), rr = (a, b) => a + rnd() * (b - a);
  for (let i = 0; i < 9000; i++) {
    const x = rr(-80, 80), z = rr(-58, 52), y = H(x, z), r = Math.hypot(x - VX, z - VZ);
    if (roadDist(x, z) < 2.4 || Math.hypot(x - 25, z + 13) < 13.5 || Math.hypot(x - 32, z) < 8 || DECK[cellAt(x, z)] || Math.hypot(x - 2, z - 26) < 6) continue;
    if (y > .7 && y < 2.3 && PALMS.length < 170 && rnd() < .3) PALMS.push([x, z, rr(.65, 1.1), rr(-.1, .1)]);
    else if (y > 2.4 && y < 19 && TREES.length < 1050 && (fbm(x * .08, z * .08) > .47 || y > 6) && !(z > -3 && x > -30 && x < 42) && !fertile(x, z)) TREES.push([x, z, rr(.65, 1.25) * (r < 30 ? .85 : 1), 0]);
  }
}
for (const L of [TREES, PALMS]) L.splice(0, L.length, ...L.filter(t => !bare(t[0], t[1])));
export const treesNear = (x, z, r) => { let n = 0; for (const t of TREES) if ((t[0] - x) ** 2 + (t[1] - z) ** 2 < r * r) n++; return n; };

// ---- natural resources, 0 (none) to 1 (best) ----
export const soil = (x, z) => clamp(1.3 - .72 * Math.hypot((x - FERTILE.x) / FERTILE.rx, (z - FERTILE.z) / FERTILE.rz) + (noise(x * .11 + 3, z * .11 + 8) - .5) * .35, 0, 1);
export const gold = (x, z) => { let g = 0; for (const [a, b, r, n] of VEINS) g = Math.max(g, n * clamp(1.5 * (1 - Math.hypot(x - a, z - b) / r), 0, 1)); return g; };
export const forest = (x, z) => clamp(treesNear(x, z, 13) / 45, 0, 1);
export const fish = (x, z) => { // open water close by, richer where the shoals are
  let wet = 0, n = 0; for (let r = 6; r <= 15; r += 4.5) for (let a = 0; a < 6.28; a += .52) { const X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; n++; if (H(X, Z) < -.2) wet += .45 + 1.1 * noise(X * .045 + 31, Z * .045 + 17); } return clamp(wet / n * 2, 0, 1);
};
