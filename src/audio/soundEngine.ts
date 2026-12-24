/**
 * Procedural Web Audio API soundscape for BHOWMAVERSE.
 * Strictly OFF by default and only initialized after explicit user gesture.
 * Generates an evolving dark-ambient harmonic bed, subtle dimensional
 * whooshes on world transitions, portal ignition chord, and delicate UI ticks.
 */

class BhowmaSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private droneFilter: BiquadFilterNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private enabled = false;
  private initialized = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  private init(): void {
    if (this.initialized) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0;
    this.masterGain.connect(this.ctx.destination);

    // Warm dark-ambient drone
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.22;

    this.droneFilter = this.ctx.createBiquadFilter();
    this.droneFilter.type = 'lowpass';
    this.droneFilter.frequency.value = 260;
    this.droneFilter.Q.value = 1.4;

    this.droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);

    const freqs = [55, 55.25, 82.41, 110.18, 164.81];
    const types: OscillatorType[] = ['sine', 'triangle', 'sine', 'triangle', 'sine'];
    const gains = [0.42, 0.16, 0.18, 0.1, 0.05];

    this.droneOscs = freqs.map((f, i) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = types[i];
      osc.frequency.value = f;
      g.gain.value = gains[i];
      osc.connect(g);
      g.connect(this.droneFilter!);
      osc.start();
      return osc;
    });

    // Subtle atmospheric wind bed (filtered noise buffer)
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 3.0;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseFilter.type = 'bandpass';
    this.noiseFilter.frequency.value = 180;
    this.noiseFilter.Q.value = 0.8;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.value = 0.09;

    noise.connect(this.noiseFilter);
    this.noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start();

    this.initialized = true;
  }

  public toggle(): boolean {
    if (!this.enabled) {
      this.init();
      if (!this.ctx || !this.masterGain) return false;
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.45, now, 0.55);
      this.enabled = true;
      this.playTick(520, 0.06);
    } else {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0, now, 0.35);
      }
      this.enabled = false;
    }
    return this.enabled;
  }

  public setWorldTone(baseHz: number): void {
    if (!this.enabled || !this.ctx || this.droneOscs.length < 5) return;
    const now = this.ctx.currentTime;
    const ratios = [1, 1.004, 1.498, 2.003, 2.996];
    this.droneOscs.forEach((osc, i) => {
      osc.frequency.setTargetAtTime(baseHz * ratios[i], now, 1.4);
    });
  }

  public playTransition(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Cinematic sub swell
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(64, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 1.4);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.18, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.6);

    // Filter shimmer sweep
    if (this.droneFilter) {
      this.droneFilter.frequency.cancelScheduledValues(now);
      this.droneFilter.frequency.setValueAtTime(this.droneFilter.frequency.value, now);
      this.droneFilter.frequency.exponentialRampToValueAtTime(760, now + 0.35);
      this.droneFilter.frequency.exponentialRampToValueAtTime(240, now + 1.6);
    }
    if (this.noiseFilter) {
      this.noiseFilter.frequency.cancelScheduledValues(now);
      this.noiseFilter.frequency.setValueAtTime(180, now);
      this.noiseFilter.frequency.exponentialRampToValueAtTime(640, now + 0.4);
      this.noiseFilter.frequency.exponentialRampToValueAtTime(180, now + 1.5);
    }
  }

  public playPortalEnter(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chord = [110, 164.81, 220, 329.63];
    chord.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f * 0.96, now);
      osc.frequency.exponentialRampToValueAtTime(f, now + 0.9);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.1 / (idx * 0.5 + 1), now + 0.45);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 3.4);
    });
    this.playTransition();
  }

  public playTick(freq = 640, volume = 0.04): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.09);
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }
}

export const soundEngine = new BhowmaSoundEngine();
