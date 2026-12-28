// game.js — match flow, input, physics loop, CPU, LAN and settings.
import * as PH from './physics.js';
import * as RU from './rules.js';
import * as CPU from './cpu.js';
import { SCREENS } from './ui.js';
import { Scene3D } from './scene.js';
import { Sfx } from './audio.js';

const $ = id => document.getElementById(id);
const CPU_CUE = 'casa';
const CPU_CUE_OBJ = RU.getCue(CPU_CUE);
const CAM_ORDER = ['mesa', 'topo', 'jogador', 'passeio'];
const ASSIST_ORDER = ['normal', 'reduzida', 'dificil'];
const CAM_LABEL = { mesa: 'Mesa', topo: 'Topo', jogador: 'Jogador', passeio: 'Andar' };
const ASSIST_LABEL = { normal: 'Normal', reduzida: 'Reduzida', dificil: 'Difícil' };
const LS_KEY = 'sinuca-do-ze.settings';
const LAN_PORT = 40777;
const DEFAULTS = { assist: 'normal', cam: 'mesa', cue: 'casa', cpu: 'medio', sound: true, vibrate: true, name: 'Você', seed: 7 };

function loadCfg() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    const c = raw ? JSON.parse(raw) : {};
    const out = { ...DEFAULTS, ...(c && typeof c === 'object' ? c : {}) };
    if (!ASSIST_ORDER.includes(out.assist)) out.assist = DEFAULTS.assist;
    if (!CAM_ORDER.includes(out.cam)) out.cam = DEFAULTS.cam;
    if (!RU.CUES.some(q => q.id === out.cue)) out.cue = DEFAULTS.cue;
    if (!['facil', 'medio', 'dificil'].includes(out.cpu)) out.cpu = DEFAULTS.cpu;
    out.sound = !!out.sound; out.vibrate = !!out.vibrate;
    out.name = cleanName(out.name, DEFAULTS.name);
    out.seed = Math.max(1, Math.min(999999, (out.seed | 0) || DEFAULTS.seed));
    return out;
  } catch (e) {
    return { ...DEFAULTS };
  }
}
function cleanName(s, fallback) {
  const t = String(s ?? '').trim().slice(0, 12);
  return t || fallback;
}
let cfg = loadCfg();
function saveCfg() { try { localStorage.setItem(LS_KEY, JSON.stringify(cfg)); } catch (e) { /* ignore */ } }
function nameOfLocal() { return cleanName(cfg.name, 'Você'); }
function vib(pattern) {
  if (!cfg.vibrate) return;
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* ignore */ }
}

let scene = null;
const sfx = new Sfx();

const G = {
  state: 'boot',
  match: null, mode: null,
  localIdx: 0,
  lan: null,
  lanUi: { phase: 'idle', ips: [], port: LAN_PORT, ip: '', error: '', mode: 'eightball' },
  aim: { dx: 1, dy: 0, power: 0.55 },
  spinX: 0, spinY: 0,
  ballInHand: false,
  sim: null, cpuPhase: null, cpuTimer: 0,
  pendingSync: null, waitSync: null,
  drag: null, powerDrag: null, spinDrag: null,
  walkMove: null, walkLook: null, ctlMode: 'none',
  pick: { mode: 'eightball' },
  tempNames: ['Você', 'Jogador 2'],
  result: null,
  screen: null, screenPrev: null,
  breakFirst: 0,
};

// ---------- screens ----------
function renderScreen() {
  const name = G.screen;
  if (!name) { $('screen').classList.add('hide'); $('screen').innerHTML = ''; return; }
  const v = {
    cfg, pick: G.pick, lanUi: G.lanUi, result: G.result, tempNames: G.tempNames,
    cues: RU.CUES, lanSupported: lanSupported(),
  };
  $('screen').innerHTML = `<div class="card">${SCREENS[name](v)}</div>`;
  $('screen').classList.remove('hide');
  $('screen').scrollTop = 0;
}
function rerenderKeepScroll() {
  const sc = $('screen').scrollTop;
  renderScreen();
  $('screen').scrollTop = sc;
}
function openScreen(name, prev = null) { G.screen = name; G.screenPrev = prev; renderScreen(); }
function closeScreen() { G.screen = null; G.screenPrev = null; $('screen').classList.add('hide'); $('screen').innerHTML = ''; }

function showToast(text, ms = 2300) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), ms);
}
function showLane(text) { $('lane-text').textContent = text; $('lane').classList.remove('hide'); }
function hideLane() { $('lane').classList.add('hide'); }

// ---------- HUD ----------
function updateHud() {
  const m = G.match;
  if (!m) return;
  for (let i = 0; i < 2; i++) {
    const el = $('p' + i), p = m.players[i];
    el.style.display = (m.mode === 'practice' && i === 1) ? 'none' : '';
    el.classList.toggle('on', !m.gameOver && m.turn === i);
    el.querySelector('.pname').textContent = p.name || (m.mode === 'practice' ? 'Treino' : '—');
    let grp = '';
    if (m.mode === 'eightball') {
      if (p.group) grp = RU.groupLabel(p.group);
      else if (m.openTable && m.breakDone) grp = 'aberta';
    }
    el.querySelector('.pgrp').textContent = grp;
    el.querySelector('.pscore').textContent = m.mode === 'points' ? String(m.scores[i]) : '';
  }
  $('score').classList.toggle('noscores', m.mode !== 'points');
  let txt;
  if (m.gameOver) txt = 'Fim de jogo';
  else if (m.mode === 'practice') txt = 'Prática livre';
  else {
    txt = `Vez de ${m.players[m.turn].name}`;
    if (m.ballInHand) txt += ' — bola na mão';
  }
  $('turn-text').textContent = txt;
  $('btn-cam').textContent = 'Câmera: ' + CAM_LABEL[cfg.cam];
  $('btn-assist').textContent = 'Mira: ' + ASSIST_LABEL[cfg.assist];
  $('power-val').textContent = Math.round(G.aim.power * 100) + '%';
}

function setControls(mode) {
  G.ctlMode = mode;
  const walk = cfg.cam === 'passeio';
  const aim = mode === 'aim' && !walk, hand = mode === 'hand';
  $('spin-box').classList.toggle('hide', !aim);
  $('power-box').classList.toggle('hide', !aim);
  $('nudge').classList.toggle('hide', !aim);
  const btn = $('btn-shoot');
  btn.classList.toggle('hide', mode === 'none' || (walk && mode === 'aim'));
  btn.textContent = hand ? 'PRONTO' : 'TACAR';
  const showWalk = walk && G.match && G.state !== 'over';
  $('walk-hint').classList.toggle('hide', !showWalk);
  $('btn-walk-exit').classList.toggle('hide', !showWalk);
}

function syncPowerUi() {
  const p = Math.round(G.aim.power * 100);
  $('power-fill').style.height = p + '%';
  $('power-knob').style.bottom = p + '%';
  $('power-val').textContent = p + '%';
}

// ---------- spin pad ----------
const padCtx = $('spin-pad').getContext('2d');
function drawSpinPad() {
  const c = padCtx, Wc = $('spin-pad').width, Hc = $('spin-pad').height;
  const cx = Wc / 2, cy = Hc / 2, rad = Wc * 0.40;
  c.clearRect(0, 0, Wc, Hc);
  const g = c.createRadialGradient(cx - rad * 0.35, cy - rad * 0.35, rad * 0.1, cx, cy, rad);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#efe8d4'); g.addColorStop(1, '#b9ae93');
  c.fillStyle = g;
  c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(20,12,6,0.55)'; c.lineWidth = 5; c.stroke();
  c.strokeStyle = 'rgba(40,26,12,0.25)'; c.lineWidth = 3;
  c.beginPath();
  c.moveTo(cx - rad * 0.8, cy); c.lineTo(cx + rad * 0.8, cy);
  c.moveTo(cx, cy - rad * 0.8); c.lineTo(cx, cy + rad * 0.8);
  c.stroke();
  const kx = cx + (-G.spinX) * rad * 0.72, ky = cy + (-G.spinY) * rad * 0.72;
  c.strokeStyle = 'rgba(200,55,45,0.65)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(kx, ky); c.stroke();
  c.fillStyle = '#c8372d';
  c.beginPath(); c.arc(kx, ky, rad * 0.17, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
  if (Math.abs(G.spinX) < 0.02 && Math.abs(G.spinY) < 0.02) {
    c.fillStyle = 'rgba(30,20,10,0.2)';
    c.beginPath(); c.arc(cx, cy, rad * 0.09, 0, Math.PI * 2); c.fill();
  }
}
function spinFromEvent(e) {
  const pad = $('spin-pad');
  const r = pad.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2, rad = r.width * 0.40;
  let nx = (e.clientX - cx) / rad, ny = (e.clientY - cy) / rad;
  const mg = Math.hypot(nx, ny);
  if (mg > 1) { nx /= mg; ny /= mg; }
  G.spinX = -nx; G.spinY = -ny;
  drawSpinPad();
}

// ---------- match flow ----------
function localHumanTurn() {
  const m = G.match;
  if (!m) return false;
  if (G.lan) return m.turn === G.localIdx;
  return !m.players[m.turn].cpu;
}

function autoAim() {
  const m = G.match;
  if (!m) return;
  const cue = m.balls[0];
  const targets = RU.legalTargets(m);
  let best = null, bd = Infinity;
  for (const id of targets) {
    const b = m.balls[id];
    if (!b || !b.onTable) continue;
    const d = Math.hypot(b.x - cue.x, b.y - cue.y);
    if (d > 1e-3 && d < bd) { bd = d; best = b; }
  }
  if (best) {
    G.aim.dx = (best.x - cue.x) / bd;
    G.aim.dy = (best.y - cue.y) / bd;
  }
}

function refreshAim() {
  const m = G.match;
  if (!m || !scene || G.state !== 'aiming') return;
  const cue = m.balls[0];
  const dl = Math.hypot(G.aim.dx, G.aim.dy) || 1;
  G.aim.dx /= dl; G.aim.dy /= dl;
  scene.setAimState({ bx: cue.x, by: cue.y, dx: G.aim.dx, dy: G.aim.dy, pull: G.aim.power });
  if (!G.ballInHand && localHumanTurn() && !m.players[m.turn].cpu) {
    scene.setPrediction(PH.predictRay(m.balls, 0, G.aim.dx, G.aim.dy), cfg.assist);
  }
}

function applyCfgToScene() {
  if (!scene) return;
  scene.setCameraMode(cfg.cam);
  scene.setCueStyle(cfg.cue);
  sfx.setEnabled(cfg.sound);
}

function startGame(m, opts = {}) {
  closeScreen();
  hideLane();
  G.match = m; G.mode = m.mode;
  G.localIdx = opts.localIdx ?? 0;
  G.lan = opts.lan || null;
  G.sim = null; G.pendingSync = null; G.waitSync = null;
  G.cpuPhase = null; G.cpuTimer = 0;
  G.ballInHand = false; G.result = null; G.drag = null; G.powerDrag = null; G.spinDrag = null;
  G.walkMove = null; G.walkLook = null;
  G.spinX = 0; G.spinY = 0;
  G.aim = { dx: 1, dy: 0, power: 0.55 };
  G.state = 'aiming';
  $('hud').classList.remove('hide');
  if (scene) {
    scene.setMenuIdle(false);
    applyCfgToScene();
    const list = m.mode === 'practice'
      ? [{ name: m.players[0].name }, null]
      : m.players.map(p => ({ name: p.name }));
    scene.setPlayers(list, G.localIdx);
    scene.setWalkInput(0, 0);
    scene.syncBalls(m.balls, 0);
  }
  drawSpinPad();
  syncPowerUi();
  sfx.play({ type: 'start' });
  beginTurnSetup();
}

function startLocalMatch(mode, opts) {
  G.breakFirst = 0;
  const cpuIdx = opts.cpuIdx ?? -1;
  const level = opts.cpuLevel || cfg.cpu;
  const names = opts.names || [nameOfLocal(), 'Jogador 2'];
  const m = RU.newMatch({ mode, names, cpu: [cpuIdx === 0, cpuIdx === 1], level });
  m.turn = 0;
  startGame(m, { localIdx: 0, lan: null });
}

function beginTurnSetup() {
  const m = G.match;
  if (!m) return;
  G.sim = null; G.waitSync = null; G.pendingSync = null;
  G.cpuPhase = null; G.cpuTimer = 0; G.drag = null;
  hideLane();
  if (m.gameOver) { finishGame(); return; }
  if (m.ballInHand) {
    const cue = m.balls[0];
    if (!cue.onTable) {
      const sp = RU.defaultCueSpot(m);
      cue.x = sp.x; cue.y = sp.y; cue.onTable = true; PH.stopBall(cue);
    } else if (!RU.cueSpotValid(m, cue.x, cue.y)) {
      const sp = RU.defaultCueSpot(m);
      cue.x = sp.x; cue.y = sp.y; PH.stopBall(cue);
    }
  }
  if (scene) scene.syncBalls(m.balls, 0);
  G.spinX = 0; G.spinY = 0; drawSpinPad();

  const p = m.players[m.turn];
  const isCpu = !!p.cpu;
  const localTurn = G.lan ? m.turn === G.localIdx : !isCpu;
  G.state = 'aiming';

  if (!localTurn) {
    if (scene) { scene.setAiming(false); scene.setBallInHand(false); scene.setHeadLine(false); }
    setControls('none');
    if (isCpu) { G.cpuPhase = 'place'; G.cpuTimer = 0; showLane(`${p.name} está pensando…`); }
    else { G.state = 'waiting'; showLane(`Vez de ${p.name}…`); }
    updateHud();
    return;
  }
  if (m.ballInHand) {
    G.ballInHand = true;
    autoAim();
    if (scene) {
      scene.setAiming(false);
      scene.setBallInHand(true);
      scene.setHeadLine(!!m.behindHead && !m.breakDone);
      scene.setAimState({ bx: m.balls[0].x, by: m.balls[0].y, dx: G.aim.dx, dy: G.aim.dy, pull: G.aim.power });
    }
    setControls('hand');
    updateHud();
    return;
  }
  G.ballInHand = false;
  autoAim();
  if (scene) {
    scene.setBallInHand(false);
    scene.setHeadLine(false);
    scene.setAiming(true);
  }
  setControls('aim');
  refreshAim();
  updateHud();
}

function confirmHand() {
  const m = G.match;
  if (!m || !localHumanTurn()) return;
  const cue = m.balls[0];
  if (!RU.cueSpotValid(m, cue.x, cue.y)) { showToast('Posição inválida para a branca'); return; }
  G.ballInHand = false;
  m.ballInHand = false;
  m.behindHead = false;
  if (scene) { scene.setBallInHand(false); scene.setHeadLine(false); }
  autoAim();
  if (scene) scene.setAiming(true);
  setControls('aim');
  refreshAim();
  sfx.play({ type: 'ui' });
}

function shoot() {
  const m = G.match;
  if (!m || G.state !== 'aiming' || G.screen || G.ballInHand || !localHumanTurn()) return;
  const dl = Math.hypot(G.aim.dx, G.aim.dy) || 1;
  const dirX = G.aim.dx / dl, dirY = G.aim.dy / dl;
  const p = { dirX, dirY, power: G.aim.power, spinX: G.spinX, spinY: G.spinY, cueId: cfg.cue };
  if (G.lan && G.lan.connected) {
    netSend({
      t: 'shot', dir: [dirX, dirY], power: p.power, spin: [p.spinX, p.spinY],
      cueId: p.cueId, cuePos: [m.balls[0].x, m.balls[0].y],
    });
  }
  launchShot(p);
}

function launchShot(p) {
  const m = G.match;
  if (!m) return;
  RU.beginShot(m);
  const cue = RU.getCue(p.cueId);
  const speed = RU.powerToSpeed(p.power, cue);
  PH.applyShot(m.balls[0], p.dirX, p.dirY, speed, p.spinX * cue.spin, p.spinY * cue.spin);
  G.sim = { ev: PH.newEvents(), acc: 0, elapsed: 0, settle: 0 };
  G.state = 'shooting';
  G.ballInHand = false;
  G.waitSync = null; G.pendingSync = null; G.drag = null;
  if (scene) {
    scene.setAiming(false);
    scene.setBallInHand(false);
    scene.setHeadLine(false);
    scene.strike();
    const cb = m.balls[0];
    scene.spawnDust(cb.x - p.dirX * 0.03, cb.y - p.dirY * 0.03, 0.4);
  }
  setControls('none');
  sfx.play({ type: 'cue', power: p.power });
  vib(Math.round(10 + p.power * 25));
  updateHud();
}

function onSimSound(s) {
  sfx.play(s);
  if (s.type === 'pocket') {
    const pk = PH.POCKETS[s.pocket];
    if (pk && scene) scene.spawnDust(pk.x, pk.y, 0.9);
    vib(30);
  }
}

function showOutcomeMessages(events, foul, reasons, continued) {
  const msgs = [];
  if (events && events.length) msgs.push(...events);
  if (foul && reasons && reasons.length) msgs.push('Falta: ' + reasons.join(' · '));
  if (continued) msgs.push('Continua jogando');
  if (msgs.length) showToast(msgs.join(' · '), 2800);
  if (foul) { sfx.play({ type: 'foul' }); vib([30, 40, 30]); }
}

function packMeta(out) {
  const m = G.match;
  return {
    events: out.events || [], foul: !!out.foul, reasons: out.reasons || [],
    winner: out.winner ?? null, continueTurn: !!out.continueTurn, gameOver: m.gameOver || null,
  };
}

function finishSim() {
  const m = G.match, sim = G.sim;
  if (!m || !sim) return;
  G.sim = null;
  const res = { firstHit: sim.ev.firstHit, pocketed: sim.ev.pocketed, railAfterHit: sim.ev.railAfterHit };
  if (G.lan && G.lan.role === 'guest') {
    if (G.pendingSync) { const msg = G.pendingSync; G.pendingSync = null; applyNetSync(msg); return; }
    G.state = 'waiting';
    setControls('none');
    G.waitSync = { t: 0, res };
    return;
  }
  const out = RU.resolveShot(m, res);
  if (G.lan && G.lan.role === 'host') {
    netSend({ t: 'sync', state: RU.serialize(m), meta: packMeta(out) });
  }
  applyOutcome(out);
}

function applyOutcome(out) {
  const m = G.match;
  if (!m) return;
  if (scene) scene.syncBalls(m.balls, 0);
  showOutcomeMessages(out.events || [], !!out.foul, out.reasons || [], !!out.continueTurn && !m.gameOver);
  if (m.gameOver) { finishGame(); return; }
  beginTurnSetup();
}

function finishGame() {
  const m = G.match;
  if (!m) return;
  G.state = 'over';
  G.sim = null; G.waitSync = null; G.pendingSync = null; G.cpuPhase = null; G.drag = null;
  setControls('none');
  hideLane();
  if (scene) { scene.setAiming(false); scene.setBallInHand(false); scene.setHeadLine(false); }
  const go = m.gameOver || { winner: null, reason: '' };
  G.result = {
    winner: go.winner ?? null, reason: go.reason || '',
    names: m.players.map(p => p.name), scores: m.scores.slice(), mode: m.mode,
  };
  const hasWinner = go.winner !== null && go.winner !== undefined;
  const localWon = hasWinner && (G.lan ? go.winner === G.localIdx : !m.players[go.winner].cpu);
  sfx.play({ type: !hasWinner ? 'start' : (localWon ? 'win' : 'lose') });
  if (localWon) vib([20, 60, 30, 60, 60]);
  updateHud();
  openScreen('result', null);
}

function showMenu() {
  closeScreen();
  hideLane();
  G.state = 'menu'; G.match = null; G.mode = null;
  G.sim = null; G.waitSync = null; G.pendingSync = null; G.cpuPhase = null; G.drag = null;
  G.result = null; G.ballInHand = false; G.lan = null;
  $('hud').classList.add('hide');
  if (scene) {
    scene.setAiming(false); scene.setBallInHand(false); scene.setHeadLine(false);
    applyCfgToScene();
    scene.setMenuIdle(true);
    scene.setPlayers([], 0);
    scene.syncBalls(RU.rackBalls(), 0);
  }
  openScreen('menu', null);
}

function leaveToMenu() {
  if (G.lan) lanStop(true);
  closeScreen();
  hideLane();
  showMenu();
  G.lan = null;
}

function openPause() {
  if (!G.match || G.state === 'over') return;
  G.drag = null; G.walkMove = null; G.walkLook = null;
  if (scene) scene.setWalkInput(0, 0);
  openScreen('pause', null);
}

function resumeGame() {
  closeScreen();
  applyCfgToScene();
  if (!G.match) { showMenu(); return; }
  setControls(G.ctlMode || 'none');
  updateHud();
  if (G.state === 'aiming' && localHumanTurn() && !G.match.players[G.match.turn].cpu) {
    if (G.ballInHand) {
      if (scene) { scene.setBallInHand(true); scene.setHeadLine(!!G.match.behindHead && !G.match.breakDone); }
    } else if (scene) {
      scene.setAiming(true);
      refreshAim();
    }
  }
}

function openOverlay(name) {
  const prev = (G.screen === 'menu') ? 'menu' : 'pause';
  openScreen(name, prev);
}

function goBack() {
  const cur = G.screen;
  if (!cur || cur === 'menu') return false;
  if (cur === 'settings' || cur === 'help' || cur === 'cues') {
    const prev = G.screenPrev || 'menu';
    openScreen(prev, null);
    applyCfgToScene();
    if (G.match) {
      setControls(G.ctlMode || 'none');
      updateHud();
      if (prev === 'pause' && G.state === 'aiming' && localHumanTurn() && !G.ballInHand && scene) {
        scene.setAiming(true);
        refreshAim();
      }
    }
    return true;
  }
  if (cur === 'pause') { resumeGame(); return true; }
  if (cur === 'lan') { lanStop(false); showMenu(); return true; }
  if (cur === 'local' || cur === 'cpu') { showMenu(); return true; }
  if (cur === 'result') { leaveToMenu(); return true; }
  return true;
}

function onRematch() {
  if (G.lan) {
    if (G.lan.role === 'host') hostStartRematch();
    else { netSend({ t: 'rematch' }); showToast('Pedido de revanche enviado…', 1800); }
    return;
  }
  const m = G.match;
  if (!m) { leaveToMenu(); return; }
  const mode = m.mode;
  const names = m.players.map(p => p.name);
  const cpuIdx = m.players[0].cpu ? 0 : m.players[1].cpu ? 1 : -1;
  const level = (m.players.find(p => p.cpu) || {}).level || cfg.cpu;
  G.breakFirst = 1 - (G.breakFirst || 0);
  const nm = RU.newMatch({ mode, names, cpu: [cpuIdx === 0, cpuIdx === 1], level });
  nm.turn = G.breakFirst;
  startGame(nm, { localIdx: 0, lan: null });
}

// ---------- CPU ----------
function stepCpu(dt) {
  const m = G.match;
  const p = m.players[m.turn];
  if (!p || !p.cpu || G.state !== 'aiming' || !G.cpuPhase) return;
  G.cpuTimer += dt;
  const level = p.level || cfg.cpu;
  const think = CPU.cpuParams(level).think / 1000;
  if (G.cpuPhase === 'place') {
    if (G.cpuTimer >= think * 0.55) {
      if (m.ballInHand) {
        const cue = m.balls[0];
        let sp = CPU.planPlacement(m, CPU_CUE_OBJ, level);
        if (!sp || !RU.cueSpotValid(m, sp.x, sp.y)) sp = RU.defaultCueSpot(m);
        cue.x = sp.x; cue.y = sp.y; cue.onTable = true; PH.stopBall(cue);
        if (scene) scene.syncBalls(m.balls, 0);
      }
      G.cpuPhase = 'aim'; G.cpuTimer = 0;
    }
    return;
  }
  if (G.cpuPhase === 'aim') {
    if (G.cpuTimer >= think) {
      const cue = m.balls[0];
      const plan = CPU.planShot(m, CPU_CUE_OBJ, level);
      G.aim.dx = plan.dirX; G.aim.dy = plan.dirY; G.aim.power = plan.power;
      G.spinX = plan.spinX || 0; G.spinY = plan.spinY || 0;
      syncPowerUi(); drawSpinPad();
      if (scene) {
        scene.setAiming(true);
        scene.setAimState({ bx: cue.x, by: cue.y, dx: plan.dirX, dy: plan.dirY, pull: plan.power });
        scene.setPrediction(PH.predictRay(m.balls, 0, plan.dirX, plan.dirY), cfg.assist);
      }
      G.cpuPhase = 'strike'; G.cpuTimer = 0;
    }
    return;
  }
  if (G.cpuPhase === 'strike' && G.cpuTimer >= 0.65) {
    G.cpuPhase = null;
    launchShot({ dirX: G.aim.dx, dirY: G.aim.dy, power: G.aim.power, spinX: G.spinX, spinY: G.spinY, cueId: CPU_CUE });
  }
}

// ---------- frame loop ----------
function frame(now) {
  requestAnimationFrame(frame);
  const t = now / 1000;
  let dt = frame.last ? t - frame.last : 0.016;
  frame.last = t;
  if (dt < 0) dt = 0.016;
  dt = Math.min(dt, 0.05);
  step(dt);
  if (scene) { scene.update(dt, t); scene.render(); }
}
frame.last = 0;

function step(dt) {
  const m = G.match;
  if (!m || !scene) return;
  if (!G.screen && G.state === 'aiming' && !G.lan && m.players[m.turn]?.cpu) stepCpu(dt);

  if (G.state === 'shooting' && G.sim) {
    const sim = G.sim, balls = m.balls;
    sim.acc += dt;
    let simDt = 0, steps = 0;
    while (sim.acc >= PH.DT && steps < 48 && sim.elapsed < 16) {
      PH.step(balls, PH.DT, sim.ev);
      sim.acc -= PH.DT; sim.elapsed += PH.DT; simDt += PH.DT; steps++;
      if (sim.ev.sounds.length) {
        for (const s of sim.ev.sounds) onSimSound(s);
        sim.ev.sounds.length = 0;
      }
    }
    if (simDt > 0) scene.syncBalls(balls, simDt);
    if (!PH.anyMoving(balls) && sim.elapsed > 0.04) {
      if (sim.elapsed >= 16) scene.syncBalls(balls, 0);
      G.state = 'settling';
      sim.settle = 0;
    }
  } else if (G.state === 'settling' && G.sim) {
    G.sim.settle += dt;
    scene.syncBalls(m.balls, dt);
    if (G.sim.settle > 0.36) finishSim();
  } else if (G.waitSync) {
    G.waitSync.t += dt;
    if (G.waitSync.t > 1.5) {
      const w = G.waitSync; G.waitSync = null;
      hideLane();
      const out = RU.resolveShot(m, w.res);
      applyOutcome(out);
    }
  }
}

// ---------- pointer input on the table ----------
function tryPlaceCue(pt) {
  const m = G.match;
  if (!m) return;
  const cue = m.balls[0];
  if (!RU.cueSpotValid(m, pt.x, pt.y)) return;
  cue.x = pt.x; cue.y = pt.y; cue.onTable = true; PH.stopBall(cue);
  scene.syncBalls(m.balls, 0);
  scene.setAimState({ bx: cue.x, by: cue.y, dx: G.aim.dx, dy: G.aim.dy, pull: G.aim.power });
}

function aimAtPoint(clientX, clientY) {
  const m = G.match, pt = scene.pickTable(clientX, clientY);
  if (!m || !pt) return;
  const cue = m.balls[0];
  const dx = pt.x - cue.x, dy = pt.y - cue.y;
  const d = Math.hypot(dx, dy);
  if (d < 0.025) return;
  G.aim.dx = dx / d; G.aim.dy = dy / d;
  refreshAim();
}

function onCanvasDown(e) {
  if (sfx) sfx.unlock();
  if (G.screen || !scene || !G.match) return;
  e.preventDefault();
  // first-person walk: left side of the screen moves, right side looks around
  if (cfg.cam === 'passeio') {
    if (e.clientX < window.innerWidth * 0.42) G.walkMove = { id: e.pointerId, x0: e.clientX, y0: e.clientY };
    else G.walkLook = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try { $('gl').setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    return;
  }
  if (G.state !== 'aiming' || !localHumanTurn()) return;
  const m = G.match, cue = m.balls[0];
  if (G.ballInHand) {
    const sp = scene.project(cue.x, cue.y);
    if (Math.hypot(sp.x - e.clientX, sp.y - e.clientY) <= 58) {
      G.drag = { kind: 'cue', id: e.pointerId };
      return;
    }
    const pt = scene.pickTable(e.clientX, e.clientY);
    if (pt) tryPlaceCue(pt);
    return;
  }
  // touching the cue ball or the stick behind it grabs the cue: drag back for power, release to strike
  const dl = Math.hypot(G.aim.dx, G.aim.dy) || 1;
  const p0 = scene.project(cue.x, cue.y);
  const aheadX = Math.max(0.04, Math.min(PH.L - 0.04, cue.x + (G.aim.dx / dl) * 0.55));
  const aheadY = Math.max(0.04, Math.min(PH.W - 0.04, cue.y + (G.aim.dy / dl) * 0.55));
  const pa = scene.project(aheadX, aheadY);
  let bx = p0.x - pa.x, by = p0.y - pa.y;          // screen direction pointing back along the cue
  const bl = Math.hypot(bx, by) || 1;
  bx /= bl; by /= bl;
  const t = Math.max(0, Math.min(bl * 1.3, (e.clientX - p0.x) * bx + (e.clientY - p0.y) * by));
  const seg = Math.hypot(e.clientX - (p0.x + bx * t), e.clientY - (p0.y + by * t));
  if (Math.hypot(e.clientX - p0.x, e.clientY - p0.y) < 56 || seg < 42) {
    try { $('gl').setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    G.drag = {
      kind: 'pull', id: e.pointerId, sx: e.clientX, sy: e.clientY,
      startPower: G.aim.power, ax: bx, ay: by, proj: 0,
      dist: Math.max(90, bl * 1.05),
    };
    return;
  }
  try { $('gl').setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  G.drag = { kind: 'aim', id: e.pointerId };
  aimAtPoint(e.clientX, e.clientY);
}
function onWindowMove(e) {
  if (cfg.cam === 'passeio' && scene && G.match && !G.screen) {
    if (G.walkMove && e.pointerId === G.walkMove.id) {
      const mx = Math.max(-1, Math.min(1, (e.clientX - G.walkMove.x0) / 64));
      const my = Math.max(-1, Math.min(1, (e.clientY - G.walkMove.y0) / 64));
      scene.setWalkInput(mx, my);
      e.preventDefault();
    } else if (G.walkLook && e.pointerId === G.walkLook.id) {
      scene.walkLook(e.clientX - G.walkLook.x, e.clientY - G.walkLook.y);
      G.walkLook.x = e.clientX; G.walkLook.y = e.clientY;
      e.preventDefault();
    }
  }
  if (G.drag && e.pointerId === G.drag.id && scene && G.match && G.state === 'aiming') {
    if (G.drag.kind === 'cue') {
      if (G.ballInHand) {
        const pt = scene.pickTable(e.clientX, e.clientY);
        if (pt) tryPlaceCue(pt);
      }
    } else if (G.drag.kind === 'aim' && !G.ballInHand) {
      aimAtPoint(e.clientX, e.clientY);
    } else if (G.drag.kind === 'pull' && !G.ballInHand) {
      const d = G.drag;
      const proj = (e.clientX - d.sx) * d.ax + (e.clientY - d.sy) * d.ay;
      d.proj = proj;
      const pw = Math.max(0.04, Math.min(1, d.startPower + proj / d.dist));
      if (Math.abs(pw - G.aim.power) > 0.003) { G.aim.power = pw; syncPowerUi(); refreshAim(); }
    }
  }
  if (G.powerDrag === e.pointerId) powerFromEvent(e);
  if (G.spinDrag === e.pointerId) spinFromEvent(e);
}
function onWindowUp(e) {
  if (G.walkMove && e.pointerId === G.walkMove.id) {
    G.walkMove = null;
    if (scene) scene.setWalkInput(0, 0);
  }
  if (G.walkLook && e.pointerId === G.walkLook.id) G.walkLook = null;
  if (G.drag && e.pointerId === G.drag.id) {
    const d = G.drag; G.drag = null;
    if (d.kind === 'pull' && e.type !== 'pointercancel' && d.proj > 12
      && G.state === 'aiming' && !G.ballInHand && localHumanTurn() && !G.screen) {
      shoot();
    }
  }
  if (G.powerDrag === e.pointerId) G.powerDrag = null;
  if (G.spinDrag === e.pointerId) G.spinDrag = null;
}

function powerFromEvent(e) {
  const r = $('power-track').getBoundingClientRect();
  const k = 1 - (e.clientY - r.top) / r.height;
  G.aim.power = Math.max(0.04, Math.min(1, k));
  syncPowerUi();
  refreshAim();
}

function rotateAim(delta) {
  const cs = Math.cos(delta), sn = Math.sin(delta);
  const dx = G.aim.dx * cs - G.aim.dy * sn;
  const dy = G.aim.dx * sn + G.aim.dy * cs;
  G.aim.dx = dx; G.aim.dy = dy;
  refreshAim();
}
function holdButton(el, fn) {
  let timer = null, iv = null;
  const stop = () => { clearTimeout(timer); clearInterval(iv); timer = iv = null; };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (sfx) sfx.unlock();
    if (G.screen || !G.match || G.state !== 'aiming' || G.ballInHand || !localHumanTurn()) return;
    fn();
    timer = setTimeout(() => { iv = setInterval(fn, 45); }, 260);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, stop));
}

// ---------- LAN ----------
function lanSupported() { return typeof window.AndroidLan !== 'undefined'; }
function netSend(obj) {
  if (!G.lan || !G.lan.connected) return;
  try { window.AndroidLan.send(JSON.stringify(obj)); } catch (e) { /* ignore */ }
}

function lanHost() {
  if (!lanSupported()) { G.lanUi.error = 'LAN só funciona no app Android.'; rerenderKeepScroll(); return; }
  const mode = G.pick.mode === 'points' ? 'points' : 'eightball';
  G.lanUi = { phase: 'hosting', ips: [], port: LAN_PORT, ip: '', error: '', mode };
  G.lan = { role: 'host', connected: false, names: [nameOfLocal(), 'Oponente'], matchNo: 1, mode };
  try { window.AndroidLan.host(); } catch (e) {
    G.lanUi.error = 'Não foi possível abrir a sala.'; G.lanUi.phase = 'idle'; G.lan = null;
  }
  rerenderKeepScroll();
}

function lanJoin() {
  if (!lanSupported()) { G.lanUi.error = 'LAN só funciona no app Android.'; rerenderKeepScroll(); return; }
  const ipEl = $('lan-ip');
  const ip = (ipEl ? ipEl.value : G.lanUi.ip || '').trim();
  G.lanUi.ip = ip;
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
    G.lanUi.error = 'Digite um IP válido (ex.: 192.168.0.12).';
    rerenderKeepScroll();
    return;
  }
  G.lanUi.phase = 'joining'; G.lanUi.error = '';
  G.lan = { role: 'guest', connected: false, names: ['Anfitrião', nameOfLocal()], matchNo: 1, mode: null };
  try { window.AndroidLan.join(ip, String(LAN_PORT)); } catch (e) {
    G.lanUi.error = 'Não foi possível conectar.'; G.lanUi.phase = 'idle'; G.lan = null;
  }
  rerenderKeepScroll();
}

function lanStop(sendBye = true) {
  if (G.lan && G.lan.connected && sendBye) netSend({ t: 'bye' });
  try { if (window.AndroidLan) window.AndroidLan.stop(); } catch (e) { /* ignore */ }
  G.lan = null;
  G.lanUi = {
    phase: 'idle', ips: [], port: LAN_PORT, ip: G.lanUi.ip || '',
    error: '', mode: G.lanUi.mode || G.pick.mode || 'eightball',
  };
}

function peerLost() {
  showToast('Oponente desconectou', 2600);
  leaveToMenu();
}

function hostStartMatch(mode) {
  if (!G.lan) return;
  G.breakFirst = 0;
  G.lan.names = [nameOfLocal(), cleanName(G.lan.names[1], 'Oponente')];
  G.lan.matchNo = Math.max(1, G.lan.matchNo || 1);
  const m = RU.newMatch({ mode: mode === 'points' ? 'points' : 'eightball', names: G.lan.names });
  m.turn = 0;
  netSend({ t: 'start', mode: m.mode, firstTurn: 0, matchNo: G.lan.matchNo, names: G.lan.names });
  startGame(m, { localIdx: 0, lan: G.lan });
}

function hostStartRematch() {
  if (!G.lan || !G.match) return;
  G.lan.matchNo = (G.lan.matchNo || 1) + 1;
  G.breakFirst = 1 - (G.breakFirst || 0);
  const mode = G.mode;
  const names = G.lan.names;
  const m = RU.newMatch({ mode, names });
  m.turn = G.breakFirst;
  netSend({ t: 'start', mode, firstTurn: G.breakFirst, matchNo: G.lan.matchNo, names });
  startGame(m, { localIdx: 0, lan: G.lan });
}

function guestStart(msg) {
  if (!G.lan) return;
  G.lan.names = [
    cleanName(msg.names && msg.names[0], 'Anfitrião'),
    cleanName(msg.names && msg.names[1], nameOfLocal()),
  ];
  G.lan.matchNo = msg.matchNo || G.lan.matchNo || 1;
  const mode = msg.mode === 'points' ? 'points' : 'eightball';
  G.lan.mode = mode;
  const m = RU.newMatch({ mode, names: G.lan.names });
  m.turn = msg.firstTurn ? 1 : 0;
  G.breakFirst = m.turn;
  startGame(m, { localIdx: 1, lan: G.lan });
}

function onNetShot(msg) {
  const m = G.match;
  if (!m || !Array.isArray(msg.dir)) return;
  if (G.screen && ['pause', 'settings', 'help', 'cues'].includes(G.screen)) closeScreen();
  if (G.waitSync) G.waitSync = null;
  if (G.pendingSync) G.pendingSync = null;
  const cue = m.balls[0];
  let cx = Number(msg.cuePos && msg.cuePos[0]), cy = Number(msg.cuePos && msg.cuePos[1]);
  if (!Number.isFinite(cx) || !Number.isFinite(cy)) { cx = cue.x; cy = cue.y; }
  cue.x = Math.max(PH.R, Math.min(PH.L - PH.R, cx));
  cue.y = Math.max(PH.R, Math.min(PH.W - PH.R, cy));
  cue.onTable = true; PH.stopBall(cue);
  m.ballInHand = false;
  if (scene) {
    scene.setAimState({ bx: cue.x, by: cue.y, dx: msg.dir[0], dy: msg.dir[1], pull: 0 });
    scene.syncBalls(m.balls, 0);
  }
  hideLane();
  launchShot({
    dirX: msg.dir[0], dirY: msg.dir[1], power: msg.power,
    spinX: (msg.spin && msg.spin[0]) || 0, spinY: (msg.spin && msg.spin[1]) || 0,
    cueId: msg.cueId,
  });
}

function applyNetSync(msg) {
  const m = G.match;
  if (!m || !msg || !msg.state) return;
  RU.applySnapshot(m, msg.state);
  if (scene) scene.syncBalls(m.balls, 0);
  G.sim = null; G.waitSync = null; G.pendingSync = null;
  const meta = msg.meta || {};
  showOutcomeMessages(meta.events || [], !!meta.foul, meta.reasons || [], !!meta.continueTurn && !m.gameOver);
  if (m.gameOver) finishGame();
  else beginTurnSetup();
}

function onNetSync(msg) {
  if (!G.lan || G.lan.role !== 'guest') return;
  if (G.state === 'shooting' || G.state === 'settling') { G.pendingSync = msg; return; }
  applyNetSync(msg);
}

function onNetMessage(msg) {
  if (!G.lan || !msg || typeof msg !== 'object') return;
  switch (msg.t) {
    case 'hello':
      if (G.lan.role === 'host' && !G.match) {
        G.lan.names[1] = cleanName(msg.name, 'Oponente');
        hostStartMatch(G.lan.mode || 'eightball');
      }
      break;
    case 'start':
      if (G.lan.role === 'guest') guestStart(msg);
      break;
    case 'shot':
      if (G.match) onNetShot(msg);
      break;
    case 'sync':
      if (G.match) onNetSync(msg);
      break;
    case 'rematch':
      if (G.lan.role === 'host' && G.match && G.match.gameOver) hostStartRematch();
      break;
    case 'bye':
      if (G.match) { showToast('Oponente saiu da partida', 2200); leaveToMenu(); }
      else { G.lanUi.error = 'O oponente saiu.'; G.lanUi.phase = 'idle'; if (G.screen === 'lan') rerenderKeepScroll(); }
      break;
  }
}

function onLanEvent(type, d) {
  if (type === 'hosting') {
    if (G.lanUi.phase === 'hosting') {
      G.lanUi.ips = Array.isArray(d && d.ips) ? d.ips : [];
      if (G.screen === 'lan') rerenderKeepScroll();
    }
  } else if (type === 'connected') {
    if (!G.lan) return;
    G.lan.connected = true;
    if (G.lan.role === 'guest') {
      netSend({ t: 'hello', name: nameOfLocal() });
      if (G.lanUi.phase === 'joining') G.lanUi.phase = 'connecting-wait';
    } else if (G.lanUi.phase === 'hosting') {
      G.lanUi.phase = 'peer';
    }
    if (G.screen === 'lan') rerenderKeepScroll();
  } else if (type === 'line') {
    if (d && typeof d === 'object') onNetMessage(d);
  } else if (type === 'error') {
    const msg = (d && d.message) ? String(d.message) : 'falha na conexão';
    if (G.lan) G.lan.connected = false;
    if (G.match && G.lan) peerLost();
    else {
      G.lan = null;
      G.lanUi.phase = 'idle';
      G.lanUi.error = 'LAN: ' + msg;
      if (G.screen === 'lan') rerenderKeepScroll();
    }
  } else if (type === 'disconnected') {
    if (G.lan && G.lan.connected) {
      G.lan.connected = false;
      if (G.match) peerLost();
      else {
        G.lanUi.phase = 'idle';
        G.lanUi.error = 'Conexão encerrada.';
        if (G.screen === 'lan') rerenderKeepScroll();
      }
    }
  }
}

// ---------- actions ----------
function handleAction(act) {
  if (!act) return;
  if (act.startsWith('cfg:')) {
    const [, key, val] = act.split(':');
    if (key === 'sound') cfg.sound = val === 'on';
    else if (key === 'vibrate') cfg.vibrate = val === 'on';
    else if (key === 'assist' || key === 'cam' || key === 'cpu') cfg[key] = val;
    saveCfg();
    if (key === 'sound') sfx.setEnabled(cfg.sound);
    if (key === 'cam' && scene) scene.setCameraMode(cfg.cam);
    rerenderKeepScroll();
    updateHud();
    return;
  }
  if (act.startsWith('pick:')) {
    const [, key, val] = act.split(':');
    G.pick[key] = val;
    if (G.screen === 'lan') G.lanUi.mode = val;
    rerenderKeepScroll();
    return;
  }
  if (act.startsWith('cue:')) {
    const id = act.slice(4);
    if (RU.CUES.some(c => c.id === id)) {
      cfg.cue = id; saveCfg();
      if (scene) scene.setCueStyle(id);
    }
    rerenderKeepScroll();
    return;
  }
  switch (act) {
    case 'practice':
      startLocalMatch('practice', { names: [nameOfLocal(), ''], cpuIdx: -1 });
      break;
    case 'local':
      G.pick = { mode: 'eightball' };
      G.tempNames = [nameOfLocal(), G.tempNames[1] && G.tempNames[1] !== nameOfLocal() ? G.tempNames[1] : 'Jogador 2'];
      openScreen('local', 'menu');
      break;
    case 'cpu':
      G.pick = { mode: 'eightball' };
      openScreen('cpu', 'menu');
      break;
    case 'lan':
      G.pick = { mode: G.lanUi.mode === 'points' ? 'points' : 'eightball' };
      G.lanUi = { phase: 'idle', ips: [], port: LAN_PORT, ip: G.lanUi.ip || '', error: '', mode: G.pick.mode };
      openScreen('lan', 'menu');
      break;
    case 'go-local': {
      const names = [cleanName(G.tempNames[0], 'Jogador 1'), cleanName(G.tempNames[1], 'Jogador 2')];
      startLocalMatch(G.pick.mode, { names, cpuIdx: -1 });
      break;
    }
    case 'go-cpu':
      startLocalMatch(G.pick.mode, {
        names: [nameOfLocal(), RU.CPU_NAMES[cfg.cpu] || 'CPU'],
        cpuIdx: 1, cpuLevel: cfg.cpu,
      });
      break;
    case 'regen': {
      const el = $('set-seed');
      let seed = el ? parseInt(el.value, 10) : cfg.seed;
      if (!Number.isFinite(seed)) seed = cfg.seed;
      cfg.seed = Math.max(1, Math.min(999999, Math.floor(seed)));
      saveCfg();
      if (scene) scene.regenerate(cfg.seed);
      rerenderKeepScroll();
      break;
    }
    case 'settings': openOverlay('settings'); break;
    case 'help': openOverlay('help'); break;
    case 'cues': openOverlay('cues'); break;
    case 'back': goBack(); break;
    case 'resume': resumeGame(); break;
    case 'quit': leaveToMenu(); break;
    case 'rematch': onRematch(); break;
    case 'lan-host': lanHost(); break;
    case 'lan-join': lanJoin(); break;
    case 'lan-stop': lanStop(true); rerenderKeepScroll(); break;
  }
}

function onBack() {
  const cur = G.screen;
  if (cur) {
    if (cur === 'menu') return false;   // let the app close
    goBack();
    return true;
  }
  if (G.match && G.state !== 'over') { openPause(); return true; }
  return false;
}

// ---------- bindings ----------
function bindUi() {
  const canvas = $('gl');
  canvas.addEventListener('pointerdown', onCanvasDown);
  window.addEventListener('pointermove', onWindowMove, { passive: false });
  window.addEventListener('pointerup', onWindowUp);
  window.addEventListener('pointercancel', onWindowUp);
  window.addEventListener('pointerdown', () => { if (sfx) sfx.unlock(); }, { passive: true });

  $('btn-menu').addEventListener('click', () => { if (sfx) sfx.unlock(); openPause(); });
  $('btn-cam').addEventListener('click', () => {
    cfg.cam = CAM_ORDER[(CAM_ORDER.indexOf(cfg.cam) + 1) % CAM_ORDER.length];
    saveCfg();
    G.drag = null; G.walkMove = null; G.walkLook = null;
    if (scene) { scene.setCameraMode(cfg.cam); scene.setWalkInput(0, 0); }
    setControls(G.ctlMode || 'none');
    updateHud();
  });
  $('btn-walk-exit').addEventListener('click', () => {
    cfg.cam = 'mesa';
    saveCfg();
    G.drag = null; G.walkMove = null; G.walkLook = null;
    if (scene) { scene.setCameraMode('mesa'); scene.setWalkInput(0, 0); }
    setControls(G.ctlMode || 'none');
    updateHud();
  });
  $('btn-assist').addEventListener('click', () => {
    cfg.assist = ASSIST_ORDER[(ASSIST_ORDER.indexOf(cfg.assist) + 1) % ASSIST_ORDER.length];
    saveCfg();
    refreshAim();
    updateHud();
  });
  $('btn-cue').addEventListener('click', () => openOverlay('cues'));
  $('btn-shoot').addEventListener('click', () => {
    if (G.screen || !G.match) return;
    if (G.ballInHand) { confirmHand(); return; }
    shoot();
  });
  $('btn-spin-center').addEventListener('click', () => { G.spinX = 0; G.spinY = 0; drawSpinPad(); });

  const pad = $('spin-pad');
  pad.addEventListener('pointerdown', (e) => {
    if (G.screen || !G.match || G.state !== 'aiming' || G.ballInHand || !localHumanTurn()) return;
    e.preventDefault();
    G.spinDrag = e.pointerId;
    try { pad.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    spinFromEvent(e);
  });

  const track = $('power-track');
  track.addEventListener('pointerdown', (e) => {
    if (G.screen || !G.match || G.state !== 'aiming' || G.ballInHand || !localHumanTurn()) return;
    e.preventDefault();
    G.powerDrag = e.pointerId;
    try { track.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    powerFromEvent(e);
  });

  holdButton($('nudge-l'), () => rotateAim(0.007));
  holdButton($('nudge-r'), () => rotateAim(-0.007));

  $('screen').addEventListener('click', (e) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b) return;
    if (sfx) { sfx.unlock(); sfx.play({ type: 'ui' }); }
    handleAction(b.dataset.act);
  });
  $('screen').addEventListener('input', (e) => {
    const t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'name0') G.tempNames[0] = t.value;
    else if (t.id === 'name1') G.tempNames[1] = t.value;
    else if (t.id === 'set-name') { cfg.name = t.value.slice(0, 12); saveCfg(); }
    else if (t.id === 'set-seed') { const n = parseInt(t.value, 10); if (Number.isFinite(n)) { cfg.seed = Math.max(1, Math.min(999999, n)); saveCfg(); } }
    else if (t.id === 'lan-ip') { G.lanUi.ip = t.value; }
  });
}

function onResize() {
  if (scene) scene.resize(window.innerWidth, window.innerHeight);
}

function boot() {
  cfg = loadCfg();
  sfx.setEnabled(cfg.sound);
  scene = new Scene3D($('gl'), cfg.seed);
  scene.onCityEvent = (type, data) => {
    if (type === 'car') sfx.passBy(data.pan, data.speed);
    else if (type === 'gull') sfx.gull(data.pan);
  };
  scene.setCueStyle(cfg.cue);
  scene.setCameraMode(cfg.cam);
  onResize();
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 250));
  window.__sinuca = {
    lanEvent(type, data) {
      let d = null;
      if (typeof data === 'string' && data.length) {
        try { d = JSON.parse(data); } catch (e) { d = null; }
      }
      onLanEvent(type, d);
    },
    backPressed() { return onBack(); },
  };
  bindUi();
  showMenu();
  requestAnimationFrame(frame);
}

boot();
