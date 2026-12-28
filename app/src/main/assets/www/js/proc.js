// proc.js — procedural noise, canvas textures, trim-sheet atlas, HDRI sky, geometry helpers.
import * as THREE from './three.module.min.js';

export const TAU = Math.PI * 2;
export const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export function rng(seed) {
  let s = (seed >>> 0) || 0x9e3779b9;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function hash2(ix, iy, seed = 0) {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const wrap = (i, p) => (p > 0 ? ((i % p) + p) % p : i);

export function valueNoise2(x, y, seed = 0, px = 0, py = px) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const x0 = wrap(ix, px), x1 = wrap(ix + 1, px), y0 = wrap(iy, py), y1 = wrap(iy + 1, py);
  const a = hash2(x0, y0, seed), b = hash2(x1, y0, seed), c = hash2(x0, y1, seed), d = hash2(x1, y1, seed);
  return lerp(lerp(a, b, sx), lerp(c, d, sx), sy);
}

export function fbm2(x, y, opt = {}) {
  const { octaves = 4, seed = 0, periodX = 0, periodY = periodX, gain = 0.5, lacunarity = 2 } = opt;
  let amp = 1, sum = 0, norm = 0, fx = x, fy = y, px = periodX, py = periodY;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise2(fx, fy, seed + i * 131, px, py);
    norm += amp; amp *= gain;
    fx *= lacunarity; fy *= lacunarity;
    px = px ? px * lacunarity : 0; py = py ? py * lacunarity : 0;
  }
  return sum / norm;
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

export function texFromCanvas(c, opt = {}) {
  const t = new THREE.CanvasTexture(c);
  if (opt.srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = opt.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.anisotropy = opt.aniso || 4;
  if (opt.repeat) t.repeat.set(opt.repeat[0], opt.repeat[1]);
  return t;
}

// ---------- trim-sheet tiles (128x128 each, tileable, seeded) ----------
// each fn returns [r,g,b (0..255), height 0..1, roughness 0..1, metalness 0..1]

function tBrick(u, v, seed) {
  const rows = 8, cols = 4;
  const row = Math.floor(v * rows);
  const off = row % 2 ? 0.5 : 0;
  const col = Math.floor(u * cols + off);
  const fx = ((u * cols + off) % 1 + 1) % 1;
  const fy = v * rows - row;
  const mortar = 1 - smoothstep(0, 1, Math.min(Math.min(fx, 1 - fx) / 0.045, Math.min(fy, 1 - fy) / 0.09));
  const n = fbm2(u * 8, v * 8, { octaves: 3, seed, periodX: 8, periodY: 8 });
  const n2 = valueNoise2(u * 64, v * 64, seed + 7, 64);
  const tone = 0.78 + 0.34 * (hash2(col, row, seed) - 0.5) + 0.3 * (n - 0.5) + 0.12 * (n2 - 0.5);
  let r = 138 * tone, g = 62 * tone, b = 44 * tone;
  r = lerp(r, 88, mortar); g = lerp(g, 82, mortar); b = lerp(b, 72, mortar);
  return [r, g, b, lerp(0.86 + 0.14 * n2, 0.12, mortar), lerp(0.8 + 0.1 * n, 0.96, mortar), 0];
}

function tPlaster(u, v, seed) {
  const n = fbm2(u * 6, v * 6, { octaves: 4, seed, periodX: 6, periodY: 6 });
  const n2 = fbm2(u * 24, v * 24, { octaves: 2, seed: seed + 9, periodX: 24, periodY: 24 });
  const stain = smoothstep(0.56, 0.8, n);
  const tone = 0.82 + 0.26 * (n - 0.5);
  let r = 196 * tone, g = 164 * tone, b = 118 * tone;
  r = lerp(r, 120, stain * 0.45); g = lerp(g, 98, stain * 0.45); b = lerp(b, 70, stain * 0.45);
  return [r, g, b, 0.5 + 0.35 * (n2 - 0.5), 0.82 + 0.12 * n2, 0];
}

function tWood(u, v, seed, dark) {
  const planks = 4;
  const pi = Math.floor(u * planks);
  const fx = u * planks - pi;
  const seam = 1 - smoothstep(0, 1, Math.min(fx, 1 - fx) / 0.03);
  const grain = valueNoise2(u * 16, v * 3 + pi * 7.3, seed, 16, 3);
  const grain2 = fbm2(u * 32, v * 6, { octaves: 2, seed: seed + 3, periodX: 32, periodY: 6 });
  const ring = 0.5 + 0.5 * Math.sin((u * 12 + grain * 2.4 + pi * 1.7) * TAU);
  const tone = 0.7 + 0.36 * (grain - 0.5) + 0.18 * (grain2 - 0.5) + 0.16 * (ring - 0.5);
  const base = dark ? [78, 44, 24] : [146, 98, 56];
  let r = base[0] * tone, g = base[1] * tone, b = base[2] * tone;
  r = lerp(r, 26, seam * 0.7); g = lerp(g, 16, seam * 0.7); b = lerp(b, 10, seam * 0.7);
  return [r, g, b, lerp(0.5 + 0.3 * (grain - 0.5) + 0.15 * (ring - 0.5), 0.15, seam), (dark ? 0.36 : 0.55) + 0.16 * grain2, 0];
}

function tMetal(u, v, seed) {
  const streak = valueNoise2(u * 4, v * 96, seed, 4, 96);
  const streak2 = valueNoise2(u * 12, v * 192, seed + 5, 12, 192);
  const blotch = fbm2(u * 5, v * 5, { octaves: 3, seed: seed + 2, periodX: 5, periodY: 5 });
  const tone = 0.62 + 0.24 * (streak - 0.5) + 0.14 * (streak2 - 0.5) + 0.2 * (blotch - 0.5);
  return [190 * tone, 188 * tone, 180 * tone, 0.5 + 0.25 * (streak - 0.5), 0.24 + 0.28 * streak2, 0.9];
}

function tLeather(u, v, seed) {
  const cell = fbm2(u * 26, v * 26, { octaves: 2, seed, periodX: 26, periodY: 26 });
  const pores = valueNoise2(u * 96, v * 96, seed + 4, 96, 96);
  const ridge = Math.pow(Math.abs(cell - 0.5) * 2, 0.6);
  const tone = 0.7 + 0.4 * (ridge - 0.5) + 0.2 * (pores - 0.5);
  return [112 * tone, 52 * tone, 36 * tone, 0.45 + 0.5 * cell + 0.1 * (pores - 0.5), 0.52 + 0.3 * (1 - ridge), 0];
}

function tStone(u, v, seed) {
  const nx = 2, ny = 2;
  const row = Math.floor(v * ny);
  const off = row % 2 ? 0.5 : 0;
  const cx = Math.floor(u * nx + off);
  const fx = ((u * nx + off) % 1 + 1) % 1, fy = v * ny - row;
  const joint = 1 - smoothstep(0, 1, Math.min(Math.min(fx, 1 - fx) / 0.035, Math.min(fy, 1 - fy) / 0.05));
  const n = fbm2(u * 10, v * 10, { octaves: 4, seed, periodX: 10, periodY: 10 });
  const crack = smoothstep(0.035, 0.0, Math.abs(fbm2(u * 5, v * 5, { octaves: 3, seed: seed + 21, periodX: 5, periodY: 5 }) - 0.5));
  const tone = 0.72 + 0.3 * (hash2(cx, row, seed) - 0.5) + 0.34 * (n - 0.5) - 0.3 * crack;
  let r = 126 * tone, g = 124 * tone, b = 116 * tone;
  r = lerp(r, 48, joint); g = lerp(g, 46, joint); b = lerp(b, 42, joint);
  return [r, g, b, lerp(0.55 + 0.42 * n - 0.35 * crack, 0.1, joint), lerp(0.68 + 0.24 * n, 0.95, joint), 0];
}

function tCloth(u, v, seed) {
  const weave = valueNoise2(u * 128, v * 128, seed, 128, 128);
  const blot = fbm2(u * 6, v * 6, { octaves: 2, seed: seed + 3, periodX: 6, periodY: 6 });
  const tone = 0.82 + 0.26 * (weave - 0.5) + 0.2 * (blot - 0.5);
  return [26 * tone, 116 * tone, 72 * tone, 0.5 + 0.2 * (weave - 0.5), 0.93 + 0.05 * blot, 0];
}

const TRIM_FNS = {
  brick: tBrick,
  plaster: tPlaster,
  wood: (u, v, s) => tWood(u, v, s, false),
  woodDark: (u, v, s) => tWood(u, v, s, true),
  metal: tMetal,
  leather: tLeather,
  stone: tStone,
  cloth: tCloth,
};

// One atlas = color + normal + ORM (G roughness, B metalness) + height for every surface.
export function buildTrimAtlas(seed = 1) {
  const T = 128, COLS = 4, ROWS = 2, W = T * COLS, H = T * ROWS;
  const names = ['brick', 'plaster', 'wood', 'woodDark', 'metal', 'leather', 'stone', 'cloth'];
  const [mapC, mapX] = makeCanvas(W, H);
  const [ormC, ormX] = makeCanvas(W, H);
  const [nrmC, nrmX] = makeCanvas(W, H);
  const [hgtC, hgtX] = makeCanvas(W, H);
  const tiles = {};
  const height = new Float32Array(T * T);
  for (let ti = 0; ti < names.length; ti++) {
    const name = names[ti];
    const cx = ti % COLS, cy = Math.floor(ti / COLS);
    const fn = TRIM_FNS[name];
    const col = new Uint8ClampedArray(T * T * 4);
    const orm = new Uint8ClampedArray(T * T * 4);
    const nrm = new Uint8ClampedArray(T * T * 4);
    const hgt = new Uint8ClampedArray(T * T * 4);
    const seedT = seed * 131 + ti * 977 + 5;
    for (let y = 0; y < T; y++) {
      for (let x = 0; x < T; x++) {
        const u = (x + 0.5) / T, v = (y + 0.5) / T;
        const c = fn(u, v, seedT);
        const i = y * T + x;
        col[i * 4] = c[0]; col[i * 4 + 1] = c[1]; col[i * 4 + 2] = c[2]; col[i * 4 + 3] = 255;
        orm[i * 4] = 255; orm[i * 4 + 1] = Math.round(clamp01(c[4]) * 255); orm[i * 4 + 2] = Math.round(clamp01(c[5]) * 255); orm[i * 4 + 3] = 255;
        const h = clamp01(c[3]);
        height[i] = h;
        const hv = Math.round(h * 255);
        hgt[i * 4] = hv; hgt[i * 4 + 1] = hv; hgt[i * 4 + 2] = hv; hgt[i * 4 + 3] = 255;
      }
    }
    // seamless normals from the height field (wrap inside the tile)
    const strength = name === 'stone' || name === 'brick' ? 3.2 : name === 'leather' ? 2.2 : 1.4;
    for (let y = 0; y < T; y++) {
      for (let x = 0; x < T; x++) {
        const xl = (x + T - 1) % T, xr = (x + 1) % T, yu = (y + T - 1) % T, yd = (y + 1) % T;
        const dx = (height[y * T + xr] - height[y * T + xl]) * strength;
        const dy = (height[yd * T + x] - height[yu * T + x]) * strength;
        let nx = -dx, ny = dy, nz = 1;
        const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
        const i = (y * T + x) * 4;
        nrm[i] = Math.round((nx * 0.5 + 0.5) * 255); nrm[i + 1] = Math.round((ny * 0.5 + 0.5) * 255); nrm[i + 2] = Math.round((nz * 0.5 + 0.5) * 255); nrm[i + 3] = 255;
      }
    }
    mapX.putImageData(new ImageData(col, T, T), cx * T, cy * T);
    ormX.putImageData(new ImageData(orm, T, T), cx * T, cy * T);
    nrmX.putImageData(new ImageData(nrm, T, T), cx * T, cy * T);
    hgtX.putImageData(new ImageData(hgt, T, T), cx * T, cy * T);
    tiles[name] = {
      u0: cx / COLS, u1: (cx + 1) / COLS,
      v0: 1 - (cy + 1) / ROWS, v1: 1 - cy / ROWS,
      px0: cx * T, py0: cy * T, size: T,
    };
  }
  const map = texFromCanvas(mapC, { srgb: true, aniso: 4 });
  const ormMap = texFromCanvas(ormC, { aniso: 4 });
  const normalMap = texFromCanvas(nrmC, { aniso: 4 });
  const heightMap = texFromCanvas(hgtC, { aniso: 4 });
  return { map, ormMap, normalMap, heightMap, tiles, width: W, height: H };
}

export function makeTrimMaterial(atlas) {
  return new THREE.MeshStandardMaterial({
    map: atlas.map,
    normalMap: atlas.normalMap,
    normalScale: new THREE.Vector2(1.1, 1.1),
    roughnessMap: atlas.ormMap,
    metalnessMap: atlas.ormMap,
    roughness: 1.0,
    metalness: 1.0,
    envMapIntensity: 0.8,
  });
}

// ---------- geometry builder: tiled quads, boxes with per-cell trim UVs ----------

export class MeshBuilder {
  constructor() {
    this.p = []; this.n = []; this.u = []; this.idx = [];
    this.count = 0;
  }

  // Cell-per-tile UVs: every cell maps the full trim tile, so tiles repeat seamlessly.
  quad(origin, uVec, vVec, normal, tile, T = 1.5) {
    const w = Math.hypot(uVec[0], uVec[1], uVec[2]);
    const h = Math.hypot(vVec[0], vVec[1], vVec[2]);
    const cols = Math.max(1, Math.round(w / T));
    const rows = Math.max(1, Math.round(h / T));
    const du = tile.u1 - tile.u0, dv = tile.v1 - tile.v0;
    const cu = [0, 1, 1, 0], cv = [0, 0, 1, 1];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const base = this.count;
        const fu = [i / cols, (i + 1) / cols, (i + 1) / cols, i / cols];
        const fv = [j / rows, j / rows, (j + 1) / rows, (j + 1) / rows];
        for (let k = 0; k < 4; k++) {
          this.p.push(
            origin[0] + uVec[0] * fu[k] + vVec[0] * fv[k],
            origin[1] + uVec[1] * fu[k] + vVec[1] * fv[k],
            origin[2] + uVec[2] * fu[k] + vVec[2] * fv[k],
          );
          this.n.push(normal[0], normal[1], normal[2]);
          this.u.push(tile.u0 + cu[k] * du, tile.v0 + cv[k] * dv);
          this.count++;
        }
        this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
    }
  }

  // opts: { tile, top, bottom, T, skipBottom }
  box(w, h, d, cx, cy, cz, opts) {
    const T = opts.T || 1.5;
    const side = opts.tile;
    const top = opts.top || side;
    const bot = opts.bottom || (opts.skipBottom ? null : side);
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    this.quad([x0, y0, z1], [w, 0, 0], [0, h, 0], [0, 0, 1], side, T);
    this.quad([x1, y0, z0], [-w, 0, 0], [0, h, 0], [0, 0, -1], side, T);
    this.quad([x1, y0, z1], [0, 0, -d], [0, h, 0], [1, 0, 0], side, T);
    this.quad([x0, y0, z0], [0, 0, d], [0, h, 0], [-1, 0, 0], side, T);
    if (top) this.quad([x0, y1, z1], [w, 0, 0], [0, 0, -d], [0, 1, 0], top, T);
    if (bot) this.quad([x0, y0, z0], [w, 0, 0], [0, 0, d], [0, -1, 0], bot, T);
  }

  toGeometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(this.u), 2));
    g.setIndex(this.count > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    g.computeBoundingSphere();
    return g;
  }
}

// Quantized attributes: Int16 positions (mm-ish via mesh.scale), Int8 normals, Uint16 UVs.
// Cuts static vertex memory from 32 to 13 bytes per vertex.
export function quantizeGeometry(geo) {
  const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
  let maxAbs = 0;
  for (let i = 0; i < pos.count * 3; i++) {
    const a = Math.abs(pos.array[i]);
    if (a > maxAbs) maxAbs = a;
  }
  const scale = Math.max(maxAbs / 32767, 1e-6);
  const qp = new Int16Array(pos.count * 3);
  for (let i = 0; i < qp.length; i++) qp[i] = Math.max(-32767, Math.min(32767, Math.round(pos.array[i] / scale)));
  const qn = new Int8Array(nor.count * 3);
  for (let i = 0; i < qn.length; i++) qn[i] = Math.max(-127, Math.min(127, Math.round(nor.array[i] * 127)));
  const qu = new Uint16Array(uv.count * 2);
  for (let i = 0; i < qu.length; i++) qu[i] = Math.max(0, Math.min(65535, Math.round(uv.array[i] * 65535)));
  geo.setAttribute('position', new THREE.BufferAttribute(qp, 3, false));
  geo.setAttribute('normal', new THREE.BufferAttribute(qn, 3, true));
  geo.setAttribute('uv', new THREE.BufferAttribute(qu, 2, true));
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  return scale;
}

// Builds a quantized static mesh from a MeshBuilder; mesh.scale restores world units.
export function builderMesh(builder, material, opts = {}) {
  const geo = builder.toGeometry();
  const scale = quantizeGeometry(geo);
  const mesh = new THREE.Mesh(geo, material);
  mesh.scale.setScalar(scale);
  mesh.castShadow = !!opts.cast;
  mesh.receiveShadow = !!opts.receive;
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  mesh.frustumCulled = true;
  return mesh;
}

// ---------- conservative occlusion culling (projected occluder rects) ----------

const _occV = [1e9, -1e9, 1e9, -1e9];

export function occlusionCull(camera, occluders, occludees) {
  camera.updateMatrixWorld();
  const e = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements;
  const rects = [];
  for (const box of occluders) {
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, maxZ = -1e9;
    let ok = true;
    for (let i = 0; i < 8; i++) {
      const x = i & 1 ? box.max.x : box.min.x;
      const y = i & 2 ? box.max.y : box.min.y;
      const z = i & 4 ? box.max.z : box.min.z;
      const w = e[3] * x + e[7] * y + e[11] * z + e[15];
      if (w <= 0.05) { ok = false; break; }
      const nx = (e[0] * x + e[4] * y + e[8] * z + e[12]) / w;
      const ny = (e[1] * x + e[5] * y + e[9] * z + e[13]) / w;
      const nz = (e[2] * x + e[6] * y + e[10] * z + e[14]) / w;
      if (nx < minX) minX = nx; if (nx > maxX) maxX = nx;
      if (ny < minY) minY = ny; if (ny > maxY) maxY = ny;
      if (nz > maxZ) maxZ = nz;
    }
    if (!ok) continue;
    if (maxX < -1 || minX > 1 || maxY < -1 || minY > 1) continue;
    rects.push({ minX, maxX, minY, maxY, maxZ });
  }
  let culled = 0;
  for (const oc of occludees) {
    let hidden = false;
    const c = oc.sphere.center, r = oc.sphere.radius;
    const w = e[3] * c.x + e[7] * c.y + e[11] * c.z + e[15];
    if (w > 0.05) {
      const nx = (e[0] * c.x + e[4] * c.y + e[8] * c.z + e[12]) / w;
      const ny = (e[1] * c.x + e[5] * c.y + e[9] * c.z + e[13]) / w;
      const nz = (e[2] * c.x + e[6] * c.y + e[10] * c.z + e[14]) / w;
      const rx = (r * e[0]) / w, ry = (r * e[5]) / w;
      if (nx - rx >= -1 && nx + rx <= 1 && ny - ry >= -1 && ny + ry <= 1) {
        for (const q of rects) {
          if (nx - rx >= q.minX && nx + rx <= q.maxX && ny - ry >= q.minY && ny + ry <= q.maxY && nz > q.maxZ + 1e-4) {
            hidden = true; break;
          }
        }
      }
    }
    if (oc.object.visible === hidden) oc.object.visible = !hidden;
    if (hidden) culled++;
  }
  return culled;
}

// ---------- object pool ----------

export class Pool {
  constructor(make, reset) {
    this.make = make;
    this.reset = reset || (() => {});
    this.free = [];
    this.active = [];
  }
  obtain() {
    const o = this.free.pop() || this.make();
    this.active.push(o);
    return o;
  }
  release(o) {
    const i = this.active.indexOf(o);
    if (i >= 0) this.active.splice(i, 1);
    this.reset(o);
    this.free.push(o);
  }
}

export function disposeObject(root) {
  const mats = new Set();
  root.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const list = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of list) mats.add(m);
    }
  });
  const texs = new Set();
  for (const m of mats) {
    for (const k of Object.keys(m)) {
      const v = m[k];
      if (v && v.isTexture && !v.userData.keep) texs.add(v);
    }
    m.dispose();
  }
  for (const t of texs) t.dispose();
}

// ---------- sprite / particle textures (shared) ----------

export function makeSharedTextures() {
  const [gc, gx] = makeCanvas(64, 64);
  let g = gx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  gx.fillStyle = g; gx.fillRect(0, 0, 64, 64);
  const glow = texFromCanvas(gc, { srgb: true, clamp: true });
  glow.userData.keep = true;

  const [sc, sx] = makeCanvas(64, 64);
  const simg = sx.createImageData(64, 64);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
    const dx = (x - 31.5) / 30, dy = (y - 31.5) / 30;
    const d = Math.hypot(dx, dy);
    const n = fbm2(x / 12, y / 12, { octaves: 3, seed: 91, periodX: 5, periodY: 5 });
    const a = clamp01(1 - d) * clamp01(n * 1.4 - 0.25) * 0.9;
    const i = (y * 64 + x) * 4;
    simg.data[i] = 235; simg.data[i + 1] = 228; simg.data[i + 2] = 215; simg.data[i + 3] = Math.round(a * 255);
  }
  sx.putImageData(simg, 0, 0);
  const smoke = texFromCanvas(sc, { srgb: true, clamp: true });
  smoke.userData.keep = true;

  const [rc, rx] = makeCanvas(16, 64);
  const rg = rx.createLinearGradient(0, 0, 0, 64);
  rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(0.25, 'rgba(255,255,255,0.85)');
  rg.addColorStop(0.85, 'rgba(255,255,255,0.85)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  rx.fillStyle = rg; rx.fillRect(6, 0, 4, 64);
  const streak = texFromCanvas(rc, { srgb: true, clamp: true });
  streak.userData.keep = true;

  const [lc, lx] = makeCanvas(64, 64);
  lx.translate(32, 32); lx.rotate(0.6);
  const lgr = lx.createLinearGradient(-26, 0, 26, 0);
  lgr.addColorStop(0, '#3f6b2a'); lgr.addColorStop(0.5, '#6f9a3a'); lgr.addColorStop(1, '#a8b84a');
  lx.fillStyle = lgr;
  lx.beginPath(); lx.moveTo(-26, 0); lx.quadraticCurveTo(0, -18, 26, 0); lx.quadraticCurveTo(0, 18, -26, 0); lx.fill();
  lx.strokeStyle = 'rgba(40,60,20,0.7)'; lx.lineWidth = 1.6; lx.beginPath(); lx.moveTo(-26, 0); lx.lineTo(26, 0); lx.stroke();
  const leaf = texFromCanvas(lc, { srgb: true, clamp: true });
  leaf.userData.keep = true;

  // multi-leaf cluster (tree cards)
  const [tc, tx] = makeCanvas(128, 128);
  const rr = rng(77);
  for (let i = 0; i < 38; i++) {
    const px = 24 + rr() * 80, py = 20 + rr() * 88, s = 9 + rr() * 12, a = rr() * TAU;
    tx.save(); tx.translate(px, py); tx.rotate(a);
    const dark = rr() < 0.45;
    tx.fillStyle = dark ? '#24461f' : (rr() < 0.5 ? '#3e7030' : '#5d8a3a');
    tx.beginPath(); tx.moveTo(-s, 0); tx.quadraticCurveTo(0, -s * 0.55, s, 0); tx.quadraticCurveTo(0, s * 0.55, -s, 0); tx.fill();
    tx.restore();
  }
  const foliage = texFromCanvas(tc, { srgb: true, clamp: true });
  foliage.userData.keep = true;

  // far tree billboard
  const [bc, bx] = makeCanvas(96, 160);
  const r2 = rng(31);
  bx.strokeStyle = '#2a1c12'; bx.lineWidth = 5; bx.beginPath(); bx.moveTo(48, 158); bx.lineTo(48, 92); bx.stroke();
  bx.lineWidth = 2.5; bx.beginPath(); bx.moveTo(48, 110); bx.lineTo(34, 84); bx.moveTo(48, 104); bx.lineTo(62, 80); bx.stroke();
  for (let i = 0; i < 60; i++) {
    const ang = r2() * TAU, rad = Math.sqrt(r2()) * 34;
    const px = 48 + Math.cos(ang) * rad, py = 58 + Math.sin(ang) * rad * 0.8;
    bx.fillStyle = r2() < 0.5 ? '#28502a' : '#3c6b34';
    bx.beginPath(); bx.arc(px, py, 5 + r2() * 7, 0, TAU); bx.fill();
  }
  const treeBill = texFromCanvas(bc, { srgb: true, clamp: true });
  treeBill.userData.keep = true;

  // warm light pool (baked street lamp / headlights)
  const [pc, px] = makeCanvas(128, 128);
  const pg = px.createRadialGradient(64, 64, 2, 64, 64, 62);
  pg.addColorStop(0, 'rgba(255,196,120,0.95)'); pg.addColorStop(0.35, 'rgba(255,165,86,0.45)'); pg.addColorStop(1, 'rgba(255,140,60,0)');
  px.fillStyle = pg; px.fillRect(0, 0, 128, 128);
  const pool = texFromCanvas(pc, { srgb: true, clamp: true });
  pool.userData.keep = true;

  // rain droplets normal-ish map for window glass (RG = slope)
  const [wc, wx] = makeCanvas(128, 256);
  const wimg = wx.createImageData(128, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 128; x++) {
    const col = Math.floor(x / 16);
    const sx2 = (x % 16) / 16 - 0.5;
    const stream = fbm2(col * 3.7, y / 46 + col * 1.9, { octaves: 2, seed: 55, periodX: 0, periodY: 0 });
    const dropY = (hash2(col, 3, 55) * 256);
    const dy = ((y - dropY) % 256 + 256) % 256;
    const drop = Math.max(0, 1 - Math.hypot(sx2 * 2.2, (dy - 128) / 9));
    const d = smoothstep(0.52, 0.72, stream) * 0.5 + drop;
    const i = (y * 128 + x) * 4;
    wimg.data[i] = 128 + Math.round(sx2 * 120 * d);
    wimg.data[i + 1] = 128 + Math.round(clamp01(d) * 120);
    wimg.data[i + 2] = 255;
    wimg.data[i + 3] = 255;
  }
  wx.putImageData(wimg, 0, 0);
  const droplets = texFromCanvas(wc, { clamp: false });
  droplets.userData.keep = true;

  return { glow, smoke, streak, leaf, foliage, treeBill, pool, droplets };
}

// ---------- HDRI sky (half-float equirect, sun HDR values) ----------

export function buildSky(seed = 1) {
  const W = 512, H = 256;
  const data = new Uint16Array(W * H * 4);
  const toH = THREE.DataUtils.toHalfFloat;
  const sunAz = -1.28, sunEl = 0.14 + (rng(seed * 31 + 7)() - 0.5) * 0.05;
  const sunDir = new THREE.Vector3(Math.cos(sunEl) * Math.cos(sunAz), Math.sin(sunEl), Math.cos(sunEl) * Math.sin(sunAz)).normalize();
  const sd = [sunDir.x, sunDir.y, sunDir.z];
  const sz = seed * 17 + 3;
  for (let y = 0; y < H; y++) {
    const v = (y + 0.5) / H;
    const phi = (v - 0.5) * Math.PI;
    const cp = Math.cos(phi), sp = Math.sin(phi);
    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W;
      const th = (u - 0.5) * TAU;
      const dx = cp * Math.cos(th), dy = sp, dz = cp * Math.sin(th);
      let r, g, b;
      if (dy >= 0) {
        const t = Math.pow(clamp01(dy), 0.42);
        r = lerp(1.05, 0.035, t); g = lerp(0.42, 0.06, t); b = lerp(0.18, 0.16, t);
        // clouds: 2D fbm over azimuth/elevation, periodic in azimuth
        const cl = fbm2(u * 10, (v - 0.5) * 14 + 3, { octaves: 4, seed: sz, periodX: 10, periodY: 0 });
        const cloud = smoothstep(0.48, 0.78, cl) * smoothstep(0.02, 0.25, dy) * 0.85;
        const lit = 0.55 + 0.45 * smoothstep(-0.4, 0.6, dx * sd[0] + dz * sd[2]);
        r = lerp(r, 0.75 * lit + 0.2, cloud);
        g = lerp(g, 0.36 * lit + 0.12, cloud);
        b = lerp(b, 0.30 * lit + 0.14, cloud);
      } else {
        const t = smoothstep(0, -0.22, dy);
        r = lerp(0.30, 0.02, t); g = lerp(0.14, 0.018, t); b = lerp(0.08, 0.02, t);
      }
      // sun disc + halo (HDR)
      const cosA = dx * sd[0] + dy * sd[1] + dz * sd[2];
      if (cosA > 0) {
        const disc = Math.pow(cosA, 1400) * 90;
        const halo = Math.pow(cosA, 40) * 2.2 + Math.pow(cosA, 6) * 0.4;
        r += (disc + halo) * 1.0; g += (disc + halo * 0.62) * 0.62; b += (disc + halo * 0.35) * 0.32;
      }
      // city horizon glow band
      if (dy > -0.02 && dy < 0.10) {
        const band = Math.sin(clamp01((dy + 0.02) / 0.12) * Math.PI);
        const cityN = 0.6 + 0.4 * valueNoise2(u * 64, 0, seed + 77, 64);
        r += band * 0.16 * cityN; g += band * 0.09 * cityN; b += band * 0.05 * cityN;
      }
      const i = (y * W + x) * 4;
      data[i] = toH(Math.min(r, 60)); data[i + 1] = toH(Math.min(g, 60)); data[i + 2] = toH(Math.min(b, 60)); data[i + 3] = toH(1);
    }
  }
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  const sunColor = [1.0, 0.52, 0.26];
  const fogColor = new THREE.Color(0.12, 0.075, 0.085);
  const horizon = new THREE.Color().setRGB(lerp(1.05, 0.035, 0.12), lerp(0.42, 0.06, 0.12), lerp(0.18, 0.16, 0.12));
  return { texture: tex, sunDir, sunColor, fogColor, horizon };
}

// ---------- city facade atlas (color + baked emissive windows) ----------

export function buildFacadeAtlas(seed = 1) {
  const W = 512, H = 384;
  const [mapC, mx] = makeCanvas(W, H);
  const [emiC, ex] = makeCanvas(W, H);
  ex.fillStyle = '#000'; ex.fillRect(0, 0, W, H);
  const tiles = {};
  const styles = [
    { name: 'low', floors: 3, cols: 4, wall: '#6c4a38', brick: true },
    { name: 'mid', floors: 5, cols: 5, wall: '#8d8376', brick: false },
    { name: 'high', floors: 7, cols: 5, wall: '#3e434c', brick: false },
    { name: 'tile', floors: 4, cols: 4, wall: '#9a6b4b', brick: true },
  ];
  const r = rng(seed * 57 + 11);
  for (let si = 0; si < 4; si++) {
    const st = styles[si];
    const x0 = si * 128, y0 = 0, tw = 128, th = 256;
    // wall + noise
    const img = mx.getImageData(x0, y0, tw, th);
    const base = st.wall;
    const cr = parseInt(base.slice(1, 3), 16), cg = parseInt(base.slice(3, 5), 16), cb = parseInt(base.slice(5, 7), 16);
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
      const n = fbm2((x + si * 31) / 22, (y + si * 17) / 22, { octaves: 3, seed: seed + si * 13 + 5, periodX: 6, periodY: 12 });
      const grime = smoothstep(0.5, 0.75, fbm2(x / 18 + si * 5, y / 90, { octaves: 2, seed: seed + 99 }));
      const tone = 0.78 + 0.34 * (n - 0.5) - 0.28 * grime;
      const i = (y * tw + x) * 4;
      img.data[i] = clamp01((cr * tone) / 255) * 255;
      img.data[i + 1] = clamp01((cg * tone) / 255) * 255;
      img.data[i + 2] = clamp01((cb * tone) / 255) * 255;
      img.data[i + 3] = 255;
    }
    mx.putImageData(img, x0, y0);
    // floors + windows (drawn with canvas 2d on top)
    const fh = th / st.floors;
    for (let f = 0; f < st.floors; f++) {
      const fy = y0 + f * fh;
      mx.fillStyle = 'rgba(20,16,14,0.55)'; mx.fillRect(x0, fy + fh - 3, tw, 3);
      ex.fillStyle = '#000'; // keep
      const cw = tw / st.cols;
      for (let c = 0; c < st.cols; c++) {
        const wx = x0 + c * cw + cw * 0.22, wy = fy + fh * 0.2, ww = cw * 0.56, wh = fh * 0.52;
        const lit = r() < 0.42;
        const g = mx.createLinearGradient(wx, wy, wx, wy + wh);
        g.addColorStop(0, lit ? '#5a4a34' : '#1a2530'); g.addColorStop(1, lit ? '#3a2c1c' : '#0d131b');
        mx.fillStyle = g; mx.fillRect(wx, wy, ww, wh);
        mx.strokeStyle = 'rgba(15,12,10,0.85)'; mx.lineWidth = 1.5; mx.strokeRect(wx, wy, ww, wh);
        mx.beginPath(); mx.moveTo(wx + ww / 2, wy); mx.lineTo(wx + ww / 2, wy + wh); mx.stroke();
        if (lit) {
          const warm = r() < 0.82;
          const col = warm ? (r() < 0.5 ? '#ffd08a' : '#ffb866') : '#bcd8ff';
          ex.globalAlpha = 0.75 + r() * 0.25;
          ex.fillStyle = col; ex.fillRect(wx + 1, wy + 1, ww - 2, wh - 2);
          ex.globalAlpha = 1;
          if (r() < 0.35) { ex.fillStyle = 'rgba(20,15,10,0.55)'; ex.fillRect(wx + 1, wy + 1, ww - 2, wh * (0.25 + r() * 0.3)); }
        } else if (r() < 0.5) {
          ex.fillStyle = 'rgba(40,60,90,0.35)'; ex.fillRect(wx + 1, wy + 1, ww - 2, wh - 2);
        }
      }
    }
    // ground floor band (shop)
    mx.fillStyle = 'rgba(18,14,12,0.9)'; mx.fillRect(x0, y0 + th - 26, tw, 26);
    ex.fillStyle = (r() < 0.7) ? '#ffb466' : '#8fd0ff'; ex.globalAlpha = 0.85;
    ex.fillRect(x0 + 8 + r() * 20, y0 + th - 22, 34 + r() * 30, 16); ex.globalAlpha = 1;
    tiles[st.name] = { u0: x0 / W, u1: (x0 + tw) / W, v0: 1 - (y0 + th) / H, v1: 1 - y0 / H };
  }
  // extra row: dark roof
  const [rc, rx] = makeCanvas(128, 128);
  rx.fillStyle = '#1b1817'; rx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 500; i++) { rx.fillStyle = `rgba(${40 + r() * 30 | 0},${36 + r() * 26 | 0},${34 + r() * 24 | 0},0.5)`; rx.fillRect(r() * 128, r() * 128, 2 + r() * 6, 2 + r() * 4); }
  mx.drawImage(rc, 0, 256);
  tiles.roof = { u0: 0, u1: 128 / W, v0: 1 - 384 / H, v1: 1 - 256 / H };

  const map = texFromCanvas(mapC, { srgb: true, clamp: true, aniso: 4 });
  const emissiveMap = texFromCanvas(emiC, { srgb: true, clamp: true, aniso: 4 });
  return { map, emissiveMap, tiles };
}

// far skyline billboard strip (transparent top)
export function buildSkylineStrip(seed = 1) {
  const W = 1024, H = 160;
  const [c, x] = makeCanvas(W, H);
  const r = rng(seed * 13 + 41);
  x.clearRect(0, 0, W, H);
  let px = 0;
  while (px < W) {
    const bw = 14 + r() * 42;
    const bh = 30 + r() * 105;
    x.fillStyle = `rgb(${10 + r() * 8 | 0},${13 + r() * 8 | 0},${24 + r() * 10 | 0})`;
    x.fillRect(px, H - bh, bw, bh);
    if (r() < 0.3) { x.fillRect(px + bw * 0.3, H - bh - 8, 2, 8); }
    const lit = 0.25 + r() * 0.45;
    for (let wy = H - bh + 5; wy < H - 6; wy += 6) {
      for (let wx = px + 3; wx < px + bw - 3; wx += 5) {
        if (r() < lit) {
          x.fillStyle = r() < 0.85 ? 'rgba(255,205,130,0.9)' : 'rgba(160,210,255,0.85)';
          x.fillRect(wx, wy, 2, 2.5);
        }
      }
    }
    px += bw + (r() < 0.25 ? 4 + r() * 10 : 0.5);
  }
  const tex = texFromCanvas(c, { srgb: true, clamp: true, aniso: 2 });
  return tex;
}

// distance-based sun visibility helper for patches
export const SUN = { dir: new THREE.Vector3(-0.28, 0.18, -0.94).normalize(), color: [1.0, 0.52, 0.26] };
