// room.js — bar room, pool table, pockets and lights. Three r180; world units in meters.
import * as THREE from './three.module.min.js';
import { L, W, POCKETS, CUSHIONS } from './physics.js';

export const TABLE_Y = 0.78;   // cloth top height
export const FRAME = 0.13;     // rail wood width
export const CUSH_T = 0.034;   // cushion thickness
export const CUSH_H = 0.036;   // cushion nose height
export const WALL_Z = -2.45;

// physics plane (x, y) -> world (x, z):  worldX = px - L/2, worldZ = W/2 - py
export const wx = px => px - L / 2;
export const wz = py => W / 2 - py;

function wood(color, roughness = 0.55) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04 });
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

function envTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 32;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 32);
  g.addColorStop(0, '#3a2412'); g.addColorStop(0.42, '#7a5028'); g.addColorStop(0.55, '#8f5f34');
  g.addColorStop(0.78, '#2a1810'); g.addColorStop(1, '#120a06');
  x.fillStyle = g; x.fillRect(0, 0, 64, 32);
  x.fillStyle = '#ffe6b8';
  x.beginPath(); x.arc(14, 8, 5, 0, 7); x.fill();
  x.beginPath(); x.arc(48, 8, 5, 0, 7); x.fill();
  x.fillStyle = '#37e0c8';
  x.beginPath(); x.arc(31, 11, 3, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.colorSpace = THREE.SRGBColorSpace;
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

// Room shell, bar, shelves, bottles, posters, neon, lamps and lights.
export function buildRoom(scene, renderer) {
  const out = { lamps: new THREE.Group(), lampLights: [], neonMat: null };
  const room = new THREE.Group();
  scene.add(room);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = envTexture();
  scene.environment = pmrem.fromEquirectangular(envTex).texture;
  scene.environmentIntensity = 0.38;
  envTex.dispose();
  pmrem.dispose();

  scene.background = new THREE.Color(0x120a06);
  scene.fog = new THREE.FogExp2(0x160d08, 0.03);

  const box = (w, h, d, mat, x, y, z, cast = false, recv = false) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast; m.receiveShadow = recv;
    room.add(m);
    return m;
  };

  // floor + back wall
  const floor = box(11, 0.08, 9, wood(0x3a2412, 0.85), 0, -0.04, -0.6, false, true);
  floor.name = 'floor';
  box(11, 1.12, 0.06, wood(0x4a2c17, 0.8), 0, 0.56, WALL_Z + 0.03);
  box(11, 2.5, 0.06, wood(0xa1794f, 0.92), 0, 2.37, WALL_Z + 0.03);
  box(11, 0.07, 0.10, wood(0x2e1a0c, 0.5), 0, 1.125, WALL_Z + 0.05);

  // bar counter, top slab and stools
  box(3.9, 1.0, 0.5, wood(0x3c2312, 0.6), 0, 0.5, -1.95, true);
  box(4.1, 0.06, 0.62, wood(0x1f1208, 0.32), 0, 1.03, -1.95, true);
  box(3.9, 0.10, 0.03, wood(0x1f1208, 0.4), 0, 0.10, -1.69);
  const stoolX = [-1.35, -0.45, 0.45, 1.35];
  for (const sx of stoolX) {
    box(0.06, 0.72, 0.06, wood(0x1a1a1a, 0.5), sx - 0.11, 0.36, -1.42);
    box(0.06, 0.72, 0.06, wood(0x1a1a1a, 0.5), sx + 0.11, 0.36, -1.42);
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.055, 20), wood(0x7a1f1f, 0.6));
    seat.position.set(sx, 0.745, -1.42); seat.castShadow = true; room.add(seat);
  }

  // shelves + bottles
  box(3.4, 0.035, 0.22, wood(0x2a170c, 0.45), 0, 1.45, WALL_Z + 0.14);
  box(3.4, 0.035, 0.22, wood(0x2a170c, 0.45), 0, 1.95, WALL_Z + 0.14);
  const bottleBody = new THREE.CylinderGeometry(0.034, 0.040, 0.24, 12);
  const bottleNeck = new THREE.CylinderGeometry(0.012, 0.020, 0.10, 10);
  const bottleCap = new THREE.CylinderGeometry(0.013, 0.013, 0.02, 10);
  const glassColors = [0x2e5d2a, 0x6b3a12, 0x1f2a44, 0x7a1f1f, 0x3f2a10, 0x266b5e];
  const rng = seeded(4242);
  for (const shelfTop of [1.4675, 1.9675]) {
    for (let i = 0; i < 10; i++) {
      if (rng() < 0.18) continue;
      const bx = -1.45 + i * 0.32 + (rng() - 0.5) * 0.06;
      const col = glassColors[Math.floor(rng() * glassColors.length)];
      const mat = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.14, metalness: 0, transparent: true, opacity: 0.86, clearcoat: 0.6 });
      const g = new THREE.Group();
      const body = new THREE.Mesh(bottleBody, mat); body.position.y = 0.12; g.add(body);
      const neck = new THREE.Mesh(bottleNeck, mat); neck.position.y = 0.29; g.add(neck);
      const cap = new THREE.Mesh(bottleCap, wood(0x9a7a2a, 0.4)); cap.position.y = 0.35; g.add(cap);
      g.position.set(bx, shelfTop, WALL_Z + 0.14);
      room.add(g);
    }
  }

  // posters
  const posters = [
    { x: -2.75, lines: ['CERVEJA', 'GELADA'], bg: '#e9dcc0', fg: '#3a1f0e', accent: '#b3261e' },
    { x: 2.75, lines: ['FIADO SÓ', 'AMANHÃ'], bg: '#d9c8a8', fg: '#2a1a0e', accent: '#1f5f3a' },
  ];
  for (const p of posters) {
    const tex = posterTexture(p.lines, p.bg, p.fg, p.accent);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.88),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
    m.position.set(p.x, 2.08, WALL_Z + 0.065);
    room.add(m);
  }

  // neon sign
  const neonMat = new THREE.MeshBasicMaterial({ map: neonTexture(), transparent: true, depthWrite: false, toneMapped: false });
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.525), neonMat);
  neon.position.set(0, 2.80, WALL_Z + 0.07);
  room.add(neon);
  out.neonMat = neonMat;
  const neonLight = new THREE.PointLight(0x37e0c8, 2.6, 3.6, 1.8);
  neonLight.position.set(0, 2.76, -2.15);
  scene.add(neonLight);

  // pendant lamps
  const cordGeo = new THREE.CylinderGeometry(0.005, 0.005, 1.6, 6);
  const shadeGeo = new THREE.CylinderGeometry(0.055, 0.19, 0.17, 24, 1, true);
  const bulbGeo = new THREE.SphereGeometry(0.035, 14, 10);
  const cordMat = wood(0x161616, 0.6);
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0x1d3a2e, roughness: 0.45, metalness: 0.35, side: THREE.DoubleSide });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe4ad, toneMapped: false });
  for (const lx of [-1.05, 0, 1.05]) {
    const cord = new THREE.Mesh(cordGeo, cordMat); cord.position.set(lx, 2.86, 0); out.lamps.add(cord);
    const shade = new THREE.Mesh(shadeGeo, shadeMat); shade.position.set(lx, 2.10, 0); out.lamps.add(shade);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat); bulb.position.set(lx, 2.03, 0); out.lamps.add(bulb);
    const pl = new THREE.PointLight(0xffd7a0, 2.4, 4.5, 1.8);
    pl.position.set(lx, 1.97, 0);
    scene.add(pl);
    out.lampLights.push(pl);
  }
  scene.add(out.lamps);

  // main table spotlight (single shadow caster)
  const spot = new THREE.SpotLight(0xfff0d2, 75, 7.5, 1.0, 0.65, 1.7);
  spot.position.set(0.02, TABLE_Y + 2.25, -0.02);
  spot.target.position.set(0, TABLE_Y, 0);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.camera.near = 0.8;
  spot.shadow.camera.far = 5;
  spot.shadow.bias = -0.0006;
  spot.shadow.radius = 2.5;
  scene.add(spot);
  scene.add(spot.target);

  const barLight = new THREE.PointLight(0xff9c55, 5.5, 5, 1.8);
  barLight.position.set(0, 2.45, -2.0);
  scene.add(barLight);

  scene.add(new THREE.HemisphereLight(0xffe2bd, 0x20130b, 1.0));

  return out;
}

// Table: cloth, rails with pocket gaps, apron, legs, cushions, pockets, markings.
export function buildTable(scene) {
  const g = new THREE.Group();
  scene.add(g);
  const railMat = wood(0x5b3316, 0.42);
  const darkWood = wood(0x2e190c, 0.55);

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
