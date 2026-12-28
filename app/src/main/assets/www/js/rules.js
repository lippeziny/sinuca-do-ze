// rules.js — match state, rack, cues and rule sets (practice, points, 8-ball).
import { R, L, W, makeBall, stopBall } from './physics.js';

export const CUES = [
  { id: 'casa', name: 'Taco da Casa', desc: 'Equilibrado, direto do balcão.', maxSpeed: 6.3, spin: 0.85 },
  { id: 'jatoba', name: 'Taco de Jatobá', desc: 'Firme e potente, madeira nobre.', maxSpeed: 7.1, spin: 1.0 },
  { id: 'efeito', name: 'Taco de Efeito', desc: 'Muito efeito, um pouco menos de força.', maxSpeed: 5.9, spin: 1.25 },
];
export function getCue(id) { return CUES.find(c => c.id === id) || CUES[0]; }

export const CPU_NAMES = { facil: 'Zé Novato', medio: 'Beto Botequeiro', dificil: 'Mestre Sinuca' };

export function powerToSpeed(power, cue) {
  const p = Math.max(0.02, Math.min(1, power));
  return cue.maxSpeed * (0.08 + 0.92 * Math.pow(p, 1.15));
}

export function ballGroup(id) {
  if (id === 0 || id === 8) return null;
  return id < 8 ? 'solid' : 'stripe';
}
export function groupLabel(g) { return g === 'solid' ? 'Lisas' : g === 'stripe' ? 'Listradas' : '—'; }

// Standard 8-ball rack, apex on the foot spot, 8 in the middle, back corners one solid one stripe.
const RACK = [1, 9, 2, 10, 8, 3, 4, 14, 5, 12, 13, 7, 15, 11, 6];

export function footSpot() { return { x: L * 0.75, y: W / 2 }; }

export function rackBalls() {
  const balls = [];
  for (let i = 0; i <= 15; i++) balls.push(makeBall(i));
  const foot = footSpot();
  const gap = 0.0004;
  const rowDx = (2 * R + gap) * Math.sqrt(3) / 2;
  let k = 0;
  for (let row = 0; row < 5; row++) {
    const x = foot.x + row * rowDx;
    for (let j = 0; j <= row; j++) {
      const y = foot.y + (j - row / 2) * (2 * R + gap);
      const b = balls[RACK[k++]];
      b.x = x; b.y = y;
    }
  }
  balls[0].x = 0.42;
  balls[0].y = W / 2;
  return balls;
}

export function newMatch(opts) {
  const m = {
    mode: opts.mode,                       // 'practice' | 'points' | 'eightball'
    players: [
      { name: opts.names?.[0] || 'Jogador 1', group: null, cpu: !!opts.cpu?.[0], level: opts.level || null },
      { name: opts.names?.[1] || 'Jogador 2', group: null, cpu: !!opts.cpu?.[1], level: opts.level || null },
    ],
    balls: rackBalls(),
    turn: 0,
    openTable: true,
    breakDone: false,
    ballInHand: true,        // cue ball may be placed before the break
    behindHead: true,        // ...and only behind the head string on the break
    scores: [0, 0],
    shots: 0,
    pocketedCount: 0,
    gameOver: null,
    _pre: null,
  };
  if (m.mode === 'practice') m.players[1].name = '';
  return m;
}

export function freeSpot(m, x0, y0, excludeId) {
  const ok = (x, y) => x > R + 0.006 && x < L - R - 0.006 && y > R + 0.006 && y < W - R - 0.006 &&
    m.balls.every(b => b.id === excludeId || !b.onTable || Math.hypot(b.x - x, b.y - y) >= 2 * R + 0.0015);
  const step = 2 * R + 0.002;
  for (let k = 0; k < 80; k++) {
    const x = x0 + k * step;
    if (x > L - R) break;
    if (ok(x, y0)) return { x, y: y0 };
  }
  for (let k = 1; k < 80; k++) {
    const x = x0 - k * step;
    if (x < R) break;
    if (ok(x, y0)) return { x, y: y0 };
  }
  for (let yy = y0 + step; yy < W - R; yy += step) {
    for (let xx = R + 0.01; xx < L - R; xx += step) if (ok(xx, yy)) return { x: xx, y: yy };
  }
  for (let yy = y0 - step; yy > R; yy -= step) {
    for (let xx = R + 0.01; xx < L - R; xx += step) if (ok(xx, yy)) return { x: xx, y: yy };
  }
  return { x: x0, y: y0 };
}

function respotEight(m, out) {
  const b = m.balls[8];
  const foot = footSpot();
  const spot = freeSpot(m, foot.x, foot.y, 8);
  b.x = spot.x; b.y = spot.y; b.onTable = true;
  stopBall(b);
  if (out) out.events.push('Bola 8 volta para a mesa');
}

// Valid placement for the cue ball while ball-in-hand.
export function cueSpotValid(m, x, y) {
  const margin = R + 0.004;
  if (x < margin || x > L - margin || y < margin || y > W - margin) return false;
  if (!m.breakDone && m.behindHead && x > L / 4 - R) return false;
  for (const b of m.balls) {
    if (b.id === 0 || !b.onTable) continue;
    if (Math.hypot(b.x - x, b.y - y) < 2 * R + 0.002) return false;
  }
  return true;
}

// Scan for a valid default cue spot.
export function defaultCueSpot(m) {
  const tries = [];
  if (!m.breakDone && m.behindHead) {
    for (let x = L / 4 - R - 0.01; x >= R + 0.05; x -= 0.06) {
      for (const y of [W / 2, W / 2 - 0.2, W / 2 + 0.2, W / 2 - 0.4, W / 2 + 0.4]) tries.push([x, y]);
    }
  } else {
    tries.push([0.42, W / 2], [L / 2, W / 2], [L * 0.25, W / 2], [L * 0.6, W / 2]);
    for (let x = 0.2; x < L - 0.2; x += 0.12) for (let y = 0.15; y < W - 0.1; y += 0.12) tries.push([x, y]);
  }
  for (const [x, y] of tries) if (cueSpotValid(m, x, y)) return { x, y };
  return { x: 0.3, y: W / 2 };
}

export function beginShot(m) {
  const p = m.players[m.turn] || m.players[0];
  const g = p.group;
  let ownLeft = 0;
  if (g) for (const b of m.balls) if (b.id !== 0 && b.id !== 8 && b.onTable && ballGroup(b.id) === g) ownLeft++;
  m._pre = { group: g, cleared: g !== null && ownLeft === 0, open: m.openTable, wasBreak: !m.breakDone, turn: m.turn };
  m.shots++;
  m.ballInHand = false;
  m.behindHead = false;
}

function assignGroups(m, shooter, g, out) {
  const other = 1 - shooter;
  m.players[shooter].group = g;
  m.players[other].group = g === 'solid' ? 'stripe' : 'solid';
  m.openTable = false;
  out.events.push(`${m.players[shooter].name}: ${groupLabel(g)}`);
}

// res = { firstHit: id|null, pocketed: [ids in order], railAfterHit: bool }
export function resolveShot(m, res) {
  const out = { foul: false, reasons: [], events: [], winner: null, continueTurn: false, respottedEight: false };
  const shooter = m.turn;
  const other = 1 - shooter;
  const pre = m._pre || { group: null, cleared: false, open: m.openTable, wasBreak: !m.breakDone, turn: shooter };
  m._pre = null;
  const pocketed = res.pocketed.filter(id => id !== 0);
  const cueIn = res.pocketed.includes(0);
  const eightIn = pocketed.includes(8);
  const finish = () => out;

  if (m.mode === 'practice') {
    m.pocketedCount += pocketed.length;
    if (cueIn) { m.ballInHand = true; m.behindHead = false; out.events.push('Branca na caçapa'); }
    if (m.balls.every(b => b.id === 0 || !b.onTable)) {
      m.gameOver = { winner: 0, reason: 'Mesa limpa!' };
      out.winner = 0;
    }
    m.turn = 0;
    return finish();
  }

  if (m.mode === 'points') {
    if (res.firstHit === null) { out.foul = true; out.reasons.push('Não acertou nenhuma bola'); }
    if (cueIn) { out.foul = true; out.reasons.push('Branca na caçapa'); }
    if (!out.foul && pocketed.length > 0) {
      m.scores[shooter] += pocketed.length;
      out.events.push(`+${pocketed.length} ponto${pocketed.length > 1 ? 's' : ''} para ${m.players[shooter].name}`);
    }
    const left = m.balls.some(b => b.id !== 0 && b.onTable);
    if (!left) {
      if (m.scores[0] === m.scores[1]) m.gameOver = { winner: null, reason: 'Empate!' };
      else m.gameOver = { winner: m.scores[0] > m.scores[1] ? 0 : 1, reason: 'Fim das bolas' };
      out.winner = m.gameOver.winner;
    } else {
      m.turn = other;
      if (out.foul) { m.ballInHand = true; m.behindHead = false; }
    }
    return finish();
  }

  // ---- 8-ball ----
  if (pre.wasBreak) {
    m.breakDone = true;
    m.openTable = true;
    if (res.firstHit === null) { out.foul = true; out.reasons.push('Não acertou a mesa'); }
    if (eightIn) { respotEight(m, out); out.respottedEight = true; }
    if (cueIn) { out.foul = true; out.reasons.push('Branca na caçapa'); }
    const others = pocketed.filter(id => id !== 8);
    if (out.foul) {
      m.turn = other;
      m.ballInHand = true; m.behindHead = false;
    } else if (others.length > 0) {
      out.continueTurn = true;
      m.turn = shooter;
    } else {
      m.turn = other;
    }
    return finish();
  }

  if (res.firstHit === null) { out.foul = true; out.reasons.push('Não acertou nenhuma bola'); }
  else if (pre.group === null) {
    if (res.firstHit === 8) { out.foul = true; out.reasons.push('Mesa aberta: não pode começar pela 8'); }
  } else if (pre.cleared) {
    if (res.firstHit !== 8) { out.foul = true; out.reasons.push('Só falta a 8: tem que acertar a preta'); }
  } else if (ballGroup(res.firstHit) !== pre.group) {
    out.foul = true; out.reasons.push('Acertou bola do adversário primeiro');
  }
  if (res.firstHit !== null && pocketed.length === 0 && !res.railAfterHit) {
    out.foul = true; out.reasons.push('Nenhuma bola encostou na tabela');
  }
  if (cueIn) { out.foul = true; out.reasons.push('Branca na caçapa'); }

  if (eightIn) {
    if (!out.foul && pre.group !== null && pre.cleared) {
      m.gameOver = { winner: shooter, reason: 'Bola 8 encaçapada!' };
    } else {
      m.gameOver = { winner: other, reason: out.foul ? 'Bola 8 em falta!' : 'Bola 8 antes da hora!' };
    }
    out.winner = m.gameOver.winner;
    m.turn = out.winner;
    return finish();
  }

  if (out.foul) {
    m.turn = other;
    m.ballInHand = true; m.behindHead = false;
    return finish();
  }

  if (pre.group === null) {
    const solids = pocketed.filter(id => ballGroup(id) === 'solid').length;
    const stripes = pocketed.filter(id => ballGroup(id) === 'stripe').length;
    if (solids > 0 && stripes === 0) { assignGroups(m, shooter, 'solid', out); out.continueTurn = true; m.turn = shooter; }
    else if (stripes > 0 && solids === 0) { assignGroups(m, shooter, 'stripe', out); out.continueTurn = true; m.turn = shooter; }
    else if (solids > 0 && stripes > 0) { out.continueTurn = true; m.turn = shooter; out.events.push('Mesa segue aberta — continue jogando'); }
    else m.turn = other;
  } else {
    const own = pocketed.filter(id => ballGroup(id) === pre.group).length;
    out.continueTurn = own > 0;
    m.turn = own > 0 ? shooter : other;
  }
  return finish();
}

// Balls the current shooter may legally hit first.
export function legalTargets(m) {
  if (m.mode === 'practice' || m.mode === 'points') {
    return m.balls.filter(b => b.id !== 0 && b.onTable).map(b => b.id);
  }
  const g = m.players[m.turn].group;
  if (g === null) return m.balls.filter(b => b.onTable && b.id !== 0 && b.id !== 8).map(b => b.id);
  const own = m.balls.filter(b => b.onTable && ballGroup(b.id) === g).map(b => b.id);
  if (own.length > 0) return own;
  return m.balls[8].onTable ? [8] : [];
}

// Snapshot for LAN sync.
export function serialize(m) {
  return {
    mode: m.mode,
    turn: m.turn,
    openTable: m.openTable,
    breakDone: m.breakDone,
    ballInHand: m.ballInHand,
    behindHead: m.behindHead,
    scores: [m.scores[0], m.scores[1]],
    shots: m.shots,
    pocketedCount: m.pocketedCount,
    gameOver: m.gameOver,
    groups: [m.players[0].group, m.players[1].group],
    balls: m.balls.map(b => [b.x, b.y, b.onTable ? 1 : 0]),
  };
}

export function applySnapshot(m, s) {
  m.turn = s.turn; m.openTable = s.openTable; m.breakDone = s.breakDone;
  m.ballInHand = s.ballInHand; m.behindHead = s.behindHead;
  m.scores = [s.scores[0], s.scores[1]];
  m.shots = s.shots; m.pocketedCount = s.pocketedCount;
  m.gameOver = s.gameOver || null;
  m.players[0].group = s.groups[0]; m.players[1].group = s.groups[1];
  for (let i = 0; i < m.balls.length; i++) {
    const b = m.balls[i], a = s.balls[i];
    b.x = a[0]; b.y = a[1]; b.onTable = !!a[2];
    stopBall(b);
  }
  m._pre = null;
}
