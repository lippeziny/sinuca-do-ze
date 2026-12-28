// room.js — bar interior rebuilt on trim-sheet geometry: walls with windows onto the street, bar,
// bottles (instanced), lush lamps with light shafts, AO decals, refraction glasses. Three r180.
import * as THREE from './three.module.min.js';
import { L, W, POCKETS, CUSHIONS } from './physics.js';
import { MeshBuilder, makeTrimMaterial, builderMesh, makeCanvas, texFromCanvas } from './proc.js';

export const TABLE_Y = 0.78;   // cloth top height
export const FRAME = 0.13;     // rail wood width
export const CUSH_T = 0.034;   // cushion thickness
export const CUSH_H = 0.036;   // cushion nose height
export const WALL_Z = -2.45;
// window openings in the back wall (world x ranges, y range)
// sill low enough that the table camera sees the wet road (ray from y=1.72 through y=0.64 hits ground at z≈-4.8)
export const WINDOWS = [
  { xa: -4.45, xb: -1.95, ya: 0.64, yb: 3.08 },
  { xa: 1.95, xb: 4.45, ya: 0.64, yb: 3.08 },
];

// physics plane (x, y) -> world (x, z):  worldX = px - L/2, worldZ = W/2 - py
export const wx = px => px - L / 2;
export const wz = py => W / 2 - py;

function wood(color, roughness = 0.55) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.0 });
}

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function textTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function clothTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#0f7a4b'; x.fillRect(0, 0, 128, 128);
  const r = seeded(77);
  for (let i = 0; i < 900; i++) {
    const l = r();
    x.fillStyle = l < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.05)';
    x.fillRect(Math.floor(r() * 128), Math.floor(r() * 128), 1 + Math.floor(r() * 2), 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(9, 5);
  t.anisotropy = 4;
  return t;
}

function posterTexture(lines, bg, fg, accent) {
  return textTexture(256, 340, (x, w, h) => {
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.strokeStyle = fg; x.lineWidth = 10; x.strokeRect(10, 10, w - 20, h - 20);
    x.fillStyle = accent; x.fillRect(30, 34, w - 60, 44);
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    const two = lines.length === 2;
    const fs = two ? 54 : 40;
    lines.forEach((ln, i) => {
      x.font = `bold ${fs}px Arial, Helvetica, sans-serif`;
      x.fillText(ln, w / 2, 138 + i * (fs + 22));
    });
    x.fillRect(52, h - 56, w - 104, 6);
    x.fillRect(84, h - 42, w - 168, 4);
  });
}

function neonTexture() {
  return textTexture(1024, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 132px Arial, Helvetica, sans-serif';
    x.shadowColor = '#2fd9c4'; x.shadowBlur = 40;
    x.strokeStyle = '#37e0c8'; x.lineWidth = 11;
    x.strokeText('SINUCA DO ZÉ', w / 2, h / 2 - 6);
    x.shadowBlur = 16; x.fillStyle = '#eafffb';
    x.fillText('SINUCA DO ZÉ', w / 2, h / 2 - 6);
    x.shadowBlur = 0;
  });
}

// black alpha-gradient used for baked corner / baseboard occlusion decals
function aoTexture(vertical) {
  const [c, x] = makeCanvas(vertical ? 8 : 64, vertical ? 64 : 8);
  for (let i = 0; i < 64; i++) {
    const t = i / 63;
    const a = Math.pow(t, 1.6) * 0.85;
    // canvas bottom / left gets the densest occlusion (CanvasTexture flips Y on upload)
    const py = vertical ? i : 0, px = vertical ? 0 : 63 - i;
    x.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`;
    if (vertical) x.fillRect(0, py, 8, 1); else x.fillRect(px, 0, 1, 8);
  }
  return texFromCanvas(c, { clamp: true });
}

const SHAFT_VERT = `
varying vec2 vUv;
varying float vFace;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalize(normalMatrix * normal);
  vFace = abs(dot(n, normalize(-mv.xyz)));
  gl_Position = projectionMatrix * mv;
}`;

const SHAFT_FRAG = `
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
varying float vFace;
void main() {
  float along = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
  float a = along * pow(clamp(vFace, 0.0, 1.0), 1.6) * uOpacity;
  gl_FragColor = vec4(uColor * a, a);
}`;

// Beer / water glass rendered on layer 1 after a snapshot of the scene, so it refracts the room.
const GLASS_VERT = `
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const GLASS_FRAG = `
uniform sampler2D tRefr;
uniform vec2 uRes;
uniform vec3 uTint;
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  vec2 off = vec2(N.x, -N.y) * 0.028 + vec2(sin(vWorld.y * 60.0 + uTime * 2.0), cos(vWorld.x * 70.0 - uTime * 1.7)) * 0.0015;
  vec3 refr = texture2D(tRefr, clamp(suv + off, 0.002, 0.998)).rgb;
  float fres = pow(1.0 - ndv, 3.0);
  vec3 col = refr * uTint + vec3(0.06, 0.05, 0.035) + vec3(1.0, 0.86, 0.68) * fres * 0.75;
  gl_FragColor = vec4(col, 1.0);
}`;

// Room shell, bar, shelves, bottles, posters, neon, lamps and lights.
export function buildRoom(scene, renderer, opts = {}) {
  const atlas = opts.atlas;
  const T = atlas.tiles;
  const shared = opts.shared;
  const out = {
    lamps: new THREE.Group(), lampLights: [], neonMat: null, glassMats: [],
    dropletTex: null, group: null, lights: [],
  };
  const group = new THREE.Group();
  group.name = 'room';
  scene.add(group);
  out.group = group;

  const trimMat = makeTrimMaterial(atlas);
  trimMat.envMapIntensity = 0.7;
  // bump mapping variant (derivative normals straight from the height cell of the atlas)
  const bumpMat = new THREE.MeshStandardMaterial({
    map: atlas.map, bumpMap: atlas.heightMap, bumpScale: 0.028,
    roughnessMap: atlas.ormMap, metalnessMap: atlas.ormMap,
    roughness: 1.0, metalness: 1.0, envMapIntensity: 0.7,
  });

  const bMain = new MeshBuilder();   // walls, frames, bar, shelves: normal-mapped trim sheet
  const bFloor = new MeshBuilder();  // floor + counter slab: bump-mapped
  const wz0 = WALL_Z + 0.03;         // wall slab center (0.06 thick)

  // ---- floor (ends at the back wall so the street starts under the window) ----
  bFloor.box(11, 0.08, 6.35, 0, -0.04, 0.725, { tile: T.woodDark, top: T.wood, T: 1.25, skipBottom: true });

  // ---- back wall: wood wainscot below, plaster above, window openings cut in ----
  const wallBox = (x0, x1, y0, y1, tile, T) => bMain.box(x1 - x0, y1 - y0, 0.06, (x0 + x1) / 2, (y0 + y1) / 2, wz0, { tile, T });
  const piers = [[-5.5, WINDOWS[0].xa], [WINDOWS[0].xb, WINDOWS[1].xa], [WINDOWS[1].xb, 5.5]];
  for (const [x0, x1] of piers) {
    wallBox(x0, x1, 0, 1.12, T.woodDark, 0.85);
    wallBox(x0, x1, 1.12, 3.62, T.plaster, 1.15);
    bMain.box(x1 - x0, 0.07, 0.10, (x0 + x1) / 2, 1.125, WALL_Z + 0.05, { tile: T.wood, T: 0.8 });
  }
  for (const w of WINDOWS) {
    wallBox(w.xa, w.xb, 0, w.ya, T.woodDark, 0.85);
    wallBox(w.xa, w.xb, w.yb, 3.62, T.plaster, 1.15);
  }

  // ---- side walls + ceiling ----
  bMain.box(0.08, 3.62, 6.35, -5.54, 1.81, 0.725, { tile: T.plaster, T: 1.3, skipBottom: true });
  bMain.box(0.08, 3.62, 6.35, 5.54, 1.81, 0.725, { tile: T.plaster, T: 1.3, skipBottom: true });
  bMain.quad([-5.58, 3.62, -2.45], [11.16, 0, 0], [0, 0, 6.35], [0, -1, 0], T.woodDark, 1.5);

  // ---- window frames (jambs, sill, header, mullion, transom) ----
  for (const w of WINDOWS) {
    const cx = (w.xa + w.xb) / 2, cy = (w.ya + w.yb) / 2, wh = w.yb - w.ya, ww = w.xb - w.xa;
    bMain.box(0.07, wh + 0.14, 0.13, w.xa - 0.035, cy, WALL_Z + 0.045, { tile: T.woodDark, T: 0.5, skipBottom: true });
    bMain.box(0.07, wh + 0.14, 0.13, w.xb + 0.035, cy, WALL_Z + 0.045, { tile: T.woodDark, T: 0.5, skipBottom: true });
    bMain.box(ww + 0.30, 0.06, 0.17, cx, w.ya - 0.03, WALL_Z + 0.065, { tile: T.woodDark, T: 0.6 });
    bMain.box(ww + 0.14, 0.07, 0.13, cx, w.yb + 0.035, WALL_Z + 0.045, { tile: T.woodDark, T: 0.6, skipBottom: true });
    bMain.box(0.045, wh, 0.085, cx, cy, WALL_Z + 0.045, { tile: T.woodDark, T: 0.5, skipBottom: true });
    bMain.box(ww, 0.045, 0.085, cx, 2.36, WALL_Z + 0.045, { tile: T.woodDark, T: 0.5, skipBottom: true });
  }

  // ---- bar counter, brass foot rail, back shelves ----
  bMain.box(3.9, 1.0, 0.5, 0, 0.5, -1.95, { tile: T.woodDark, T: 0.75, skipBottom: true });
  bMain.box(3.9, 0.10, 0.04, 0, 0.05, -1.69, { tile: T.woodDark, T: 0.7, skipBottom: true });
  bMain.box(3.86, 0.045, 0.045, 0, 0.12, -1.68, { tile: T.metal, T: 0.35 });
  bFloor.box(4.1, 0.06, 0.62, 0, 1.03, -1.95, { tile: T.woodDark, top: T.wood, T: 0.9 });
  for (const sy of [1.45, 1.95]) {
    bMain.box(3.4, 0.035, 0.22, 0, sy, WALL_Z + 0.17, { tile: T.woodDark, T: 0.55 });
  }

  // ---- stools: metal legs batched, leather seats separate ----
  const stoolX = [-1.35, -0.45, 0.45, 1.35];
  for (const sx of stoolX) {
    for (const o of [-0.11, 0.11]) {
      bMain.box(0.05, 0.72, 0.05, sx + o, 0.36, -1.42, { tile: T.metal, T: 0.3, skipBottom: true });
    }
    bMain.box(0.26, 0.03, 0.26, sx, 0.16, -1.42, { tile: T.metal, T: 0.3 });
  }
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x7a1f1f, roughness: 0.5, normalMap: atlas.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), envMapIntensity: 0.6 });
  {
    // seat UVs live in the leather tile so the atlas normal map lines up
    const lt = T.leather;
    const seatGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.055, 18);
    const uv = seatGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, lt.u0 + uv.getX(i) * (lt.u1 - lt.u0), lt.v0 + uv.getY(i) * (lt.v1 - lt.v0));
    for (const sx of stoolX) {
      const seat = new THREE.Mesh(seatGeo, seatMat);
      seat.position.set(sx, 0.745, -1.42);
      seat.castShadow = true;
      group.add(seat);
    }
  }

  // ---- build batched static meshes ----
  const mainMesh = builderMesh(bMain, trimMat, { receive: true });
  mainMesh.name = 'room-trim';
  const floorMesh = builderMesh(bFloor, bumpMat, { receive: true });
  floorMesh.name = 'room-bump';
  group.add(mainMesh, floorMesh);

  // ---- bottles: 3 instanced meshes (body / neck / cap) over both shelves ----
  {
    const r = seeded(4242);
    const spots = [];
    for (const shelfTop of [1.4675, 1.9675]) {
      for (let i = 0; i < 10; i++) {
        if (r() < 0.16) continue;
        const bx = -1.45 + i * 0.32 + (r() - 0.5) * 0.06;
        const col = [0x2e5d2a, 0x6b3a12, 0x1f2a44, 0x7a1f1f, 0x3f2a10, 0x266b5e][Math.floor(r() * 6)];
        spots.push({ x: bx, y: shelfTop, z: WALL_Z + 0.17, col });
      }
    }
    const n = spots.length;
    const bodyGeo = new THREE.CylinderGeometry(0.034, 0.040, 0.24, 10);
    const neckGeo = new THREE.CylinderGeometry(0.012, 0.020, 0.10, 8);
    const capGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.02, 8);
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.16, metalness: 0.1, envMapIntensity: 1.1 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xb08a36, roughness: 0.35, metalness: 0.7, envMapIntensity: 1.0 });
    const body = new THREE.InstancedMesh(bodyGeo, glassMat, n);
    const neck = new THREE.InstancedMesh(neckGeo, glassMat, n);
    const cap = new THREE.InstancedMesh(capGeo, capMat, n);
    const m4 = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const s = spots[i];
      c.setHex(s.col);
      m4.makeTranslation(s.x, s.y + 0.12, s.z); body.setMatrixAt(i, m4); body.setColorAt(i, c);
      m4.makeTranslation(s.x, s.y + 0.29, s.z); neck.setMatrixAt(i, m4); neck.setColorAt(i, c);
      m4.makeTranslation(s.x, s.y + 0.35, s.z); cap.setMatrixAt(i, m4);
    }
    for (const im of [body, neck, cap]) {
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
      group.add(im);
    }
  }

  // ---- posters on the wall strips beside the windows ----
  const posters = [
    { x: -4.975, lines: ['CERVEJA', 'GELADA'], bg: '#e9dcc0', fg: '#3a1f0e', accent: '#b3261e' },
    { x: 4.975, lines: ['FIADO SÓ', 'AMANHÃ'], bg: '#d9c8a8', fg: '#2a1a0e', accent: '#1f5f3a' },
  ];
  for (const p of posters) {
    const tex = posterTexture(p.lines, p.bg, p.fg, p.accent);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.82),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
    m.position.set(p.x, 2.12, WALL_Z + 0.066);
    group.add(m);
  }

  // ---- neon sign ----
  const neonMat = new THREE.MeshBasicMaterial({ map: neonTexture(), transparent: true, depthWrite: false, toneMapped: false });
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.525), neonMat);
  neon.position.set(0, 2.80, wz0 + 0.04);
  group.add(neon);
  out.neonMat = neonMat;
  const neonLight = new THREE.PointLight(0x37e0c8, 1.3, 3.6, 1.8);
  neonLight.position.set(0, 2.76, -2.15);
  group.add(neonLight); out.lights.push(neonLight);

  // ---- pendant lamps with volumetric light shafts ----
  const cordGeo = new THREE.CylinderGeometry(0.005, 0.005, 1.6, 6);
  const shadeGeo = new THREE.CylinderGeometry(0.055, 0.19, 0.17, 24, 1, true);
  const bulbGeo = new THREE.SphereGeometry(0.035, 14, 10);
  const shaftGeo = new THREE.ConeGeometry(0.62, 1.55, 24, 1, true);
  const cordMat = wood(0x161616, 0.6);
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0x1d3a2e, roughness: 0.45, metalness: 0.35, side: THREE.DoubleSide });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe4ad, toneMapped: false });
  for (const lx of [-1.05, 0, 1.05]) {
    const cord = new THREE.Mesh(cordGeo, cordMat); cord.position.set(lx, 2.86, 0); out.lamps.add(cord);
    const shade = new THREE.Mesh(shadeGeo, shadeMat); shade.position.set(lx, 2.10, 0); out.lamps.add(shade);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat); bulb.position.set(lx, 2.03, 0); out.lamps.add(bulb);
    const shaft = new THREE.Mesh(shaftGeo, new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(1.0, 0.82, 0.55) }, uOpacity: { value: 0.055 } },
      vertexShader: SHAFT_VERT, fragmentShader: SHAFT_FRAG,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    }));
    shaft.position.set(lx, 2.02 - 0.775, 0);
    shaft.renderOrder = 5;
    out.lamps.add(shaft);
    const pl = new THREE.PointLight(0xffd7a0, 1.1, 4.5, 1.8);
    pl.position.set(lx, 1.97, 0);
    group.add(pl);
    out.lampLights.push(pl);
    out.lights.push(pl);
  }
  group.add(out.lamps);

  // ---- main table spotlight (single shadow caster, PCSS) ----
  const spot = new THREE.SpotLight(0xfff0d2, 14, 7.5, 1.0, 0.65, 1.7);
  spot.position.set(0.02, TABLE_Y + 2.25, -0.02);
  spot.target.position.set(0, TABLE_Y, 0);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.camera.near = 0.8;
  spot.shadow.camera.far = 5;
  spot.shadow.bias = -0.0006;
  spot.shadow.radius = 3.2;
  group.add(spot);
  group.add(spot.target);
  out.lights.push(spot);

  const barLight = new THREE.PointLight(0xff9c55, 2.0, 5, 1.8);
  barLight.position.set(0, 2.45, -2.0);
  group.add(barLight);
  out.lights.push(barLight);

  const hemi = new THREE.HemisphereLight(0xffe2bd, 0x20130b, 0.32);
  group.add(hemi);
  out.lights.push(hemi);

  // ---- baked ambient occlusion decals (alpha gradients at wall/floor joints and corners) ----
  {
    const aoV = aoTexture(true);
    const aoH = aoTexture(false);
    const mk = (tex, opacity) => new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity, depthWrite: false, toneMapped: false,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    });
    const matV = mk(aoV, 0.62), matH = mk(aoH, 0.55);
    const addDecal = (w, h, mat, x, y, z, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.set(x, y, z); m.rotation.set(0, ry, rz);
      m.renderOrder = 2;
      group.add(m);
    };
    addDecal(10.9, 0.42, matV, 0, 0.21, wz0 + 0.034);                 // back wall base
    addDecal(3.8, 0.40, matV, 0, 0.20, -1.698);                        // under bar front
    addDecal(6.3, 0.42, matV, -5.49, 0.21, 0.725, Math.PI / 2);        // left wall base
    addDecal(6.3, 0.42, matV, 5.49, 0.21, 0.725, -Math.PI / 2);        // right wall base
    addDecal(0.55, 2.3, matH, -5.22, 2.25, wz0 + 0.034);               // left back corner
    addDecal(0.55, 2.3, matH, 5.22, 2.25, wz0 + 0.034, 0, Math.PI);    // right back corner
  }

  // ---- rain-streaked window panes ----
  const dropletTex = shared.droplets;
  dropletTex.repeat.set(2.2, 1.0);
  const paneMat = new THREE.MeshStandardMaterial({
    color: 0xa9c3d2, roughness: 0.07, metalness: 0.0, transparent: true, opacity: 0.14,
    normalMap: dropletTex, normalScale: new THREE.Vector2(0.45, 0.45),
    envMapIntensity: 1.5, depthWrite: false,
  });
  const paneGeo = new THREE.PlaneGeometry(WINDOWS[0].xb - WINDOWS[0].xa, WINDOWS[0].yb - WINDOWS[0].ya);
  for (const w of WINDOWS) {
    const pane = new THREE.Mesh(paneGeo, paneMat);
    pane.position.set((w.xa + w.xb) / 2, (w.ya + w.yb) / 2, WALL_Z + 0.012);
    pane.renderOrder = 1;
    group.add(pane);
  }
  out.dropletTex = dropletTex;
  out.paneMat = paneMat;

  // ---- refraction glasses on the bar (layer 1; rendered after the scene snapshot) ----
  {
    const gGeo = new THREE.CylinderGeometry(0.040, 0.034, 0.135, 20, 1, false);
    const liqGeo = new THREE.CylinderGeometry(0.032, 0.027, 0.085, 16, 1, false);
    const specs = [
      { x: -0.95, z: -1.86, tint: [1.0, 0.80, 0.48], liquid: 0xd98b1e },
      { x: 0.92, z: -1.90, tint: [0.90, 0.97, 1.0], liquid: 0x9fd0e0 },
    ];
    for (const s of specs) {
      const gm = new THREE.ShaderMaterial({
        uniforms: {
          tRefr: { value: null }, uRes: { value: new THREE.Vector2(1, 1) },
          uTint: { value: new THREE.Vector3(s.tint[0], s.tint[1], s.tint[2]) }, uTime: { value: 0 },
        },
        vertexShader: GLASS_VERT, fragmentShader: GLASS_FRAG, fog: false,
      });
      out.glassMats.push(gm);
      const glass = new THREE.Mesh(gGeo, gm);
      glass.position.set(s.x, 1.06 + 0.0675 + 0.002, s.z);
      glass.layers.set(1);
      group.add(glass);
      const liq = new THREE.Mesh(liqGeo, new THREE.MeshStandardMaterial({
        color: s.liquid, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.78, envMapIntensity: 1.0,
      }));
      liq.position.set(s.x, 1.06 + 0.045 + 0.002, s.z);
      liq.layers.set(1);
      group.add(liq);
    }
  }

  out.update = (dt, time) => {
    dropletTex.offset.y = -((time * 0.02) % 1);
    for (const gm of out.glassMats) gm.uniforms.uTime.value = time;
  };

  return out;
}

// Table: cloth, rails with pocket gaps, apron, legs, cushions, pockets, markings.
export function buildTable(scene) {
  const g = new THREE.Group();
  scene.add(g);
  const railMat = wood(0x5b3316, 0.62);
  const darkWood = wood(0x2e190c, 0.7);

  const clothMat = new THREE.MeshStandardMaterial({ map: clothTexture(), roughness: 0.95, metalness: 0 });
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(L, 0.03, W), clothMat);
  cloth.position.set(0, TABLE_Y - 0.015, 0);
  cloth.receiveShadow = true;
  g.add(cloth);

  // rails: gaps at corners (cg) and side pockets (sg)
  const cg = 0.125, sg = 0.08;
  const railY = TABLE_Y - 0.005;
  const longLen = L / 2 - cg - sg;
  const longCx = (L / 2 - cg + sg) / 2;
  for (const zs of [1, -1]) {
    for (const xs of [1, -1]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(longLen, 0.10, FRAME), railMat);
      m.position.set(xs * longCx, railY, zs * (W / 2 + FRAME / 2));
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
    }
  }
  const shortLen = W + 2 * FRAME - 2 * cg;
  for (const xs of [1, -1]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(FRAME, 0.10, shortLen), railMat);
    m.position.set(xs * (L / 2 + FRAME / 2), railY, 0);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  }

  // apron + legs
  const apron = new THREE.Mesh(new THREE.BoxGeometry(L + 2 * FRAME + 0.02, 0.20, W + 2 * FRAME + 0.02), darkWood);
  apron.position.set(0, TABLE_Y - 0.155, 0);
  apron.castShadow = true;
  g.add(apron);
  for (const xs of [1, -1]) {
    for (const zs of [1, -1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.725, 0.15), darkWood);
      leg.position.set(xs * (L / 2 + FRAME - 0.28), 0.3625, zs * (W / 2 + FRAME - 0.26));
      leg.castShadow = true;
      g.add(leg);
    }
  }

  // sights (diamonds) on the rails
  const sightMat = new THREE.MeshBasicMaterial({ color: 0xf2e6c8 });
  const sightGeo = new THREE.CircleGeometry(0.011, 12);
  const sightY = TABLE_Y + 0.0455;
  const addSight = (x, z) => {
    const s = new THREE.Mesh(sightGeo, sightMat);
    s.rotation.x = -Math.PI / 2;
    s.position.set(x, sightY, z);
    g.add(s);
  };
  for (const xs of [1, -1]) for (const zs of [1, -1]) {
    for (const k of [0.125, 0.25, 0.375]) addSight(xs * L * k, zs * (W / 2 + FRAME / 2));
  }
  for (const xs of [1, -1]) for (const zs of [1, -1]) addSight(xs * (L / 2 + FRAME / 2), zs * W * 0.25);

  // cushions from physics segments
  const cushMat = new THREE.MeshStandardMaterial({ color: 0x0b5c39, roughness: 0.9 });
  for (const c of CUSHIONS) {
    const mx = (c.ax + c.bx) / 2, my = (c.ay + c.by) / 2;
    const horiz = Math.abs(c.by - c.ay) < 1e-9;
    const len = horiz ? Math.abs(c.bx - c.ax) : Math.abs(c.by - c.ay);
    const ox = -c.nx, oz = c.ny;            // outward in world (x, z)
    const geo = horiz ? new THREE.BoxGeometry(len, CUSH_H, CUSH_T) : new THREE.BoxGeometry(CUSH_T, CUSH_H, len);
    const m = new THREE.Mesh(geo, cushMat);
    m.position.set(wx(mx) + ox * CUSH_T / 2, TABLE_Y + CUSH_H / 2, wz(my) + oz * CUSH_T / 2);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  }

  // pocket wells + dark mouths on the cloth
  const wellMat = new THREE.MeshStandardMaterial({ color: 0x060606, roughness: 0.7 });
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x030303 });
  for (const pk of POCKETS) {
    const cx = wx(pk.x), cz = wz(pk.y);
    let wellX = cx, wellZ = cz, wellR = 0.088, mouthR = 0.058;
    if (pk.corner) {
      wellX += Math.sign(cx || 1) * 0.05;
      wellZ += Math.sign(cz || 1) * 0.05;
    } else {
      wellZ += Math.sign(cz || 1) * (FRAME / 2);
      wellR = 0.07; mouthR = 0.056;
    }
    const well = new THREE.Mesh(new THREE.CylinderGeometry(wellR, wellR * 0.8, 0.12, 20), wellMat);
    well.position.set(wellX, TABLE_Y + 0.040 - 0.06, wellZ);
    g.add(well);
    const mouth = new THREE.Mesh(new THREE.CircleGeometry(mouthR, 22), mouthMat);
    mouth.rotation.x = -Math.PI / 2;
    mouth.position.set(cx, TABLE_Y + 0.0022, cz);
    g.add(mouth);
  }

  // head string + foot spot
  const headLine = new THREE.Mesh(new THREE.PlaneGeometry(0.004, W),
    new THREE.MeshBasicMaterial({ color: 0xf5f0dc, transparent: true, opacity: 0.5, depthWrite: false }));
  headLine.rotation.x = -Math.PI / 2;
  headLine.position.set(-L / 4, TABLE_Y + 0.0026, 0);
  headLine.visible = false;
  g.add(headLine);
  const footSpot = new THREE.Mesh(new THREE.CircleGeometry(0.008, 16),
    new THREE.MeshBasicMaterial({ color: 0xdcd5c0, transparent: true, opacity: 0.5, depthWrite: false }));
  footSpot.rotation.x = -Math.PI / 2;
  footSpot.position.set(L / 4, TABLE_Y + 0.0024, 0);
  g.add(footSpot);

  return { headLine };
}
