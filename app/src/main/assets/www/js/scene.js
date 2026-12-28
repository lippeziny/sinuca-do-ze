// scene.js — renderer, balls, cue, aim overlays, cameras, particles. Three r180.
import * as THREE from './three.module.min.js';
import { R, L, W, POCKETS } from './physics.js';
import { TABLE_Y, FRAME, wx, wz, buildRoom, buildTable } from './room.js';
import { buildTrimAtlas, makeSharedTextures, buildSky, disposeObject } from './proc.js';
import { buildCity } from './city.js';
import { PostFX } from './fx.js';
import { makeAvatar, AVATAR_SLOTS } from './actors.js';

// PCSS: replace three's PCF-soft branch with a blocker search + variable penumbra. Runs before any material compiles.
let _pcssOn = false;
function patchPCSS() {
  if (_pcssOn) return;
  _pcssOn = true;
  try {
    const c = THREE.ShaderChunk.shadowmap_pars_fragment;
    const a = c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )');
    const b = c.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )');
    if (a < 0 || b <= a) return;
    const block = `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
		vec2 pcssTexel = vec2( 1.0 ) / shadowMapSize;
		float pcssSearch = max( 3.0, shadowRadius * 4.0 );
		float pcssSum = 0.0;
		float pcssBlockers = 0.0;
		for ( int i = 0; i < 16; i ++ ) {
			float fi = float( i );
			float ang = fi * 2.39996323;
			float rad = sqrt( ( fi + 0.5 ) / 16.0 ) * pcssSearch;
			vec2 off = vec2( cos( ang ), sin( ang ) ) * rad * pcssTexel;
			float d = unpackRGBAToDepth( texture2D( shadowMap, shadowCoord.xy + off ) );
			if ( d < shadowCoord.z ) { pcssSum += d; pcssBlockers += 1.0; }
		}
		if ( pcssBlockers < 0.5 ) {
			shadow = 1.0;
		} else {
			float pcssDist = shadowCoord.z - pcssSum / pcssBlockers;
			float pcssPen = clamp( pcssDist * shadowRadius * 26.0, 1.0, 16.0 );
			float pcssLit = 0.0;
			for ( int i = 0; i < 16; i ++ ) {
				float fi = float( i );
				float ang = fi * 2.39996323 + 1.7;
				float rad = sqrt( ( fi + 0.5 ) / 16.0 ) * pcssPen;
				vec2 off = vec2( cos( ang ), sin( ang ) ) * rad * pcssTexel;
				pcssLit += texture2DCompare( shadowMap, shadowCoord.xy + off, shadowCoord.z );
			}
			shadow = pcssLit / 16.0;
		}
	`;
    THREE.ShaderChunk.shadowmap_pars_fragment = c.slice(0, a) + block + c.slice(b);
  } catch (e) { /* falls back to stock PCF soft */ }
}

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const X_AXIS = V3(1, 0, 0);
const Z_AXIS = V3(0, 0, 1);
const Y_AXIS = V3(0, 1, 0);
const _axis = V3(0, 1, 0), _q = new THREE.Quaternion(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const _dir = V3(0, 0, 1), _v = V3(0, 0, 0), _ndc = new THREE.Vector2(), _ray = new THREE.Raycaster();

// prettier-ignore
const BALL_HEX = ['#f4efe0', '#f2c21a', '#1f4fd1', '#d62f2f', '#7a2fb8', '#ef7a1c', '#1f9e4a', '#8a1f2c',
  '#161616', '#f2c21a', '#1f4fd1', '#d62f2f', '#7a2fb8', '#ef7a1c', '#1f9e4a', '#8a1f2c'];

function ballTexture(id) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const x = c.getContext('2d');
  const col = BALL_HEX[id];
  const num = (cx) => {
    x.fillStyle = '#f6f2e6';
    x.beginPath(); x.arc(cx, 128, 58, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#101010';
    x.font = 'bold 74px Arial, Helvetica, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(String(id), cx, 132);
  };
  if (id === 0) {
    x.fillStyle = col; x.fillRect(0, 0, 512, 256);
    x.fillStyle = '#c8372d';
    x.beginPath(); x.arc(256, 128, 9, 0, Math.PI * 2); x.fill();
  } else if (id <= 8) {
    x.fillStyle = col; x.fillRect(0, 0, 512, 256);
    num(128); num(384);
  } else {
    x.fillStyle = '#f6f2e6'; x.fillRect(0, 0, 512, 256);
    x.fillStyle = col; x.fillRect(0, 62, 512, 132);
    num(128); num(384);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Flat ribbon strip on the table plane (local y = 0).
class Ribbon {
  constructor(color, opacity, maxPts = 8) {
    this.max = maxPts;
    this.pos = new Float32Array(maxPts * 2 * 3);
    const idx = [];
    for (let i = 0; i < maxPts - 1; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setIndex(idx);
    geo.setDrawRange(0, 0);
    this.geo = geo;
    this.mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    this.mesh.visible = false;
  }
  set(points, width) {
    const n = Math.min(points.length, this.max);
    for (let i = 0; i < n; i++) {
      const p = points[i];
      const a = points[Math.max(0, i - 1)], b = points[Math.min(n - 1, i + 1)];
      let tx = b[0] - a[0], tz = b[1] - a[1];
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl; tz /= tl;
      const nx = -tz * width * 0.5, nz = tx * width * 0.5;
      const o = i * 6;
      this.pos[o] = p[0] + nx; this.pos[o + 1] = 0; this.pos[o + 2] = p[1] + nz;
      this.pos[o + 3] = p[0] - nx; this.pos[o + 4] = 0; this.pos[o + 5] = p[1] - nz;
    }
    this.geo.setDrawRange(0, n >= 2 ? (n - 1) * 6 : 0);
    this.geo.attributes.position.needsUpdate = true;
    this.mesh.visible = n >= 2;
  }
  hide() { this.mesh.visible = false; }
}

function makeArrow(color, opacity) {
  const ribbon = new Ribbon(color, opacity, 2);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.058, 10),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
  head.visible = false;
  head.renderOrder = 6;
  return { ribbon, head };
}

function setArrow(arrow, x0, z0, x1, z1, width = 0.016) {
  const len = Math.hypot(x1 - x0, z1 - z0);
  if (len < 0.02) { arrow.ribbon.hide(); arrow.head.visible = false; return; }
  arrow.ribbon.set([[x0, z0], [x1, z1]], width);
  const dx = (x1 - x0) / len, dz = (z1 - z0) / len;
  arrow.head.position.set(x1 - dx * 0.024, 0.001, z1 - dz * 0.024);
  arrow.head.quaternion.setFromUnitVectors(Y_AXIS, _dir.set(dx, 0, dz));
  arrow.head.visible = true;
}

export class Scene3D {
  constructor(canvas, seed = 7) {
    this.canvas = canvas;
    this.seed = (seed | 0) || 7;
    patchPCSS();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false });
    this.renderer.setPixelRatio(1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 2, 0.04, 140);
    this.camera.layers.enable(1);
    this.camera.layers.enable(2);
    this.scene.add(this.camera);
    this.w = 1; this.h = 1; this.iw = 0; this.ih = 0; this.time = 0; this.topoDist = 3.2;

    this.shared = makeSharedTextures();
    this.fx = new PostFX(this.renderer, this.scene, this.camera);
    this.fx.refraction = true;
    this.fx.dofScale = 0; this.fx.bloom = 0.16; this.fx.aoStrength = 0.5; this.fx.grain = 0.012;
    this.fx.vignette = 0.35; this.fx.velStrength = 0.45; this.fx.sharp = 0.5; this.fx.exposure = 1.0;
    this._ballVelGeo = new THREE.SphereGeometry(R, 8, 6);
    this._carVelGeo = new THREE.BoxGeometry(4.4, 1.5, 1.9);
    this.onCityEvent = null;
    this.walk = { x: 0, z: 2.95, yaw: 0, pitch: -0.10, inX: 0, inY: 0, bob: 0, bobAmp: 0, eye: 1.62 };
    this.walkBlocks = [
      { x0: -1.75, x1: 1.75, z0: -1.10, z1: 1.10 },   // table outer + body margin
      { x0: -2.30, x1: 2.30, z0: -2.60, z1: -0.92 },  // bar counter + stools
    ];
    this.avatars = [];
    this.envRT = null; this.sky = null; this.atlas = null; this.room = null; this.city = null; this.sun = null;

    this.menuIdle = false;
    this.camMode = 'mesa';
    this.cam = { pos: V3(0, TABLE_Y + 1.72, 1.58), look: V3(0, TABLE_Y + 0.02, -0.12), up: V3(0, 1, 0), fov: 42 };
    this._d = { pos: V3(), look: V3(), up: V3(), fov: 42 };

    this.aimState = { bx: L / 4, by: W / 2, dx: 1, dy: 0, pull: 0.5 };
    this.aimActive = false;
    this.strikeAnim = null;
    this.handOn = false;
    this.headOn = false;
    this.cuePos = { x: L / 4, y: W / 2 };

    this.table = buildTable(this.scene);
    this._buildBalls();
    this._buildCue();
    this._buildAim();
    this._buildParticles();
    this._buildWorld(this.seed);
    this.fx.setSize(2, 2);
  }

  _buildWorld(seed) {
    const scene = this.scene, fx = this.fx;
    this.atlas = buildTrimAtlas(seed);
    this.sky = buildSky(seed);
    try {
      const pm = new THREE.PMREMGenerator(this.renderer);
      this.envRT = pm.fromEquirectangular(this.sky.texture);
      pm.dispose();
      scene.environment = this.envRT.texture;
      scene.environmentIntensity = 0.35;
    } catch (e) { this.envRT = null; scene.environment = null; }
    scene.background = this.sky.texture;
    scene.fog = new THREE.FogExp2(this.sky.fogColor.getHex(), 0.013);

    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.color.setRGB(this.sky.sunColor[0], this.sky.sunColor[1], this.sky.sunColor[2]);
    sun.position.copy(this.sky.sunDir).multiplyScalar(60);
    this.sun = sun;
    scene.add(sun);

    this.room = buildRoom(scene, this.renderer, { atlas: this.atlas, shared: this.shared, seed });
    this.city = buildCity(scene, {
      seed, shared: this.shared, planar: fx.planar, trimAtlas: this.atlas,
      sunDir: this.sky.sunDir, sunColor: this.sky.sunColor,
      onEvent: (type, data) => { if (this.onCityEvent) this.onCityEvent(type, data); },
    });

    fx.clearMovers();
    for (const st of this.ballViews) fx.addMover(st.mesh, this._ballVelGeo);
    for (const c of this.city.cars) fx.addMover(c.lod, this._carVelGeo);
    this._syncGlass();
  }

  _syncGlass() {
    if (!this.room) return;
    const fx = this.fx;
    const refr = fx.rtRefr ? fx.rtRefr.texture : null;
    for (const gm of this.room.glassMats) {
      gm.uniforms.tRefr.value = refr;
      gm.uniforms.uRes.value.set(fx.w || 1, fx.h || 1);
    }
  }

  // Rebuild the street + bar from a new seed, keeping the table and all game objects.
  regenerate(seed) {
    this.seed = (seed | 0) || 7;
    const scene = this.scene;
    if (this.city) { scene.remove(this.city.group); disposeObject(this.city.group); this.city = null; }
    if (this.room) { scene.remove(this.room.group); disposeObject(this.room.group); this.room = null; }
    if (this.sun) { scene.remove(this.sun); this.sun = null; }
    if (this.envRT) { this.envRT.dispose(); this.envRT = null; }
    if (this.sky) { this.sky.texture.dispose(); this.sky = null; }
    if (this.atlas) {
      for (const t of [this.atlas.map, this.atlas.ormMap, this.atlas.normalMap, this.atlas.heightMap]) if (t) t.dispose();
      this.atlas = null;
    }
    this._buildWorld(this.seed);
    this.fx.planarDirty = true;
  }

  _buildBalls() {
    this.ballRoot = new THREE.Group();
    this.scene.add(this.ballRoot);
    const geo = new THREE.SphereGeometry(R, 28, 20);
    this.ballViews = [];
    for (let id = 0; id < 16; id++) {
      const mat = new THREE.MeshPhysicalMaterial({
        map: ballTexture(id), roughness: 0.3, metalness: 0, clearcoat: 0.45, clearcoatRoughness: 0.28, envMapIntensity: 0.35,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.position.set(0, TABLE_Y + R, 0);
      this.ballRoot.add(mesh);
      this.ballViews.push({ mesh, dropping: false, drop: 0 });
    }
  }

  _buildCue() {
    const g = new THREE.Group();
    g.visible = false;
    const mats = {
      shaft: new THREE.MeshStandardMaterial({ color: 0xd2ac74, roughness: 0.4 }),
      wrap: new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.7 }),
      ring: new THREE.MeshStandardMaterial({ color: 0x8a6a2a, roughness: 0.3, metalness: 0.6 }),
      tip: new THREE.MeshStandardMaterial({ color: 0x8fcfe0, roughness: 0.6 }),
      ferrule: new THREE.MeshStandardMaterial({ color: 0xf1ede0, roughness: 0.4 }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.8 }),
    };
    this.cueMats = mats;
    const add = (geo, mat, x) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.x = x; m.castShadow = true; g.add(m); return m;
    };
    const shaftGeo = new THREE.CylinderGeometry(0.0062, 0.0125, 0.78, 14); shaftGeo.rotateZ(-Math.PI / 2);
    add(shaftGeo, mats.shaft, -0.40);
    const buttGeo = new THREE.CylinderGeometry(0.0125, 0.0165, 0.52, 14); buttGeo.rotateZ(-Math.PI / 2);
    add(buttGeo, mats.wrap, -1.04);
    const bumpGeo = new THREE.CylinderGeometry(0.0165, 0.0165, 0.035, 14); bumpGeo.rotateZ(-Math.PI / 2);
    add(bumpGeo, mats.rubber, -1.315);
    const ringGeo = new THREE.CylinderGeometry(0.0134, 0.0134, 0.014, 14); ringGeo.rotateZ(-Math.PI / 2);
    add(ringGeo, mats.ring, -0.798);
    const ring2Geo = new THREE.CylinderGeometry(0.0168, 0.0168, 0.010, 14); ring2Geo.rotateZ(-Math.PI / 2);
    add(ring2Geo, mats.ring, -1.292);
    const ferruleGeo = new THREE.CylinderGeometry(0.0062, 0.0064, 0.020, 12); ferruleGeo.rotateZ(-Math.PI / 2);
    add(ferruleGeo, mats.ferrule, -0.020);
    const tipGeo = new THREE.CylinderGeometry(0.0056, 0.0060, 0.012, 12); tipGeo.rotateZ(-Math.PI / 2);
    add(tipGeo, mats.tip, -0.006);
    this.cueGroup = g;
    this.scene.add(g);
  }

  setCueStyle(id) {
    const m = this.cueMats;
    const styles = {
      casa: [0xd2ac74, 0x3a2a1a, 0x8a6a2a, 0x8fcfe0],
      jatoba: [0x9a5a2e, 0x141414, 0xd4af37, 0x8fcfe0],
      efeito: [0x3a2718, 0x0e3f3a, 0x37d9c4, 0xa8e6f0],
    };
    const s = styles[id] || styles.casa;
    m.shaft.color.setHex(s[0]);
    m.wrap.color.setHex(s[1]);
    m.ring.color.setHex(s[2]);
    m.tip.color.setHex(s[3]);
  }

  _buildAim() {
    const grp = new THREE.Group();
    grp.position.y = TABLE_Y + 0.0045;
    this.scene.add(grp);
    this.aimGroup = grp;

    this.aimMain = new Ribbon(0xf4fff8, 0.7, 2);
    grp.add(this.aimMain.mesh);

    this.ghost = new THREE.Mesh(new THREE.RingGeometry(R * 0.96, R * 1.06, 40),
      new THREE.MeshBasicMaterial({ color: 0xbdf0ff, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
    this.ghost.rotation.x = -Math.PI / 2;
    this.ghost.position.y = 0.0008;
    this.ghost.visible = false;
    grp.add(this.ghost);

    this.arrowObj = makeArrow(0xffc857, 0.85);
    this.arrowCue = makeArrow(0x7fd8ff, 0.75);
    grp.add(this.arrowObj.ribbon.mesh, this.arrowObj.head, this.arrowCue.ribbon.mesh, this.arrowCue.head);

    this.handRing = new THREE.Mesh(new THREE.TorusGeometry(R * 1.18, 0.0045, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: 0.9, depthWrite: false }));
    this.handRing.rotation.x = -Math.PI / 2;
    this.handRing.position.y = TABLE_Y + 0.004;
    this.handRing.visible = false;
    this.scene.add(this.handRing);
  }

  _buildParticles() {
    const mk = (count, size, color, opacity) => {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) pos[i * 3 + 1] = -50;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({ size, color, transparent: true, opacity, depthWrite: false, sizeAttenuation: true });
      const pts = new THREE.Points(geo, mat);
      pts.frustumCulled = false;
      this.scene.add(pts);
      const data = Array.from({ length: count }, () => ({ life: 0, max: 1, vx: 0, vy: 0, vz: 0 }));
      return { geo, pos, mat, data, next: 0 };
    };
    this.dust = mk(96, 0.016, 0xffe9c2, 0.6);
    this.motes = mk(80, 0.009, 0xfff1d0, 0.38);
    const mo = this.motes;
    for (let i = 0; i < mo.data.length; i++) {
      const o = i * 3;
      mo.pos[o] = (Math.random() - 0.5) * 3.4;
      mo.pos[o + 1] = 1.0 + Math.random() * 1.4;
      mo.pos[o + 2] = -1.6 + Math.random() * 2.6;
      mo.data[i].vy = 0.012 + Math.random() * 0.02;
      mo.data[i].vx = (Math.random() - 0.5) * 0.012;
      mo.data[i].vz = (Math.random() - 0.5) * 0.012;
    }
    mo.geo.attributes.position.needsUpdate = true;
  }

  spawnDust(px, py, power) {
    const d = this.dust;
    const n = Math.max(2, Math.min(8, Math.round(1 + power * 8)));
    const cx = wx(Math.max(R, Math.min(L - R, px))), cz = wz(Math.max(R, Math.min(W - R, py)));
    for (let i = 0; i < n; i++) {
      const idx = d.next; d.next = (d.next + 1) % d.data.length;
      const st = d.data[idx]; const o = idx * 3;
      const a = Math.random() * Math.PI * 2, r = Math.random() * 0.05;
      d.pos[o] = cx + Math.cos(a) * r;
      d.pos[o + 1] = TABLE_Y + 0.01 + Math.random() * 0.02;
      d.pos[o + 2] = cz + Math.sin(a) * r;
      st.life = st.max = 0.35 + Math.random() * 0.3;
      st.vx = Math.cos(a) * 0.12 * (0.4 + power);
      st.vy = 0.1 + Math.random() * 0.22 * power;
      st.vz = Math.sin(a) * 0.12 * (0.4 + power);
    }
    d.geo.attributes.position.needsUpdate = true;
  }

  resize(w, h) {
    this.w = Math.max(1, w); this.h = Math.max(1, h);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const scale = Math.min(1, 1024 / (this.w * dpr));
    const iw = Math.max(2, Math.round(this.w * dpr * scale));
    const ih = Math.max(2, Math.round(this.h * dpr * scale));
    this.iw = iw; this.ih = ih;
    this.renderer.setSize(iw, ih, false);
    this.camera.aspect = this.w / this.h;
    this.camera.updateProjectionMatrix();
    this.fx.setSize(iw, ih);
    this.fx.focus = 2.0;
    this._syncGlass();
    const tanV = Math.tan((38 * Math.PI / 180) / 2);
    const needX = (L + 2 * FRAME + 0.14) / 0.96;
    const needZ = (W + 2 * FRAME + 0.16) / 0.72;
    const d1 = needX / (2 * tanV * this.camera.aspect);
    const d2 = needZ / (2 * tanV);
    this.topoDist = Math.max(d1, d2, 2.2);
  }

  setCameraMode(mode) {
    if (mode === this.camMode) return;
    this.camMode = mode;
    this.walk.inX = 0; this.walk.inY = 0;
  }
  setMenuIdle(v) { this.menuIdle = v; }
  setAiming(active) {
    this.aimActive = active;
    if (!active) { this.aimMain.hide(); this.ghost.visible = false; this.arrowObj.ribbon.hide(); this.arrowObj.head.visible = false; this.arrowCue.ribbon.hide(); this.arrowCue.head.visible = false; }
  }
  setAimState(s) { this.aimState = s; }
  setBallInHand(v) { this.handOn = v; this.handRing.visible = v; }
  setHeadLine(v) { this.headOn = v; this.table.headLine.visible = v; }
  strike() { this.strikeAnim = { t: 0, from: this._cuePull || 0.5 }; }

  // ---- 3D player avatars around the table ----
  setPlayers(list, localIdx = 0) {
    for (const av of this.avatars) { this.scene.remove(av.group); disposeObject(av.group); }
    this.avatars = [];
    const arr = Array.isArray(list) ? list : [];
    const styles = [
      { shirt: 0x2d6ea3, pants: 0x262a31, skin: 0xc58b5e, hair: 0x231710 },
      { shirt: 0xa63c2c, pants: 0x322b22, skin: 0x8f5d3a, hair: 0x120e0b },
    ];
    const localP = arr[localIdx];
    if (localP && localP.name) this._addAvatar('local', localP, localIdx, true, styles);
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (i === localIdx || !p || !p.name) continue;
      this._addAvatar('other', p, i, false, styles);
      break;
    }
  }

  _addAvatar(slot, p, idx, isLocal, styles) {
    const s = AVATAR_SLOTS[slot];
    const av = makeAvatar({ name: p.name, ...styles[idx % 2] });
    av.group.position.set(s.x, 0, s.z);
    const tz = slot === 'other' ? 0.4 : 0.2;
    av.yaw = Math.atan2(-s.x, tz - s.z);
    av.group.rotation.y = av.yaw;
    av.isLocal = isLocal;
    av.phase = this.avatars.length * 1.7;
    this.scene.add(av.group);
    this.avatars.push(av);
  }

  // ---- first-person walk (camMode 'passeio') ----
  setWalkInput(x, y) { this.walk.inX = Math.max(-1, Math.min(1, x)); this.walk.inY = Math.max(-1, Math.min(1, y)); }
  walkLook(dx, dy) {
    this.walk.yaw -= dx * 0.0042;
    this.walk.pitch = Math.max(-1.15, Math.min(1.15, this.walk.pitch - dy * 0.0034));
  }
  _walkFree(x, z) {
    if (x < -5.12 || x > 5.12 || z < -2.08 || z > 3.55) return false;
    for (const b of this.walkBlocks) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) return false;
    return true;
  }
  _walkMove(dx, dz) {
    const w = this.walk;
    if (this._walkFree(w.x + dx, w.z)) w.x += dx;
    if (this._walkFree(w.x, w.z + dz)) w.z += dz;
  }

  // Draws the aim prediction. pred = predictRay() output or null.
  setPrediction(pred, assistLevel) {
    this.ghost.visible = false;
    this.arrowObj.ribbon.hide(); this.arrowObj.head.visible = false;
    this.arrowCue.ribbon.hide(); this.arrowCue.head.visible = false;
    if (!this.aimActive || !pred || assistLevel === 'dificil') { this.aimMain.hide(); return; }
    const s = this.aimState;
    const gx = wx(pred.gx), gz = wz(pred.gy);
    this.aimMain.set([[wx(s.bx), wz(s.by)], [gx, gz]], 0.014);
    this.ghost.position.x = gx; this.ghost.position.z = gz;
    this.ghost.visible = true;
    if (assistLevel !== 'normal') return;
    if (pred.type === 'ball') {
      const ox = wx(pred.gx + pred.nx * 2 * R), oz = wz(pred.gy + pred.ny * 2 * R);
      const odx = pred.objectDir.x, odz = -pred.objectDir.y;
      setArrow(this.arrowObj, ox, oz, ox + odx * 0.3, oz + odz * 0.3, 0.018);
      if (pred.cueDir) {
        const cdx = pred.cueDir.x, cdz = -pred.cueDir.y;
        setArrow(this.arrowCue, gx, gz, gx + cdx * 0.22, gz + cdz * 0.22, 0.014);
      }
    } else if (pred.cueDir) {
      const cdx = pred.cueDir.x, cdz = -pred.cueDir.y;
      setArrow(this.arrowCue, gx, gz, gx + cdx * 0.24, gz + cdz * 0.24, 0.014);
    }
  }

  // Sync ball meshes to physics. simDt = simulated seconds since last call (spin), wall dt for drops.
  syncBalls(balls, simDt) {
    for (const b of balls) {
      const st = this.ballViews[b.id];
      if (!st) continue;
      const mesh = st.mesh;
      if (b.id === 0) { this.cuePos.x = b.x; this.cuePos.y = b.y; }
      if (b.onTable) {
        st.dropping = false; st.drop = 0;
        mesh.visible = true;
        mesh.scale.setScalar(1);
        mesh.position.set(wx(b.x), TABLE_Y + R, wz(b.y));
        const w = Math.hypot(b.wx, b.wy, b.wz);
        if (w > 1e-4 && simDt > 0) {
          _axis.set(b.wx / w, b.wz / w, -b.wy / w);
          _q.setFromAxisAngle(_axis, Math.min(w * simDt, 0.6));
          mesh.quaternion.premultiply(_q);
        }
      } else {
        if (!st.dropping) { st.dropping = true; st.drop = 0; }
        st.drop = Math.min(1, st.drop + simDt * 4.2);
        mesh.position.x = wx(b.x);
        mesh.position.z = wz(b.y);
        const e = st.drop * st.drop;
        mesh.position.y = TABLE_Y + R - 0.34 * e;
        mesh.scale.setScalar(Math.max(0.5, 1 - 0.4 * e));
        mesh.rotateX(simDt * 5);
        if (st.drop >= 1) mesh.visible = false;
      }
    }
  }

  project(px, py) {
    _v.set(wx(px), TABLE_Y + R, wz(py)).project(this.camera);
    return { x: (_v.x * 0.5 + 0.5) * this.w, y: (-_v.y * 0.5 + 0.5) * this.h };
  }

  pickTable(clientX, clientY) {
    _ndc.set((clientX / this.w) * 2 - 1, -(clientY / this.h) * 2 + 1);
    _ray.setFromCamera(_ndc, this.camera);
    const o = _ray.ray.origin, d = _ray.ray.direction;
    if (Math.abs(d.y) < 1e-6) return null;
    const t = (TABLE_Y - o.y) / d.y;
    if (t <= 0) return null;
    const x = o.x + d.x * t, z = o.z + d.z * t;
    const px = x + L / 2, py = W / 2 - z;
    if (px < -0.12 || px > L + 0.12 || py < -0.12 || py > W + 0.12) return null;
    return { x: px, y: py };
  }

  _desiredCamera() {
    const d = this._d;
    d.up.set(0, 1, 0);
    if (this.camMode === 'passeio' && !this.menuIdle) {
      const w = this.walk;
      const cp = Math.cos(w.pitch);
      const ey = w.eye + Math.sin(w.bob * 2) * 0.018 * w.bobAmp;
      d.pos.set(w.x, ey, w.z);
      d.look.set(w.x - Math.sin(w.yaw) * cp, ey + Math.sin(w.pitch), w.z - Math.cos(w.yaw) * cp);
      d.fov = 64;
      return d;
    }
    if (this.menuIdle) {
      const a = this.time * 0.11;
      d.pos.set(Math.sin(a) * 1.0, TABLE_Y + 1.78, 1.42 + Math.cos(a) * 0.16);
      d.look.set(0, TABLE_Y + 0.05, -0.18);
      d.fov = 42;
      return d;
    }
    if (this.camMode === 'topo') {
      d.pos.set(0, TABLE_Y + this.topoDist, 0.22);
      d.look.set(0, TABLE_Y, 0.22);
      d.up.set(0, 0, -1);
      d.fov = 38;
    } else if (this.camMode === 'jogador' && this.aimActive) {
      const s = this.aimState;
      const dl = Math.hypot(s.dx, s.dy) || 1;
      const fx = s.dx / dl, fz = -s.dy / dl;
      const bx = wx(s.bx), bz = wz(s.by);
      d.pos.set(bx - fx * 0.62, TABLE_Y + 0.34, bz - fz * 0.62);
      d.look.set(bx + fx * 0.95, TABLE_Y + 0.04, bz + fz * 0.95);
      d.fov = 55;
    } else {
      d.pos.set(0, TABLE_Y + 1.72, 1.58);
      d.look.set(0, TABLE_Y + 0.02, -0.12);
      d.fov = 42;
    }
    return d;
  }

  _updateCue(dt) {
    const s = this.aimState;
    const on = (this.aimActive || this.strikeAnim) && s;
    if (!on) {
      this.cueGroup.visible = false;
      if (this.strikeAnim) {
        this.strikeAnim.t += dt;
        if (this.strikeAnim.t > 0.09) this.strikeAnim = null;
      }
      return;
    }
    if (this._cuePull == null) this._cuePull = s.pull || 0;
    if (this.aimActive) this._cuePull += ((s.pull || 0) - this._cuePull) * (1 - Math.exp(-dt * 16));
    const dl = Math.hypot(s.dx, s.dy) || 1;
    const wdx = s.dx / dl, wdz = -s.dy / dl;
    const bx = wx(s.bx), bz = wz(s.by);
    // Tip sits behind the cue ball on the aim line; pulling back moves it further behind.
    let gap = 0.014 + this._cuePull * 0.36;
    if (this.strikeAnim) {
      this.strikeAnim.t += dt;
      const k = Math.min(1, this.strikeAnim.t / 0.07);
      const e = 1 - (1 - k) * (1 - k);        // ease-out thrust into the ball
      gap = 0.004 + this.strikeAnim.from * 0.36 * (1 - e);
      if (this.strikeAnim.t > 0.11) {
        this.strikeAnim = null;
        if (!this.aimActive) { this.cueGroup.visible = false; return; }
      }
    }
    this.cueGroup.position.set(bx - wdx * (R + gap), TABLE_Y + R * 0.92, bz - wdz * (R + gap));
    _q1.setFromUnitVectors(X_AXIS, _dir.set(wdx, 0, wdz));
    _q2.setFromAxisAngle(Z_AXIS, -0.075);
    this.cueGroup.quaternion.copy(_q1).multiply(_q2);
    this.cueGroup.visible = true;
  }

  _updateParticles(dt) {
    const d = this.dust;
    let dirty = false;
    for (let i = 0; i < d.data.length; i++) {
      const st = d.data[i];
      if (st.life <= 0) continue;
      const o = i * 3;
      st.life -= dt;
      dirty = true;
      if (st.life <= 0) { d.pos[o + 1] = -50; continue; }
      st.vy -= 0.45 * dt;
      d.pos[o] += st.vx * dt; d.pos[o + 1] += st.vy * dt; d.pos[o + 2] += st.vz * dt;
    }
    if (dirty) d.geo.attributes.position.needsUpdate = true;

    const mo = this.motes;
    for (let i = 0; i < mo.data.length; i++) {
      const st = mo.data[i]; const o = i * 3;
      mo.pos[o] += st.vx * dt * 4; mo.pos[o + 1] += st.vy * dt; mo.pos[o + 2] += st.vz * dt * 4;
      if (mo.pos[o + 1] > 2.55) {
        mo.pos[o + 1] = 0.95;
        mo.pos[o] = (Math.random() - 0.5) * 3.4;
        mo.pos[o + 2] = -1.6 + Math.random() * 2.6;
      }
    }
    mo.geo.attributes.position.needsUpdate = true;
  }

  update(dt, time) {
    this.time = time;
    if (this.camMode === 'passeio' && !this.menuIdle) {
      const w = this.walk;
      const mag = Math.min(1, Math.hypot(w.inX, w.inY));
      if (mag > 0.05) {
        const nx = w.inX / mag, ny = w.inY / mag;
        const fwd = -ny, str = nx, sp = 2.15 * dt;
        const sy = Math.sin(w.yaw), cy = Math.cos(w.yaw);
        this._walkMove((-sy * fwd + cy * str) * sp, (-cy * fwd - sy * str) * sp);
        w.bob += dt * 9.0 * mag;
      }
      w.bobAmp += (mag - w.bobAmp) * (1 - Math.exp(-dt * 8));
    } else {
      this.walk.bobAmp *= 0.85;
    }
    const d = this._desiredCamera();
    const k = 1 - Math.exp(-dt * (this.menuIdle ? 2.6 : (this.camMode === 'passeio' ? 18 : 7)));
    this.cam.pos.lerp(d.pos, k);
    this.cam.look.lerp(d.look, k);
    this.cam.up.lerp(d.up, k).normalize();
    this.cam.fov += (d.fov - this.cam.fov) * k;
    this.camera.position.copy(this.cam.pos);
    this.camera.up.copy(this.cam.up);
    this.camera.lookAt(this.cam.look);
    if (Math.abs(this.camera.fov - this.cam.fov) > 0.01) {
      this.camera.fov = this.cam.fov;
      this.camera.updateProjectionMatrix();
    }

    this.renderer.shadowMap.needsUpdate = true;
    if (this.city) {
      this.city.update(dt, time, this.camera);
      this.city.cull(this.camera);
    }
    if (this.room) this.room.update(dt, time);
    this._syncGlass();
    const fx = this.fx;
    fx.time = time;
    const focusGoal = this.menuIdle ? 2.4 : Math.max(1.0, this.camera.position.distanceTo(this.cam.look));
    fx.focus += (focusGoal - fx.focus) * (1 - Math.exp(-dt * 3));
    fx.exposure = this.menuIdle ? 1.05 : 1.0;

    this.room.lamps.visible = this.camMode !== 'topo' || this.menuIdle;
    if (this.room.neonMat) {
      const flick = Math.sin(time * 31.0) * Math.sin(time * 7.3) * 0.04;
      const dip = Math.sin(time * 0.83) > 0.992 ? -0.3 : 0;
      this.room.neonMat.opacity = 0.92 + flick + dip;
    }
    if (this.room.lampLights[0]) this.room.lampLights[0].intensity = 1.1 * (0.96 + 0.04 * Math.sin(time * 12.7));

    for (const av of this.avatars) {
      av.group.visible = this.camMode === 'passeio' && !this.menuIdle && !av.isLocal;
      av.group.position.y = Math.sin(time * 1.25 + av.phase) * 0.006;
      av.group.rotation.y = av.yaw + Math.sin(time * 0.33 + av.phase) * 0.045;
    }
    this._updateCue(dt);
    this._updateParticles(dt);

    if (this.handOn) {
      this.handRing.position.x = wx(this.cuePos.x);
      this.handRing.position.z = wz(this.cuePos.y);
      const s = 1 + 0.06 * Math.sin(time * 5);
      this.handRing.scale.setScalar(s);
    } else {
      this.handRing.visible = false;
    }
    if (this.aimMain.mesh.visible || this.ghost.visible) {
      const o = 0.62 + 0.12 * Math.sin(time * 4);
      this.aimMain.mat.opacity = o;
    }
  }

  render() {
    this.fx.render();
  }
}
