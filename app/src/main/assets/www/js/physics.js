// physics.js — deterministic billiards physics. SI units, table plane (x, y), z up.
// Real numbers: 9-ft table 2.54 x 1.27 m, 57.15 mm ball, rolling/sliding cloth friction, spin (English), throw.

export const R = 0.028575;            // ball radius (m)
export const L = 2.54;                // playing surface length (m)
export const W = 1.27;                // playing surface width (m)
export const G = 9.81;
export const DT = 1 / 480;            // fixed timestep (s) — small enough that a 7 m/s ball moves < R/2 per step

// cloth friction (measured values for pool cloth)
export const MU_SLIDE = 0.19;         // sliding friction ball/cloth
export const MU_ROLL = 0.016;         // rolling resistance
export const MU_SPIN = 0.022;         // vertical-axis spin decay
// ball/cushion & ball/ball
export const E_CUSHION = 0.78;
export const MU_CUSHION = 0.20;
export const E_BALL = 0.95;
export const MU_BALL = 0.06;

export const POCKETS = [
  { x: 0, y: 0, corner: true },
  { x: L / 2, y: 0, corner: false },
  { x: L, y: 0, corner: true },
  { x: L, y: W, corner: true },
  { x: L / 2, y: W, corner: false },
  { x: 0, y: W, corner: true },
];
export const POCKET_CAPTURE = 0.0625; // corner: ball center this close to the corner falls
export const SIDE_CAPTURE = 0.066;    // side pocket

const CUT_CORNER = 0.080;             // rail opening at corner pockets
const CUT_SIDE = 0.0635;              // rail opening each side of a side pocket

export const CUSHIONS = [];
function seg(ax, ay, bx, by, nx, ny) { CUSHIONS.push({ ax, ay, bx, by, nx, ny }); }
seg(CUT_CORNER, 0, L / 2 - CUT_SIDE, 0, 0, 1);
seg(L / 2 + CUT_SIDE, 0, L - CUT_CORNER, 0, 0, 1);
seg(CUT_CORNER, W, L / 2 - CUT_SIDE, W, 0, -1);
seg(L / 2 + CUT_SIDE, W, L - CUT_CORNER, W, 0, -1);
seg(0, CUT_CORNER, 0, W - CUT_CORNER, 1, 0);
seg(L, CUT_CORNER, L, W - CUT_CORNER, -1, 0);

export function makeBall(id) {
  return { id, x: 0, y: 0, vx: 0, vy: 0, wx: 0, wy: 0, wz: 0, onTable: true };
}

export function stopBall(b) {
  b.vx = 0; b.vy = 0; b.wx = 0; b.wy = 0; b.wz = 0;
}

export function newEvents() {
  return { firstHit: null, pocketed: [], anyRail: false, railAfterHit: false, sounds: [] };
}

// Cue strike. dir = unit-ish 2D vector, speed m/s, spinX side (left +) / spinY top (+) in [-1, 1] of max tip offset.
export function applyShot(b, dirX, dirY, speed, spinX = 0, spinY = 0) {
  const len = Math.hypot(dirX, dirY) || 1;
  const dx = dirX / len, dy = dirY / len;
  let sx = spinX, sy = spinY;
  const sm = Math.hypot(sx, sy);
  if (sm > 1) { sx /= sm; sy /= sm; }
  stopBall(b);
  b.vx = dx * speed;
  b.vy = dy * speed;
  // tip offset on the ball face (max half a radius before a miscue)
  const ox = sx * 0.5 * R;   // along ẑ×d (left of the shot line)
  const oy = sy * 0.5 * R;   // up
  const k = (5 * speed) / (2 * R * R);
  // ω = k [ oy (ẑ×d) − ox ẑ ],  ẑ×d = (−dy, dx, 0)
  b.wx = k * oy * -dy;
  b.wy = k * oy * dx;
  b.wz = -k * ox;
}

function cloth(b, dt) {
  const slipX = b.vx - R * b.wy;   // contact-point slip velocity
  const slipY = b.vy + R * b.wx;
  const slip = Math.hypot(slipX, slipY);
  const v = Math.hypot(b.vx, b.vy);
  // one step of sliding friction changes the slip by 3.5 * mu_s * g * dt; below that the ball rolls
  const slipStep = 3.5 * MU_SLIDE * G * dt;
  if (slip > slipStep) {
    // sliding: friction opposes slip and spins the ball toward natural roll
    const fx = -slipX / slip, fy = -slipY / slip;
    const dv = MU_SLIDE * G * dt;
    b.vx += fx * dv; b.vy += fy * dv;
    const dw = (5 * MU_SLIDE * G * dt) / (2 * R);
    b.wx += fy * dw;
    b.wy += -fx * dw;
  } else {
    // rolling with no slip
    if (v > 0) {
      const dec = MU_ROLL * G * dt;
      const nv = Math.max(0, v - dec);
      const s = nv / v;
      b.vx *= s; b.vy *= s;
    }
    b.wx = -b.vy / R;
    b.wy = b.vx / R;
    if (Math.hypot(b.vx, b.vy) < 0.008) { b.vx = 0; b.vy = 0; b.wx = 0; b.wy = 0; }
  }
  if (b.wz !== 0) {
    const dwz = (5 * MU_SPIN * G * dt) / (2 * R);
    if (Math.abs(b.wz) <= dwz) b.wz = 0;
    else b.wz -= Math.sign(b.wz) * dwz;
  }
}

function collideBalls(a, b, ev) {
  let dx = b.x - a.x, dy = b.y - a.y;
  const d2 = dx * dx + dy * dy;
  const D2 = 4 * R * R;
  if (d2 >= D2) return;
  let d = Math.sqrt(d2), nx, ny;
  if (d < 1e-9) { nx = 1; ny = 0; d = 0; } else { nx = dx / d; ny = dy / d; }
  const pen = 2 * R - d;
  a.x -= nx * pen * 0.5; a.y -= ny * pen * 0.5;
  b.x += nx * pen * 0.5; b.y += ny * pen * 0.5;
  const rvx = a.vx - b.vx, rvy = a.vy - b.vy;
  const vn = rvx * nx + rvy * ny;
  if (vn <= 0) return;
  const jn = ((1 + E_BALL) * 0.5) * vn;
  a.vx -= jn * nx; a.vy -= jn * ny;
  b.vx += jn * nx; b.vy += jn * ny;
  // tangential friction: throw and spin transfer
  const tx = -ny, ty = nx;
  const slip = rvx * tx + rvy * ty + R * (a.wz + b.wz);
  let jt = -slip / 7;
  const jtMax = MU_BALL * jn;
  if (jt > jtMax) jt = jtMax; else if (jt < -jtMax) jt = -jtMax;
  a.vx += jt * tx; a.vy += jt * ty;
  b.vx -= jt * tx; b.vy -= jt * ty;
  const k5 = (5 * jt) / (2 * R);
  a.wz += k5; b.wz += k5;
  if (ev) {
    if (ev.firstHit === null) {
      if (a.id === 0) ev.firstHit = b.id;
      else if (b.id === 0) ev.firstHit = a.id;
    }
    ev.sounds.push({ type: 'ball', power: vn + 0.05 });
  }
}

function collideCushion(b, s, ev) {
  const ex = s.bx - s.ax, ey = s.by - s.ay;
  const el2 = ex * ex + ey * ey;
  let t = ((b.x - s.ax) * ex + (b.y - s.ay) * ey) / el2;
  if (t < 0) t = 0; else if (t > 1) t = 1;
  const qx = s.ax + ex * t, qy = s.ay + ey * t;
  let dx = b.x - qx, dy = b.y - qy;
  let dist = Math.hypot(dx, dy);
  if (dist >= R) return;
  let nx, ny;
  if (dist < 1e-9) { nx = s.nx; ny = s.ny; } else { nx = dx / dist; ny = dy / dist; }
  b.x = qx + nx * R;
  b.y = qy + ny * R;
  const vn = b.vx * nx + b.vy * ny;
  if (vn >= 0) return;
  const tx = -ny, ty = nx;                 // t = ẑ × n
  const vt = b.vx * tx + b.vy * ty;
  const slip = vt - R * b.wz;              // side spin drags on the cushion
  const jn = (1 + E_CUSHION) * -vn;
  let jt = -(2 / 7) * slip;
  const jtMax = MU_CUSHION * jn;
  if (jt > jtMax) jt = jtMax; else if (jt < -jtMax) jt = -jtMax;
  b.vx += jn * nx + jt * tx;
  b.vy += jn * ny + jt * ty;
  b.wz += -(5 * jt) / (2 * R);
  if (ev) {
    ev.anyRail = true;
    if (ev.firstHit !== null) ev.railAfterHit = true;
    ev.sounds.push({ type: 'rail', power: -vn + 0.04 });
  }
}

export function step(balls, dt, ev) {
  const n = balls.length;
  for (let i = 0; i < n; i++) {
    const b = balls[i];
    if (!b.onTable) continue;
    if (b.vx !== 0 || b.vy !== 0 || b.wx !== 0 || b.wy !== 0 || b.wz !== 0) {
      cloth(b, dt);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
  }
  for (let i = 0; i < n; i++) {
    const a = balls[i];
    if (!a.onTable) continue;
    for (let j = i + 1; j < n; j++) {
      const b = balls[j];
      if (!b.onTable) continue;
      collideBalls(a, b, ev);
    }
  }
  for (let i = 0; i < n; i++) {
    const b = balls[i];
    if (!b.onTable) continue;
    for (let p = 0; p < POCKETS.length; p++) {
      const pk = POCKETS[p];
      const dx = b.x - pk.x, dy = b.y - pk.y;
      const cr = pk.corner ? POCKET_CAPTURE : SIDE_CAPTURE;
      if (dx * dx + dy * dy < cr * cr) {
        b.onTable = false;
        stopBall(b);
        ev.pocketed.push(b.id);
        ev.sounds.push({ type: 'pocket', power: 0.5, pocket: p });
        break;
      }
    }
    if (!b.onTable) continue;
    for (let s = 0; s < CUSHIONS.length; s++) collideCushion(b, CUSHIONS[s], ev);
  }
}

export function anyMoving(balls) {
  for (const b of balls) {
    if (b.onTable && (b.vx !== 0 || b.vy !== 0)) return true;
  }
  return false;
}

// Geometric aim prediction (first contact only). Returns line data in physics coords.
export function predictRay(balls, cueIdx, dirX, dirY) {
  const c = balls[cueIdx];
  let bestT = Infinity, hitBall = null;
  for (const b of balls) {
    if (!b.onTable || b.id === cueIdx) continue;
    const ex = b.x - c.x, ey = b.y - c.y;
    const proj = ex * dirX + ey * dirY;
    if (proj <= 0) continue;
    const perp2 = ex * ex + ey * ey - proj * proj;
    const rr = 4 * R * R;
    if (perp2 > rr) continue;
    const t = proj - Math.sqrt(rr - perp2);
    if (t < 0) continue;
    if (t < bestT) { bestT = t; hitBall = b; }
  }
  // rails (ignores pocket gaps — prediction only)
  let tWall = Infinity, wnx = 0, wny = 0;
  if (dirX > 1e-9) { const t = (L - R - c.x) / dirX; if (t < tWall) { tWall = t; wnx = -1; wny = 0; } }
  if (dirX < -1e-9) { const t = (R - c.x) / dirX; if (t < tWall) { tWall = t; wnx = 1; wny = 0; } }
  if (dirY > 1e-9) { const t = (W - R - c.y) / dirY; if (t < tWall) { tWall = t; wnx = 0; wny = -1; } }
  if (dirY < -1e-9) { const t = (R - c.y) / dirY; if (t < tWall) { tWall = t; wnx = 0; wny = 1; } }
  if (hitBall && bestT < tWall) {
    const gx = c.x + dirX * bestT, gy = c.y + dirY * bestT;
    let nx = hitBall.x - gx, ny = hitBall.y - gy;
    const nl = Math.hypot(nx, ny) || 1;
    nx /= nl; ny /= nl;
    const dot = dirX * nx + dirY * ny;
    let ox = dirX - nx * dot, oy = dirY - ny * dot;
    const ol = Math.hypot(ox, oy);
    return {
      type: 'ball', t: bestT, gx, gy, nx, ny, hitId: hitBall.id,
      objectDir: { x: nx, y: ny },
      cueDir: ol > 0.02 ? { x: ox / ol, y: oy / ol } : null,
    };
  }
  const d = dirX * wnx + dirY * wny;
  return {
    type: 'rail', t: tWall, gx: c.x + dirX * tWall, gy: c.y + dirY * tWall, nx: wnx, ny: wny,
    objectDir: null,
    cueDir: { x: dirX - 2 * d * wnx, y: dirY - 2 * d * wny },
  };
}
