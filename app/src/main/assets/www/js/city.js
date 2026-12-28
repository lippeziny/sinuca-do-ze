// city.js — street seen through the bar windows: wet asphalt with planar reflection, sidewalks,
// batched facade chunks, backdrop towers (occlusion-culled), skyline, lamps, LOD trees, LOD cars,
// gulls, rain and 40k instanced leaves/gravel. Seeded: a new seed builds a new street.
import * as THREE from './three.module.min.js';
import {
  rng, TAU, clamp01, lerp, smoothstep, fbm2, makeCanvas, texFromCanvas,
  buildFacadeAtlas, buildSkylineStrip, MeshBuilder, makeTrimMaterial, builderMesh, occlusionCull,
} from './proc.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const ROAD_Z0 = -11.3, ROAD_Z1 = -4.3, ROAD_ZC = -7.8, WALK_Y = 0.075;
const FRONT_Z = -13.2, BACK_Z = -24;
const DEBRIS_COUNT = 40000;

// ---------- asphalt textures: albedo with speckle + roughness map with puddles ----------
function makeRoadTextures(seed) {
  const S = 128;
  const [mc, mx] = makeCanvas(S, S);
  const [rc, rx] = makeCanvas(S, S);
  const mi = mx.createImageData(S, S), ri = rx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const grain = fbm2(u * 22, v * 22, { octaves: 2, seed: seed + 3, periodX: 22, periodY: 22 });
      const puddle = smoothstep(0.54, 0.66, fbm2(u * 3, v * 3, { octaves: 3, seed: seed + 29, periodX: 3, periodY: 3 }));
      const crack = smoothstep(0.72, 0.86, fbm2(u * 6 + 3, v * 6, { octaves: 2, seed: seed + 47, periodX: 6, periodY: 6 }));
      const base = (24 + grain * 22) * (1 - puddle * 0.35) * (1 - crack * 0.45);
      const i = (y * S + x) * 4;
      mi.data[i] = base * 0.95; mi.data[i + 1] = base * 0.97; mi.data[i + 2] = base * 1.04; mi.data[i + 3] = 255;
      const rough = clamp01(lerp(0.82, 0.06, puddle) + (grain - 0.5) * 0.14);
      const rv = Math.round(rough * 255);
      ri.data[i] = rv; ri.data[i + 1] = rv; ri.data[i + 2] = rv; ri.data[i + 3] = 255;
    }
  }
  mx.putImageData(mi, 0, 0);
  rx.putImageData(ri, 0, 0);
  const map = texFromCanvas(mc, { srgb: true, aniso: 8 });
  const roughnessMap = texFromCanvas(rc, { aniso: 8 });
  map.repeat.set(12, 1.0); roughnessMap.repeat.set(12, 1.0);
  return { map, roughnessMap };
}

// MeshStandardMaterial patched: planar reflection image mixed in where the roughness map says wet.
function makeRoadMaterial(seed, planar) {
  const tex = makeRoadTextures(seed);
  const mat = new THREE.MeshStandardMaterial({
    map: tex.map, roughnessMap: tex.roughnessMap, roughness: 1.0, metalness: 0.0,
    color: 0xffffff, envMapIntensity: 0.9,
  });
  const wet = {
    tPlanar: { value: planar ? planar.rt.texture : null },
    uPlanarMatrix: { value: planar ? planar.textureMatrix : new THREE.Matrix4() },
    uPlanarStrength: { value: 1.0 },
    uTime: { value: 0 },
  };
  mat.userData.wet = wet;
  mat.customProgramCacheKey = () => 'wetroad-v1';
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, wet);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nuniform sampler2D tPlanar;\nuniform mat4 uPlanarMatrix;\nuniform float uPlanarStrength;\nuniform float uTime;')
      .replace('#include <opaque_fragment>', `
        {
          vec4 pc = uPlanarMatrix * vec4(vWPos.x, 0.0, vWPos.z, 1.0);
          if (pc.w > 0.0) {
            vec2 puv = pc.xy / pc.w;
            puv += vec2(
              sin(vWPos.x * 5.3 + vWPos.z * 1.7 + uTime * 0.9),
              cos(vWPos.z * 6.1 - vWPos.x * 1.3 - uTime * 0.7)
            ) * 0.0016;
            float wet = 1.0 - smoothstep(0.16, 0.72, roughnessFactor);
            float ndv = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0);
            float fres = 0.06 + 0.94 * pow(1.0 - ndv, 4.0);
            vec3 refl = texture2D(tPlanar, clamp(puv, vec2(0.002), vec2(0.998))).rgb;
            outgoingLight = mix(outgoingLight, refl, clamp(wet * (0.30 + 0.52 * fres), 0.0, 1.0) * uPlanarStrength);
          }
        }
        #include <opaque_fragment>`);
  };
  return mat;
}

// building shell: facade on front + sides, roof tile on top (whole tile stretched once per face)
function addBuildingQuads(b, x0, x1, y0, y1, z0, z1, tile, roof) {
  const T = 1e6;
  const w = x1 - x0, h = y1 - y0, d = z1 - z0;
  b.quad([x0, y0, z1], [w, 0, 0], [0, h, 0], [0, 0, 1], tile, T);
  b.quad([x1, y0, z1], [0, 0, -d], [0, h, 0], [1, 0, 0], tile, T);
  b.quad([x0, y0, z0], [0, 0, d], [0, h, 0], [-1, 0, 0], tile, T);
  b.quad([x0, y1, z1], [w, 0, 0], [0, 0, -d], [0, 1, 0], roof, T);
}

// leaf material with a cheap translucency term: leaves glow when the low sun sits behind them
function makeLeafMaterial(tex, sunDir, sunColor) {
  const mat = new THREE.MeshStandardMaterial({
    map: tex, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.85, metalness: 0.0, envMapIntensity: 0.4,
  });
  const sun = {
    uSunDir: { value: sunDir.clone() },
    uSunColor: { value: new THREE.Vector3(sunColor[0], sunColor[1], sunColor[2]) },
  };
  mat.customProgramCacheKey = () => 'leaf-sss-v1';
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sun);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLeafWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLeafWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLeafWPos;\nuniform vec3 uSunDir;\nuniform vec3 uSunColor;')
      .replace('#include <opaque_fragment>', `
        {
          vec3 vd = normalize(vLeafWPos - cameraPosition);
          float bl = pow(clamp(dot(vd, uSunDir) * 0.5 + 0.5, 0.0, 1.0), 3.0);
          outgoingLight += diffuseColor.rgb * uSunColor * bl * 0.85;
        }
        #include <opaque_fragment>`);
  };
  return mat;
}

function carSpriteTexture() {
  const [c, x] = makeCanvas(128, 56);
  x.clearRect(0, 0, 128, 56);
  x.fillStyle = '#15161b';
  x.beginPath();
  x.moveTo(6, 44); x.lineTo(10, 30); x.lineTo(34, 26); x.lineTo(48, 12); x.lineTo(84, 12);
  x.lineTo(100, 26); x.lineTo(120, 30); x.lineTo(124, 44); x.closePath(); x.fill();
  x.fillStyle = 'rgba(180,190,210,0.35)';
  x.fillRect(52, 15, 30, 9);
  x.fillStyle = '#ffe7ae'; x.fillRect(114, 32, 9, 7);
  x.fillStyle = '#ff3b2a'; x.fillRect(5, 32, 6, 7);
  return texFromCanvas(c, { srgb: true, clamp: true });
}

// converges a plane onto world Y=0 with additive ground pool texture
function groundPool(shared, w, h, color, opacity) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
    map: shared.pool, transparent: true, opacity, color, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false,
  }));
  m.rotation.x = -Math.PI / 2;
  m.renderOrder = 3;
  return m;
}

export function buildCity(scene, opts = {}) {
  const seed = (opts.seed ?? 7) | 0;
  const shared = opts.shared;
  const planar = opts.planar || null;
  const trimAtlas = opts.trimAtlas;
  const sunDir = opts.sunDir || V3(0.28, 0.14, -0.95).normalize();
  const sunColor = opts.sunColor || [1.0, 0.52, 0.26];
  const onEvent = opts.onEvent || (() => {});
  const group = new THREE.Group();
  group.name = 'city';
  scene.add(group);
  const TILES = trimAtlas.tiles;
  const r = rng(seed * 7919 + 101);

  // ---------- wet road (layer 2: excluded from the reflection pass so it can sample it) ----------
  const roadMat = makeRoadMaterial(seed, planar);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(80, ROAD_Z1 - ROAD_Z0), roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0, ROAD_ZC);
  road.receiveShadow = true;
  road.layers.set(2);
  road.name = 'road';
  group.add(road);

  // ---------- sidewalks (bump-mapped stone trim) ----------
  const walkMat = new THREE.MeshStandardMaterial({
    map: trimAtlas.map, bumpMap: trimAtlas.heightMap, bumpScale: 0.03,
    roughnessMap: trimAtlas.ormMap, metalnessMap: trimAtlas.ormMap,
    roughness: 1.0, metalness: 1.0, envMapIntensity: 0.85,
  });
  {
    const b = new MeshBuilder();
    b.box(40, WALK_Y, -2.45 - ROAD_Z1, 0, WALK_Y / 2, (ROAD_Z1 - 2.45) / 2, { tile: TILES.stone, top: TILES.stone, T: 0.9, skipBottom: true });
    b.box(40, WALK_Y, ROAD_Z0 - FRONT_Z, 0, WALK_Y / 2, (FRONT_Z + ROAD_Z0) / 2, { tile: TILES.stone, top: TILES.stone, T: 0.9, skipBottom: true });
    const m = builderMesh(b, walkMat, { receive: true });
    m.name = 'sidewalks';
    group.add(m);
  }

  // ---------- facades ----------
  const facade = buildFacadeAtlas(seed);
  const facadeMat = new THREE.MeshStandardMaterial({
    map: facade.map, emissiveMap: facade.emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.35,
    roughness: 0.92, metalness: 0.0, envMapIntensity: 0.35,
  });
  const facadeFarMat = new THREE.MeshBasicMaterial({ map: facade.map });
  const FT = facade.tiles;

  // front row: chunked + batched + quantized, each chunk its own frustum-culled mesh
  const occluders = [];
  {
    const rB = rng(seed * 7 + 19);
    const names = ['low', 'mid', 'high', 'tile'];
    let bx = -31, chunk = 0;
    while (bx < 31) {
      const b = new MeshBuilder();
      const end = bx + 15;
      while (bx < end && bx < 31) {
        const name = names[Math.floor(rB() * names.length)];
        const w = (name === 'low' ? 5.5 : name === 'mid' ? 6.4 : name === 'high' ? 6.8 : 5.2) + rB() * 2.2;
        const h = (name === 'low' ? 6.6 + rB() * 1.8 : name === 'mid' ? 10.5 + rB() * 2.6 : name === 'high' ? 15 + rB() * 4.5 : 8.2 + rB() * 2.0);
        const x0 = bx, x1 = bx + w;
        addBuildingQuads(b, x0, x1, WALK_Y, WALK_Y + h, FRONT_Z - 4.2, FRONT_Z, FT[name], FT.roof);
        occluders.push(new THREE.Box3(V3(x0, WALK_Y, FRONT_Z - 4.2), V3(x1, WALK_Y + h, FRONT_Z)));
        bx = x1 + rB() * 0.35;
      }
      const mesh = builderMesh(b, facadeMat, { receive: true });
      mesh.name = 'front-chunk-' + (chunk++);
      group.add(mesh);
      bx += 0.15;
    }
  }

  // back row: individual meshes, frustum + occlusion culled
  const occludees = [];
  {
    const rB = rng(seed * 11 + 5);
    let bx = -38, k = 0;
    while (bx < 38) {
      const w = 7 + rB() * 5;
      const h = 17 + rB() * 17;
      const name = ['mid', 'high', 'tile'][k % 3];
      const b = new MeshBuilder();
      addBuildingQuads(b, bx, bx + w, WALK_Y, WALK_Y + h, BACK_Z - 5, BACK_Z, FT[name], FT.roof);
      const m = builderMesh(b, facadeFarMat, {});
      m.name = 'back-' + k;
      const bs = m.geometry.boundingSphere;
      occludees.push({
        object: m,
        sphere: new THREE.Sphere(bs.center.clone().multiplyScalar(m.scale.x), bs.radius * m.scale.x),
      });
      group.add(m);
      bx += w + 0.4 + rB() * 1.6;
      k++;
    }
  }

  // ---------- far skyline billboards ----------
  {
    const strip = buildSkylineStrip(seed);
    const s1 = new THREE.Mesh(new THREE.PlaneGeometry(76, 15),
      new THREE.MeshBasicMaterial({ map: strip, transparent: true, depthWrite: false, color: 0x9a93a6 }));
    s1.position.set(0, 8.0, -40);
    s1.renderOrder = -4;
    group.add(s1);
    const s2 = new THREE.Mesh(new THREE.PlaneGeometry(120, 23),
      new THREE.MeshBasicMaterial({ map: strip, transparent: true, depthWrite: false, color: 0x6c6780, opacity: 0.9 }));
    s2.position.set(6, 12, -58);
    s2.renderOrder = -5;
    group.add(s2);
  }

  // ---------- street lamps ----------
  const lampXs = [-6.6, 0.6, 7.8];
  {
    const b = new MeshBuilder();
    for (const lx of lampXs) {
      b.box(0.28, 0.36, 0.28, lx, 0.18, -4.06, { tile: TILES.metal, T: 0.3 });
      b.box(0.085, 4.5, 0.085, lx, 2.3, -4.06, { tile: TILES.metal, T: 0.5, skipBottom: true });
      b.box(0.07, 0.07, 0.86, lx, 4.5, -4.47, { tile: TILES.metal, T: 0.3 });
      b.box(0.24, 0.09, 0.36, lx, 4.46, -4.92, { tile: TILES.metal, T: 0.3 });
    }
    const poles = builderMesh(b, makeTrimMaterial(trimAtlas), {});
    poles.name = 'lamps';
    group.add(poles);
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffd28a, toneMapped: false });
    const headGeo = new THREE.BoxGeometry(0.2, 0.035, 0.3);
    const glowMat = new THREE.SpriteMaterial({ map: shared.glow, color: 0xffc27a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.85 });
    for (let i = 0; i < lampXs.length; i++) {
      const lx = lampXs[i];
      const head = new THREE.Mesh(headGeo, bulbMat);
      head.position.set(lx, 4.40, -4.92);
      group.add(head);
      const glow = new THREE.Sprite(glowMat);
      glow.position.set(lx, 4.34, -4.92);
      glow.scale.setScalar(1.7);
      group.add(glow);
      const pool = groundPool(shared, 5.4, 3.6, 0xffb060, 0.5);
      pool.position.set(lx, 0.014, -5.6);
      group.add(pool);
      if (i < 2) {
        const pl = new THREE.PointLight(0xffb066, 22, 16, 2);
        pl.position.set(lx, 4.25, -4.9);
        group.add(pl);
      }
    }
  }

  // ---------- trees (LOD: leaf cards + SSS -> crossed cards -> billboard) ----------
  {
    const leafMat = makeLeafMaterial(shared.foliage, sunDir, sunColor);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3a2718, roughness: 0.95 });
    const billMat = new THREE.MeshBasicMaterial({
      map: shared.treeBill, alphaTest: 0.45, side: THREE.DoubleSide, color: 0xb8b09e, fog: true,
    });
    const trunkGeo = new THREE.CylinderGeometry(0.09, 0.15, 2.4, 8);
    const cardGeo = new THREE.PlaneGeometry(2.1, 2.1);
    const treeXs = [-7.4, 3.4, 10.6];
    for (let ti = 0; ti < treeXs.length; ti++) {
      const tx = treeXs[ti], tz = -12.35;
      const lod = new THREE.LOD();
      lod.position.set(tx, WALK_Y, tz);
      // near: trunk + 4 leaf cards
      const near = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 1.2;
      near.add(trunk);
      const rT = rng(seed + ti * 41);
      for (let k = 0; k < 4; k++) {
        const card = new THREE.Mesh(cardGeo, leafMat);
        const a = (k / 4) * Math.PI + rT() * 0.4;
        card.position.set((rT() - 0.5) * 0.5, 2.5 + rT() * 0.6, (rT() - 0.5) * 0.5);
        card.rotation.y = a;
        near.add(card);
      }
      lod.addLevel(near, 0);
      // mid: two crossed cards
      const mid = new THREE.Group();
      const c1 = new THREE.Mesh(cardGeo, leafMat); c1.scale.setScalar(1.25); c1.position.y = 2.9;
      const c2 = new THREE.Mesh(cardGeo, leafMat); c2.scale.setScalar(1.25); c2.position.y = 2.9; c2.rotation.y = Math.PI / 2;
      mid.add(c1, c2);
      lod.addLevel(mid, 24);
      // far: one billboard
      const far = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.0), billMat);
      far.position.y = 2.0;
      lod.addLevel(far, 42);
      group.add(lod);
    }
  }

  // ---------- cars (LOD mesh -> sprite billboard), two lanes, event when passing ----------
  const cars = [];
  {
    const spriteTex = carSpriteTexture();
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111114, roughness: 0.85 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1a222c, roughness: 0.15, metalness: 0.4, envMapIntensity: 1.3 });
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff3cd, toneMapped: false });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2a1a, toneMapped: false });
    const glowMat = new THREE.SpriteMaterial({ map: shared.glow, color: 0xffd9a0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9 });
    const bodyGeo = new THREE.BoxGeometry(4.1, 0.62, 1.72);
    const cabinGeo = new THREE.BoxGeometry(2.0, 0.52, 1.56);
    const wheelGeo = new THREE.CylinderGeometry(0.31, 0.31, 0.24, 14); wheelGeo.rotateX(Math.PI / 2);
    const lampGeo = new THREE.BoxGeometry(0.05, 0.12, 0.28);
    const tailGeoL = new THREE.BoxGeometry(0.05, 0.10, 0.3);
    const spriteGeo = new THREE.PlaneGeometry(4.6, 1.8);
    const spriteMat = new THREE.MeshBasicMaterial({ map: spriteTex, alphaTest: 0.35, side: THREE.DoubleSide, transparent: true, fog: true });
    const palette = [0x8a1f1f, 0x27497c, 0xd6d0c0, 0x2c3a2e, 0x6e6a72];
    const laneZ = [-6.55, -8.9];
    const setup = [
      { lane: 0, x: -22, v: 7.5 }, { lane: 1, x: 14, v: 9.0 }, { lane: 0, x: 20, v: 6.2 }, { lane: 1, x: -4, v: 8.2 },
    ];
    for (let ci = 0; ci < setup.length; ci++) {
      const s = setup[ci];
      const dir = s.lane === 0 ? 1 : -1;
      const col = palette[ci % palette.length];
      const mesh = new THREE.Group();
      mesh.rotation.y = dir < 0 ? Math.PI : 0;   // lane B drives the other way: nose faces -x
      const paint = new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.55, envMapIntensity: 1.25 });
      const body = new THREE.Mesh(bodyGeo, paint); body.position.y = 0.62; mesh.add(body);
      const cabin = new THREE.Mesh(cabinGeo, glassMat); cabin.position.set(-0.15, 1.14, 0); mesh.add(cabin);
      for (const ax of [-1.3, 1.3]) for (const az of [-0.82, 0.82]) {
        const wm = new THREE.Mesh(wheelGeo, wheelMat);
        wm.position.set(ax, 0.31, az);
        mesh.add(wm);
      }
      for (const az of [-0.55, 0.55]) {
        const hl = new THREE.Mesh(lampGeo, headMat);
        hl.position.set(2.06, 0.68, az);
        mesh.add(hl);
        const gl = new THREE.Sprite(glowMat);
        gl.position.set(2.16, 0.68, az);
        gl.scale.setScalar(0.95);
        mesh.add(gl);
      }
      const tl = new THREE.Mesh(tailGeoL, tailMat);
      tl.position.set(-2.06, 0.7, 0);
      mesh.add(tl);
      const cone = groundPool(shared, 5.6, 2.7, 0xffd9a8, 0.55);
      cone.position.set(4.6, 0.022, 0);
      mesh.add(cone);

      const lod = new THREE.LOD();
      lod.addLevel(mesh, 0);
      const spr = new THREE.Mesh(spriteGeo, spriteMat);
      spr.position.y = 0.9;
      lod.addLevel(spr, 46);
      lod.position.set(s.x, 0, laneZ[s.lane]);
      group.add(lod);
      cars.push({ lod, mesh, x: s.x, z: laneZ[s.lane], v: s.v, dir, lastSign: Math.sign(s.x), lane: s.lane });
    }
  }

  // ---------- gulls ----------
  const gulls = [];
  {
    const wingMat = new THREE.MeshBasicMaterial({ color: 0xdcdbd4, side: THREE.DoubleSide, fog: true });
    const bodyMat = new THREE.MeshBasicMaterial({ color: 0xf0efe8, fog: true });
    const wingGeo = new THREE.PlaneGeometry(0.62, 0.2);
    wingGeo.translate(0.31, 0, 0);
    const bodyGeo = new THREE.SphereGeometry(0.09, 8, 6);
    bodyGeo.scale(2.2, 0.9, 0.9);
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, bodyMat); g.add(body);
      const wl = new THREE.Mesh(wingGeo, wingMat); g.add(wl);
      const wr = new THREE.Mesh(wingGeo, wingMat); wr.rotation.y = Math.PI; g.add(wr);
      g.scale.setScalar(1.25);
      group.add(g);
      gulls.push({
        g, wl, wr, cx: -6 + i * 6.5, cy: 5.2 + i * 0.9, cz: -10.5 - i * 1.5,
        rx: 4.0 + i * 1.3, rz: 2.2 + i * 0.6, sp: (0.32 + i * 0.07) * (i % 2 ? -1 : 1),
        ph: i * 2.1, flap: 6.5 + i * 0.8, nextCall: 3 + i * 4.1,
      });
    }
  }

  // ---------- rain (points with streak sprite) ----------
  let rain = null;
  {
    const N = 900;
    const pos = new Float32Array(N * 3), spd = new Float32Array(N);
    const rr = rng(seed * 3 + 71);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = -15 + rr() * 30;
      pos[i * 3 + 1] = rr() * 6.5;
      pos[i * 3 + 2] = -4.2 - rr() * 9.3;
      spd[i] = 6.2 + rr() * 3.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: shared.streak, size: 0.24, transparent: true, opacity: 0.42, depthWrite: false,
      color: 0xbfd0de, sizeAttenuation: true,
    });
    rain = new THREE.Points(geo, mat);
    rain.frustumCulled = false;
    group.add(rain);
  }

  // ---------- 40k instanced leaves and gravel ----------
  let debris = null;
  {
    const geo = new THREE.PlaneGeometry(0.05, 0.032);
    const mat = new THREE.MeshBasicMaterial({ map: shared.leaf, color: 0x8e8e8e, alphaTest: 0.35, side: THREE.DoubleSide });
    const mesh = new THREE.InstancedMesh(geo, mat, DEBRIS_COUNT);
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const tints = [0xffffff, 0xe2c98c, 0xb98a52, 0x9fbf7a, 0x7f9a68, 0xd0a070];
    const rd = rng(seed * 17 + 9);
    const zones = [
      { w: 0.35, x0: -14, x1: 14, z0: -4.25, z1: -2.55, y: WALK_Y + 0.004 },
      { w: 0.15, x0: -14, x1: 14, z0: -5.2, z1: -4.3, y: 0.006 },
      { w: 0.30, x0: -14, x1: 14, z0: -13.1, z1: -11.35, y: WALK_Y + 0.004 },
      { w: 0.075, x0: -14, x1: 14, z0: -11.3, z1: -10.6, y: 0.006 },
      { w: 0.125, x0: -14, x1: 14, z0: -10.6, z1: -5.2, y: 0.006 },
    ];
    for (let i = 0; i < DEBRIS_COUNT; i++) {
      let a = rd();
      let zone = 0;
      while (zone < zones.length - 1 && a > zones[zone].w) { a -= zones[zone].w; zone++; }
      const z = zones[zone];
      dummy.position.set(z.x0 + rd() * (z.x1 - z.x0), z.y + rd() * 0.004, z.z0 + rd() * (z.z1 - z.z0));
      dummy.rotation.set(-Math.PI / 2, 0, rd() * TAU);
      const s = 0.55 + rd() * 1.15;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      col.setHex(tints[Math.floor(rd() * tints.length)]);
      mesh.setColorAt(i, col);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    mesh.name = 'debris-40k';
    group.add(mesh);
    debris = mesh;
  }

  const wet = roadMat.userData.wet;
  let tick = 0;
  let culled = 0;

  function update(dt, time, camera) {
    wet.tPlanar.value = planar ? planar.rt.texture : null;
    wet.uTime.value = time;

    // cars: drive, wrap, fire a pass-by event when crossing the middle of the view
    for (const c of cars) {
      c.x += c.v * c.dir * dt;
      if (c.x > 44) c.x = -44;
      else if (c.x < -44) c.x = 44;
      c.lod.position.x = c.x;
      const sg = Math.sign(c.x);
      if (sg !== c.lastSign && Math.abs(c.x) < 12) {
        onEvent('car', { pan: clamp01((c.x + 10) / 20) * 2 - 1, speed: c.v });
      }
      c.lastSign = sg;
    }

    // gulls: lazy orbits, wing flap, occasional cry
    for (const g of gulls) {
      const a = time * g.sp + g.ph;
      g.g.position.set(g.cx + Math.cos(a) * g.rx, g.cy + Math.sin(a * 2.1) * 0.45, g.cz + Math.sin(a) * g.rz);
      g.g.rotation.y = -a + (g.sp > 0 ? Math.PI : 0);
      g.g.rotation.z = Math.sin(a * 1.3) * 0.18;
      const fl = Math.sin(time * g.flap + g.ph) * 0.55;
      g.wl.rotation.z = fl;
      g.wr.rotation.z = -fl;
      g.nextCall -= dt;
      if (g.nextCall <= 0) {
        g.nextCall = 5 + r() * 8;
        onEvent('gull', { pan: clamp01((g.g.position.x + 12) / 24) * 2 - 1 });
      }
    }

    // rain
    if (rain) {
      const p = rain.geometry.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) {
        p[i] += 0.55 * dt;
        p[i + 1] -= (6.2 + ((i / 3) % 7) * 0.5) * dt;
        if (p[i + 1] < 0.02) {
          p[i + 1] += 6.5;
          p[i] = -15 + ((((p[i] * 7.31 + 1000) % 30) + 30) % 30);
        }
        if (p[i] >= 15) p[i] -= 30;
      }
      rain.geometry.attributes.position.needsUpdate = true;
    }
  }

  function cull(camera) {
    if ((tick++ % 6) !== 0) return culled;
    culled = occlusionCull(camera, occluders, occludees);
    return culled;
  }

  return { group, cars, gulls, occluders, occludees, update, cull, get culled() { return culled; }, debris };
}
