// Building, ship and plant models, all made from simple shapes in code.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeRng, clamp } from './terrain.js';
const rnd = makeRng(7), rr = (a, b) => a + rnd() * (b - a), pick = a => a[Math.floor(rnd() * a.length)];
export const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
export const MAT1 = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }); // solid shapes: skips their unseen back faces
export const GOLD = new THREE.MeshStandardMaterial({ color: '#ffbf3a', roughness: .28, metalness: .65, emissive: '#7a4300', emissiveIntensity: .55 });
export const COPPER = new THREE.MeshStandardMaterial({ color: '#e0803f', roughness: .3, metalness: .6, emissive: '#5a2008', emissiveIntensity: .5 });
export const GLOW = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.75, .6) });
export class Kit {
  constructor() { this.p = []; this.g = []; this.gold = []; this.cop = []; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, jitter = .05, list = this.p) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute('uv');
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(1, 1, 1)));
    g.computeVertexNormals();
    const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3), k = 1 + rr(-jitter, jitter) * 2;
    for (let i = 0; i < n; i++) { a[i * 3] = c.r * k; a[i * 3 + 1] = c.g * k; a[i * 3 + 2] = c.b * k; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    list.push(g); return this;
  }
  box(w, h, d, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, j) { return this.add(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, rx, ry, rz, j); }
  cyl(r1, r2, h, c, x = 0, y = 0, z = 0, s = 8, rx = 0, ry = 0, rz = 0) { return this.add(new THREE.CylinderGeometry(r1, r2, h, s), c, x, y + h / 2, z, rx, ry, rz); }
  beam(ax, ay, az, bx, by, bz, r, c) {
    const a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz), d = b.clone().sub(a), L = d.length();
    const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), 'YXZ');
    a.add(b).multiplyScalar(.5);
    return this.add(new THREE.CylinderGeometry(r, r, L, 5), c, a.x, a.y, a.z, e.x, e.y, e.z);
  }
  win(x, y, z, ry = 0, w = .55, h = .75) {
    const ox = Math.sin(ry), oz = Math.cos(ry);
    this.box(w + .22, h + .22, .1, '#4a2f1d', x, y - .11, z, 0, ry);
    this.add(new THREE.BoxGeometry(w, h, .08), '#fff', x + ox * .05, y + h / 2, z + oz * .05, 0, ry, 0, 0, this.g);
    return this.box(.07, h, .06, '#4a2f1d', x + ox * .1, y, z + oz * .1, 0, ry);
  }
  lantern(x, y, z, r = .17) {
    this.add(new THREE.IcosahedronGeometry(r, 1), '#fff', x, y, z, 0, 0, 0, 0, this.g);
    return this.box(r * 2, .07, r * 2, '#2a2020', x, y + r, z);
  }
  // shingled gable roof, ridge along x
  roof(w, d, h, c, x, y, z, o = .45, rows = 5, sag = 0) {
    for (const s of [1, -1]) for (let i = 0; i < rows; i++) {
      const run = d / 2 + o, L = Math.hypot(run, h), t = (i + .5) / rows, ang = Math.atan2(h, run);
      this.box(w + o * 2 + rr(-.12, .12), .17, L / rows * 1.22, c, x + rr(-.05, .05), y + h * (1 - t) + sag * Math.sin(t * 3), z + s * run * t, s * ang + s * .06, 0, rr(-.012, .012), .09);
    }
    this.box(w + o * 2 + .15, .22, .3, c, x, y + h, z, 0, 0, 0, .1);
    for (const s of [1, -1]) {
      const g = new THREE.BufferGeometry(), X = x + s * w / 2;
      g.setAttribute('position', new THREE.Float32BufferAttribute([X, y, z - d / 2, X, y, z + d / 2, X, y + h * d / (d + o * 2) + .1, z], 3));
      this.add(g, '#a88560');
    }
    return this;
  }
  frame(w, h, d, wall, x = 0, y = 0, z = 0, wood = '#5b3a24') {
    this.box(w, h, d, wall, x, y, z);
    for (const sx of [1, -1]) for (const sz of [1, -1]) this.box(.26, h, .26, wood, x + sx * w / 2, y, z + sz * d / 2);
    this.box(w + .15, .2, d + .15, wood, x, y + h - .2, z); this.box(w + .15, .18, d + .15, wood, x, y, z);
    return this;
  }
  barrel(x, y, z, s = 1) { this.cyl(.3 * s, .3 * s, .75 * s, '#8a5a30', x, y, z, 9); this.cyl(.33 * s, .33 * s, .09 * s, '#3b3230', x, y + .15 * s, z, 9); return this.cyl(.33 * s, .33 * s, .09 * s, '#3b3230', x, y + .5 * s, z, 9); }
  crate(x, y, z, s = .7) { return this.box(s, s, s, '#b08048', x, y, z, 0, rr(-.5, .5)); }
  flag(x, y, z, h, c = '#1b1b22', w = 1.6) {
    this.cyl(.06, .08, h, '#5b3a24', x, y, z, 6);
    const g = new THREE.PlaneGeometry(w, w * .6, 6, 1), a = g.attributes.position;
    for (let i = 0; i < a.count; i++) a.setZ(i, Math.sin((a.getX(i) + w / 2) * 3.2) * .14);
    return this.add(g, c, x + w / 2 + .05, y + h - w * .32, z);
  }
  // a ready-to-place object; geometry is merged once and shared between copies
  group() {
    if (!this.built) this.built = [[this.p, MAT, 1], [this.g, GLOW, 0], [this.gold, GOLD, 1], [this.cop, COPPER, 1]].filter(e => e[0].length).map(([l, m, s]) => [mergeGeometries(l), m, s]);
    const grp = new THREE.Group();
    for (const [g, m, s] of this.built) { const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = !!s; grp.add(me); }
    return grp;
  }
  geometry() { return mergeGeometries(this.p); }
}
const walls = ['#e9a35c', '#5fb0a6', '#e27d6b', '#f0cf7a', '#8cb6cf', '#c98f5a'], roofs = ['#9c4a33', '#b98a4a', '#6e6a68', '#a65b34', '#577f78'];
const st = ['#b9a88c', '#ad9c82', '#c4b497', '#a3937b'];
export const MODELS = {
  mansion() {
  const k = new Kit(), pink = '#f08a86', trim = '#fff3dc', roof = '#2f8f8a';
  k.box(21, 1.2, 11, '#cdb891', 0, -.6, 0); k.box(20, .3, 10, trim, 0, .6, 0);
  for (const s of [-1, 1]) {
    k.box(6, 5, 7, pink, s * 6.3, .9, -.5); k.box(6.4, .35, 7.4, trim, s * 6.3, 5.9, -.5); k.box(6.2, .22, 7.2, trim, s * 6.3, 3.3, -.5);
    k.roof(6, 7, 2, roof, s * 6.3, 6.2, -.5, .35);
    for (const x of [-1.9, 0, 1.9]) { k.win(s * 6.3 + x, 1.5, 3.02, 0, .7, 1.2); k.win(s * 6.3 + x, 4, 3.02, 0, .7, 1.2); }
    for (const z of [-2.5, -.5, 1.5]) { k.win(s * 9.32, 1.5, z, s * Math.PI / 2, .7, 1.2); k.win(s * 9.32, 4, z, s * Math.PI / 2, .7, 1.2); }
    k.cyl(1.25, 1.25, 8.6, pink, s * 9.4, .9, 3, 12); k.cyl(1.5, 1.5, .3, trim, s * 9.4, 8.3, 3, 12);
    k.add(new THREE.ConeGeometry(1.65, 2.6, 12), roof, s * 9.4, 9.9, 3); k.add(new THREE.SphereGeometry(.28, 10, 8), '#fff', s * 9.4, 11.3, 3, 0, 0, 0, 0, k.gold);
    k.win(s * 9.4, 6.4, 4.24, 0, .6, 1.1);
  }
  k.box(7.4, 7.4, 8, '#f69c92', 0, .9, 0); k.box(8, .45, 8.6, trim, 0, 8.3, 0);
  for (let i = -2; i <= 2; i++) { k.cyl(.27, .33, 5.6, trim, i * 1.55, .9, 5.2, 10); k.box(.8, .3, .8, trim, i * 1.55, 6.3, 5.2); }
  k.box(7.8, .5, 2.4, trim, 0, 6.55, 4.6);
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-4, 7.05, 5.7, 4, 7.05, 5.7, 0, 9, 5.7], 3)); k.add(g, trim); }
  k.add(new THREE.CylinderGeometry(.6, .6, .15, 16), '#fff', 0, 7.7, 5.75, Math.PI / 2, 0, 0, 0, k.gold);
  k.box(1.5, 2.8, .15, '#5a2b2b', 0, .9, 4.02); for (const x of [-2.3, 2.3]) k.win(x, 1.5, 4.03, 0, .9, 1.7);
  for (const x of [-2.3, 0, 2.3]) k.win(x, 4.6, 4.03, 0, .8, 1.3);
  k.cyl(2.9, 2.9, 1.6, pink, 0, 8.7, 0, 16); k.cyl(3.15, 3.15, .3, trim, 0, 10.2, 0, 16);
  for (let a = 0; a < 8; a++) k.win(Math.sin(a * .785) * 2.88, 9.05, Math.cos(a * .785) * 2.88, a * .785, .5, .8);
  k.add(new THREE.SphereGeometry(2.95, 20, 10, 0, 6.3, 0, Math.PI / 2), '#fff', 0, 10.5, 0, 0, 0, 0, 0, k.gold);
  k.add(new THREE.ConeGeometry(.3, 1.7, 8), '#fff', 0, 14, 0, 0, 0, 0, 0, k.gold); k.flag(0, 14.3, 0, 3.2, '#c02336', 2.4);
  for (let i = 0; i < 5; i++) k.box(6 - i * .3, .28, .6, trim, 0, .7 - i * .28, 6.2 + i * .55);
  // oversized gold statue of the ruler
  k.box(2, 1.6, 2, '#d8c7a4', 6.4, -.2, 7.6); k.box(2.4, .25, 2.4, trim, 6.4, 1.4, 7.6);
  const G = (g, x, y, z, rx = 0, rz = 0) => k.add(g, '#fff', 6.4 + x, y, 7.6 + z, rx, 0, rz, 0, k.gold);
  for (const s of [-1, 1]) G(new THREE.CylinderGeometry(.2, .24, 1.4, 8), s * .28, 2.35, 0);
  G(new THREE.CylinderGeometry(.6, .5, 1.5, 10), 0, 3.6, 0); G(new THREE.SphereGeometry(.42, 12, 10), 0, 4.75, 0);
  G(new THREE.CylinderGeometry(.75, .75, .12, 3), 0, 5.05, 0); G(new THREE.ConeGeometry(.5, .5, 8), 0, 5.3, 0);
  G(new THREE.CylinderGeometry(.14, .14, 1.4, 6), .85, 4.5, 0, 0, -.7); G(new THREE.BoxGeometry(.1, 2.2, .1), 1.4, 5.9, 0, 0, -.15); G(new THREE.CylinderGeometry(.14, .14, 1.1, 6), -.75, 3.7, 0, 0, -.6);
  for (const x of [-9, -6, 9.6]) { k.cyl(.1, .12, 2, '#3a3030', x, 0, 8, 6); k.lantern(x, 2.2, 8, .24); }
    return k;
  },
  tavern() {
  const k = new Kit(), w = '#5b3a24';
  k.box(8, 1, 6.4, '#8c8074', 0, -.6, 0); k.frame(7.4, 3, 5.6, '#e6c48c', 0, .4, 0); k.box(8.4, .3, 6.8, w, 0, 3.4, .2);
  k.frame(8, 2.7, 6.2, '#eccf9b', .1, 3.6, .15);
  for (const x of [-2.7, -.9, .9, 2.7]) k.beam(x - .7, 3.8, 3.32, x + .7, 6.1, 3.32, .09, w);
  k.roof(8, 6.2, 3.7, '#7b3f86', .1, 6.3, .15, .6, 6, .12);
  k.frame(2.2, 1.7, 2.2, '#eccf9b', -1.8, 7, 2.6); k.win(-1.8, 7.4, 3.75, 0, .8, .9); k.add(new THREE.ConeGeometry(2, 1.6, 4), '#7b3f86', -1.8, 9.4, 2.6, 0, .785);
  k.box(1.5, 2.2, .15, '#3a2114', 0, .5, 2.85); for (const x of [-2.4, 2.4]) k.win(x, 1.2, 2.84, 0, 1.2, 1.1);
  for (const x of [-2.8, 0, 2.8]) k.win(x, 4.3, 3.28, 0, .9, 1.1); for (const z of [-1.4, 1.4]) { k.win(4.14, 4.3, z, Math.PI / 2, .9, 1.1); k.win(3.74, 1.2, z, Math.PI / 2, .9, 1); }
  k.box(1.1, 4.2, 1.1, '#9a5a44', 2.9, 6.6, -1.4); k.box(1.4, .3, 1.4, '#6e4334', 2.9, 10.7, -1.4);
  // hanging mug sign
  k.box(.18, .18, 2.2, w, 3.9, 3.1, 4.1); k.cyl(.55, .5, 1.1, '#c98a3c', 3.9, 1.7, 4.8, 10); k.cyl(.62, .6, .3, '#fff6e0', 3.9, 2.7, 4.8, 10); k.add(new THREE.TorusGeometry(.33, .09, 6, 10), '#c98a3c', 4.5, 2.25, 4.8);
  for (const x of [-3.6, -1.1, 1.1]) k.lantern(x, 3, 3.6, .2);
  for (const [x, z] of [[-4.6, 3.4], [-4.6, 2.5], [-5.3, 3], [5, 1]]) k.barrel(x, 0, z, 1.2); k.barrel(-4.8, .9, 2.9, 1.2);
  for (const x of [-2.6, 1.8]) { k.cyl(.8, .8, .12, '#a06d3c', x, .85, 5.3, 10); k.cyl(.12, .12, .85, w, x, 0, 5.3); for (let a = 0; a < 4; a++) k.cyl(.22, .22, .5, w, x + Math.cos(a * 1.57 + .5) * 1.2, 0, 5.3 + Math.sin(a * 1.57 + .5) * 1.2, 7); }
    return k;
  },
  distillery() {
  const k = new Kit(), br = '#b2563c';
  k.box(8.4, 1, 6.4, '#8c8074', 0, -.6, 0); k.box(7.6, 4, 5.6, br, 0, .4, 0); for (let y = 1; y < 4; y += .8) k.box(7.7, .1, 5.7, '#8d4230', 0, y, 0);
  k.roof(7.6, 5.6, 2.4, '#4f6470', 0, 4.4, 0, .4); k.box(2.2, 2.6, .15, '#4a2f1d', -1.6, .4, 2.85); for (const x of [.8, 2.6]) k.win(x, 1.8, 2.83, 0, .9, 1.1);
  k.cyl(.65, 1, 9.5, '#a24c36', -2.6, .4, -2, 10); k.cyl(.85, .75, .5, '#5d3a30', -2.6, 9.7, -2, 10);
  const C = (g, x, y, z, rz = 0) => k.add(g, '#fff', x, y, z, 0, 0, rz, 0, k.cop);
  k.cyl(1.7, 1.8, .8, '#7b6e66', 6.3, 0, 1, 12); C(new THREE.SphereGeometry(1.6, 16, 12), 6.3, 2.2, 1); C(new THREE.CylinderGeometry(.28, .75, 2.2, 12), 6.3, 4.4, 1);
  C(new THREE.TorusGeometry(.9, .22, 8, 12, Math.PI), 5.4, 5.4, 1); C(new THREE.CylinderGeometry(.22, .22, 1.8, 8), 4.5, 4.6, 1);
  for (const [x, y, z] of [[-4.8, 0, 2], [-4.8, 0, 1.2], [-4.8, 0, .4], [-5.6, 0, 1.6], [-5.6, 0, .8], [-4.9, .85, 1.5], [-4.9, .85, .8], [3.6, 0, 4], [4.4, 0, 4.2]]) k.barrel(x, y, z, 1.15);
  k.lantern(-.1, 3, 3, .2);
    return k;
  },
  barracks() {
  const k = new Kit(); k.box(10, 1, 5.6, '#8c8074', 0, -.5, 0); k.box(9.4, 3.2, 5, '#c9bda4', 0, .5, 0); k.box(9.6, .3, 5.2, '#8c8074', 0, .5, 0);
  k.roof(9.4, 5, 2.3, '#a5302f', 0, 3.7, 0, .5); k.box(1.6, 2.2, .15, '#4a2f1d', 0, .5, 2.55); for (const x of [-3.5, -2, 2, 3.5]) k.win(x, 1.6, 2.53, 0, .6, 1);
  for (const x of [-4.4, 4.4]) k.flag(x, .5, 3.2, 6, '#c02336', 1.7);
  for (const x of [-3, 3]) { k.box(.12, 1.9, .12, '#5b3a24', x, 0, 5); k.box(1.2, .12, .12, '#5b3a24', x, 1.3, 5); k.cyl(.3, .3, .9, '#d9b768', x, .8, 5); k.add(new THREE.SphereGeometry(.24, 8, 6), '#d9b768', x, 1.95, 5); }
  k.lantern(0, 3.1, 2.9, .2);
    return k;
  },
  lumber() {
  const k = new Kit(); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(.35, 3, .35, '#5b3a24', a * 3, 0, b * 2);
  k.roof(6.5, 4.4, 1.7, '#8c6a3c', 0, 3, 0, .5); k.box(4.5, .25, 1, '#a87a44', 0, 1, 0); k.add(new THREE.CylinderGeometry(.9, .9, .06, 18), '#c7ccd0', .6, 1.3, 0, Math.PI / 2);
  for (const [n, y] of [[4, .4], [3, 1.05], [2, 1.7]]) for (let i = 0; i < n; i++) k.add(new THREE.CylinderGeometry(.36, .36, 4, 8), '#8a5a30', -5.5, y, (i - (n - 1) / 2) * .75, 0, 0, Math.PI / 2, .12);
    return k;
  },
  goldmine() {
    const k = new Kit(), rock = ['#6f645c', '#7d7066', '#5f554f', '#8a7c6e'];
    for (const [x, y, z, s] of [[-1.7, 1, -1.5, 2], [1.7, .9, -1.6, 2.1], [0, 1.9, -1.9, 2.2], [-2.3, .4, .2, 1.3], [2.3, .4, .1, 1.35], [-.9, 3.1, -1.7, 1.3], [1.1, 2.9, -1.8, 1.4]]) k.add(new THREE.DodecahedronGeometry(s, 0), pick(rock), x, y, z, rr(0, 3), rr(0, 3), 0, .12);
    k.box(2, 2.5, 1.4, '#17110f', 0, 0, .05, 0, 0, 0, 0); // the dark way in
    for (const s of [-1, 1]) k.box(.34, 2.9, .4, '#6b4529', s * 1.15, 0, .95, 0, 0, s * .05); k.box(3.1, .4, .5, '#7d5230', 0, 2.8, .95); k.beam(-1.1, 1.9, 1, -.4, 2.8, 1, .1, '#6b4529'); k.beam(1.1, 1.9, 1, .4, 2.8, 1, .1, '#6b4529');
    for (const s of [-.42, .42]) k.box(.09, .1, 3, '#55585e', s, .06, 2, 0, 0, 0, 0); for (let i = 0; i < 5; i++) k.box(1.3, .07, .2, '#5b3a24', 0, 0, .8 + i * .55);
    k.box(1.15, .7, 1.3, '#7d5230', 0, .42, 2.3); k.box(1.25, .1, 1.4, '#3b3230', 0, 1.06, 2.3); for (const x of [-.45, .45]) for (const z of [1.9, 2.7]) k.add(new THREE.CylinderGeometry(.24, .24, .1, 10), '#33343a', x * 1.25, .28, z, 0, 0, Math.PI / 2);
    for (let i = 0; i < 9; i++) k.add(new THREE.DodecahedronGeometry(rr(.17, .3), 0), '#fff', rr(-.4, .4), 1.2 + rr(0, .25), 2.3 + rr(-.45, .45), rr(0, 3), 0, 0, 0, k.gold);
    for (const [x, y, z] of [[-1.9, 1.9, -.1], [2.1, 1.7, -.1], [.3, 3.7, -.7], [-2.6, .9, 1.1], [2.7, .8, .9]]) k.add(new THREE.OctahedronGeometry(.27, 0), '#fff', x, y, z, .5, .6, .2, 0, k.gold);
    k.crate(-2.1, 0, 2.1); k.barrel(2.2, 0, 2.2); k.lantern(1.5, 2.2, 1.3, .2); return k;
  },
  fishing() {
  const k = new Kit(); for (const a of [-1.6, 0, 1.6]) for (const b of [-1.5, 1.5, 4]) k.cyl(.14, .16, 4, '#5b3a24', a, -3, b, 6);
  k.box(4.2, .2, 7, '#93683c', 0, .9, 1.4); k.frame(3.4, 2.1, 2.8, '#7fb3c4', 0, 1.1, -.3); k.roof(3.4, 2.8, 1.6, '#c79a4e', 0, 3.2, -.3, .5, 4, .08); k.win(.8, 1.8, 1.12); k.box(.8, 1.5, .1, '#4a2f1d', -.7, 1.1, 1.13);
  k.beam(-2, 1, 4.6, -2, 3, 4.6, .07, '#5b3a24'); k.beam(2, 1, 4.6, 2, 3, 4.6, .07, '#5b3a24'); k.beam(-2, 2.9, 4.6, 2, 2.9, 4.6, .05, '#5b3a24');
  for (let i = 0; i < 6; i++) k.add(new THREE.ConeGeometry(.16, .7, 4), '#c9d6dc', -1.6 + i * .64, 2.45, 4.6); k.lantern(-1.8, 2.7, 1.4, .16);
    return k;
  },
  cove() { // boathouse on a stone quay, with a skull over the door
    const k = new Kit(), w = '#5b3a24'; k.box(8.6, 1.5, 8.4, '#7d746b', 0, -.7, 0); k.box(8.2, .15, 8, '#93683c', 0, .8, 0);
    k.frame(5.4, 3.2, 4.6, '#6d4b3a', -.6, .95, -1.2, '#2e2620'); k.roof(5.4, 4.6, 2.6, '#2f3a44', -.6, 4.15, -1.2, .6, 5, .1); k.box(2, 2.4, .15, '#17110f', -.6, .95, 1.15); k.win(-2.5, 2.3, 1.15); k.win(1.3, 2.3, 1.15);
    k.add(new THREE.SphereGeometry(.5, 10, 8), '#f1e8d2', -.6, 4.05, 1.35); k.box(.5, .3, .4, '#f1e8d2', -.6, 3.45, 1.4); for (const s of [-.19, .19]) k.add(new THREE.SphereGeometry(.13, 6, 5), '#17110f', -.6 + s, 4.1, 1.78); k.beam(-1.6, 3.2, 1.35, .4, 4.5, 1.35, .1, '#f1e8d2'); k.beam(.4, 3.2, 1.35, -1.6, 4.5, 1.35, .1, '#f1e8d2');
    k.cyl(.12, .17, 8.5, '#8a5a30', 3.3, .8, -2.6, 7); k.flag(3.3, 8.6, -2.6, 1.4, '#17171d', 2.2); k.beam(3, 1, 2.6, 3, 5, 2.6, .16, w); k.beam(3, 4.9, 2.6, 3, 4.4, 5, .13, w); k.beam(3, 4.4, 4.9, 3, 2.6, 4.9, .04, '#d9c9a0'); k.crate(3, 2, 4.9);
    k.crate(-3.3, .95, 2.7); k.crate(-2.4, .95, 3.2); k.barrel(-3.4, .95, 1.6); k.barrel(1.6, .95, 3); k.barrel(2.2, .95, 2.4); for (let i = 0; i < 6; i++) k.add(new THREE.DodecahedronGeometry(.17, 0), '#fff', rr(-.3, .4), 1.1, rr(2.6, 3.3), rr(0, 3), 0, 0, 0, k.gold); k.lantern(-1.9, 3.2, 1.5, .2); k.lantern(.7, 3.2, 1.5, .2); return k;
  },
  watchtower() {
  const k = new Kit(); for (const a of [-1, 1]) for (const b of [-1, 1]) k.beam(a * 2, -.5, b * 2, a * 1.1, 11, b * 1.1, .19, '#6b4529');
  for (let i = 0; i < 4; i++) { const y = i * 2.7 + .3, s = 2 - y * .082, t = 2 - (y + 2.6) * .082; for (const f of [-1, 1]) { k.beam(-s, y, f * s, t, y + 2.6, f * t, .09, '#855a34'); k.beam(f * s, y, s, f * t, y + 2.6, -t, .09, '#855a34'); } }
  k.box(3.8, .3, 3.8, '#93683c', 0, 11, 0); for (const f of [-1, 1]) { k.box(3.8, .7, .12, '#855a34', 0, 11.3, f * 1.85); k.box(.12, .7, 3.8, '#855a34', f * 1.85, 11.3, 0); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(.16, 2.3, .16, '#6b4529', a * 1.6, 11.3, b * 1.6);
  k.add(new THREE.ConeGeometry(3.1, 1.9, 4), '#b98a4a', 0, 14.5, 0, 0, .785); k.lantern(0, 13, 0, .38); k.flag(0, 15.2, 0, 2.2, '#c02336', 1.7);
    return k;
  },
  dock() {
  const k = new Kit(); for (let i = 0; i < 40; i++) k.box(4.2 + rr(-.15, .2), .18, .52, '#a3763f', rr(-.05, .05), 0, i * .56, 0, rr(-.02, .02), 0, .12);
  for (let i = 0; i < 26; i++) k.box(.52, .18, 3.4, '#a3763f', -7 + i * .56, .02, 20, 0, 0, 0, .12);
  for (let i = 0; i < 6; i++) for (const s of [-2, 2]) k.cyl(.2, .22, 6.4, '#5b3a24', s, -5.4, i * 4 + .5, 7); for (const x of [-7, -4, 4, 7]) for (const z of [18.5, 21.6]) k.cyl(.2, .22, 6.4, '#5b3a24', x, -5.4, z, 7);
  for (const [x, z] of [[-2, 5], [2, 11], [-2, 16.5], [-6.8, 21.4], [6.8, 21.4]]) { k.cyl(.07, .09, 2.2, '#3a3030', x, 0, z, 6); k.lantern(x, 2.35, z, .22); }
  k.box(.45, 5, .45, '#6b4529', -5, .2, 19.4); k.beam(-5, 5, 19.4, -8.6, 7.2, 20.6, .17, '#6b4529'); k.beam(-5, 2.6, 19.4, -7, 6.1, 20, .11, '#6b4529'); k.beam(-8.6, 7.2, 20.6, -8.6, 3.4, 20.6, .04, '#d8c08c'); k.crate(-8.6, 2.5, 20.6, 1);
  for (const [x, y, z] of [[1.3, .2, 14], [1.4, .2, 13], [1.3, .9, 13.5], [-1.4, .2, 9], [4.6, .2, 20.6], [5.3, .2, 19.6]]) k.crate(x, y, z, .8); for (const z of [7, 7.8, 8.6]) k.barrel(1.4, .2, z); k.barrel(3.2, .2, 19.3); k.barrel(3.9, .2, 19.2);
    return k;
  },
  shack(i = 0) {
  const k = new Kit(), w = rr(3, 3.8), d = rr(2.7, 3.2), h = rr(2, 2.5), tall = i % 4 === 0;
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(.24, 1.6, .24, '#5b3a24', a * w * .45, -1, b * d * .45);
  k.box(w + .4, .18, d + 1.3, '#93683c', 0, .5, .45);
  k.frame(w, h, d, walls[i % 6], 0, .65, 0); let top = .65 + h;
  if (tall) { k.frame(w * .9, 1.9, d * .95, walls[(i + 2) % 6], .15, top, .1); top += 1.9; k.win(.15, top - 1.4, d * .475 + .12, 0, .6, .75); }
  k.roof(w, d, rr(1.3, 1.8), roofs[i % 5], .1, top, 0, .4, 4, .06);
  k.box(.8, 1.5, .1, '#4a2f1d', -w * .22, .65, d / 2 + .03); k.win(w * .22, 1.3, d / 2 + .02); k.win(w / 2 + .02, 1.3, 0, Math.PI / 2);
  k.box(1, .6, .08, '#b08048', -w * .1, 1.6, -d / 2 - .04, 0, 0, .2); if (i % 2) k.barrel(w / 2 + .5, 0, .8); else k.crate(w / 2 + .6, 0, .7);
  if (i % 3 === 0) k.lantern(-w * .45, 2.2, d / 2 + .35, .15);
    return k;
  },
  cannonBase(r = 2.35, cannon = 0) {
    const t = new Kit();
    for (let c = -2; c < 7; c++) t.add(new THREE.CylinderGeometry(r + (6 - c) * .05, r + (7 - c) * .05, 1, 14), pick(st), 0, c + .5, 0, 0, c * .3);
    t.cyl(r + .55, r + .1, .7, '#8f8069', 0, 7, 0, 14); for (let a = 0; a < 10; a++) t.box(.95, .85, .45, pick(st), Math.sin(a * .628) * (r + .3), 7.7, Math.cos(a * .628) * (r + .3), 0, a * .628);
    t.win(0, 4.4, r + .13, 0, .35, 1);
    if (cannon) for (const a of [-.55, .55]) { const s = Math.sin(a), c = Math.cos(a); t.box(.9, .55, 1.4, '#6b4529', s * 1.2, 7.7, c * 1.2, 0, a); t.add(new THREE.CylinderGeometry(.24, .38, 3, 10), '#26262c', s * 2.1, 8.6, c * 2.1, 1.48, a, 0); }
    t.flag(0, 7.7, -r + .5, 4.4, '#1b1b22', 1.8);
    return t;
  },
  plantation() {
    const k = new Kit();
    for (let i = -3; i <= 3; i++) k.box(9.6, .22, .55, '#7a5230', 0, -.05, i * 1.1);
    for (const [x, z] of [[-5, -4], [5, -4], [-5, 4], [5, 4], [0, 4], [0, -4]]) k.box(.2, 1.1, .2, '#6b4529', x * .97, 0, z * .97);
    for (const z of [-3.9, 3.9]) k.box(9.7, .12, .1, '#93683c', 0, .75, z);
    k.frame(2.4, 1.7, 2, '#e9a35c', -3.4, .1, -2.6); k.roof(2.4, 2, 1.1, '#b98a4a', -3.4, 1.8, -2.6, .35, 3); k.win(-3.1, .8, -1.58); k.crate(-1.6, 0, -3.1); k.crate(-1.5, 0, -2.3, .6);
    return k;
  },
  banana() {
    const k = new Kit(); k.box(7.6, .16, 7.6, '#6d5a30', 0, -.06, 0);
    for (const [x, z] of [[-3.8, -3.8], [3.8, -3.8], [-3.8, 3.8], [3.8, 3.8], [0, -3.8], [-3.8, 0], [3.8, 0]]) k.box(.2, 1, .2, '#6b4529', x, 0, z);
    for (const s of [-1, 1]) k.box(.1, .12, 7.6, '#93683c', s * 3.8, .7, 0); k.box(7.6, .12, .1, '#93683c', 0, .7, -3.8);
    k.frame(2, 1.5, 1.8, '#9fd0b8', -2.3, .1, 2.2); k.roof(2, 1.8, .9, '#b98a4a', -2.3, 1.6, 2.2, .35, 3); k.crate(-.5, 0, 2.6); k.crate(.3, 0, 2.9, .6); k.add(new THREE.SphereGeometry(.34, 7, 5).scale(1.2, .7, 1), '#f2cf3a', -.5, .95, 2.6);
    return k;
  },
  gate() {
    const g = new Kit();
    for (const s of [-1, 1]) { for (let c = -2; c < 6; c++) g.box(2, 1, 2.3, pick(st), s * 2, c, 0); g.box(2.4, .3, 2.7, '#8f8069', s * 2, 6, 0); g.win(s * 2, 4, 1.17, 0, .4, .9); g.lantern(s * 1.3, 3.1, 1.5, .2); g.add(new THREE.ConeGeometry(1.6, 2, 4), '#a5302f', s * 2, 7.3, 0, 0, .785); }
    g.box(2.2, 1.6, 1.9, '#ad9c82', 0, 4, 0); g.box(2.4, .3, 2.2, '#8f8069', 0, 5.6, 0); for (let i = -2; i <= 2; i++) g.box(.1, 1.2, .1, '#3a3030', i * .42, 3.05, .5);
    g.add(new THREE.SphereGeometry(.45, 10, 8), '#f4ead2', 0, 4.9, 1.02); g.box(.45, .3, .35, '#f4ead2', 0, 4.3, 1.1); for (const s of [-1, 1]) { g.add(new THREE.SphereGeometry(.12, 6, 5), '#17131a', s * .17, 4.9, 1.42); g.beam(-s * .85, 4.2, 1.04, s * .85, 5.35, 1.04, .08, '#f4ead2'); }
    return g;
  },
  wall() {
    const k = new Kit();
    for (let c = -3; c < 4; c++) { k.box(1.02, 1, 2, pick(st), -.5, c, 0); k.box(1.02, 1, 2, pick(st), .5, c, 0); }
    k.box(2.04, .2, 2.12, '#8f8069', 0, 4, 0);
    for (const x of [-.72, .72]) for (const z of [-.8, .8]) k.box(.5, .7, .4, pick(st), x, 4.2, z);
    return k;
  },
  cannonGun() { const k = new Kit(); k.box(1, .55, 1.6, '#6b4529', 0, 0, 0); k.add(new THREE.CylinderGeometry(.26, .4, 3.1, 10), '#26262c', 0, .85, .8, 1.5); for (const s of [-1, 1]) k.add(new THREE.CylinderGeometry(.35, .35, .18, 10), '#3b2a1c', s * .6, .3, .3, 0, 0, Math.PI / 2); return k; },
  rowboat() { const k = new Kit(); k.add(new THREE.SphereGeometry(1, 10, 6, 0, 6.3, Math.PI / 2, Math.PI / 2).scale(.8, .75, 1.9), '#a86b3a', 0, .55, 0); k.box(1.2, .1, .3, '#d4a566', 0, .4, .5); k.box(1.2, .1, .3, '#d4a566', 0, .4, -.5); for (const s of [-1, 1]) k.beam(s * .6, .6, 0, s * 2, .1, -.5, .05, '#d4a566'); return k; },
  rubble() { const k = new Kit(); for (let i = 0; i < 16; i++) k.box(rr(.3, 1.1), rr(.2, .6), rr(.3, 1.1), pick(['#8c8074', '#5b3a24', '#6e6a68', '#93683c', '#3a3030']), rr(-2, 2), -.1, rr(-2, 2), rr(-.4, .4), rr(0, 3), rr(-.4, .4)); return k; },
  scaffold() { const k = new Kit(); for (const x of [-1, 1]) for (const z of [-1, 1]) k.cyl(.035, .035, 1, '#a87a44', x * .5, 0, z * .5, 5); for (const y of [.35, .75]) for (const s of [-.5, .5]) { k.box(1, .015, .03, '#c79a4e', 0, y, s); k.box(.03, .015, 1, '#c79a4e', s, y, 0); } return k; },
};
export function ship({ L = 15, W = 4.2, hull = '#6b3f26', band = '#d9a441', sail = '#24222b', flag = '#1b1b22', skull = true, masts = 3 }) {
  const k = new Kit(), N = 16, sec = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = (t - .5) * L, w = W / 2 * Math.pow(Math.sin(Math.PI * clamp(t * .86 + .13, 0, 1)), .55) * (t > .985 ? .05 : 1), sh = 2.2 + Math.pow(Math.abs(t - .52) * 2, 2) * 1.2 + (t < .24 ? 1.2 : 0);
    sec.push([[x, -.9, 0], [x, -.2, w * .72], [x, 1.2, w], [x, 1.6, w * 1.01], [x, sh, w * .9]]);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < 4; j++) for (const s of [1, -1]) {
    const a = sec[i][j], b = sec[i + 1][j], c = sec[i + 1][j + 1], d = sec[i][j + 1], P = p => [p[0], p[1], p[2] * s], g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, d].flatMap(P), 3)); k.add(g, j === 2 ? band : hull, 0, 0, 0, 0, 0, 0, .05);
  }
  k.box(L * .84, .15, W * .8, '#a3763f', -.2, 1.75, 0); k.box(L * .2, 1.3, W * .74, hull, -L * .385, 1.9, 0); k.box(L * .22, .15, W * .8, '#a3763f', -L * .385, 3.2, 0);
  for (const z of [-.9, 0, .9]) k.win(-L * .5 - .03, 2.2, z * W * .24, -Math.PI / 2, .5, .6);
  for (let i = 0; i < 5; i++) for (const s of [1, -1]) k.add(new THREE.CylinderGeometry(.14, .17, .9, 7), '#1c1c20', -L * .22 + i * L * .12, 1.05, s * W * .52, Math.PI / 2);
  k.beam(L * .42, 2.6, 0, L * .7, 4.6, 0, .13, '#8a5a30'); k.lantern(-L * .53, 4.2, 0, .26);
  (masts === 3 ? [-.27, .03, .3] : [.04]).forEach((f, mi) => {
    const h = masts === 3 ? [8.5, 11.5, 9.5][mi] : 9, x = f * L; k.cyl(.1, .2, h, '#8a5a30', x, 1.8, 0, 8);
    for (const [y0, sw, shh] of [[.3, 1.55, .36], [.68, 1.15, .27]]) {
      const w = W * sw, H1 = h * shh, g = new THREE.PlaneGeometry(w, H1, 8, 6), a = g.attributes.position;
      for (let i = 0; i < a.count; i++) { const u = a.getX(i) / w * 2, v = a.getY(i) / H1 * 2; a.setZ(i, (1 - u * u * .7) * (1 - v * v) * .95); a.setX(i, a.getX(i) * (1 - v * .1)); }
      k.add(g, sail, x + .15, 1.8 + h * y0 + H1 / 2, 0, 0, Math.PI / 2, 0, .03); k.beam(x, 1.8 + h * y0 + H1, -w * .5, x, 1.8 + h * y0 + H1, w * .5, .08, '#8a5a30');
    }
    for (const s of [1, -1]) k.beam(x - .8, 2.2, s * W * .46, x, h * .95 + 1.8, 0, .025, '#2e2620');
    k.flag(x, 1.8 + h, 0, 1.2, flag, 1.5);
  });
  return k;
}
export const palm = new Kit();
for (let i = 0; i < 6; i++) palm.add(new THREE.CylinderGeometry(.15 - i * .01, .2 - i * .012, .95, 6), i % 2 ? '#9a7348' : '#84603b', i * i * .035, i * .88 + .4, 0, 0, 0, -.07 * i);
for (let i = 0; i < 9; i++) {
  const g = new THREE.PlaneGeometry(2.9, .75, 6, 2), a = g.attributes.position;
  for (let j = 0; j < a.count; j++) { const u = a.getX(j) / 2.9 + .5, v = a.getY(j); a.setXYZ(j, u * 2.7, Math.sin(u * 2.5) * .85 - u * u * 1.75 - Math.abs(v) * .5, v * (Math.sin(Math.min(1, u * 1.15 + .12) * 2.95) + .05)); }
  palm.add(g, i % 2 ? '#4f9a3a' : '#3b8434', 1, 5.25, 0, 0, i * .698, 0, .1);
}
for (let i = 0; i < 3; i++) palm.add(new THREE.IcosahedronGeometry(.17, 0), '#5a3a22', 1 + Math.cos(i * 2.1) * .22, 5.05, Math.sin(i * 2.1) * .22);
export const tree = new Kit(); tree.cyl(.14, .24, 1.6, '#6b4a2e');
for (const [x, y, z, r, c, det = 1] of [[0, 2.3, 0, 1.2, '#2f7d38'], [.8, 1.9, .3, .85, '#3d8f3c', 0], [-.7, 2, -.4, .9, '#27692f', 0], [.1, 3.1, -.1, .8, '#4a9c40']]) tree.add(new THREE.IcosahedronGeometry(r * (det ? 1 : 1.12), det), c, x, y, z);
export const cane = new Kit(); for (let i = 0; i < 5; i++) cane.cyl(.05, .06, rr(1.4, 2), i % 2 ? '#a9c24c' : '#7fae3c', rr(-.25, .25), 0, rr(-.25, .25), 4, rr(-.15, .15), 0, rr(-.15, .15)); for (let i = 0; i < 6; i++) cane.box(.1, .05, 1.1, '#93c24a', 0, 1.3 + i * .1, 0, .6, i, 0);
export const bananaTree = new Kit(); bananaTree.cyl(.12, .2, 1.7, '#8aa04a', 0, 0, 0, 6);
for (let i = 0; i < 7; i++) {
  const g = new THREE.PlaneGeometry(1.7, .62, 4, 2), a = g.attributes.position;
  for (let j = 0; j < a.count; j++) { const u = a.getX(j) / 1.7 + .5, v = a.getY(j); a.setXYZ(j, u * 1.6, Math.sin(u * 2.4) * .7 - u * u * .7 - Math.abs(v) * .3, v * (Math.sin(Math.min(1, u + .15) * 2.8) + .1)); }
  bananaTree.add(g, i % 2 ? '#7cc043' : '#5aa637', 0, 1.65, 0, 0, i * .9, 0, .08);
}
for (let i = 0; i < 6; i++) bananaTree.add(new THREE.ConeGeometry(.08, .36, 5), '#f7d23e', .3 + Math.cos(i * 1.05) * .13, 1.32 - (i % 2) * .16, .12 + Math.sin(i * 1.05) * .13, .3, 0, 2.8);
