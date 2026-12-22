// All sound is synthesized, so there are no audio files to load.
export class Sound {
  constructor() { this.muted = false; this.mode = 'calm'; this.last = {}; }
  start() {
    if (this.ctx) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C(); this.out = c.createGain(); this.out.gain.value = this.muted ? 0 : .5; const comp = c.createDynamicsCompressor(); this.out.connect(comp); comp.connect(c.destination);
    const n = this.noiseB = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = n; s.loop = true; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = .05; l.frequency.value = .11; lg.gain.value = .03; l.connect(lg); lg.connect(g.gain); s.connect(f); f.connect(g); g.connect(this.out); s.start(); l.start();
    this.beat = 0; this.next = c.currentTime + .3; this.timer = setInterval(() => this.music(), 120);
  }
  mute(m) { this.muted = m; if (this.out) this.out.gain.value = m ? 0 : .5; }
  tone(f, t, len, vol, type = 'triangle', slide = 0) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0005, t + len); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + len + .02); }
  noise(t, len, vol, freq, type = 'lowpass', q = .7) { const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noiseB; f.type = type; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(Math.max(60, freq * .25), t + len); f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + len); s.connect(f); f.connect(g); g.connect(this.out); s.start(t, Math.random()); s.stop(t + len); }
  music() {
    const c = this.ctx; if (!c || c.state !== 'running') return;
    while (this.next < c.currentTime + .4) {
      const t = this.next, b = this.beat++, bar = (b >> 3) % 8, k = b % 8;
      if (this.mode === 'calm') { // lazy shanty in D dorian
        const root = [146.8, 146.8, 174.6, 130.8, 146.8, 196, 130.8, 146.8][bar], mel = [[0, 3, 7, 10], [12, 10, 7, 5], [4, 7, 12, 9], [7, 4, 2, 0]][bar % 4]; if (k === 0) this.tone(root / 2, t, .9, .12); if (k === 4) this.tone(root * .75, t, .6, .07); if (k % 2 === 0 && Math.random() < .8) this.tone(root * 2 * 2 ** (mel[k / 2] / 12), t, .55, .055, 'triangle'); this.next += .25;
      } else if (this.mode === 'tense') { if (k === 0) { this.tone(73.4, t, 2, .12, 'sawtooth'); this.tone(bar % 2 ? 77.8 : 110, t, 2, .035, 'sawtooth'); } if (k === 0 || k === 3) this.noise(t, .25, .16, 160); this.next += .3; }
      else { if (k % 2 === 0 || k === 3 || k === 7) this.noise(t, .2, k === 0 ? .4 : .2, k === 0 ? 170 : 260); if (k === 0) this.tone(55, t, .3, .2, 'sine', .5); if (k === 0 || k === 3 || k === 6) this.tone([73.4, 73.4, 87.3, 65.4][bar % 4] * (k === 6 ? 1.5 : 1), t, .32, .06, 'sawtooth'); this.next += .19; }
    }
  }
  play(name, vol = 1) {
    const c = this.ctx; if (!c || this.muted || c.state !== 'running') return; const t = c.currentTime; if (t - (this.last[name] || -9) < (name === 'shot' ? .03 : .07)) return; this.last[name] = t;
    const N = (...a) => this.noise(...a), T = (...a) => this.tone(...a);
    switch (name) {
      case 'click': T(620, t, .06, .08, 'square'); break; case 'order': T(440, t, .08, .1); T(660, t + .06, .1, .1); break; case 'bad': T(180, t, .18, .12, 'square', .7); break;
      case 'build': for (let i = 0; i < 3; i++) N(t + i * .1, .06, .3, 1700, 'bandpass', 3); break; case 'done': T(523, t, .2, .1); T(784, t + .1, .3, .1); break;
      case 'shot': N(t, .16, .3 * vol, 2600); T(170, t, .07, .12 * vol, 'square', .4); break; case 'cannon': N(t, .7, .75 * vol, 620); T(95, t, .5, .5 * vol, 'sine', .35); break; case 'boom': N(t, .55, .6 * vol, 420); T(70, t, .4, .4 * vol, 'sine', .4); break; case 'splash': N(t, .5, .22 * vol, 1300); break;
      case 'clash': T(1500 + Math.random() * 900, t, .1, .05 * vol, 'square', .8); N(t, .05, .1 * vol, 4200, 'highpass'); break; case 'hit': N(t, .1, .22 * vol, 700); break; case 'crash': N(t, 1.1, .6 * vol, 850); T(60, t, .8, .3, 'sine', .5); break; case 'fire': N(t, .8, .22 * vol, 1500, 'bandpass'); break;
      case 'bell': for (let i = 0; i < 6; i++) { T(660, t + i * .45, .8, .15, 'sine'); T(1580, t + i * .45, .4, .05, 'sine'); } break; case 'horn': T(146, t, 1.1, .16, 'sawtooth'); T(220, t + .25, 1, .1, 'sawtooth'); break;
      case 'coin': T(1200, t, .07, .05, 'square'); T(1700, t + .06, .1, .05, 'square'); break; case 'rout': T(330, t, .5, .12, 'sawtooth', .5); break; case 'cheer': case 'win': [392, 523, 659, 784].forEach((f, i) => T(f, t + i * .13, .5, .13)); break; case 'lose': [330, 294, 247, 196].forEach((f, i) => T(f, t + i * .24, .6, .13)); break;
    }
  }
}
