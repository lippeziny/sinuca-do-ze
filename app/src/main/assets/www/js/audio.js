// audio.js — small WebAudio synth: clicks, pots, horn and bar ambience. No audio assets.

export class Sfx {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.on = true;
    this.last = {};
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
      } catch (e) {
        return;
      }
      this.master = this.ctx.createGain();
      this.master.gain.value = this.on ? 0.85 : 0;
      this.master.connect(this.ctx.destination);
      const len = Math.floor(this.ctx.sampleRate * 0.6);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      this._ambience();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setEnabled(v) {
    this.on = !!v;
    if (this.master) this.master.gain.value = this.on ? 0.85 : 0;
  }

  _ambience() {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 260; lp.Q.value = 0.4;
    const g = this.ctx.createGain();
    g.gain.value = 0.045;
    src.connect(lp); lp.connect(g); g.connect(this.master);
    src.start();
    // slow bar-room swell
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lg = this.ctx.createGain();
    lg.gain.value = 0.018;
    lfo.connect(lg); lg.connect(g.gain);
    lfo.start();
    // rain hiss on the windows
    const rn = this.ctx.createBufferSource();
    rn.buffer = this.noiseBuf; rn.loop = true;
    const rhp = this.ctx.createBiquadFilter();
    rhp.type = 'highpass'; rhp.frequency.value = 3800;
    const rg = this.ctx.createGain(); rg.gain.value = 0.011;
    rn.connect(rhp); rhp.connect(rg); rg.connect(this.master);
    rn.start();
    // gusting wind on the street
    const wn = this.ctx.createBufferSource();
    wn.buffer = this.noiseBuf; wn.loop = true;
    const wbp = this.ctx.createBiquadFilter();
    wbp.type = 'bandpass'; wbp.frequency.value = 480; wbp.Q.value = 0.8;
    const wg = this.ctx.createGain(); wg.gain.value = 0.016;
    wn.connect(wbp); wbp.connect(wg); wg.connect(this.master);
    wn.start();
    const wl = this.ctx.createOscillator(); wl.frequency.value = 0.09;
    const wlg = this.ctx.createGain(); wlg.gain.value = 0.012;
    wl.connect(wlg); wlg.connect(wg.gain); wl.start();
    const wl2 = this.ctx.createOscillator(); wl2.frequency.value = 0.037;
    const wlg2 = this.ctx.createGain(); wlg2.gain.value = 140;
    wl2.connect(wlg2); wlg2.connect(wbp.frequency); wl2.start();
  }

  _panned(pan) {
    if (this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan || 0));
      p.connect(this.master);
      return p;
    }
    return this.master;
  }

  // car crossing outside: band-passed noise swelling past, panned left to right
  passBy(pan = 0, speed = 7) {
    if (!this.on || !this.ctx || this.ctx.state === 'suspended') return;
    const t = this.ctx.currentTime, dur = 2.4;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.9;
    const f0 = 150 + speed * 9;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(f0 * 3.0, t + dur * 0.45);
    f.frequency.exponentialRampToValueAtTime(f0, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.085, t + dur * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const out = this._panned(pan);
    src.connect(f); f.connect(g); g.connect(out);
    src.start(t, Math.random() * 0.4); src.stop(t + dur + 0.05);
  }

  // gull cry: two descending chirps with a vibrato on pitch
  gull(pan = 0) {
    if (!this.on || !this.ctx || this.ctx.state === 'suspended') return;
    const t = this.ctx.currentTime;
    const out = this._panned(pan);
    for (const [dt, base] of [[0, 1680], [0.34, 1520]]) {
      const o = this.ctx.createOscillator(); o.type = 'triangle';
      o.frequency.setValueAtTime(base, t + dt);
      o.frequency.exponentialRampToValueAtTime(base * 1.22, t + dt + 0.08);
      o.frequency.exponentialRampToValueAtTime(base * 0.62, t + dt + 0.3);
      const v = this.ctx.createOscillator(); v.frequency.value = 26;
      const vg = this.ctx.createGain(); vg.gain.value = 45;
      v.connect(vg); vg.connect(o.frequency);
      const g = this.ctx.createGain();
      this._env(g, t + dt, 0.05, 0.035, 0.3);
      o.connect(g); g.connect(out);
      o.start(t + dt); o.stop(t + dt + 0.42);
      v.start(t + dt); v.stop(t + dt + 0.42);
    }
  }

  _env(gainNode, t0, attack, peak, dur) {
    const g = gainNode.gain;
    g.setValueAtTime(0.0001, t0);
    g.exponentialRampToValueAtTime(Math.max(0.0003, peak), t0 + attack);
    g.exponentialRampToValueAtTime(0.0001, t0 + attack + dur);
  }

  _noise(t0, type, freq, q, peak, dur, sweepTo) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t0);
    f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
    const g = this.ctx.createGain();
    this._env(g, t0, 0.002, peak, dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t0, Math.random() * 0.3);
    src.stop(t0 + dur + 0.06);
  }

  _tone(t0, type, f0, f1, peak, dur) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    const g = this.ctx.createGain();
    this._env(g, t0, 0.004, peak, dur);
    o.connect(g); g.connect(this.master);
    o.start(t0);
    o.stop(t0 + dur + 0.06);
  }

  play(s) {
    if (!s || !this.on || !this.ctx || this.ctx.state === 'suspended') return;
    const t = this.ctx.currentTime;
    const p = Math.max(0, Math.min(1, s.power ?? 0.5));
    const gap = s.type === 'pocket' || s.type === 'cue' || s.type === 'ui' ? 0.03 : 0.02;
    if (this.last[s.type] !== undefined && t - this.last[s.type] < gap) return;
    this.last[s.type] = t;
    switch (s.type) {
      case 'ball': {
        const vol = 0.07 + 0.4 * p;
        this._tone(t, 'triangle', 1150 + p * 900 - Math.random() * 120, 620, vol * 0.55, 0.045);
        this._noise(t, 'bandpass', 2500 + p * 1500, 1.2, vol, 0.032);
        break;
      }
      case 'rail': {
        const vol = 0.05 + 0.32 * p;
        this._tone(t, 'sine', 150 + p * 35, 68, vol * 0.85, 0.10);
        this._noise(t, 'lowpass', 620, 0.8, vol * 0.65, 0.06);
        break;
      }
      case 'pocket': {
        this._noise(t, 'lowpass', 900, 0.7, 0.4, 0.26, 160);
        this._tone(t, 'sine', 185, 68, 0.3, 0.16);
        this._noise(t, 'bandpass', 2100, 2, 0.1, 0.03);
        break;
      }
      case 'cue': {
        const vol = 0.2 + 0.5 * p;
        this._noise(t, 'highpass', 2100, 0.8, vol * 0.8, 0.028);
        this._tone(t, 'triangle', 520 + p * 240, 230, vol * 0.7, 0.035);
        break;
      }
      case 'foul': {
        this._tone(t, 'sawtooth', 235, 200, 0.09, 0.16);
        this._tone(t + 0.17, 'sawtooth', 180, 148, 0.09, 0.24);
        break;
      }
      case 'win': {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this._tone(t + i * 0.11, 'triangle', f, f, 0.2, 0.24);
          this._tone(t + i * 0.11, 'sine', f * 2, f * 2, 0.05, 0.18);
        });
        break;
      }
      case 'lose': {
        [392, 329.63, 261.63].forEach((f, i) => this._tone(t + i * 0.14, 'sawtooth', f, f * 0.98, 0.085, 0.28));
        break;
      }
      case 'start': {
        this._tone(t, 'triangle', 392, 392, 0.18, 0.12);
        this._tone(t + 0.12, 'triangle', 587.33, 587.33, 0.2, 0.2);
        break;
      }
      case 'ui': {
        this._noise(t, 'bandpass', 1700, 2, 0.12, 0.024);
        break;
      }
    }
  }
}
