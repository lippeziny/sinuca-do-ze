// fx.js — post pipeline for the bar and street: planar wet-reflection, refraction snapshot, motion blur,
// DoF, SSAO, bloom, filmic grade, FXAA. No addons; WebGL2.
import * as THREE from './three.module.min.js';

const FS_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const LINZ = `
float linZ(float d, float n, float f) {
  float z = d * 2.0 - 1.0;
  return (2.0 * n * f) / (f + n - z * (f - n));
}`;

const COPY_FRAG = `
varying vec2 vUv;
uniform sampler2D tSrc;
void main() { gl_FragColor = texture2D(tSrc, vUv); }`;

const BRIGHT_FRAG = `
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uThreshold;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-0.5, 0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.5, 0.5)).rgb;
  c = min(c * 0.25, vec3(24.0));
  float l = max(c.r, max(c.g, c.b));
  float w = max(l - uThreshold, 0.0) / max(l, 1e-4);
  gl_FragColor = vec4(c * w, 1.0);
}`;

const BLUR_FRAG = `
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uDir;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.227027;
  vec2 o1 = uDir * 1.384615;
  vec2 o2 = uDir * 3.230769;
  c += (texture2D(tSrc, vUv + o1).rgb + texture2D(tSrc, vUv - o1).rgb) * 0.316216;
  c += (texture2D(tSrc, vUv + o2).rgb + texture2D(tSrc, vUv - o2).rgb) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`;

const DOWN_FRAG = `
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`;

const AO_FRAG = `
varying vec2 vUv;
uniform sampler2D tDepth;
uniform vec2 uTanHalf;
uniform float uNear, uFar, uRadius, uTime;
${LINZ}
vec3 vpos(vec2 uv, float z) {
  return vec3((uv.x * 2.0 - 1.0) * uTanHalf.x * z, (uv.y * 2.0 - 1.0) * uTanHalf.y * z, -z);
}
float hash12(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
void main() {
  float z0 = linZ(texture2D(tDepth, vUv).x, uNear, uFar);
  if (z0 > uFar * 0.9) { gl_FragColor = vec4(1.0); return; }
  vec3 p0 = vpos(vUv, z0);
  float rot = hash12(gl_FragCoord.xy + fract(uTime) * 97.0) * 6.2831853;
  float occ = 0.0;
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float ang = rot + fi * 2.399963;
    float r = sqrt((fi + 0.5) / 8.0) * uRadius;
    vec3 sp = p0 + vec3(cos(ang) * r, sin(ang) * r, 0.0);
    vec2 suv = vec2(sp.x / (uTanHalf.x * z0), sp.y / (uTanHalf.y * z0)) * 0.5 + 0.5;
    if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) continue;
    float z1 = linZ(texture2D(tDepth, suv).x, uNear, uFar);
    float dz = z0 - z1;
    float rc = clamp(uRadius / max(abs(dz), 1e-3), 0.0, 1.0);
    occ += step(0.025, dz) * rc;
  }
  float ao = 1.0 - clamp(occ / 8.0, 0.0, 1.0) * 1.15;
  gl_FragColor = vec4(vec3(clamp(ao, 0.25, 1.0)), 1.0);
}`;

const FINAL_FRAG = `
varying vec2 vUv;
uniform sampler2D tScene, tDepth, tBloom, tDof, tAO, tVel;
uniform float uHasVel, uNear, uFar, uFocus, uDofScale, uBloom, uAO, uExposure, uVelStr, uTime, uGrain, uVignette, uSharp;
uniform vec2 uTexel;
${LINZ}
void main() {
  vec2 uv = vUv;
  vec3 col = texture2D(tScene, uv).rgb;
  if (uHasVel > 0.5) {
    vec2 vel = texture2D(tVel, uv).rg;
    if (dot(vel, vel) > 1e-8) {
      vec2 off = vel * uVelStr;
      vec3 acc = col;
      acc += texture2D(tScene, clamp(uv - off * 0.5, 0.0, 1.0)).rgb;
      acc += texture2D(tScene, clamp(uv - off, 0.0, 1.0)).rgb;
      col = acc * 0.3333333;
    }
  }
  float z = linZ(texture2D(tDepth, uv).x, uNear, uFar);
  float coc = clamp(abs(z - uFocus) / (z + uFocus) * uDofScale, 0.0, 1.0);
  vec3 blur = texture2D(tDof, uv).rgb;
  col = mix(col, blur, smoothstep(0.15, 0.9, coc));
  if (uSharp > 0.001) {
    vec3 nb = col;
    nb += texture2D(tScene, clamp(uv + vec2(uTexel.x, 0.0), 0.0, 1.0)).rgb;
    nb += texture2D(tScene, clamp(uv - vec2(uTexel.x, 0.0), 0.0, 1.0)).rgb;
    nb += texture2D(tScene, clamp(uv + vec2(0.0, uTexel.y), 0.0, 1.0)).rgb;
    nb += texture2D(tScene, clamp(uv - vec2(0.0, uTexel.y), 0.0, 1.0)).rgb;
    col = max(col + (col * 5.0 - nb) * (uSharp * 0.25), vec3(0.0));
  }
  col *= mix(1.0, texture2D(tAO, uv).r, uAO);
  col += texture2D(tBloom, uv).rgb * uBloom;
  col *= uExposure;
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, 1.1);
  col *= mix(vec3(0.92, 0.98, 1.08), vec3(1.06, 1.0, 0.92), smoothstep(0.04, 0.7, l));
  col = max(col, vec3(0.0));
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = clamp(col, 0.0, 1.0);
  vec2 q = uv - 0.5;
  col *= 1.0 - dot(q, q) * uVignette;
  col = pow(col, vec3(1.0 / 2.2));
  float n = fract(sin(dot(uv * vec2(1920.0, 1080.0) + fract(uTime) * 60.0, vec2(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

const FXAA_FRAG = `
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec2 uv = vUv;
  vec3 rgbM = texture2D(tSrc, uv).rgb;
  vec3 rgbNW = texture2D(tSrc, uv + vec2(-1.0, -1.0) * uTexel).rgb;
  vec3 rgbNE = texture2D(tSrc, uv + vec2(1.0, -1.0) * uTexel).rgb;
  vec3 rgbSW = texture2D(tSrc, uv + vec2(-1.0, 1.0) * uTexel).rgb;
  vec3 rgbSE = texture2D(tSrc, uv + vec2(1.0, 1.0) * uTexel).rgb;
  float lNW = luma(rgbNW), lNE = luma(rgbNE), lSW = luma(rgbSW), lSE = luma(rgbSE), lM = luma(rgbM);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec2 dir;
  dir.x = -((lNW + lNE) - (lSW + lSE));
  dir.y = ((lNW + lSW) - (lNE + lSE));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * uTexel;
  vec3 rgbA = 0.5 * (texture2D(tSrc, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tSrc, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 rgbB = rgbA * 0.5 + 0.25 * (texture2D(tSrc, uv + dir * -0.5).rgb + texture2D(tSrc, uv + dir * 0.5).rgb);
  float lB = luma(rgbB);
  gl_FragColor = vec4((lB < lMin || lB > lMax) ? rgbA : rgbB, 1.0);
}`;

const VEL_VERT = `
uniform mat4 uPrevModel;
uniform mat4 uPrevVP;
varying vec2 vVel;
void main() {
  vec4 cur = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec4 prev = uPrevVP * uPrevModel * vec4(position, 1.0);
  vec2 a = cur.xy / max(abs(cur.w), 1e-4) * sign(cur.w + 1e-6);
  vec2 b = prev.xy / max(abs(prev.w), 1e-4) * sign(prev.w + 1e-6);
  vVel = clamp((a - b) * 0.5, -0.22, 0.22);
  gl_Position = cur;
}`;

const VEL_FRAG = `
varying vec2 vVel;
void main() { gl_FragColor = vec4(vVel, 0.0, 1.0); }`;

// Mirror camera across a horizontal plane (y = y0) with an oblique near plane so nothing below the
// street renders into the reflection target. Excludes layers 1 and 2 (glass, road itself).
export class PlanarReflection {
  constructor(y = 0.002, hdr = true) {
    this.y = y;
    this.rt = new THREE.WebGLRenderTarget(4, 4, {
      type: hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      depthBuffer: true, stencilBuffer: false, generateMipmaps: false,
    });
    this.camera = new THREE.PerspectiveCamera();
    this.camera.layers.set(0);
    this.textureMatrix = new THREE.Matrix4();
    this.tick = 0;
    this._f = new THREE.Vector3(); this._u = new THREE.Vector3();
    this._p = new THREE.Vector3(); this._t = new THREE.Vector3();
    this._plane = new THREE.Plane(); this._clip = new THREE.Vector4(); this._q = new THREE.Vector4();
    this._n = new THREE.Vector3(0, 1, 0); this._c = new THREE.Vector3(0, 0, 0);
  }

  setSize(w, h) { this.rt.setSize(w, h); }

  update(r, scene, camera) {
    if ((this.tick++ & 1) !== 0) return;
    camera.updateMatrixWorld();
    camera.getWorldPosition(this._p);
    const vc = this.camera;
    vc.position.set(this._p.x, 2 * this.y - this._p.y, this._p.z);
    this._f.set(0, 0, -1).applyQuaternion(camera.quaternion);
    this._u.set(0, 1, 0).applyQuaternion(camera.quaternion);
    this._t.set(vc.position.x + this._f.x, vc.position.y - this._f.y, vc.position.z + this._f.z);
    vc.up.set(this._u.x, -this._u.y, this._u.z);
    vc.lookAt(this._t);
    vc.fov = camera.fov; vc.aspect = camera.aspect; vc.near = camera.near; vc.far = camera.far;
    vc.updateProjectionMatrix();
    vc.updateMatrixWorld();

    this._plane.setFromNormalAndCoplanarPoint(this._n, this._c.set(0, this.y, 0)).applyMatrix4(vc.matrixWorldInverse);
    const pl = this._clip.set(this._plane.normal.x, this._plane.normal.y, this._plane.normal.z, this._plane.constant);
    const pm = vc.projectionMatrix, q = this._q;
    q.x = (Math.sign(pl.x) + pm.elements[8]) / pm.elements[0];
    q.y = (Math.sign(pl.y) + pm.elements[9]) / pm.elements[5];
    q.z = -1.0;
    q.w = (1.0 + pm.elements[10]) / pm.elements[14];
    pl.multiplyScalar(2.0 / pl.dot(q));
    pm.elements[2] = pl.x; pm.elements[6] = pl.y; pm.elements[10] = pl.z + 1.0; pm.elements[14] = pl.w;

    this.textureMatrix.set(
      0.5, 0.0, 0.0, 0.5,
      0.0, 0.5, 0.0, 0.5,
      0.0, 0.0, 0.5, 0.5,
      0.0, 0.0, 0.0, 1.0,
    );
    this.textureMatrix.multiply(pm).multiply(vc.matrixWorldInverse);

    r.setRenderTarget(this.rt);
    r.clear(true, true, true);
    r.render(scene, vc);
  }
}

export class PostFX {
  constructor(renderer, scene, camera, opts = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    const gl = renderer.getContext();
    this.hdr = !!(gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float'));
    this.useVel = this.hdr;
    this.w = 0; this.h = 0; this.time = 0;
    this.focus = 2.0;
    this.exposure = 1.0;
    this.bloom = 0.16;
    this.aoStrength = 0.5;
    this.grain = 0.012;
    this.vignette = 0.35;
    this.dofScale = 0;          // no depth-of-field blur: table and balls must read crisp
    this.velStrength = 0.45;
    this.sharp = 0.5;
    this.refraction = false;
    this.movers = [];
    this.prevVP = new THREE.Matrix4();
    this.curVP = new THREE.Matrix4();
    this.prevVPValid = false;
    this.tanHalf = new THREE.Vector2(1, 1);
    this._v2 = new THREE.Vector2();

    this.planar = opts.planar === false ? null : new PlanarReflection(opts.planarY ?? 0.002, this.hdr);

    renderer.setClearColor(0x000000, 1);

    this.fsScene = new THREE.Scene();
    this.fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.fsMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
    this.fsMesh.frustumCulled = false;
    this.fsScene.add(this.fsMesh);

    const mat = (frag, uniforms, extra = {}) => new THREE.ShaderMaterial({
      uniforms, vertexShader: FS_VERT, fragmentShader: frag,
      depthTest: false, depthWrite: false, toneMapped: false, fog: false, ...extra,
    });

    this.copyMat = mat(COPY_FRAG, { tSrc: { value: null } });
    this.brightMat = mat(BRIGHT_FRAG, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 1.0 } });
    this.blurMat = mat(BLUR_FRAG, { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.downMat = mat(DOWN_FRAG, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.aoMat = mat(AO_FRAG, {
      tDepth: { value: null }, uTanHalf: { value: new THREE.Vector2(1, 1) },
      uNear: { value: 0.04 }, uFar: { value: 140 }, uRadius: { value: 0.26 }, uTime: { value: 0 },
    });
    this.finalMat = mat(FINAL_FRAG, {
      tScene: { value: null }, tDepth: { value: null }, tBloom: { value: null }, tDof: { value: null },
      tAO: { value: null }, tVel: { value: null },
      uHasVel: { value: 0 }, uNear: { value: 0.04 }, uFar: { value: 140 },
      uFocus: { value: 2 }, uDofScale: { value: 0 }, uBloom: { value: 0.16 }, uAO: { value: 0.5 },
      uExposure: { value: 1.0 }, uVelStr: { value: 0.45 }, uTime: { value: 0 }, uGrain: { value: 0.012 }, uVignette: { value: 0.35 },
      uTexel: { value: new THREE.Vector2(1, 1) }, uSharp: { value: 0.5 },
    });
    this.fxaaMat = mat(FXAA_FRAG, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });

    this.velScene = new THREE.Scene();
    this.movers = [];
    this.sizes = [];
  }

  setSize(iw, ih) {
    iw = Math.max(2, Math.floor(iw)); ih = Math.max(2, Math.floor(ih));
    if (iw === this.w && ih === this.h) return;
    this.w = iw; this.h = ih;
    this.hw = Math.max(2, Math.ceil(iw / 2)); this.hh = Math.max(2, Math.ceil(ih / 2));
    this.qw = Math.max(2, Math.ceil(iw / 4)); this.qh = Math.max(2, Math.ceil(ih / 4));
    for (const rt of this.sizes) { if (rt.depthTexture) { rt.depthTexture.dispose(); rt.depthTexture = null; } rt.dispose(); }
    this.sizes = [];
    const type = this.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    const mk = (w, h, o = {}) => {
      const rt = new THREE.WebGLRenderTarget(w, h, {
        type: o.type ?? type, format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
        depthBuffer: !!o.depth, stencilBuffer: false, generateMipmaps: false,
      });
      this.sizes.push(rt);
      return rt;
    };
    const dt = new THREE.DepthTexture(iw, ih);
    dt.minFilter = THREE.NearestFilter; dt.magFilter = THREE.NearestFilter;
    this.rtScene = mk(iw, ih, { depth: true });
    this.rtScene.depthTexture = dt;
    this.rtRefr = mk(this.hw, this.hh);
    this.rtVel = mk(this.hw, this.hh);
    this.rtBright = mk(this.qw, this.qh);
    this.rtBlurA = mk(this.qw, this.qh);
    this.rtBlurB = mk(this.qw, this.qh);
    this.rtDofA = mk(this.hw, this.hh);
    this.rtDofB = mk(this.hw, this.hh);
    this.rtAO = mk(this.hw, this.hh, { type: THREE.UnsignedByteType });
    this.rtFinal = mk(iw, ih, { type: THREE.UnsignedByteType });
    if (this.planar) this.planar.setSize(this.qw, this.qh);
  }

  addMover(src, geometry) {
    const m = new THREE.ShaderMaterial({
      uniforms: { uPrevModel: { value: new THREE.Matrix4() }, uPrevVP: { value: new THREE.Matrix4() } },
      vertexShader: VEL_VERT, fragmentShader: VEL_FRAG,
      depthTest: false, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false,
      blending: THREE.NoBlending,
    });
    const proxy = new THREE.Mesh(geometry, m);
    proxy.frustumCulled = false;
    this.velScene.add(proxy);
    this.movers.push({ src, proxy, mat: m, prev: new THREE.Matrix4(), init: false });
  }

  clearMovers() {
    for (const m of this.movers) {
      this.velScene.remove(m.proxy);
      m.mat.dispose();
    }
    this.movers.length = 0;
  }

  _quad(material, target) {
    this.fsMesh.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.fsScene, this.fsCam);
  }

  _blur(src, dstA, dstB, tw, th, spread) {
    this.blurMat.uniforms.tSrc.value = src.texture;
    this.blurMat.uniforms.uDir.value.set(spread / tw, 0);
    this._quad(this.blurMat, dstA);
    this.blurMat.uniforms.tSrc.value = dstA.texture;
    this.blurMat.uniforms.uDir.value.set(0, spread / th);
    this._quad(this.blurMat, dstB);
  }

  render() {
    const r = this.renderer, scene = this.scene, cam = this.camera;
    if (!this.rtScene) return;
    r.autoClear = true;
    cam.layers.set(0); cam.layers.enable(2);
    if (this.planar) this.planar.update(r, scene, cam);

    // main HDR pass (layer 1 = glass sits out until the refraction snapshot exists)
    r.setRenderTarget(this.rtScene);
    r.clear(true, true, true);
    r.render(scene, cam);

    if (this.refraction) {
      this.copyMat.uniforms.tSrc.value = this.rtScene.texture;
      this._quad(this.copyMat, this.rtRefr);
      cam.layers.set(1);
      const bg = scene.background;
      scene.background = null;
      r.autoClear = false;
      r.setRenderTarget(this.rtScene);
      r.render(scene, cam);
      r.autoClear = true;
      scene.background = bg;
    }

    // velocity of movers only (balls, cars); static pixels stay at zero
    cam.layers.set(0);
    this.curVP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    if (this.useVel && this.movers.length) {
      for (const m of this.movers) {
        const s = m.src;
        m.proxy.position.copy(s.position);
        m.proxy.quaternion.copy(s.quaternion);
      }
      this.velScene.updateMatrixWorld(true);
      const pvp = this.prevVPValid ? this.prevVP : this.curVP;
      for (const m of this.movers) {
        if (!m.init) { m.prev.copy(m.proxy.matrixWorld); m.init = true; }
        m.mat.uniforms.uPrevModel.value.copy(m.prev);
        m.mat.uniforms.uPrevVP.value.copy(pvp);
      }
      r.setRenderTarget(this.rtVel);
      r.render(this.velScene, cam);
      for (const m of this.movers) m.prev.copy(m.proxy.matrixWorld);
    }
    this.prevVP.copy(this.curVP);
    this.prevVPValid = true;

    // bloom: bright pass + separable blur at quarter res
    this.brightMat.uniforms.tSrc.value = this.rtScene.texture;
    this.brightMat.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
    this._quad(this.brightMat, this.rtBright);
    this._blur(this.rtBright, this.rtBlurA, this.rtBlurB, this.qw, this.qh, 1.25);

    // DoF: half-res downsample + separable blur
    this.downMat.uniforms.tSrc.value = this.rtScene.texture;
    this.downMat.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
    this._quad(this.downMat, this.rtDofB);
    this.blurMat.uniforms.tSrc.value = this.rtDofB.texture;
    this.blurMat.uniforms.uDir.value.set(1.1 / this.hw, 0);
    this._quad(this.blurMat, this.rtDofA);
    this.blurMat.uniforms.tSrc.value = this.rtDofA.texture;
    this.blurMat.uniforms.uDir.value.set(0, 1.1 / this.hh);
    this._quad(this.blurMat, this.rtDofB);

    // SSAO from scene depth at half res
    const tanV = Math.tan((cam.fov * Math.PI) / 360);
    this.tanHalf.set(tanV * cam.aspect, tanV);
    this.aoMat.uniforms.tDepth.value = this.rtScene.depthTexture;
    this.aoMat.uniforms.uTanHalf.value.copy(this.tanHalf);
    this.aoMat.uniforms.uNear.value = cam.near;
    this.aoMat.uniforms.uFar.value = cam.far;
    this.aoMat.uniforms.uTime.value = this.time;
    this._quad(this.aoMat, this.rtAO);

    // final composite -> LDR target
    const fu = this.finalMat.uniforms;
    fu.tScene.value = this.rtScene.texture;
    fu.tDepth.value = this.rtScene.depthTexture;
    fu.tBloom.value = this.rtBlurB.texture;
    fu.tDof.value = this.rtDofB.texture;
    fu.tAO.value = this.rtAO.texture;
    fu.tVel.value = this.rtVel.texture;
    fu.uHasVel.value = this.useVel && this.movers.length ? 1 : 0;
    fu.uNear.value = cam.near; fu.uFar.value = cam.far;
    fu.uFocus.value = this.focus;
    fu.uDofScale.value = this.dofScale;
    fu.uBloom.value = this.bloom;
    fu.uAO.value = this.aoStrength;
    fu.uExposure.value = this.exposure;
    fu.uVelStr.value = this.velStrength;
    fu.uTime.value = this.time;
    fu.uGrain.value = this.grain;
    fu.uVignette.value = this.vignette;
    fu.uTexel.value.set(1 / this.w, 1 / this.h);
    fu.uSharp.value = this.sharp;
    this._quad(this.finalMat, this.rtFinal);

    // FXAA -> screen
    this.fxaaMat.uniforms.tSrc.value = this.rtFinal.texture;
    this.fxaaMat.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
    this._quad(this.fxaaMat, null);

    cam.layers.set(0); cam.layers.enable(1); cam.layers.enable(2);
  }
}
