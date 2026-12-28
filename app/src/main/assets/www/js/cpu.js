// cpu.js — bar-bot opponent: searches pots, picks a shot, adds human error by difficulty.
import { R, L, W, POCKETS, POCKET_CAPTURE, SIDE_CAPTURE } from './physics.js';
import { legalTargets, cueSpotValid, powerToSpeed } from './rules.js';

const LEVELS = {
  facil: { aimErr: 0.024, powErr: 0.16, worse: 0.55, think: 1200 },
  medio: { aimErr: 0.011, powErr: 0.08, worse: 0.20, think: 1000 },
  dificil: { aimErr: 0.0035, powErr: 0.03, worse: 0.0, think: 800 },
};
export function cpuParams(level) { return LEVELS[level] || LEVELS.medio; }

function gauss() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function segDist(px, py, ax, ay, bx, by) {
  const ex = bx - ax, ey = by - ay;
  const l2 = ex * ex + ey * ey || 1e-12;
  let t = ((px - ax) * ex + (py - ay) * ey) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + ex * t), py - (ay + ey * t));
}

// Find the best pot from the current cue ball position. Returns null when nothing is on.
function findPots(m, cueX, cueY, opts = {}) {
  const balls = m.balls;
  const targets = new Set(legalTargets(m));
  const cands = [];
  for (const b of balls) {
    if (!targets.has(b.id) || !b.onTable) continue;
    for (const pk of POCKETS) {
      let ux = pk.x - b.x, uy = pk.y - b.y;
      const d2 = Math.hypot(ux, uy);
      if (d2 < 0.05) continue;
      ux /= d2; uy /= d2;
      const gx = b.x - ux * 2 * R, gy = b.y - uy * 2 * R;
      if (gx < R + 0.004 || gx > L - R - 0.004 || gy < R + 0.004 || gy > W - R - 0.004) continue;
      let ax = gx - cueX, ay = gy - cueY;
      const d1 = Math.hypot(ax, ay);
      if (d1 < 2 * R) continue;
      ax /= d1; ay /= d1;
      const cut = ax * ux + ay * uy;
      if (cut < 0.30) continue;
      // cue path clear (cue ball center travels to g)
      let blocked = false;
      for (const o of balls) {
        if (!o.onTable || o.id === 0 || o.id === b.id) continue;
        if (segDist(o.x, o.y, cueX, cueY, gx, gy) < 2 * R * 0.98) { blocked = true; break; }
        if (Math.hypot(o.x - gx, o.y - gy) < 2 * R * 0.98) { blocked = true; break; }
      }
      if (blocked) continue;
      // object ball path clear to the pocket
      for (const o of balls) {
        if (!o.onTable || o.id === b.id || o.id === 0) continue;
        if (segDist(o.x, o.y, b.x, b.y, pk.x, pk.y) < 2 * R * 0.96) { blocked = true; break; }
      }
      if (blocked) continue;
      const score = Math.pow(cut, 1.6) * 1.25 / (0.55 + 0.5 * d1 + 0.55 * d2);
      // needed cue speed (calibrated against the physics engine)
      const vObj = 0.5 + 0.62 * Math.sqrt(d2);
      const vContact = vObj / Math.max(0.32, cut);
      const v0 = Math.sqrt(vContact * vContact + 0.36 * d1) * 1.08;
      cands.push({ id: b.id, gx, gy, ax, ay, ux, uy, cut, d1, d2, v0, score });
    }
  }
  cands.sort((a, b) => b.score - a.score);
  return cands;
}

export function planShot(m, cue, level, rand = Math.random) {
  const P = cpuParams(level);
  const cueBall = m.balls[0];
  const cueX = cueBall.x, cueY = cueBall.y;

  if (m.mode !== 'practice' && !m.breakDone) {
    const apex = m.balls[1];
    let dx = apex.x - cueX, dy = apex.y - cueY;
    const l = Math.hypot(dx, dy) || 1;
    dx /= l; dy /= l;
    const a = (rand() - 0.5) * 0.02;
    const cs = Math.cos(a), sn = Math.sin(a);
    return {
      dirX: dx * cs - dy * sn, dirY: dx * sn + dy * cs,
      power: 0.88 + rand() * 0.1, spinX: 0, spinY: 0,
    };
  }

  const cands = findPots(m, cueX, cueY);
  if (cands.length > 0) {
    let pick = cands[0];
    if (rand() < P.worse && cands.length > 1) {
      const top = cands.slice(0, Math.min(4, cands.length));
      pick = top[1 + Math.floor(rand() * (top.length - 1))];
    }
    // human aiming error grows with distance
    const ang = gauss() * P.aimErr * (0.7 + 0.45 * pick.d1);
    const cs = Math.cos(ang), sn = Math.sin(ang);
    const dirX = pick.ax * cs - pick.ay * sn;
    const dirY = pick.ax * sn + pick.ay * cs;
    const v0 = pick.v0 * (1 + gauss() * P.powErr);
    let power = solvePower(v0, cue);
    // safety margin for weak bots: stronger shots on medium/hard
    power = Math.max(0.12, Math.min(0.95, power));
    return { dirX, dirY, power, spinX: 0, spinY: 0, pot: pick.id };
  }

  // No pot: safety — hit a legal ball softly, preferring a clear path
  const targets = legalTargets(m);
  let best = null, bestScore = -Infinity;
  for (const id of targets) {
    const b = m.balls[id];
    const dx = b.x - cueX, dy = b.y - cueY;
    const d = Math.hypot(dx, dy) || 1;
    let blocked = false;
    for (const o of m.balls) {
      if (!o.onTable || o.id === 0 || o.id === id) continue;
      if (segDist(o.x, o.y, cueX, cueY, b.x, b.y) < 2 * R * 0.98) { blocked = true; break; }
    }
    const score = (blocked ? -10 : 0) - d;
    if (score > bestScore) { bestScore = score; best = { b, d }; }
  }
  if (best) {
    let dx = best.b.x - cueX, dy = best.b.y - cueY;
    const l = Math.hypot(dx, dy) || 1;
    dx /= l; dy /= l;
    const a = gauss() * P.aimErr * 0.8;
    const cs = Math.cos(a), sn = Math.sin(a);
    const v0 = Math.sqrt(0.9 + 0.42 * best.d);
    const power = Math.max(0.18, Math.min(0.8, solvePower(v0, cue) * (1 + gauss() * P.powErr * 0.6)));
    return { dirX: dx * cs - dy * sn, dirY: dx * sn + dy * cs, power, spinX: 0, spinY: 0 };
  }
  return { dirX: 1, dirY: 0, power: 0.3, spinX: 0, spinY: 0 };
}

function solvePower(v0, cue) {
  // invert powerToSpeed
  const f = (power) => powerToSpeed(power, cue);
  let lo = 0.02, hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < v0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

// Choose the cue-ball spot for ball-in-hand (or the break).
export function planPlacement(m, cue, level) {
  const P = cpuParams(level);
  if (m.mode !== 'practice' && !m.breakDone) {
    // break: try a few kitchen spots, default near the line on the side
    return { x: 0.5, y: W / 2 + (Math.random() - 0.5) * 0.25 };
  }
  let best = { x: 0.42, y: W / 2, score: -Infinity };
  const xs = [];
  for (let x = 0.22; x <= L - 0.22; x += 0.24) xs.push(x);
  const ys = [];
  for (let y = 0.16; y <= W - 0.16; y += 0.19) ys.push(y);
  for (const x of xs) {
    for (const y of ys) {
      if (!cueSpotValid(m, x, y)) continue;
      const cands = findPots(m, x, y);
      const score = cands.length ? cands[0].score : 0;
      if (score > best.score) best = { x, y, score };
    }
  }
  if (best.score <= 0) {
    // no pot from anywhere: any valid spot close to the middle
    for (const x of xs) for (const y of ys) if (cueSpotValid(m, x, y)) return { x, y };
  }
  // weaker bots pick a slightly imperfect spot
  if (best.score > 0 && Math.random() < P.worse * 0.5) {
    const alt = { x: best.x + (Math.random() - 0.5) * 0.35, y: best.y + (Math.random() - 0.5) * 0.3 };
    if (cueSpotValid(m, alt.x, alt.y)) return alt;
  }
  return { x: best.x, y: best.y };
}
