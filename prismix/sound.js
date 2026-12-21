// 聲音：和 Prismix 相同的濾波器公式（ToneCurve、ApoConfig），接到瀏覽器的 Web Audio 上。
'use strict';

const TONE = [['lowshelf', 200, 'bass'], ['peaking', 1000, 'mid'], ['highshelf', 4000, 'treble']];
const TONE_Q = .7071, BAND_Q = 1.1, HEADROOM_DB = -3;
const fromDb = (db) => 10 ** (db / 20);

/** 一個濾波器在某個頻率的增減益（dB）。 */
function filterDb(type, f0, gain, q, hz, rate) {
  if (!gain) return 0;
  const a = 10 ** (gain / 40), w = Math.tan(Math.PI * hz / rate) / Math.tan(Math.PI * f0 / rate), w2 = w * w, r = w * Math.sqrt(a) / q;
  const size = (re, im) => re * re + im * im;
  if (type === 'lowshelf') return 10 * Math.log10(a * a * size(a - w2, r) / size(1 - a * w2, r));
  if (type === 'highshelf') return 10 * Math.log10(a * a * size(1 - a * w2, r) / size(a - w2, r));
  return 10 * Math.log10(size(1 - w2, w * a / q) / size(1 - w2, w / (a * q)));
}

/** 相鄰推桿會互相重疊，扣掉之後，每個頻率才會等於它的推桿。 */
function solveBands(wanted, rate) {
  const gains = [...wanted];
  for (let round = 0; round < 100; round++) {
    const missing = BAND_HZ.map((hz, i) => wanted[i] - BAND_HZ.reduce((sum, own, j) => sum + filterDb('peaking', own, gains[j], BAND_Q, hz, rate), 0));
    if (missing.every((x) => Math.abs(x) < .005)) break;
    missing.forEach((x, i) => { gains[i] += .7 * x; });
  }
  return gains;
}

const SUB_MATCH_DB = 6;
const slopeDb = (ratio) => -20 * Math.log10(1 + ratio ** 4); // 24 dB／八度的低通；倒過來就是高通。

/** 目前設定的所有曲線。 */
function soundOf(s, bands, rate = 48000) {
  const solved = s.eqOn ? solveBands(bands, rate) : bands.map(() => 0);
  const toneOnly = (hz) => TONE.reduce((sum, [type, f0, key]) => sum + filterDb(type, f0, s[key], TONE_Q, hz, rate), 0);
  const eqOnly = (hz) => BAND_HZ.reduce((sum, f0, i) => sum + filterDb('peaking', f0, solved[i], BAND_Q, hz, rate), 0);
  const tone = (hz) => toneOnly(hz) + eqOnly(hz);
  return { solved, toneOnly, eqOnly, tone, front: (hz) => tone(hz) + slopeDb(s.cross / hz) + s.front, sub: (hz) => tone(hz) + slopeDb(hz / s.cross) + s.sub };
}

class Sound {
  constructor() { this.ctx = null; this.source = 'band'; this.playing = false; this.buffers = {}; }

  async start() {
    if (!this.ctx) this.build();
    await this.ctx.resume();
    const buffer = this.buffers[this.source] ??= await (this.source === 'noise' ? this.noise() : this.music(this.source === 'low'));
    this.node?.stop();
    this.node = new AudioBufferSourceNode(this.ctx, { buffer, loop: true });
    this.node.connect(this.input); this.node.start();
    this.playing = true;
  }

  stop() { this.node?.stop(); this.node = null; this.playing = false; }

  build() {
    // 固定 48 kHz：有些音效卡開到 192 kHz，合成會變慢，頻譜也會變粗。
    const c = this.ctx = new AudioContext({ sampleRate: 48000 }), filter = (type, frequency, Q) => new BiquadFilterNode(c, { type, frequency, Q });
    this.input = new GainNode(c, { gain: fromDb(HEADROOM_DB) });
    this.tone = TONE.map(([type, hz]) => filter(type, hz, TONE_Q));
    this.bands = BAND_HZ.map((hz) => filter('peaking', hz, BAND_Q));
    this.touch = filter('peaking', 1000, 1);
    const last = [...this.tone, ...this.bands, this.touch].reduce((from, to) => from.connect(to), this.input);

    const butterworth = 20 * Math.log10(TONE_Q); // 低通和高通的 Q 在 Web Audio 裡以 dB 表示。
    this.high = [0, 1].map(() => filter('highpass', 80, butterworth)); this.low = [0, 1].map(() => filter('lowpass', 80, butterworth));
    this.front = new GainNode(c); this.subMono = new GainNode(c, { channelCount: 1, channelCountMode: 'explicit' }); this.sub = new GainNode(c);
    last.connect(this.high[0]).connect(this.high[1]).connect(this.front);
    last.connect(this.subMono).connect(this.low[0]).connect(this.low[1]).connect(this.sub);

    // Windows 最後的限幅，再來才是 MASTER。
    this.limiter = new DynamicsCompressorNode(c, { threshold: -1, knee: 0, ratio: 20, attack: .001, release: .12 });
    this.master = new GainNode(c, { gain: 0 });
    this.front.connect(this.limiter); this.sub.connect(this.limiter); this.limiter.connect(this.master).connect(c.destination);
    this.meters = { front: new AnalyserNode(c, { fftSize: 4096 }), sub: new AnalyserNode(c, { fftSize: 4096 }) }; this.front.connect(this.meters.front); this.sub.connect(this.meters.sub);
    this.spectrum = new AnalyserNode(c, { fftSize: 8192, smoothingTimeConstant: .78 }); this.limiter.connect(this.spectrum);
    this.wave = new AnalyserNode(c, { fftSize: 2048 }); this.input.connect(this.wave);
    this.bins = new Float32Array(this.spectrum.frequencyBinCount); this.samples = new Float32Array(4096); this.bytes = new Uint8Array(2048);
  }

  get rate() { return this.ctx?.sampleRate ?? 48000; }

  apply(s, sound) {
    if (!this.ctx) return;
    const set = (param, value) => param.setTargetAtTime(value, this.ctx.currentTime, .015);
    this.tone.forEach((f, i) => set(f.gain, s[TONE[i][2]]));
    this.bands.forEach((f, i) => set(f.gain, sound.solved[i]));
    [...this.high, ...this.low].forEach((f) => set(f.frequency, s.cross));
    set(this.front.gain, s.frontMute ? 0 : fromDb(s.front));
    // 實際接線時 SUB 的旋鈕會調到 -6 剛好平衡，網頁用 SUB_MATCH_DB 補上這一段。
    set(this.sub.gain, s.subMute ? 0 : fromDb(s.sub + SUB_MATCH_DB));
    set(this.master.gain, s.masterMute ? 0 : .62 * (s.master / 100) ** 1.6);
  }

  touchBand(i) {
    if (!this.ctx) return;
    if (i >= 0) this.touch.frequency.value = BAND_HZ[i];
    this.touch.gain.setTargetAtTime(i >= 0 ? 9 : 0, this.ctx.currentTime, .03);
  }

  /** 0..1：十個頻段現在有多大聲。 */
  levels() {
    this.spectrum.getFloatFrequencyData(this.bins);
    const per = this.rate / this.spectrum.fftSize;
    return BAND_HZ.map((hz, i) => {
      let top = -120;
      for (let k = Math.max(1, Math.floor(hz / 1.35 / per)); k <= Math.min(this.bins.length - 1, Math.ceil(hz * 1.35 / per)); k++) top = Math.max(top, this.bins[k]);
      return Math.min(1, Math.max(0, (top + 74 + i * 2.6) / 52));
    });
  }

  /** 哪一路頂到數位滿格；which 是 front 或 sub。 */
  isPeaking(which) { const full = which === 'sub' ? .98 * fromDb(SUB_MATCH_DB) : .98; this.meters[which].getFloatTimeDomainData(this.samples); return this.samples.some((x) => Math.abs(x) >= full); }
  waveform() { this.wave.getByteTimeDomainData(this.bytes); return this.bytes; }

  async noise() {
    const rate = this.rate, buffer = new AudioBuffer({ numberOfChannels: 2, length: rate * 6, sampleRate: rate });
    for (let ch = 0; ch < 2; ch++) {
      const out = buffer.getChannelData(ch), b = [0, 0, 0, 0, 0, 0, 0], p = [.99886, .99332, .969, .8665, .55, -.7616], k = [.0555179, .0750759, .153852, .3104856, .5329522, -.016898];
      for (let i = 0; i < out.length; i++) { const w = Math.random() * 2 - 1; let sum = b[6] + w * .5362; for (let n = 0; n < 6; n++) sum += b[n] = p[n] * b[n] + w * k[n]; b[6] = w * .115926; out[i] = sum * .075; }
    }
    return buffer;
  }

  /** 四小節的原創小段落，直接合成。多算一輪，讓尾音接得回開頭。 */
  async music(lowOnly) {
    const beat = .6, bar = beat * 4, length = bar * 4, rate = this.rate, c = new OfflineAudioContext(2, Math.round(length * 2 * rate), rate), out = new GainNode(c, { gain: .5 });
    out.connect(c.destination);
    const hiss = new AudioBuffer({ length: rate, sampleRate: rate }), data = hiss.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const fade = (t, peak, time, attack = .004) => { const g = new GainNode(c, { gain: 0 }); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + time); return g; };
    const osc = (t, type, hz, peak, time, { pan = 0, attack, cutoff } = {}) => {
      const o = new OscillatorNode(c, { type, frequency: hz }), g = fade(t, peak, time, attack), p = new StereoPannerNode(c, { pan });
      (cutoff ? o.connect(new BiquadFilterNode(c, { type: 'lowpass', frequency: cutoff })) : o).connect(g).connect(p).connect(out); o.start(t); o.stop(t + time + .05); return o;
    };
    const burst = (t, type, hz, peak, time, pan = 0) => { const n = new AudioBufferSourceNode(c, { buffer: hiss }); n.connect(new BiquadFilterNode(c, { type, frequency: hz, Q: .8 })).connect(fade(t, peak, time, .001)).connect(new StereoPannerNode(c, { pan })).connect(out); n.start(t, Math.random() * .4); n.stop(t + time + .02); };
    const chords = [[55, [220, 261.6, 329.6, 493.9]], [43.65, [220, 261.6, 349.2, 440]], [65.4, [196, 261.6, 329.6, 392]], [49, [196, 246.9, 293.7, 440]]];
    const tune = [0, 2, 1, 3, 2, 1, 3, 2];
    for (let b = 0; b < 8; b++) {
      const t = b * bar, [root, notes] = chords[b % 4];
      for (const at of [0, 1.5, 2, 3.25]) { const kick = osc(t + at * beat, 'sine', 120, at % 1 ? .5 : .85, .32); kick.frequency.setValueAtTime(125, t + at * beat); kick.frequency.exponentialRampToValueAtTime(46, t + at * beat + .09); }
      for (const [at, time] of [[0, 1.3], [1.5, .4], [2, .9], [3, .8]]) { osc(t + at * beat, 'sine', root, .5, time * beat + .25, { attack: .012 }); osc(t + at * beat, 'triangle', root * 2, .17, time * beat, { attack: .01, cutoff: 500 }); }
      if (lowOnly) continue;
      for (const at of [1, 3]) { burst(t + at * beat, 'bandpass', 1900, 1.3, .2); osc(t + at * beat, 'triangle', 190, .5, .12); }
      for (let i = 0; i < 16; i++) burst(t + i * beat / 4, 'highpass', 8200, i % 4 === 2 ? .26 : .12, i % 4 === 2 ? .12 : .045, .3);
      notes.forEach((hz, i) => { for (const detune of [-1.2, 1.2]) osc(t, 'sawtooth', hz + detune, .085, bar * 1.05, { pan: (i - 1.5) * .4, attack: .12, cutoff: 1500 }); });
      tune.forEach((n, i) => osc(t + i * beat / 2, 'triangle', notes[n] * 4, .14, .42, { pan: i % 2 ? .5 : -.5 }));
    }
    const all = await c.startRendering(), start = Math.round(length * rate), loop = new AudioBuffer({ numberOfChannels: 2, length: start, sampleRate: rate });
    let top = 0; for (let ch = 0; ch < 2; ch++) for (const x of all.getChannelData(ch).subarray(start)) top = Math.max(top, Math.abs(x));
    for (let ch = 0; ch < 2; ch++) loop.copyToChannel(all.getChannelData(ch).subarray(start, start * 2).map((x) => x / top * .9), ch);
    return loop;
  }
}
