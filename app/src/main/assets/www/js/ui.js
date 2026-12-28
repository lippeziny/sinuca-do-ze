// ui.js — screen templates (plain HTML strings; game.js wires data-act actions).

const seg = (kind, opts, value) => `<div class="seg">${opts.map(([v, label]) =>
  `<button class="${v === value ? 'on' : ''}" data-act="${kind}:${v}">${label}</button>`).join('')}</div>`;

const ASSIST = [['normal', 'Normal'], ['reduzida', 'Reduzida'], ['dificil', 'Difícil']];
const CAM = [['mesa', 'Mesa'], ['topo', 'Topo'], ['jogador', 'Jogador'], ['passeio', 'Andar']];
const MODE = [['eightball', '8-ball'], ['points', 'Pontos'], ['practice', 'Prática']];
const CPU = [['facil', 'Novato'], ['medio', 'Botequeiro'], ['dificil', 'Mestre']];
const CUE_LABELS = {
  casa: { f: 89, s: 68 }, jatoba: { f: 100, s: 80 }, efeito: { f: 83, s: 100 },
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function menuScreen() {
  return `
  <div class="logo">
    <div class="logo-top">SINUCA DO ZÉ</div>
    <div class="logo-sub">bar · bola · malandragem</div>
  </div>
  <div class="btns">
    <button class="btn big" data-act="practice">Praticar sozinho</button>
    <button class="btn big" data-act="local">2 jogadores</button>
    <button class="btn big" data-act="cpu">Vs CPU</button>
    <button class="btn big accent" data-act="lan">Multiplayer LAN</button>
    <div class="row">
      <button class="btn" data-act="settings">Ajustes</button>
      <button class="btn" data-act="help">Como jogar</button>
    </div>
  </div>`;
}

export function pauseScreen() {
  return `
  <h2>Pausa</h2>
  <div class="btns">
    <button class="btn big accent" data-act="resume">Continuar</button>
    <button class="btn big" data-act="cues">Escolher taco</button>
    <button class="btn big" data-act="settings">Ajustes</button>
    <button class="btn big" data-act="help">Como jogar</button>
    <button class="btn danger" data-act="quit">Sair da partida</button>
  </div>`;
}

export function settingsScreen(v) {
  const c = v.cfg;
  return `
  <h2>Ajustes</h2>
  <h3>Assistência de mira</h3>
  ${seg('cfg:assist', ASSIST, c.assist)}
  <h3>Câmera padrão</h3>
  ${seg('cfg:cam', CAM, c.cam)}
  <h3>Som</h3>
  ${seg('cfg:sound', [['on', 'Ligado'], ['off', 'Desligado']], c.sound ? 'on' : 'off')}
  <h3>Vibração</h3>
  ${seg('cfg:vibrate', [['on', 'Ligada'], ['off', 'Desligada']], c.vibrate ? 'on' : 'off')}
  <h3>Seu nome (LAN)</h3>
  <div class="field"><input id="set-name" maxlength="12" value="${esc(c.name || 'Você')}" placeholder="Seu nome"></div>
  <h3>Cidade (semente)</h3>
  <div class="field"><input id="set-seed" type="number" inputmode="numeric" min="1" max="999999" value="${(c.seed | 0) || 7}"></div>
  <button class="btn" data-act="regen">Gerar outra cidade</button>
  <button class="btn big accent" data-act="back">Voltar</button>`;
}

export function helpScreen() {
  return `
  <h2>Como jogar</h2>
  <div class="help">
    <p><b>Mirar:</b> toque na mesa — a branca aponta para o ponto tocado. Arraste para ajustar.</p>
    <p><b>Puxar o taco:</b> toque na bola branca ou no taco e arraste para trás; solte para bater. Quanto mais puxa, mais forte.</p>
    <p><b>Força:</b> arraste a barra vertical à direita (de baixo para cima) ou use o puxador do taco.</p>
    <p><b>Efeito:</b> arraste o ponto dentro da bola no canto inferior esquerdo. "centro" zera.</p>
    <p><b>Ajuste fino:</b> setas ◀ ▶ giram a mira em passos curtos.</p>
    <p><b>Tacar:</b> botão TACAR.</p>
    <p><b>Bola na mão:</b> toque ou arraste a branca para um lugar livre; depois PRONTO.</p>
    <p><b>Câmera:</b> botão no topo alterna Mesa / Topo / Jogador / Andar (1ª pessoa). No modo Andar, arraste a metade esquerda para andar e a direita para olhar; o botão MESA volta a jogar.</p>
    <p><b>Mira:</b> Normal (trajetória + bola fantasma + setas de saída), Reduzida (só até o impacto), Difícil (sem ajuda).</p>
    <p><b>Modos:</b> Prática livre; Pontos (1 ponto por bola, falta passa a vez); 8-ball (regras WPA simplificadas, bola na mão após falta, 8 só no fim).</p>
    <p><b>Tacos:</b> Casa (equilibrado), Jatobá (força), Efeito (mais efeito).</p>
    <p><b>LAN:</b> os dois celulares na mesma rede Wi-Fi. Um cria a sala; o outro digita o IP mostrado (porta 40777). Se a rede isolar aparelhos, use um roteador ou hotspot.</p>
  </div>
  <button class="btn big accent" data-act="back">Voltar</button>`;
}

export function cuesScreen(v) {
  const cards = (v.cues || []).map(c => `
    <button class="cue-card ${c.id === v.cfg.cue ? 'on' : ''}" data-act="cue:${c.id}">
      <b>${esc(c.name)}</b><span>${esc(c.desc)}</span>
      <i>Força ${CUE_LABELS[c.id]?.f || 0}% · Efeito ${CUE_LABELS[c.id]?.s || 0}%</i>
    </button>`).join('');
  return `<h2>Escolher taco</h2>${cards}<button class="btn big accent" data-act="back">Voltar</button>`;
}

export function localScreen(v) {
  return `
  <h2>2 jogadores</h2>
  <div class="field"><span>Jogador 1</span><input id="name0" maxlength="10" value="${esc(v.tempNames[0])}"></div>
  <div class="field"><span>Jogador 2</span><input id="name1" maxlength="10" value="${esc(v.tempNames[1])}"></div>
  <h3>Modo</h3>
  ${seg('pick:mode', MODE, v.pick.mode)}
  <div style="height:12px"></div>
  <button class="btn big accent" data-act="go-local">Começar</button>
  <button class="btn" data-act="back">Voltar</button>`;
}

export function cpuScreen(v) {
  return `
  <h2>Vs CPU</h2>
  <h3>Nível</h3>
  ${seg('cfg:cpu', CPU, v.cfg.cpu)}
  <h3>Modo</h3>
  ${seg('pick:mode', MODE, v.pick.mode)}
  <div style="height:12px"></div>
  <button class="btn big accent" data-act="go-cpu">Começar</button>
  <button class="btn" data-act="back">Voltar</button>`;
}

export function lanScreen(v) {
  const u = v.lanUi;
  const port = u.port || 40777;
  let body = '';
  if (u.phase === 'hosting') {
    const ips = (u.ips && u.ips.length) ? u.ips.join('  ·  ') : 'sem IP de rede — conecte o Wi-Fi';
    body = `
      <div class="lanbox">
        <b>Sala aberta</b>
        <span>IP: <b>${esc(ips)}</b></span>
        <span>Porta: ${port}</span>
        <small>Aguardando o outro celular entrar na mesma rede…</small>
      </div>
      <button class="btn" data-act="lan-stop">Cancelar sala</button>`;
  } else if (u.phase === 'peer') {
    body = `
      <div class="lanbox">
        <b>Oponente conectado</b>
        <small>Começando a partida…</small>
      </div>
      <button class="btn" data-act="lan-stop">Cancelar</button>`;
  } else if (u.phase === 'joining' || u.phase === 'connecting-wait') {
    body = `
      <div class="lanbox">
        <b>Conectando…</b>
        <span>${esc(u.ip || '')} : ${port}</span>
        <small>${u.phase === 'connecting-wait' ? 'Conectado. Combinando a partida…' : 'Chamando o anfitrião…'}</small>
      </div>
      <button class="btn" data-act="lan-stop">Cancelar</button>`;
  } else {
    body = `
      <h3>Modo da sala</h3>
      ${seg('pick:mode', [['eightball', '8-ball'], ['points', 'Pontos']], v.pick.mode)}
      <div style="height:12px"></div>
      <button class="btn big accent" data-act="lan-host">Criar sala</button>
      <h3>Entrar em uma sala</h3>
      <div class="lanrow">
        <input id="lan-ip" inputmode="decimal" autocomplete="off" placeholder="IP do anfitrião (ex.: 192.168.0.12)" value="${esc(u.ip || '')}">
        <button class="btn" data-act="lan-join">Entrar</button>
      </div>`;
  }
  const err = u.error ? `<p class="err">${esc(u.error)}</p>` : '';
  const note = v.lanSupported ? '' : '<p class="err">Multiplayer LAN só funciona no app Android (não no navegador).</p>';
  return `<h2>Multiplayer LAN</h2>
    <p>Mesma rede Wi-Fi, dois celulares, sem internet. Porta ${port}.</p>
    ${note}${err}${body}
    <div style="height:10px"></div>
    <button class="btn" data-act="back">Voltar</button>`;
}

export function resultScreen(v) {
  const r = v.result;
  if (!r) return '<h2>Fim de jogo</h2><button class="btn big accent" data-act="rematch">Revanche</button><button class="btn" data-act="quit">Menu principal</button>';
  const winnerName = r.winner === null || r.winner === undefined ? 'Empate!' : `${esc(r.names[r.winner] || 'Jogador ' + (r.winner + 1))} venceu!`;
  const sub = r.winner === null || r.winner === undefined ? 'Ninguém levou a melhor.' : (r.winner === 0 ? 'Boa tacada.' : 'Bola certa na caçapa.');
  const score = r.mode === 'points' ? `<div class="result-line">Placar: <b>${r.scores[0]}</b> × <b>${r.scores[1]}</b></div>` : '';
  return `
  <h2>${winnerName}</h2>
  <p>${esc(r.reason || sub)}</p>
  ${score}
  <div class="btns">
    <button class="btn big accent" data-act="rematch">Revanche</button>
    <button class="btn big" data-act="quit">Menu principal</button>
  </div>`;
}

export const SCREENS = {
  menu: menuScreen, pause: pauseScreen, settings: settingsScreen, help: helpScreen,
  cues: cuesScreen, local: localScreen, cpu: cpuScreen, lan: lanScreen, result: resultScreen,
};
