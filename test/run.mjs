// Headless checks for physics, rules and the CPU.  Run: node test/run.mjs
import * as P from '../app/src/main/assets/www/js/physics.js';
import * as Ru from '../app/src/main/assets/www/js/rules.js';
import * as C from '../app/src/main/assets/www/js/cpu.js';

let pass = 0, fail = 0;
const fails = [];
function ok(cond, msg) {
  if (cond) pass++; else { fail++; fails.push(msg); console.log('FAIL:', msg); }
}
function near(a, b, tol, msg) { ok(Math.abs(a - b) <= tol, `${msg} (got ${a.toFixed(4)}, want ${b.toFixed(4)} ±${tol})`); }

// Simulate until rest or timeout. Returns events + time.
function run(balls, maxT = 30) {
  const ev = P.newEvents();
  let t = 0;
  while (t < maxT) {
    P.step(balls, P.DT, ev);
    t += P.DT;
    if (!P.anyMoving(balls)) break;
  }
  return { ev, t };
}

// ---------- 1. straight full-ball hit: cue stops, object takes the speed ----------
{
  const balls = [P.makeBall(0), P.makeBall(1)];
  balls[0].x = 1.0; balls[0].y = 0.6;
  balls[1].x = 1.3; balls[1].y = 0.6;
  P.applyShot(balls[0], 1, 0, 2.0, 0, 0);
  // capture right after impact
  const ev = P.newEvents();
  let hit = false;
  for (let i = 0; i < 400 && !hit; i++) {
    P.step(balls, P.DT, ev);
    if (ev.firstHit === 1) hit = true;
  }
  ok(hit, 'straight: firstHit recorded');
  // cue slides 0.24 m before contact: v = sqrt(2^2 - 2*MU_SLIDE*g*0.243)
  const vHit = Math.sqrt(2.0 * 2.0 - 2 * P.MU_SLIDE * P.G * (0.3 - 2 * P.R));
  near(balls[1].vx, vHit * 0.975, 0.06, 'straight: object takes ~0.975 of arrival speed');
  near(balls[0].vx / Math.max(balls[1].vx, 1e-6), 0.025, 0.05, 'straight: cue nearly stops (stun)');
  const { t } = run(balls);
  ok(t < 20, 'straight: sim ends (' + t.toFixed(2) + 's)');
  ok(balls[1].x > 1.6 && balls[1].x < P.L, 'straight: object rolled forward');
}

// ---------- 2. cut shot: object goes along line of centers, cue deflects ~90° ----------
{
  const balls = [P.makeBall(0), P.makeBall(1)];
  balls[0].x = 1.0; balls[0].y = 0.5;
  balls[1].x = 1.3; balls[1].y = 0.5 + P.R; // half-ball hit (cut 30°)
  P.applyShot(balls[0], 1, 0, 2.0, 0, 0);
  const ev = P.newEvents();
  let hit = false;
  for (let i = 0; i < 400 && !hit; i++) {
    P.step(balls, P.DT, ev);
    if (ev.firstHit === 1) hit = true;
  }
  ok(hit, 'cut: firstHit');
  const v0 = Math.hypot(balls[0].vx, balls[0].vy), v1 = Math.hypot(balls[1].vx, balls[1].vy);
  const dot = (balls[0].vx * balls[1].vx + balls[0].vy * balls[1].vy) / (v0 * v1);
  ok(Math.abs(dot) < 0.18, 'cut: cue and object leave ~90° apart (cos=' + dot.toFixed(3) + ')');
  ok(balls[1].vy > 0.5, 'cut: object pushed along line of centers (+y)');
}

// ---------- 3. backspin & topspin ----------
{
  const mk = (spin) => {
    const balls = [P.makeBall(0), P.makeBall(1)];
    balls[0].x = 1.0; balls[0].y = 0.6;
    balls[1].x = 1.4; balls[1].y = 0.6;
    P.applyShot(balls[0], 1, 0, 2.2, 0, spin);
    const ev = P.newEvents();
    let minVx = 9, maxVx = -9, afterHit = false;
    for (let i = 0; i < 2000; i++) {
      P.step(balls, P.DT, ev);
      if (ev.firstHit === 1) afterHit = true;
      if (afterHit && !ev.anyRail) { minVx = Math.min(minVx, balls[0].vx); maxVx = Math.max(maxVx, balls[0].vx); }
      if (!P.anyMoving(balls)) break;
    }
    return { minVx, maxVx, afterHit, x0: balls[0].x };
  };
  const draw = mk(-1), follow = mk(1), stun = mk(0);
  ok(draw.minVx < -0.3, 'draw: cue comes back (min vx ' + draw.minVx.toFixed(2) + ')');
  ok(follow.maxVx > 0.3 && follow.minVx > 0, 'follow: cue keeps going forward (max vx ' + follow.maxVx.toFixed(2) + ')');
  ok(Math.abs(stun.minVx) < 0.4, 'stun: cue stays near impact (' + stun.minVx.toFixed(2) + ')');
}

// ---------- 4. cushion bounce & angle ----------
{
  const balls = [P.makeBall(0)];
  balls[0].x = 0.7; balls[0].y = 0.35;
  P.applyShot(balls[0], Math.SQRT1_2, Math.SQRT1_2, 3.0, 0, 0);
  const ev = P.newEvents();
  let bounced = false, vAfter = 0;
  for (let i = 0; i < 4000 && !bounced; i++) {
    P.step(balls, P.DT, ev);
    if (ev.anyRail) { bounced = true; vAfter = Math.hypot(balls[0].vx, balls[0].vy); }
  }
  ok(bounced, 'rail: bounce happened');
  // hitting a horizontal rail should flip vy, keep vx ~ (1 - mu*(1+e)) factor
  ok(balls[0].vy < 0, 'rail: normal velocity flipped');
  ok(vAfter < 3.0 && vAfter > 1.5, 'rail: speed reduced by restitution (' + vAfter.toFixed(2) + ')');
  const { t } = run(balls);
  ok(balls[0].onTable && t < 25, 'rail: ball stays and stops');
}

// ---------- 5. side spin changes cushion rebound ----------
{
  const runCush = (spin) => {
    const balls = [P.makeBall(0)];
    balls[0].x = 0.9; balls[0].y = 0.4;
    P.applyShot(balls[0], 0, 1, 2.5, spin, 0); // up toward the y=W rail, away from pockets
    const ev = P.newEvents();
    for (let i = 0; i < 2000; i++) {
      P.step(balls, P.DT, ev);
      if (ev.anyRail) return balls[0].vx;
    }
    return 0;
  };
  const vL = runCush(0.9), vR = runCush(-0.9);
  ok(Math.abs(vL) > 0.05 && Math.abs(vR) > 0.05, 'english: side spin deflects off the rail');
  ok(Math.sign(vL) !== Math.sign(vR), 'english: left/right spin deflect opposite ways');
}

// ---------- 6. pockets ----------
{
  const balls = [P.makeBall(0), P.makeBall(9)];
  balls[0].x = 1.27; balls[0].y = 0.6;
  balls[1].x = 1.27; balls[1].y = 0.25;
  P.applyShot(balls[0], 0, -1, 1.6, 0, 0);
  const { ev } = run(balls);
  ok(ev.pocketed.includes(9), 'pocket: side pocket swallows the ball');
  ok(balls[1].onTable === false, 'pocket: ball removed from table');
  const balls2 = [P.makeBall(0)];
  balls2[0].x = 2.0; balls2[0].y = 0.6;
  P.applyShot(balls2[0], 0.54, -0.6, 1.5, 0, 0);
  const r2 = run(balls2);
  ok(r2.ev.pocketed.includes(0), 'pocket: corner pocket works');
}

// ---------- 7. determinism ----------
{
  const mk = () => {
    const m = Ru.newMatch({ mode: 'eightball' });
    Ru.beginShot(m);
    P.applyShot(m.balls[0], 1, 0.01, 7.1, 0.2, 0.1);
    run(m.balls);
    return m.balls.map(b => [b.x, b.y, b.vx, b.vy, b.wx, b.wy, b.wz, b.onTable]);
  };
  const a = JSON.stringify(mk()), b = JSON.stringify(mk());
  ok(a === b, 'determinism: identical shot → identical state');
}

// ---------- 8. break shot: everything sane ----------
{
  const m = Ru.newMatch({ mode: 'eightball', names: ['A', 'B'] });
  Ru.beginShot(m);
  P.applyShot(m.balls[0], 1, 0.0, Ru.powerToSpeed(1, Ru.getCue('jatoba')), 0, 0);
  const t0 = Date.now();
  const { ev, t } = run(m.balls);
  const dt = Date.now() - t0;
  ok(ev.firstHit !== null, 'break: cue hit the rack');
  ok(t < 25, 'break: settles (' + t.toFixed(1) + 's, ' + dt + 'ms cpu)');
  let onTable = 0, bad = 0;
  for (const b of m.balls) {
    if (b.onTable) {
      onTable++;
      if (!(b.x > -0.01 && b.x < P.L + 0.01 && b.y > -0.01 && b.y < P.W + 0.01)) bad++;
      if (!Number.isFinite(b.x) || !Number.isFinite(b.y)) bad++;
    }
  }
  ok(bad === 0, 'break: all balls on table are in bounds and finite');
  console.log(`  break info: pocketed=[${ev.pocketed.join(',')}] onTable=${onTable} time=${t.toFixed(2)}s cpu=${dt}ms`);
  const out = Ru.resolveShot(m, { firstHit: ev.firstHit, pocketed: ev.pocketed, railAfterHit: ev.railAfterHit });
  ok(m.breakDone, 'break: breakDone set');
  ok(!out.foul || ev.pocketed.includes(0) || ev.firstHit === null, 'break: foul only when cue scratched or no hit');
  console.log('  break resolve:', JSON.stringify(out), 'turn', m.turn);
}

// ---------- 9. rules: 8-ball scenarios ----------
{
  const shot = (m, res) => { Ru.beginShot(m); return Ru.resolveShot(m, res); };
  const m = Ru.newMatch({ mode: 'eightball', names: ['A', 'B'] });
  // break: no pocket -> turn passes, open table
  let o = Ru.resolveShot(m, { firstHit: 1, pocketed: [], railAfterHit: true });
  ok(m.breakDone && m.turn === 1 && !o.foul && m.openTable, 'rules: dry break passes turn, table open');
  // player B: open table, first hit 8 -> foul, ball in hand for A
  o = shot(m, { firstHit: 8, pocketed: [], railAfterHit: true });
  ok(o.foul && m.turn === 0 && m.ballInHand, 'rules: hitting 8 first on open table is a foul');
  // A: pocket a solid legally -> solids assigned, continues
  o = shot(m, { firstHit: 2, pocketed: [2], railAfterHit: false });
  ok(!o.foul && m.players[0].group === 'solid' && m.players[1].group === 'stripe' && m.turn === 0 && !m.openTable, 'rules: group assigned, shooter continues');
  // A: hits stripe first -> foul
  o = shot(m, { firstHit: 9, pocketed: [], railAfterHit: true });
  ok(o.foul && m.turn === 1 && m.ballInHand, 'rules: wrong group first is a foul');
  // B: no rail, no pocket -> foul
  o = shot(m, { firstHit: 9, pocketed: [], railAfterHit: false });
  ok(o.foul && m.turn === 0 && m.ballInHand, 'rules: no rail after contact is a foul');
  // A pockets own ball and cue -> foul, pocketed ball stays down
  m.balls[3].onTable = false; // pretend 3 was pocketed this shot
  o = shot(m, { firstHit: 3, pocketed: [3, 0], railAfterHit: false });
  ok(o.foul && m.turn === 1 && m.ballInHand, 'rules: scratch is a foul');
  // B pockets 8 early -> loses
  m.balls[8].onTable = false;
  o = shot(m, { firstHit: 9, pocketed: [8], railAfterHit: false });
  ok(m.gameOver && m.gameOver.winner === 0, 'rules: 8 pocketed early loses');
  ok(o.winner === 0, 'rules: winner reported');
}
{
  // legal 8 after clearing the group
  const m = Ru.newMatch({ mode: 'eightball', names: ['A', 'B'] });
  Ru.resolveShot(m, { firstHit: 1, pocketed: [], railAfterHit: true }); // dry break -> B
  Ru.beginShot(m);
  Ru.resolveShot(m, { firstHit: 9, pocketed: [9], railAfterHit: false }); // B = stripes, continues
  for (let id = 9; id <= 15; id++) m.balls[id].onTable = false;
  Ru.beginShot(m);
  const o = Ru.resolveShot(m, { firstHit: 8, pocketed: [8], railAfterHit: false });
  ok(m.gameOver && m.gameOver.winner === 1 && !o.foul, 'rules: legal 8 after clearing group wins');
  // 8 in the same shot as scratch -> loss
  const m2 = Ru.newMatch({ mode: 'eightball', names: ['A', 'B'] });
  Ru.resolveShot(m2, { firstHit: 1, pocketed: [], railAfterHit: true });
  Ru.beginShot(m2);
  Ru.resolveShot(m2, { firstHit: 9, pocketed: [9], railAfterHit: false });
  for (let id = 9; id <= 15; id++) m2.balls[id].onTable = false;
  Ru.beginShot(m2);
  const o2 = Ru.resolveShot(m2, { firstHit: 8, pocketed: [8, 0], railAfterHit: false });
  ok(m2.gameOver && m2.gameOver.winner === 0 && o2.foul, 'rules: 8 + scratch loses');
}
{
  // break with 8 pocketed -> respot
  const m = Ru.newMatch({ mode: 'eightball', names: ['A', 'B'] });
  m.balls[8].onTable = false;
  const o = Ru.resolveShot(m, { firstHit: 1, pocketed: [8], railAfterHit: true });
  ok(m.balls[8].onTable && !m.gameOver && o.respottedEight, 'rules: 8 on break is respotted');
  ok(!m.balls.some(b => b.onTable && b.id !== 8 && Math.hypot(b.x - m.balls[8].x, b.y - m.balls[8].y) < 2 * P.R), 'rules: respotted 8 does not overlap');
}
{
  // points mode
  const m = Ru.newMatch({ mode: 'points', names: ['A', 'B'] });
  Ru.beginShot(m);
  m.balls[3].onTable = false; m.balls[4].onTable = false;
  let o = Ru.resolveShot(m, { firstHit: 3, pocketed: [3, 4], railAfterHit: false });
  ok(m.scores[0] === 2 && m.turn === 1 && !o.foul, 'points: 2 balls = 2 points, turn passes');
  Ru.beginShot(m);
  o = Ru.resolveShot(m, { firstHit: null, pocketed: [], railAfterHit: false });
  ok(o.foul && m.turn === 0 && m.ballInHand, 'points: whiff is a foul with ball in hand');
  // finish
  for (const b of m.balls) if (b.id !== 0) b.onTable = false;
  Ru.beginShot(m);
  o = Ru.resolveShot(m, { firstHit: 5, pocketed: [], railAfterHit: true });
  ok(m.gameOver && m.gameOver.winner === 0, 'points: highest score wins when balls end');
}
{
  // practice
  const m = Ru.newMatch({ mode: 'practice' });
  Ru.beginShot(m);
  m.balls[1].onTable = false;
  const o = Ru.resolveShot(m, { firstHit: 1, pocketed: [1], railAfterHit: false });
  ok(m.pocketedCount === 1 && !o.foul && m.turn === 0, 'practice: counts pocketed balls');
  ok(Ru.cueSpotValid(m, 0.42, P.W / 2), 'cue spot valid');
  ok(!Ru.cueSpotValid(m, 0.62, P.W / 2) === false, 'break: placement behind head string only');
  const m2 = Ru.newMatch({ mode: 'practice' });
  ok(!Ru.cueSpotValid(m2, P.L * 0.8, P.W / 2), 'break: cannot place past head string');
}

// ---------- 10. CPU: pots and legality ----------
{
  const m = Ru.newMatch({ mode: 'points', names: ['Bot', 'B'] });
  m.breakDone = true; m.ballInHand = false;
  m.balls[0].x = 1.27; m.balls[0].y = 1.0;
  m.balls[2].x = 1.27; m.balls[2].y = 0.42;
  for (let id = 1; id <= 15; id++) if (id !== 2) m.balls[id].onTable = false;
  const cue = Ru.getCue('jatoba');
  const plan = C.planShot(m, cue, 'facil');
  ok(typeof plan.dirX === 'number' && plan.power > 0 && plan.power <= 1, 'cpu: plan shape');
  console.log('  cpu plan:', JSON.stringify(plan));

  let pots = 0, fouls = 0, N = 40;
  for (let i = 0; i < N; i++) {
    const mm = Ru.newMatch({ mode: 'points', names: ['Bot', 'B'] });
    mm.breakDone = true; mm.ballInHand = false;
    mm.balls[0].x = 1.27; mm.balls[0].y = 1.0;
    mm.balls[2].x = 1.27; mm.balls[2].y = 0.42;
    for (let id = 1; id <= 15; id++) if (id !== 2) mm.balls[id].onTable = false;
    const pl = C.planShot(mm, cue, 'medio');
    Ru.beginShot(mm);
    P.applyShot(mm.balls[0], pl.dirX, pl.dirY, Ru.powerToSpeed(pl.power, cue), 0, 0);
    const { ev } = run(mm.balls);
    if (ev.pocketed.includes(2)) pots++; else { fouls++; if (fouls <= 3) console.log('   cpu miss:', JSON.stringify({ pl, cue: [mm.balls[0].x.toFixed(2), mm.balls[0].y.toFixed(2)], obj: [mm.balls[2].x.toFixed(2), mm.balls[2].y.toFixed(2)], ev: ev.firstHit })); }
  }
  console.log(`  cpu medio straight pot: ${pots}/${N}`);
  ok(pots / N > 0.55, 'cpu: makes most medium straight pots (' + pots + '/' + N + ')');
}

// ---------- 11. CPU break & placement ----------
{
  const m = Ru.newMatch({ mode: 'eightball', names: ['Bot', 'B'], cpu: [true] });
  const cue = Ru.getCue('casa');
  const place = C.planPlacement(m, cue, 'dificil');
  ok(Ru.cueSpotValid(m, place.x, place.y), 'cpu: break placement valid');
  m.balls[0].x = place.x; m.balls[0].y = place.y;
  const pl = C.planShot(m, cue, 'dificil');
  Ru.beginShot(m);
  P.applyShot(m.balls[0], pl.dirX, pl.dirY, Ru.powerToSpeed(pl.power, cue), 0, 0);
  const { ev, t } = run(m.balls);
  ok(ev.firstHit !== null, 'cpu: break hits the rack');
  const o = Ru.resolveShot(m, { firstHit: ev.firstHit, pocketed: ev.pocketed, railAfterHit: ev.railAfterHit });
  ok(m.breakDone, 'cpu: break registered; foul=' + o.foul + ' pocketed=' + ev.pocketed.join(','));
  // ball in hand search after an open shot
  const pl2 = C.planPlacement(m, cue, 'medio');
  ok(Ru.cueSpotValid(m, pl2.x, pl2.y), 'cpu: in-hand placement valid');
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) { console.log(fails.join('\n')); process.exit(1); }
