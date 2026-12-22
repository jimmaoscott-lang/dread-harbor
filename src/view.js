// Draws the simulation with Three.js. Never changes game state.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { H, groundY, VX, VZ, fbm, hash, ss, lerp, clamp, roadDist, fertile, TREES, PALMS, VEINS, MANSION, CS, LAND, CH, cellX, cellZ } from './terrain.js';
import { NATIONS } from './data.js';
import { MODELS, Kit, MAT, MAT1, GOLD, GLOW, ship, palm, tree, cane, bananaTree } from './models.js';
import { DEFS, PEOPLE, SIZE, WALL_TOP } from './data.js';

const OFF = { tavern: [0, -1, .86], distillery: [-.9, 0, .84], barracks: [0, -1.2, .96], lumber: [1.4, 0, .74], fishing: [0, -1.2, .85], mansion: [0, 0, 1], shack: [0, -.2, .95] };
const M4 = THREE.Matrix4, V3 = THREE.Vector3;
const LOOK = {
  villager: [['#c8453a', '#e8dcc0', '#3f6f9e', '#d9a441', '#5a8a4a'], 'straw'],
  musketeer: [['#1f8f8a'], 'tricorn', 'musket'], cutlass: [['#b3282d'], 'bandana', 'cutlass'], militia: [['#8a6a3c'], 'straw', 'fork'],
  rat: [['#2c2836'], 'hood'],
  marine: [['#f4e7b0'], 'shako', 'musket'], sailor: [['#e9eef5'], 'cap', 'cutlass'],
};

// 64x64 value noise, repeated, with smooth in-between values baked in
function noiseTex() {
  const N = 512, d = new Uint8Array(N * N), k = N / 64;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / k, y = j / k, a = Math.floor(x), b = Math.floor(y), u = ss(0, 1, x - a), v = ss(0, 1, y - b), h = (p, q) => hash(p % 64, q % 64); d[j * N + i] = 255 * lerp(lerp(h(a, b), h(a + 1, b), u), lerp(h(a, b + 1), h(a + 1, b + 1), u), v); }
  const t = new THREE.DataTexture(d, N, N, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}
export class View {
  constructor(quality = 'medium') {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.02;
    this.el = r.domElement; this.el.id = 'world'; this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog('#f3b98c', 130, 420);
    this.camera = new THREE.PerspectiveCamera(36, 1, 1, 1200);
    this.cam = { x: 3, z: 12, dist: 88, yaw: .12, pitch: .62 }; this.now = { ...this.cam }; this.shake = 0; this.time = 0; this.mood = 0;
    this.meshes = new Map(); this.shipM = new Map(); this.boatM = new Map(); this.kits = {}; this.corpses = []; this.parts = []; this.tracers = []; this.rubbles = [];
    this.fx = new THREE.Group(); this.scene.add(this.fx);
    this.light(); this.sky(); this.terrain(); this.water(); this.volcano(); this.plants(); this.veins(); this.clouds(); this.people(); this.overlays(); this.decor(); this.thumbs();
    this.quality(quality); addEventListener('resize', () => this.resize());
  }
  light() {
    const SUN = this.SUN = new V3(75, 52, 48), s = this.sun = new THREE.DirectionalLight('#ffd09a', 3.6);
    s.position.copy(SUN); s.castShadow = true; Object.assign(s.shadow.camera, { left: -85, right: 85, top: 75, bottom: -70, near: 1, far: 260 }); s.shadow.bias = -.0004; s.shadow.normalBias = .12;
    this.hemi = new THREE.HemisphereLight('#a9cdf2', '#7a6548', 1.25); this.scene.add(s, this.hemi);
    const L = (x, y, z, i, d, c = '#ff9b45') => { const l = new THREE.PointLight(c, i, d, 1.8); l.position.set(x, y, z); this.scene.add(l); return l; };
    L(MANSION.x, H(25, -14) + 3.5, -5, 50, 18); this.crater = L(VX, 38, VZ + 2, 420, 34, '#ff5a1a'); L(1, 4.2, 47, 22, 11); this.tavernL = L(0, -50, 0, 0, 13); this.blast = L(0, -50, 0, 0, 24, '#ffb060');
  }
  sky() {
    this.skyU = { mood: { value: 0 }, night: { value: 0 } }; this.nightK = 0;
    const m = new THREE.Mesh(new THREE.SphereGeometry(700, 40, 24), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.skyU,
      vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;uniform float mood;uniform float night;void main(){float y=max(p.y,0.);
        vec3 c=mix(vec3(.95,.50,.27),vec3(.86,.42,.36),smoothstep(0.,.10,y));c=mix(c,vec3(.30,.36,.56),smoothstep(.07,.27,y));c=mix(c,vec3(.07,.17,.36),smoothstep(.22,.7,y));
        vec3 d=mix(vec3(.62,.26,.16),vec3(.20,.13,.19),smoothstep(0.,.16,y));d=mix(d,vec3(.05,.06,.12),smoothstep(.12,.5,y));
        vec3 nt=mix(vec3(.10,.16,.27),vec3(.012,.025,.07),smoothstep(0.,.35,y));
        vec3 g=floor(p*150.);float st=fract(sin(dot(g,vec3(12.9,78.2,37.7)))*43758.5);nt+=vec3(.9,.95,1.)*step(.9965,st)*smoothstep(.03,.2,y)*(.4+.6*fract(st*999.));
        float mn=dot(p,normalize(vec3(-.45,.38,-.8)));nt+=vec3(.95,.95,.82)*smoothstep(.9988,.9991,mn)+vec3(.12,.16,.22)*smoothstep(.97,1.,mn);
        gl_FragColor=vec4(mix(mix(c,d,mood),nt,night),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }` }));
    m.renderOrder = -1; this.scene.add(m);
  }
  terrain() {
    let g = new THREE.PlaneGeometry(190, 150, 230, 182); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (hash(i, 1) - .5) * .35, z = p.getZ(i) + (hash(i, 2) - .5) * .35; p.setXYZ(i, x, H(x, z), z); }
    const ix = [], all = g.index.array; for (let i = 0; i < all.length; i += 3) if (Math.max(p.getY(all[i]), p.getY(all[i + 1]), p.getY(all[i + 2])) > -1.2) ix.push(all[i], all[i + 1], all[i + 2]); g.setIndex(ix); // the sea hides the rest
    g = g.toNonIndexed(); g.deleteAttribute('uv'); g.computeVertexNormals();
    const P = g.attributes.position, N = g.attributes.normal, col = new Float32Array(P.count * 3), c = new THREE.Color(), t = new THREE.Color();
    for (let i = 0; i < P.count; i += 3) {
      const x = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3, y = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3, z = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3;
      const n = fbm(x * .16, z * .16), r = Math.hypot(x - VX, z - VZ);
      c.set('#5f9a38').lerp(t.set('#8fb845'), ss(.35, .65, n)).lerp(t.set('#2f7436'), ss(5, 15, y) * .8);
      if (fertile(x, z)) c.lerp(t.set('#5d5a26'), .55);
      c.lerp(t.set('#8d7b64'), ss(.80, .62, N.getY(i)) * .9); c.lerp(t.set('#4a3f42'), ss(17, 26, y + n * 7) * (r < 40 ? 1 : 0)); c.lerp(t.set('#2a2226'), ss(27, 34, y) * (r < 14 ? 1 : 0));
      c.lerp(t.set('#f0d79c'), ss(2.0, 1.2, y + (n - .5))); c.lerp(t.set('#c9a068'), ss(1.7, 1.0, roadDist(x, z) + (n - .5) * .8) * .9); c.multiplyScalar(1 + (hash(i, 5) - .5) * .1);
      for (let k = 0; k < 3; k++) c.toArray(col, (i + k) * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const m = new THREE.Mesh(g, MAT1); m.receiveShadow = m.castShadow = true; this.scene.add(m);
  }
  water() {
    const SUN = this.SUN;
    const S = 256, tex = new Uint16Array(S * S);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) tex[j * S + i] = THREE.DataUtils.toHalfFloat(H((i + .5) / S * 190 - 95, (j + .5) / S * 150 - 75));
    const hTex = new THREE.DataTexture(tex, S, S, THREE.RedFormat, THREE.HalfFloatType);
    hTex.minFilter = hTex.magFilter = THREE.LinearFilter; hTex.needsUpdate = true;
    const water = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      uniforms: { t: { value: 3 }, hm: { value: hTex }, sun: { value: SUN.clone().normalize() }, mood: { value: 0 }, night: { value: 0 }, nm: { value: noiseTex() } },
      vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader: `varying vec3 w;uniform float t;uniform sampler2D hm;uniform vec3 sun;uniform float mood;uniform float night;uniform sampler2D nm;
        float n2(vec2 p){return texture2D(nm,p/64.).r;}
        float wv(vec2 p){return n2(p*.35+t*.2)*.6+n2(p*.9-t*.3)*.3+n2(p*2.3+t*.5)*.14;}
        void main(){
          vec2 uv=vec2(w.x/190.+.5,w.z/150.+.5);
          float inb=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
          float dep=mix(6.,-texture2D(hm,uv).r,inb);
          dep+=(n2(w.xz*.07)-.5)*1.4*smoothstep(1.,4.,dep);
          vec3 c=mix(vec3(.42,.85,.70),vec3(.06,.62,.62),smoothstep(.0,1.7,dep));
          c=mix(c,vec3(.015,.30,.42),smoothstep(1.5,5.2,dep));
          c=mix(c,vec3(.01,.17,.31),smoothstep(100.,240.,length(w.xz)));
          float dist=length(cameraPosition-w),k=1./(1.+dist*.006),e=.12;
          float a=wv(w.xz);vec3 n=normalize(vec3((a-wv(w.xz+vec2(e,0)))*k*2.2,e*4.,(a-wv(w.xz+vec2(0,e)))*k*2.2));
          vec3 v=normalize(cameraPosition-w);
          float fr=pow(1.-max(dot(v,n),0.),4.);
          c*=.72+.55*max(dot(n,sun),0.);
          c=mix(c,vec3(.88,.52,.38),clamp(fr*.75,0.,.8));
          c+=vec3(1.,.75,.45)*pow(max(dot(n,normalize(sun+v)),0.),240.)*1.6;
          c+=vec3(.03,.06,.06)*smoothstep(.55,.8,a)*(1.-smoothstep(60.,200.,dist));
          float wob=n2(w.xz*.8+t*.3)*.5;
          float f=smoothstep(.42,.12,dep+wob*.5)+smoothstep(.09,.0,abs(dep-.95-wob*.7))*.55*step(.35,n2(w.xz*.5));
          c=mix(c,vec3(1.,.95,.87),clamp(f,0.,1.)*.85*inb);
          c=mix(c,vec3(.90,.47,.27),smoothstep(150.,520.,dist)*.8);
          c=mix(c,c*vec3(.55,.42,.46),mood);c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.20,.33,.52)+c*.05,night);
          gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }));
    this.waterU = water.material.uniforms; this.scene.add(water);
  }
  volcano() {
    const LAVA = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.2, .95, .12), side: THREE.DoubleSide }), scene = this.scene; this.lava = LAVA;
    const m = new THREE.Mesh(new THREE.CircleGeometry(6.2, 24).rotateX(-Math.PI / 2), LAVA); m.position.set(VX, 30.6, VZ); scene.add(m);
    for (const [a0, len, wd] of [[1.05, 25, 1.25], [1.75, 17, .8]]) {
      const v = [], ix = []; let a = a0;
      for (let i = 0; i <= 90; i++) {
        const t = i / 90, r = lerp(7.2, len, t); a = a0 + Math.sin(t * 9) * .09 + Math.sin(t * 21) * .02;
        const cx = VX + Math.cos(a) * r, cz = VZ + Math.sin(a) * r, w = wd * (1 - t * .7) * (1 + .18 * Math.sin(i * .5)), px = -Math.sin(a), pz = Math.cos(a);
        for (const s of [-1, 0, 1]) { const X = cx + px * w * s, Z = cz + pz * w * s; v.push(X, Math.max(H(X, Z), H(cx, cz)) + .25, Z); }
        if (i) { const b = i * 3; ix.push(b - 3, b, b - 2, b - 2, b, b + 1, b - 2, b + 1, b - 1, b - 1, b + 1, b + 2); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); scene.add(new THREE.Mesh(g, LAVA));
    }
  }
  scatter(kit, list, mat = MAT) {
    const m = new THREE.InstancedMesh(kit.geometry(), mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
    list.forEach(([x, z, s, t = 0], i) => { o.position.set(x, H(x, z) - .1, z); o.rotation.set(t, hash(i, 3) * 6.28, t); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const v = .8 + hash(i, 4) * .4; m.setColorAt(i, c.setRGB(v, v, v)); });
    m.castShadow = m.receiveShadow = true; this.scene.add(m); return m;
  }
  // gold showing through the rock, so you can see where the veins are
  veins() {
    const mk = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = true; m.visible = false; this.scene.add(m); return m; }, o = new THREE.Object3D(), N = 30 * VEINS.length;
    this.oreM = [mk(new THREE.DodecahedronGeometry(.55, 0), new THREE.MeshLambertMaterial({ color: '#75695f', flatShading: true }), N), mk(new THREE.OctahedronGeometry(.26, 0), GOLD, N)]; this.ore = [];
    VEINS.forEach(([x, z, rad, rich], v) => { for (let i = 0; i < 30; i++) { const a = hash(i, v + 20) * 6.28, d = Math.sqrt(hash(v + 30, i)) * rad * .8, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, y = H(X, Z), s = y < .8 || hash(i, v + 50) > .4 + rich * .6 ? 0 : .7 + hash(i, v + 40) * .8, n = v * 30 + i; this.ore.push([X, Z]);
      o.position.set(X, y + .1, Z); o.rotation.set(i, i * 2, 0); o.scale.setScalar(s); o.updateMatrix(); this.oreM[0].setMatrixAt(n, o.matrix); o.position.y += .5 * s; o.position.x += .25; o.updateMatrix(); this.oreM[1].setMatrixAt(n, o.matrix); } });
  }
  // forget the last game's buildings and people before showing another
  reset(sim) {
    for (const M of [this.meshes, this.shipM, this.boatM]) { for (const g of M.values()) { this.scene.remove(g); if (g.scaf) this.scene.remove(g.scaf); } M.clear(); }
    for (const g of [...this.rubbles, ...this.beached]) this.scene.remove(g); this.rubbles = []; this.beached = []; this.corpses = []; this.eye = null; this.resKey = null; for (const m of this.oreM) m.visible = sim.mission >= 2;
  }
  plants() { this.palmM = this.scatter(palm, PALMS); this.treeM = this.scatter(tree, TREES, MAT1); }
  clearTrees(b) {
    const zero = new M4().makeScale(0, 0, 0);
    for (const [L, m] of [[TREES, this.treeM], [PALMS, this.palmM], [this.ore, this.oreM[0]], [this.ore, this.oreM[1]]]) { let hit = false; L.forEach((t, i) => { if (Math.abs(t[0] - b.x) < b.w / 2 + 1.3 && Math.abs(t[1] - b.z) < b.d / 2 + 1.3) { m.setMatrixAt(i, zero); hit = true; } }); if (hit) m.instanceMatrix.needsUpdate = true; }
  }
  clouds() {
    const list = []; [[-190, 62, -330, 1.5], [150, 70, -350, 1.7], [40, 88, -380, 1.2], [235, 48, -330, 1.1], [-60, 50, -400, 1.2], [-320, 70, -100, 1.6], [320, 66, 40, 1.4], [-120, 74, 360, 1.5], [160, 60, 340, 1.3]].forEach(([x, y, z, s], k) => {
      for (let i = 0; i < 16; i++) { const h1 = hash(i, k), h2 = hash(k + 9, i), f = 1 - Math.abs(i % 8 - 3.5) / 4.4, up = i > 7 ? 1 : 0; list.push([x + (i % 8 - 3.5) * 9 * s + (h1 - .5) * 7, y + up * f * 5 * s + (h2 - .5) * 3, z + (h2 - .5) * 16, (6 + h1 * 5) * s * (.45 + f * .65)]); }
    });
    this.cloudMat = new THREE.MeshStandardMaterial({ color: '#ffd8c0', emissive: '#c8705c', emissiveIntensity: .35, roughness: 1, fog: false, flatShading: false });
    const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 3), this.cloudMat, list.length), o = new THREE.Object3D();
    list.forEach(([x, y, z, s], i) => { o.position.set(x, y, z); o.scale.set(s * 1.25, s * .72, s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; this.scene.add(m);
  }

  // ---------- people: instanced body parts, posed every frame ----------
  people() {
    const part = (fn, cap = 220, tint = false) => { const k = new Kit(); fn(k); const m = new THREE.InstancedMesh(k.geometry(), MAT1, cap); m.castShadow = true; m.frustumCulled = false; m.count = 0; if (tint) m.setColorAt(0, new THREE.Color('#fff')); this.scene.add(m); return m; };
    this.P = {
      torso: part(k => { k.cyl(.17, .24, .44, '#fff', 0, .36, 0, 8); k.box(.4, .07, .3, '#4a3020', 0, .4, 0, 0, 0, 0, 0); }, 220, true),
      head: part(k => { k.add(new THREE.SphereGeometry(.17, 9, 7), '#d19a6c', 0, .95, 0); }),
      leg: part(k => k.box(.13, .38, .15, '#4b3a30', 0, -.36, 0), 440), arm: part(k => { k.box(.1, .34, .12, '#fff', 0, -.33, 0, 0, 0, 0, 0); k.box(.1, .09, .11, '#d19a6c', 0, -.41, 0); }, 440, true),
      straw: part(k => { k.cyl(.31, .31, .04, '#e3c474', 0, 1.03, 0, 10); k.cyl(.11, .17, .16, '#e3c474', 0, 1.05, 0, 8); }), tricorn: part(k => { k.add(new THREE.CylinderGeometry(.32, .24, .1, 3), '#1d1b22', 0, 1.07, 0, 0, Math.PI); k.cyl(.12, .17, .12, '#1d1b22', 0, 1.08, 0, 8); }),
      hood: part(k => { k.add(new THREE.ConeGeometry(.27, .5, 8), '#2c2836', 0, 1.02, -.03); k.cyl(.2, .36, .5, '#2c2836', 0, .34, -.02, 8); }, 4), bandana: part(k => { k.add(new THREE.SphereGeometry(.185, 9, 5, 0, 6.3, 0, 1.4), '#e8b62e', 0, .98, 0); k.box(.08, .16, .05, '#e8b62e', .05, .82, -.17); }), shako: part(k => { k.cyl(.19, .17, .27, '#27366b', 0, 1.02, 0, 9); k.cyl(.2, .2, .04, '#e8c34a', 0, 1.27, 0, 9); k.cyl(.03, .05, .16, '#d3202c', 0, 1.3, 0, 5); }), cap: part(k => { k.cyl(.2, .17, .1, '#d3202c', 0, 1.05, 0, 9); }),
      musket: part(k => { k.box(.05, .07, .95, '#6b4529', 0, 0, .1); k.cyl(.02, .025, .8, '#33343a', 0, -.4, .55, 6, Math.PI / 2); }), cutlass: part(k => { k.box(.035, .08, .62, '#dfe5ea', 0, 0, .36); k.box(.12, .12, .05, '#d9a441', 0, -.02, .05); }), fork: part(k => { k.box(.04, .04, 1.2, '#8a5a30', 0, 0, .3); for (const x of [-.09, 0, .09]) k.box(.02, .02, .25, '#555', x, 0, 1); }),
      hammer: part(k => { k.box(.04, .04, .45, '#8a5a30', 0, 0, .2); k.box(.18, .1, .1, '#777c84', 0, -.03, .42); }), rod: part(k => k.box(.025, .025, 1.5, '#8a5a30', 0, 0, .7), 40),
      rum: part(k => { k.cyl(.19, .19, .42, '#8a5a30', 0, -.21, 0, 9); k.cyl(.205, .205, .05, '#3b3230', 0, .08, 0, 9); k.cyl(.205, .205, .05, '#3b3230', 0, -.13, 0, 9); }), sugar: part(k => k.add(new THREE.SphereGeometry(.24, 7, 5).scale(1.2, .8, 1), '#f1e8d2', 0, 0, 0)), timber: part(k => { for (const x of [-.12, .1]) k.add(new THREE.CylinderGeometry(.09, .09, 1.1, 7), '#9a6a3a', x, 0, 0, Math.PI / 2); }), gold: part(k => { k.box(.42, .22, .32, '#7d5230', 0, -.12, 0); for (const [x, z] of [[-.1, 0], [.09, .05], [0, -.07]]) k.add(new THREE.DodecahedronGeometry(.11, 0), '#ffc93a', x, .13, z); }), fruit: part(k => { k.box(.42, .2, .3, '#a87a44', 0, -.12, 0); for (const x of [-.12, 0, .12]) k.add(new THREE.ConeGeometry(.06, .34, 5), '#f7d23e', x, .1, 0, 1.2); }), food: part(k => { k.box(.42, .2, .3, '#a87a44', 0, -.12, 0); for (const x of [-.1, .08]) k.add(new THREE.ConeGeometry(.07, .34, 4), '#a9c4d4', x, .1, 0, 1.3); }),
    };
    this.tmp = { a: new M4(), b: new M4(), c: new M4(), q: new THREE.Quaternion(), e: new THREE.Euler(), v: new V3(), s: new V3(), col: new THREE.Color() };
  }
  inst(name, m, color) { const I = this.P[name]; if (I.count >= I.instanceMatrix.count) return; I.setMatrixAt(I.count, m); if (color) I.setColorAt(I.count, this.tmp.col.set(color)); I.count++; }
  joint(base, x, y, z, rx, rz = 0) { const T = this.tmp; T.b.makeRotationFromEuler(T.e.set(rx, 0, rz)); T.b.setPosition(x, y, z); return T.c.multiplyMatrices(base, T.b); }
  person(kind, u, x, y, z, yaw, fall = 0) {
    const T = this.tmp, L = LOOK[kind], shirt = u.nat && u.nat !== 'spain' ? NATIONS[u.nat].coat : L[0][(u.look || 0) % L[0].length], S = PEOPLE, walk = u.walk && !fall, ph = this.time * (kind === 'villager' ? 9 : 11) + u.id * 1.7, sw = walk ? Math.sin(ph) : 0;
    T.q.setFromEuler(T.e.set(-fall * 1.5, yaw, 0, 'YXZ')); T.a.compose(T.v.set(x, y + (walk ? Math.abs(Math.cos(ph)) * .06 : 0) + fall * .15, z), T.q, T.s.setScalar(S)); const B = T.a;
    this.inst('torso', B, shirt); this.inst('head', B); this.inst(L[1], B);
    this.inst('leg', this.joint(B, .09, .38, 0, sw * .75)); this.inst('leg', this.joint(B, -.09, .38, 0, -sw * .75));
    let l = -sw * .6, r = sw * .6, prop = L[2], since = this.simTime - (u.swing ?? -9);
    if (u.carry) { l = r = -2.75; this.inst(u.carry, this.joint(B, 0, 1.32, 0, 0)); prop = null; }
    else if (u.act === 'melee') r = since < .3 ? -2.4 + since * 6 : -1.6; else if (u.act === 'aim') { r = l = -1.5; } else if (prop === 'musket') r = -.95;
    else if (u.act === 'hammer' || u.act === 'chop') { r = -1.4 + Math.sin(this.time * 8 + u.id) * .9; prop = 'hammer'; } else if (u.act === 'fish') { r = l = -1.1 + Math.sin(this.time * 1.5 + u.id) * .15; prop = 'rod'; }
    this.inst('arm', this.joint(B, .23, .78, 0, l, .1), shirt); const R = this.joint(B, -.23, .78, 0, r, -.1); this.inst('arm', R, shirt);
    if (prop && !fall) { T.b.makeRotationX(u.act === 'aim' ? 1.5 : prop === 'musket' ? -.2 : 1.1); T.b.setPosition(0, -.36, 0); T.b.premultiply(R); this.inst(prop, T.b); }
  }

  overlays() {
    const flat = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const I = (g, m, n) => { const k = new THREE.InstancedMesh(g, m, n); k.count = 0; k.frustumCulled = false; this.fx.add(k); return k; };
    const ring = new THREE.RingGeometry(.42, .56, 18).rotateX(-Math.PI / 2);
    this.rings = I(ring, flat('#8dff6a', .95), 80); this.foeRings = I(ring, flat('#ff3b2e', .75), 120); this.cellsOK = I(new THREE.PlaneGeometry(1.86, 1.86).rotateX(-Math.PI / 2), flat('#6dff7a', .45), 300); this.cellsBad = I(new THREE.PlaneGeometry(1.86, 1.86).rotateX(-Math.PI / 2), flat('#ff4a3a', .5), 300);
    this.ballM = new THREE.InstancedMesh(new THREE.SphereGeometry(.34, 10, 8), new THREE.MeshStandardMaterial({ color: '#1a1a1e', roughness: .5 }), 40); this.ballM.count = 0; this.ballM.frustumCulled = false; this.scene.add(this.ballM);
    this.loops = {}; for (const [k, c] of [['range', '#ffe28a'], ['soil', '#ffe28a'], ['pick', '#ffffff']]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(97 * 3), 3)); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: c, fog: false, depthTest: false, transparent: true, opacity: .9 })); l.frustumCulled = false; l.visible = false; this.fx.add(l); this.loops[k] = l; }
    this.arrow = new THREE.Mesh(new THREE.ConeGeometry(.9, 2, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, .3), fog: false })); this.arrow.visible = false; this.fx.add(this.arrow);
    this.flags = []; const k = new Kit(); k.flag(0, 0, 0, 3.2, '#ffffff', 1.4); this.flagKit = k; for (let i = 0; i < 9; i++) { const f = k.group(); f.visible = false; this.scene.add(f); this.flags.push(f); }
    this.ghostMat = new THREE.MeshBasicMaterial({ color: '#8dff9a', transparent: true, opacity: .45, depthWrite: false });
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    for (let i = 0; i < 26; i++) { const a = i * 2.4, d = 30 * Math.sqrt(i / 26), px = 64 + Math.cos(a) * d, py = 64 + Math.sin(a) * d, g = x.createRadialGradient(px, py, 0, px, py, 30), l = 255 - Math.max(0, py - 50) * 1.6 | 0; g.addColorStop(0, `rgba(${l},${l},${l},.34)`); g.addColorStop(1, `rgba(${l},${l},${l},0)`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    for (let i = 0; i < 340; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false })); s.visible = false; this.fx.add(s); this.parts.push({ s, life: 0 }); }
    this.partI = 0;
    for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, 1), transparent: true })); m.visible = false; this.fx.add(m); this.tracers.push({ m, t: 0 }); }
  }
  puff(x, y, z, o = {}) {
    const p = this.parts[this.partI = (this.partI + 1) % this.parts.length], R = (n) => (Math.random() - .5) * n;
    Object.assign(p, { life: o.life || 2, max: o.life || 2, vx: (o.vx || 0) + R(o.spread || .5), vy: (o.vy ?? 1.2) + R(.4), vz: (o.vz || 0) + R(o.spread || .5), r0: o.r0 || .8, r1: o.r1 || 2.4, op: o.op || .7, g: o.g || 0 });
    p.s.position.set(x + R(o.jit || .4), y, z + R(o.jit || .4)); p.s.material.color.set(o.color || '#cfc4bb'); if (o.hot) p.s.material.color.multiplyScalar(o.hot); p.s.material.blending = o.add ? THREE.AdditiveBlending : THREE.NormalBlending; p.s.material.rotation = Math.random() * 6; p.s.visible = true;
  }
  loop(name, x, z, rx, rz = rx) { const l = this.loops[name]; if (!rx) { l.visible = false; return; } const a = l.geometry.attributes.position; for (let i = 0; i < 97; i++) { const t = i / 96 * Math.PI * 2, X = x + Math.cos(t) * rx, Z = z + Math.sin(t) * rz; a.setXYZ(i, X, Math.max(.2, groundY(X, Z)) + .35, Z); } a.needsUpdate = true; l.visible = true; }

  model(type, variant = 0) {
    const key = type + (type === 'shack' ? variant % 6 : '');
    if (!this.kits[key]) this.kits[key] = type === 'shack' ? MODELS.shack(variant % 6) : type === 'cannon' ? MODELS.cannonBase() : MODELS[type]();
    const inner = this.kits[key].group(), g = new THREE.Group(), o = OFF[type]; if (o) { inner.position.set(o[0], 0, o[1]); inner.scale.setScalar(o[2]); } g.add(inner);
    const D = DEFS[type];
    if (['tavern', 'distillery', 'barracks', 'mansion', 'lumber'].includes(type)) { const m = new THREE.Mesh(this.box1 ||= new THREE.BoxGeometry(1, 1, 1), this.stone ||= new THREE.MeshStandardMaterial({ color: '#8c8074', roughness: .95 })); m.scale.set(D.w * .94, 3, D.d * .9); m.position.y = -1.52; m.receiveShadow = true; g.add(m); }
    if (type === 'goldmine') { const m = new THREE.Mesh(this.box1 ||= new THREE.BoxGeometry(1, 1, 1), this.dirt ||= new THREE.MeshLambertMaterial({ color: '#7b6a57' })); m.scale.set(6, 7, 6); m.position.y = -3.5; m.receiveShadow = m.castShadow = true; g.add(m); }
    if (type === 'plantation') { this.caneG ||= cane.geometry(); const pts = []; for (let r = -3; r <= 3; r++) for (let i = 0; i < 11; i++) { const x = -4.6 + i * .9, z = r * 1.1; if (!(x < -1 && z < -1)) pts.push([x, z]); } const m = new THREE.InstancedMesh(this.caneG, MAT, pts.length), o = new THREE.Object3D(); pts.forEach(([x, z], i) => { o.position.set(x + (hash(i, 7) - .5) * .3, 0, z); o.rotation.y = i; o.scale.setScalar(.8 + hash(i, 8) * .35); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; g.add(m); }
    if (type === 'banana') { this.banG ||= bananaTree.geometry(); const pts = [[-2.4, -2.5], [-.2, -2.7], [2.2, -2.4], [-2.6, -.4], [-.1, -.3], [2.5, .1], [2.3, 2.4]], m = new THREE.InstancedMesh(this.banG, MAT, pts.length), o = new THREE.Object3D(); pts.forEach(([x, z], i) => { o.position.set(x, 0, z); o.rotation.y = i * 1.7; o.scale.setScalar(1.15 + hash(i, 9) * .4); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; g.add(m); }
    if (type === 'cannon') { this.kits.gun ||= MODELS.cannonGun(); const gun = this.kits.gun.group(); gun.position.y = 7.7; g.add(gun); g.gun = gun; }
    const out = new THREE.Group(), flat = type === 'gate' ? 1 : type === 'plantation' || type === 'banana' ? .94 : SIZE; g.scale.set(flat, SIZE, flat); out.add(g); out.gun = g.gun; return out;
  }
  decor() {
    const add = (k, x, y, z, ry, s = 1) => { const g = k.group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); this.scene.add(g); return g; };
    add(MODELS.dock(), 2, 1.35, 27, 0); this.pirate = add(ship({}), 17, 0, 43.5, -.62); this.sloop = add(ship({ L: 9, W: 2.8, hull: '#8a5a34', band: '#4fa79c', sail: '#f3e3c0', flag: '#c02336', masts: 1 }), -12, 0, 43, 2.5);
    this.spanish = ship({ hull: '#4a3530', band: '#e8dcc0', sail: '#f7ecd6', flag: '#c9252b' }); this.boatKit = MODELS.rowboat(); this.rubbleKit = MODELS.rubble(); this.scaffoldKit = MODELS.scaffold();
    this.fleet = {}; this.merchant = add(this.spanish, -6, 0, 78, 1.35, .95); this.merchant.visible = false; this.beached = [];
    this.wallM = new THREE.InstancedMesh(MODELS.wall().geometry(), MAT1, 700); this.wallM.count = 0; this.wallM.castShadow = this.wallM.receiveShadow = true; this.wallM.frustumCulled = false; this.wallM.setColorAt(0, new THREE.Color('#fff')); this.scene.add(this.wallM);
    // little lives: stalls, washing lines, carts
    const k = new Kit(), at = (x, z, f) => { const y = H(x, z); f((w, h, d, c, a = 0, b = 0, e = 0, ...r) => k.box(w * 1.3, h * 1.3, d * 1.3, c, x + a * 1.3, y + b * 1.3, z + e * 1.3, ...r), x, y, z); };
    for (const [x, z, c] of [[6.5, 14.5, '#d9534a'], [7, 10.6, '#3f8fb5']]) at(x, z, B => { for (const a of [-1, 1]) for (const b of [-.6, .6]) B(.1, 1.7, .1, '#6b4529', a, 0, b); B(2.3, .12, 1.5, '#a87a44', 0, .8, 0); for (let i = 0; i < 5; i++) B(.48, .06, 1.8, i % 2 ? '#fff3dc' : c, -.96 + i * .48, 1.72, 0, .12); for (let i = 0; i < 4; i++) B(.3, .22, .3, ['#e8b62e', '#7fae3c', '#d9534a', '#e88a3c'][i], -.8 + i * .5, .92, 0); });
    at(-3, 14.6, B => { B(1.6, .15, 1, '#93683c', 0, .5, 0); for (const s of [-1, 1]) k.add(new THREE.CylinderGeometry(.55, .55, .13, 12), '#5b3a24', -3, H(-3, 14.6) + .55, 14.6 + s * .75, Math.PI / 2); B(.6, .5, .6, '#b08048', -.2, .65, 0); B(1.4, .07, .07, '#6b4529', 1.4, .5, .3); B(1.4, .07, .07, '#6b4529', 1.4, .5, -.3); });
    const dg = k.group(); this.scene.add(dg); this.decorG = dg;
  }
  thumbs() {
    const r = this.renderer, s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, 1.3, .1, 200); this.thumb = {}; r.setPixelRatio(1); r.setSize(156, 120); r.setClearColor(0, 0);
    const d = new THREE.DirectionalLight('#ffe2b8', 3.4); d.position.set(5, 8, 7); s.add(d, new THREE.HemisphereLight('#cfe4ff', '#8a7558', 1.8));
    s.background = new THREE.Color('#2c5a63');
    for (const t of Object.keys(DEFS)) { if (t === 'dock') continue; const g = t === 'wall' ? new THREE.Group() : this.model(t, 1); if (t === 'wall') for (let i = -1; i <= 1; i++) { const m = new THREE.Mesh(this.wallM.geometry, MAT); m.position.x = i * 2; g.add(m); } s.add(g); const D = DEFS[t], R = Math.max(D.w, D.d, { watchtower: 13, cannon: 11, wall: 6, gate: 7, shack: 5.5 }[t] || 0) * 1.35, y = { watchtower: 7.5, cannon: 5, gate: 3.6, mansion: 6, tavern: 4 }[t] || 2.2; c.position.set(R * .8, y + R * .75, R * 1.35); c.lookAt(0, y, 0); r.render(s, c); this.thumb[t] = this.el.toDataURL('image/png'); s.remove(g); }
  }
  // low draws straight to the screen; medium adds glow; high adds soft contact shadows
  quality(q) {
    this.q = q; const hi = q === 'high', lo = q === 'low'; this.renderer.setPixelRatio(lo ? Math.min(devicePixelRatio, 1) * (this.lowScale || 1) : Math.min(devicePixelRatio, hi ? 1.5 : 1));
    this.renderer.shadowMap.type = hi ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap; this.renderer.shadowMap.autoUpdate = false; this.shadowEvery = hi ? 2 : lo ? 5 : 3;
    this.sun.shadow.mapSize.setScalar(hi ? 4096 : 2048); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.scene.traverse(o => { if (o.material) for (const m of [o.material].flat()) m.needsUpdate = true; });
    this.glow = lo ? .5 : 1; GLOW.color.setRGB(3.2 * this.glow, 1.75 * this.glow, .6 * this.glow * (lo ? .7 : 1)); // no bloom on low, so keep lamps golden instead of white
    this.composer?.dispose(); this.composer = null;
    if (!lo) {
      const c = this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: hi ? 4 : 2 })); c.addPass(new RenderPass(this.scene, this.camera));
      if (hi) { const ao = new GTAOPass(this.scene, this.camera, 4, 4); ao.updateGtaoMaterial({ radius: 1.6, distanceExponent: 1.5, thickness: 1.5, scale: 1.1 }); ao.blendIntensity = .85; const base = ao.overrideVisibility.bind(ao); ao.overrideVisibility = () => { base(); this.fx.visible = false; }; c.addPass(ao); }
      c.addPass(new UnrealBloomPass(new THREE.Vector2(4, 4), .38, .55, 1.05)); c.addPass(new OutputPass());
    }
    this.resize();
  }
  resize() { const w = innerWidth, h = innerHeight; this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.renderer.setSize(w, h); if (this.composer) { this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(w, h); } }

  // ---------- camera and picking ----------
  // stand at a building and look out; moving the map any other way steps back down
  lookout(b) {
    const c = this.cam, y0 = b.y ?? Math.max(0, H(b.x, b.z)), big = b.type === 'mansion', yaw = big || b.type === 'dock' ? Math.PI : Math.atan2(-b.x, -b.z), top = { tavern: 9, distillery: 7, watchtower: 15, cannon: 9, gate: 7, wall: 4.8, barracks: 6, plantation: 2, banana: 3.5, dock: 3 }[b.type] || 5.5;
    c.x = clamp(b.x, -80, 80); c.z = clamp(b.z, -50, 75); this.eye = { b, x: b.x, y: big ? y0 + 8 : y0 + top * SIZE + 2.5, z: big ? b.z + b.d / 2 + 3 : b.z, yaw, tilt: -.1, ny: yaw, nt: -.1, cx: c.x, cz: c.z, cd: c.dist, cy: c.yaw };
  }
  updateCam(dt) {
    const c = this.cam, n = this.now, k = 1 - Math.exp(-dt * 10); c.x = clamp(c.x, -80, 80); c.z = clamp(c.z, -50, 75); c.dist = clamp(c.dist, 18, 150); c.pitch = clamp(c.pitch, .04, 1.35);
    for (const f of ['x', 'z', 'dist', 'yaw', 'pitch']) n[f] += (c[f] - n[f]) * k;
    const y = clamp(H(n.x, n.z), 0, 12), h = Math.cos(n.pitch) * n.dist, px = n.x + Math.sin(n.yaw) * h, pz = n.z + Math.cos(n.yaw) * h; let py = y + Math.sin(n.pitch) * n.dist; py = Math.max(py, H(px, pz) + 4);
    this.shake = Math.max(0, this.shake - dt * 1.6); const s = this.shake * .5; this.camera.position.set(px + (Math.random() - .5) * s, py + (Math.random() - .5) * s, pz); this.camera.lookAt(n.x, y + 2, n.z);
    let e = this.eye; if (e) { e.yaw -= c.yaw - e.cy; c.yaw = e.cy; if (e.b.gone || c.x !== e.cx || c.z !== e.cz || c.dist !== e.cd) e = this.eye = null; else { e.ny += (e.yaw - e.ny) * k; e.nt += (e.tilt - e.nt) * k; this.lastEye = e; } }
    this.up = this.lastEye ? clamp((this.up || 0) + (e ? 1 : -1) * Math.max(0, dt) * 1.8, 0, 1) : 0;
    const fov = 36 + 16 * this.up; if (fov !== this.camera.fov) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
    if (this.up) { const l = this.lastEye, t = this.up * this.up * (3 - 2 * this.up), q = this.camera.quaternion.clone(), p = this.camera.position.clone(), f = Math.cos(l.nt); this.camera.position.set(l.x, l.y, l.z); this.camera.lookAt(l.x - Math.sin(l.ny) * f, l.y + Math.sin(l.nt), l.z - Math.cos(l.ny) * f); this.camera.quaternion.slerpQuaternions(q, this.camera.quaternion.clone(), t); this.camera.position.lerpVectors(p, this.camera.position.clone(), t); }
    this.camera.updateMatrixWorld();
  }
  ray(sx, sy) { const r = this.rc ||= new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(sx / innerWidth * 2 - 1, 1 - sy / innerHeight * 2), this.camera); return r.ray; }
  ground(sx, sy) {
    const r = this.ray(sx, sy), p = new V3(); let last = 0;
    for (let t = 2; t < 500; t += 1.2) { r.at(t, p); if (p.y <= Math.max(0, groundY(p.x, p.z))) { let a = last, b = t; for (let i = 0; i < 10; i++) { const m = (a + b) / 2; r.at(m, p); if (p.y <= Math.max(0, groundY(p.x, p.z))) b = m; else a = m; } r.at(b, p); return { x: p.x, z: p.z }; } last = t; }
    return null;
  }
  building(sim, sx, sy) {
    const r = this.ray(sx, sy), b3 = new THREE.Box3(), p = new V3(); let best = null, bd = 1e9; const tall = { mansion: 12, tavern: 9, distillery: 6, watchtower: 15, cannon: 9, wall: 4.8, gate: 7, barracks: 5, plantation: 2, banana: 3 };
    for (const b of sim.buildings) { const m = b.type === 'wall' || b.type === 'gate' ? 0 : .06 * Math.min(b.w, b.d); b3.min.set(b.x - b.w / 2 + m, b.y - 1, b.z - b.d / 2 + m); b3.max.set(b.x + b.w / 2 - m, b.y + (tall[b.type] || 4.5) * SIZE, b.z + b.d / 2 - m); if (r.intersectBox(b3, p)) { const d = p.distanceTo(this.camera.position); if (d < bd) { bd = d; best = b; } } }
    const g = this.ground(sx, sy); if (!best && g && Math.abs(g.x - 2) < 7 && g.z > 27 && g.z < 50 && (Math.abs(g.x - 2) < 2.5 || g.z > 44)) return sim.dock; return best;
  }
  project(x, y, z) { const v = this.tmp.v.set(x, y, z).project(this.camera); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight, on: v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05, behind: v.z > 1 }; }

  // ---------- one-off happenings ----------
  event(e) {
    if (e.type === 'shot') {
      const dx = e.tx - e.x, dz = e.tz - e.z, d = Math.hypot(dx, dz) || 1, y = e.y + 1.5; this.puff(e.x + dx / d, y, e.z + dz / d, { life: 1.1, r0: .5, r1: 1.7, vx: dx / d * 1.4, vz: dz / d * 1.4, vy: .4, op: .75, color: '#efe9e0' }); this.puff(e.x + dx / d, y, e.z + dz / d, { life: .1, r0: 1, r1: 1.2, color: '#ffb84a', hot: 3, add: true, op: 1, jit: 0 });
      const t = this.tracers.find(t => t.t <= 0); if (t) { t.t = .09; t.m.position.set((e.x + e.tx) / 2, (y + e.ty + 1) / 2, (e.z + e.tz) / 2); t.m.scale.z = d * .8; t.m.lookAt(e.tx, e.ty + 1, e.tz); t.m.visible = true; }
    } else if (e.type === 'cannon') { const dx = e.tx - e.x, dz = e.tz - e.z, d = Math.hypot(dx, dz) || 1; for (let i = 0; i < 6; i++) this.puff(e.x + dx / d * 2, e.y, e.z + dz / d * 2, { life: 1.8, r0: 1, r1: 3.6, vx: dx / d * (2 + i), vz: dz / d * (2 + i), vy: .5, op: .8, color: '#e9e2d8' }); this.puff(e.x + dx / d * 2, e.y, e.z + dz / d * 2, { life: .14, r0: 2.5, r1: 3, color: '#ffa040', hot: 4, add: true, op: 1 }); }
    else if (e.type === 'boom') {
      if (e.wet) for (let i = 0; i < 9; i++) this.puff(e.x, .4, e.z, { life: 1, r0: .7, r1: 2, vy: 7, g: 13, spread: 3, op: .85, color: '#e8f6f8' });
      else { for (let i = 0; i < 8; i++) this.puff(e.x, e.y + .6, e.z, { life: 1.6, r0: 1, r1: 3.4, vy: 2.4, spread: 4, op: .8, color: i % 2 ? '#6d5f55' : '#a08d78' }); for (let i = 0; i < 3; i++) this.puff(e.x, e.y + .8, e.z, { life: .25, r0: 2, r1: 3.4, color: '#ff8a30', hot: 4, add: true, op: 1 }); this.blast.position.set(e.x, e.y + 3, e.z); this.blast.intensity = 160; const d = Math.hypot(e.x - this.now.x, e.z - this.now.z); if (d < 45) this.shake = Math.min(1, this.shake + .5 * (1 - d / 45)); }
    } else if (e.type === 'death') { this.corpses.push({ ...e, t: 0, id: Math.random() * 99 | 0, yaw: e.yaw || Math.random() * 6 }); this.puff(e.x, (e.y || 0) + .8, e.z, { life: .6, r0: .4, r1: 1.2, color: '#a8372c', op: .6 }); }
    else if (e.type === 'collapse') { const b = e.b; for (let i = 0; i < 16; i++) this.puff(b.x + (Math.random() - .5) * b.w, b.y + 1, b.z + (Math.random() - .5) * b.d, { life: 2.6, r0: 1.4, r1: 5, vy: 1.6, spread: 3, op: .85, color: '#a99a88' }); if (b.type !== 'wall') { const g = this.rubbleKit.group(); g.position.set(b.x, b.y, b.z); g.scale.set(b.w / 4.5, 1, b.d / 4.5); this.scene.add(g); this.rubbles.push(g); } this.shake = Math.min(1, this.shake + .3); }
    else if (e.type === 'landed') { const g = this.boatKit.group(); g.position.set(e.x, Math.max(0, H(e.x, e.z)), e.z); g.rotation.y = e.yaw; g.scale.setScalar(1.6); this.scene.add(g); this.beached.push(g); }
    else if (e.type === 'sunk') for (let i = 0; i < 10; i++) this.puff(e.x, .5, e.z, { life: 1.2, r0: .6, r1: 2.2, vy: 6, g: 12, spread: 4, color: i % 3 ? '#e8f6f8' : '#7a5636' });
    else if (e.type === 'built') for (let i = 0; i < 6; i++) this.puff(e.b.x + (Math.random() - .5) * e.b.w, e.b.y + .5, e.b.z + (Math.random() - .5) * e.b.d, { life: 1, r0: .7, r1: 2, color: '#e8d9b8', op: .5 });
  }

  // ---------- per frame ----------
  sync(sim, alpha, dt, ui) {
    this.time += dt; this.simTime = sim.time; const T = this.time; this.waterU.t.value = 3 + T; this.updateCam(dt);
    const wantMood = sim.phase === 'siege' ? 1 : sim.phase === 'prep' ? .25 : 0; this.mood += (wantMood - this.mood) * Math.min(1, dt * .4); const m = this.mood;
    this.skyU.mood.value = m; this.sun.intensity = lerp(3.6, 2.3, m); this.sun.color.set('#ffd09a').lerp(this.tmp.col.set('#ff9a62'), m); this.hemi.intensity = lerp(1.25, .95, m); this.scene.fog.color.set('#f3b98c').lerp(this.tmp.col.set('#6d3d38'), m); this.waterU.mood.value = m; this.cloudMat.color.set('#ffd8c0').lerp(this.tmp.col.set('#6a4a50'), m); this.cloudMat.emissiveIntensity = lerp(.35, .12, m);
    this.nightK += ((sim.night ? 1 : 0) - this.nightK) * Math.min(1, dt * .5); const N = this.nightK < .002 ? 0 : this.nightK, mix = (c, to) => c.lerp(this.tmp.col.set(to), N);
    this.skyU.night.value = this.waterU.night.value = N; this.sun.intensity = lerp(this.sun.intensity, 1.25, N); mix(this.sun.color, '#a9c4ff'); this.hemi.intensity = lerp(this.hemi.intensity, .95, N); mix(this.hemi.color.set('#a9cdf2'), '#5f82c4'); mix(this.scene.fog.color, '#1b2a44'); mix(this.cloudMat.color, '#28344f'); this.cloudMat.emissiveIntensity *= 1 - N * .9;
    this.crater.intensity = 420 + Math.sin(T * 3) * 60; this.blast.intensity *= Math.exp(-dt * 9); this.lava.color.setRGB(4.2 + Math.sin(T * 2) * .5, .95 + Math.sin(T * 2.3) * .12, .12).multiplyScalar(this.glow);
    const bob = (g, i) => { g.position.y = Math.sin(T * .9 + i) * .16; g.rotation.z = Math.sin(T * .7 + i) * .022; }; bob(this.pirate, 0); bob(this.sloop, 2); this.merchant.visible = sim.phase === 'offer' || (this.merchant.visible && this.merchant.position.x < 160); if (this.merchant.visible) { bob(this.merchant, 4); if (sim.phase !== 'offer') this.merchant.position.x += dt * 7; }
    this.syncBuildings(sim, dt); this.syncPeople(sim, alpha, dt, ui); this.syncShips(sim, alpha, dt);
    if (Math.random() < dt * 3.4) this.puff(VX, 33, VZ, { life: 14, r0: 5, r1: 19, vx: -2.6 - Math.random(), vy: 2.6, spread: .8, jit: 4, op: .5, color: m > .5 ? '#4a3a42' : '#6d5560' });
    for (const p of this.parts) { if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) { p.s.visible = false; continue; } const k = 1 - p.life / p.max; p.vy -= p.g * dt; p.s.position.x += p.vx * dt; p.s.position.y += p.vy * dt; p.s.position.z += p.vz * dt; p.s.scale.setScalar(lerp(p.r0, p.r1, Math.sqrt(k)) * 1.5); p.s.material.opacity = p.op * Math.min(1, k * 8 + .3) * (1 - k); }
    for (const t of this.tracers) if (t.t > 0) { t.t -= dt; if (t.t <= 0) t.m.visible = false; }
    const o = this.obj ||= new THREE.Object3D(); this.ballM.count = Math.min(40, sim.balls.length); sim.balls.slice(0, 40).forEach((b, i) => { const t = Math.min(1, (b.t + alpha * .1) / b.T); o.position.set(lerp(b.x, b.tx, t), lerp(b.y, b.ty, t) + Math.sin(t * Math.PI) * b.T * 5, lerp(b.z, b.tz, t)); o.scale.setScalar(1); o.rotation.set(0, 0, 0); o.updateMatrix(); this.ballM.setMatrixAt(i, o.matrix); }); this.ballM.instanceMatrix.needsUpdate = true;
  }
  syncBuildings(sim, dt) {
    const T = this.time; let walls = 0; const o = this.obj ||= new THREE.Object3D(), c = this.tmp.col; let tav = null;
    for (const b of sim.buildings) {
      if (b.type === 'wall') { if (!b.cleared) { b.cleared = true; this.clearTrees(b); } o.position.set(b.x, b.y - (1 - b.progress) * WALL_TOP, b.z); o.rotation.set(0, 0, 0); o.scale.set(1, WALL_TOP / 4.2, 1); o.updateMatrix(); this.wallM.setMatrixAt(walls, o.matrix); const k = .45 + .55 * b.hp / b.max; this.wallM.setColorAt(walls++, c.setRGB(k, k, k)); continue; }
      let g = this.meshes.get(b.id);
      if (!g) { g = this.model(b.type, b.id); g.position.set(b.x, b.y, b.z); g.rotation.y = b.rot * Math.PI / 2; this.scene.add(g); this.meshes.set(b.id, g); this.clearTrees(b); if (!b.done) { const s = this.scaffoldKit.group(); s.scale.set(b.w * .88, Math.min(7, 3 + DEFS[b.type].time * .17), b.d * .88); s.position.set(b.x, b.y, b.z); this.scene.add(s); g.scaf = s; } }
      if (!b.done) g.scale.set(1, .08 + .92 * b.progress, 1); else { if (g.scaf) { this.scene.remove(g.scaf); g.scaf = null; g.pop = .35; } g.pop = Math.max(0, (g.pop || 0) - dt); const p = 1 + Math.sin(g.pop * 9) * g.pop * .35; g.scale.set(1, p, 1); }
      if (g.gun && b.aim !== undefined) { let d = b.aim - g.rotation.y - g.gun.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.gun.rotation.y += d * Math.min(1, dt * 8); }
      const hurt = b.done && b.hp < b.max * .55; if ((b.fire > 0 || hurt) && Math.random() < dt * (b.fire > 0 ? 9 : 2)) { const x = b.x + (Math.random() - .5) * b.w * .7, z = b.z + (Math.random() - .5) * b.d * .7, y = b.y + 2 + Math.random() * 2; this.puff(x, y + 1, z, { life: 2.6, r0: 1, r1: 3.6, vx: -.8, vy: 2.4, color: '#3a3335', op: .65 }); if (b.fire > 0) { this.puff(x, y, z, { life: .6, r0: 1.5, r1: .6, vy: 2.6, color: '#ff7a1e', hot: 3, add: true, op: .95 }); this.puff(x, y - .6, z, { life: .5, r0: 1.2, r1: .4, vy: 2, color: '#ffc23a', hot: 3, add: true, op: .9 }); } }
      if (b.done && b.type === 'tavern') { tav = b; if (Math.random() < dt * 1.6) this.puff(b.x + 2.4 * SIZE, b.y + 9.6 * SIZE, b.z - 2 * SIZE, { life: 3, r0: .4, r1: 1.7, vx: -.8, vy: 1.2, op: .45 }); }
      if (b.done && b.type === 'distillery' && b.busy) { b.busy = Math.max(0, b.busy - dt * .3); if (Math.random() < dt * 3) { const r = b.rot * Math.PI / 2, ox = -3.1 * SIZE, oz = -1.7 * SIZE; this.puff(b.x + ox * Math.cos(r) + oz * Math.sin(r), b.y + 8.8 * SIZE, b.z - ox * Math.sin(r) + oz * Math.cos(r), { life: 4, r0: .6, r1: 2.8, vx: -1.2, vy: 1.5, op: .55, color: '#a8979a' }); } }
      if (b.done && b.type === 'goldmine' && Math.random() < dt * .8) this.puff(b.x + (Math.random() - .5) * 3, b.y + 2.6, b.z + 1, { life: .5, r0: .15, r1: .5, vy: .3, color: '#ffd860', hot: 3, add: true, op: .9 });
      if (b.done && b.type === 'mansion' && g.scaf) g.scaf = null;
    }
    for (const [id, g] of this.meshes) if (!sim.buildings.some(b => b.id === id)) { this.scene.remove(g); if (g.scaf) this.scene.remove(g.scaf); this.meshes.delete(id); }
    this.wallM.count = walls; this.wallM.instanceMatrix.needsUpdate = true; if (this.wallM.instanceColor) this.wallM.instanceColor.needsUpdate = true;
    if (tav) { this.tavernL.position.set(tav.x, tav.y + 3, tav.z + 4.4); this.tavernL.intensity = tav.rum > 0 ? 45 : 14; } else this.tavernL.intensity = 0;
  }
  syncPeople(sim, a, dt, ui) {
    for (const k in this.P) this.P[k].count = 0; let r = 0, f = 0; const o = this.obj, sel = ui?.selected;
    if (sim.rat) { const r = sim.rat; this.person('rat', r, lerp(r.px, r.x, a), sim.topY(r.x, r.z), lerp(r.pz, r.z, a), r.yaw); }
    for (const v of sim.villagers) if (!v.inside) this.person('villager', v, lerp(v.px, v.x, a), v.y, lerp(v.pz, v.z, a), v.yaw);
    for (const u of sim.units) {
      const x = lerp(u.px, u.x, a), z = lerp(u.pz, u.z, a), at = () => { o.position.set(x, u.y + .12, z); o.rotation.set(0, 0, 0); o.scale.setScalar(1.6); o.updateMatrix(); return o.matrix; };
      this.person(u.type, u, x, u.y, z, u.yaw); if (u.side === 'e') { if (f < 120) this.foeRings.setMatrixAt(f++, at()); } else if (sel?.has(u.sq) && r < 80) this.rings.setMatrixAt(r++, at());
    }
    this.rings.count = r; this.foeRings.count = f; this.rings.instanceMatrix.needsUpdate = this.foeRings.instanceMatrix.needsUpdate = true;
    for (const c of this.corpses) { c.t += dt; this.person(c.kind, c, c.x, groundY(c.x, c.z) - Math.max(0, c.t - 12) * .15, c.z, c.yaw, Math.min(1, c.t * 3)); } this.corpses = this.corpses.filter(c => c.t < 16);
    for (const k in this.P) { this.P[k].instanceMatrix.needsUpdate = true; if (this.P[k].instanceColor) this.P[k].instanceColor.needsUpdate = true; }
    let n = 0; if (sel) for (const s of sel) if (s.fallback && n < 9) { const g = this.flags[n++]; g.visible = true; g.position.set(s.fallback.x, groundY(s.fallback.x, s.fallback.z), s.fallback.z); } while (n < 9) this.flags[n++].visible = false;
  }
  syncShips(sim, a, dt) {
    // our own ship: at the dock, or off on business
    const c = sim.crew, P = this.pirate; if (c) { const x = lerp(c.px, c.x, a), z = lerp(c.pz, c.z, a), out = c.state === 'out', far = out && Math.hypot(c.x - 118, c.z - 150) < 3; P.visible = !far; let d = (out ? c.yaw - Math.PI / 2 : -.62) - P.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); P.rotation.y += d * Math.min(1, dt * (out ? 2 : 1)); P.position.set(x, Math.sin(this.time * .9) * .12, z); P.rotation.z = Math.sin(this.time * .7) * (out ? .035 : .015); if (c.hull < 60 && Math.random() < dt * 3) this.puff(x, 4, z, { life: 2.4, r0: .8, r1: 3, vy: 2.2, color: '#4a4345' }); }
    else { P.visible = true; P.position.set(17, 0, 43.5); P.rotation.y = -.62; }
    const live = new Set();
    for (const s of sim.ships) { live.add(s.id); let g = this.shipM.get(s.id); if (!g) { g = (!s.nat || s.nat === 'spain' ? this.spanish : this.fleet[s.nat] ||= ship({ hull: { england: '#5a3a22', france: '#38465a', dutch: '#6b4a2a' }[s.nat], band: { england: '#e8c34a', france: '#e9eef5', dutch: '#e07a1f' }[s.nat], sail: '#f4efe2', flag: NATIONS[s.nat].color, skull: false })).group(); g.scale.setScalar(1.15); g.rotation.y = s.yaw - Math.PI / 2; this.scene.add(g); this.shipM.set(s.id, g); }
      const sink = s.hp <= 0 ? s.sink : 0; g.position.set(lerp(s.px, s.x, a), Math.sin(this.time + s.id) * .15 - sink * 1.1, lerp(s.pz, s.z, a)); const want = s.state === 'bombard' ? s.yaw : s.yaw - Math.PI / 2; let d = want - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, dt * .8); g.rotation.z = Math.sin(this.time * .7 + s.id) * .025 + sink * .07; g.rotation.x = sink * .05; if (s.hp > 0 && s.hp < s.max * .6 && Math.random() < dt * 5) this.puff(s.x, 4, s.z, { life: 2.6, r0: 1, r1: 4, vy: 2.4, color: '#3a3335' }); }
    for (const [id, g] of this.shipM) if (!live.has(id)) { this.scene.remove(g); this.shipM.delete(id); }
    const bl = new Set(); for (const b of sim.boats) { bl.add(b.id); let g = this.boatM.get(b.id); if (!g) { g = this.boatKit.group(); g.scale.setScalar(1.6); this.scene.add(g); this.boatM.set(b.id, g); } const x = lerp(b.px, b.x, a), z = lerp(b.pz, b.z, a); g.position.set(x, .1 + Math.sin(this.time * 2 + b.id) * .1, z); g.rotation.y = b.yaw; b.crew.forEach((k, i) => { const t = (i - (b.crew.length - 1) / 2) * 1; this.person(k, { id: i, nat: b.nat }, x + Math.sin(b.yaw) * t, .35, z + Math.cos(b.yaw) * t, b.yaw); }); }
    for (const [id, g] of this.boatM) if (!bl.has(id)) { this.scene.remove(g); this.boatM.delete(id); }
  }
  ghost(spec) { // spec: null or { type, x, z, rot, ok, cells:[{c, ok}], y }
    const o = this.obj ||= new THREE.Object3D(); let a = 0, b = 0;
    if (spec) for (const { c, ok } of spec.cells) { const m = ok ? this.cellsOK : this.cellsBad, i = ok ? a++ : b++; if (i >= 300) break; o.position.set(cellX(c), Math.max(.15, groundY(cellX(c), cellZ(c))) + .3, cellZ(c)); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
    this.cellsOK.count = Math.min(300, a); this.cellsBad.count = Math.min(300, b); this.cellsOK.instanceMatrix.needsUpdate = this.cellsBad.instanceMatrix.needsUpdate = true;
    const want = spec && spec.type !== 'wall' ? spec.type : null; if (this.ghostT !== want) { if (this.ghostG) this.fx.remove(this.ghostG); this.ghostG = null; this.ghostT = want; if (want) { this.ghostG = this.model(want, 1); this.ghostG.traverse(m => { if (m.isMesh) { m.material = this.ghostMat; m.castShadow = false; } }); this.fx.add(this.ghostG); } }
    if (this.ghostG) { this.ghostG.position.set(spec.x, spec.y, spec.z); this.ghostG.rotation.y = spec.rot * Math.PI / 2; this.ghostMat.color.set(spec.ok ? '#8dff9a' : '#ff6a5a'); }
  }
  // Resource map: the ground tinted red to green by how well a building would do there
  resources(map) {
    if (!map) { if (this.resM) this.resM.visible = false; this.resKey = null; return; }
    if (!this.resM) {
      const pos = [], ix = []; this.resC = []; for (let c = 0; c < LAND.length; c++) { if (CH[c] < .2) continue; const x = cellX(c), z = cellZ(c), n = pos.length / 3; this.resC.push(c); for (const [a, b] of [[-.92, -.92], [-.92, .92], [.92, .92], [.92, -.92]]) pos.push(x + a, H(x + a, z + b) + .3, z + b); ix.push(n, n + 1, n + 2, n, n + 2, n + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pos.length / 3 * 4), 4)); g.setIndex(ix);
      this.resM = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: false })); this.resM.renderOrder = 1; this.resM.frustumCulled = false; this.fx.add(this.resM); // drawn over trees, or forests would hide it
    }
    this.resM.visible = true; if (this.resKey === map.key) return; this.resKey = map.key; const C = this.resM.geometry.attributes.color, stops = [[.86, .22, .12], [.95, .55, .1], [.96, .86, .2], [.5, .8, .2], [.1, .72, .25]];
    this.resC.forEach((c, i) => { const v = map.v[c]; let r = .88, g = .1, b = .1, a = .56; if (v >= 0) { const t = Math.min(3.999, v * 4), k = t | 0, f = t - k; [r, g, b] = stops[k].map((s, n) => s + (stops[k + 1][n] - s) * f); a = .62; } for (let n = 0; n < 4; n++) C.setXYZW(i * 4 + n, r * r, g * g, b * b, a); }); C.needsUpdate = true;
  }
  point(at) { this.arrow.visible = !!at; if (at) { this.arrow.position.set(at.x, Math.max(0, groundY(at.x, at.z)) + (at.h || 4) + Math.sin(this.time * 5) * .6, at.z); this.arrow.rotation.y = this.time * 2; this.loop('pick', at.x, at.z, 2.5 + Math.sin(this.time * 4) * .4); } else this.loop('pick'); }
  cost(n = 5) { // milliseconds of real work per frame, waiting for the graphics chip to finish
    const gl = this.renderer.getContext(), px = new Uint8Array(4), done = () => { this.renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
    for (let i = 0; i < 4; i++) this.render(); done(); const t = performance.now(); for (let i = 0; i < n; i++) this.render(); done(); return (performance.now() - t) / n;
  }
  render() { this.fx.visible = true; if (this.tick = (this.tick || 0) + 1, this.tick % this.shadowEvery === 0 || this.tick < 4) this.renderer.shadowMap.needsUpdate = true; if (this.composer) this.composer.render(); else this.renderer.render(this.scene, this.camera); }
}
