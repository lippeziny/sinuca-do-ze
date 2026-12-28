// actors.js — procedural 3D player avatars standing around the table. Three r180.
import * as THREE from './three.module.min.js';

// Fixed spots in the room: local player beside the near rail, opponent behind the far rail.
export const AVATAR_SLOTS = {
  local: { x: 1.95, z: 1.38 },
  other: { x: 0.0, z: -1.12 },
};

function nameTexture(name) {
  if (typeof document === 'undefined' || !name) return null;
  let c = null;
  try { c = document.createElement('canvas'); c.width = 320; c.height = 80; } catch (e) { return null; }
  const x = c.getContext && c.getContext('2d');
  if (!x) return null;
  const txt = String(name).slice(0, 12);
  x.fillStyle = 'rgba(10, 6, 4, 0.72)';
  const r = 26, w = 320, h = 76;
  x.beginPath();
  x.moveTo(r, 2); x.lineTo(w - r, 2); x.arcTo(w - 2, 2, w - 2, r, r);
  x.lineTo(w - 2, h - r); x.arcTo(w - 2, h - 2, w - r, h - 2, r);
  x.lineTo(r, h - 2); x.arcTo(2, h - 2, 2, h - r, r);
  x.lineTo(2, r); x.arcTo(2, 2, r, 2, r);
  x.closePath(); x.fill();
  x.font = '700 38px Arial, Helvetica, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = '#f8eedc';
  x.fillText(txt, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Avatar faces local +Z; ~1.78 m tall.
export function makeAvatar({ name = '', shirt = 0x2d6ea3, pants = 0x262a31, skin = 0xc58b5e, hair = 0x231710 } = {}) {
  const g = new THREE.Group();
  const mShirt = new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.86 });
  const mPants = new THREE.MeshStandardMaterial({ color: pants, roughness: 0.92 });
  const mSkin = new THREE.MeshStandardMaterial({ color: skin, roughness: 0.72 });
  const mHair = new THREE.MeshStandardMaterial({ color: hair, roughness: 0.95 });
  const mShoe = new THREE.MeshStandardMaterial({ color: 0x1a1714, roughness: 0.82 });
  const mEye = new THREE.MeshStandardMaterial({ color: 0x14100c, roughness: 0.4 });
  const add = (geo, mat, x, y, z, cast = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = cast; m.receiveShadow = false;
    g.add(m);
    return m;
  };

  const shoeGeo = new THREE.BoxGeometry(0.115, 0.075, 0.27);
  add(shoeGeo, mShoe, -0.095, 0.038, 0.035);
  add(shoeGeo, mShoe, 0.095, 0.038, 0.035);

  const legGeo = new THREE.CylinderGeometry(0.072, 0.085, 0.84, 10);
  add(legGeo, mPants, -0.095, 0.50, 0);
  add(legGeo, mPants, 0.095, 0.50, 0);
  add(new THREE.BoxGeometry(0.37, 0.18, 0.21), mPants, 0, 0.95, 0);

  const torso = add(new THREE.CapsuleGeometry(0.195, 0.24, 4, 14), mShirt, 0, 1.24, 0);
  torso.scale.set(1.0, 1.0, 0.62);

  for (const sx of [-1, 1]) {
    const arm = add(new THREE.CylinderGeometry(0.052, 0.060, 0.60, 10), mShirt, sx * 0.255, 1.19, 0);
    arm.rotation.z = sx * 0.10;
    add(new THREE.SphereGeometry(0.055, 10, 8), mSkin, sx * 0.292, 0.875, 0.012, false);
  }

  add(new THREE.CylinderGeometry(0.058, 0.062, 0.09, 10), mSkin, 0, 1.51, 0);
  const head = add(new THREE.SphereGeometry(0.125, 18, 14), mSkin, 0, 1.63, 0);
  head.scale.set(0.94, 1.08, 0.98);
  const hairMesh = add(new THREE.SphereGeometry(0.132, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), mHair, 0, 1.66, -0.012, false);
  hairMesh.scale.set(0.96, 1.0, 1.0);

  const eyeGeo = new THREE.SphereGeometry(0.0155, 8, 6);
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(eyeGeo, mEye);
    eye.position.set(sx * 0.043, 1.648, 0.117);
    g.add(eye);
  }

  let label = null;
  const tex = nameTexture(name);
  if (tex) {
    label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    label.position.set(0, 2.02, 0);
    label.scale.set(0.72, 0.18, 1);
    label.renderOrder = 4;
    g.add(label);
  }
  return { group: g, label };
}
