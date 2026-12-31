'use client';

export type SoundEffect =
  | 'menuPull'
  | 'menuHover'
  | 'slideChange'
  | 'peel'
  | 'ballHit'
  | 'click';

class SoundController {
  private enabled = false;
  private ctx: AudioContext | null = null;
  private loopGain: GainNode | null = null;
  private loopOsc: OscillatorNode | null = null;
  private listeners = new Set<(on: boolean) => void>();

  isEnabled(): boolean {
    return this.enabled;
  }

  subscribe(fn: (on: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.startAmbientLoop();
      this.play('click');
    } else {
      this.stopAmbientLoop();
    }
    this.listeners.forEach((fn) => fn(this.enabled));
    return this.enabled;
  }

  private startAmbientLoop(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.loopOsc) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 110;
    gain.gain.value = 0.015; // subtle ambient hum below .1 max gain
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    this.loopOsc = osc;
    this.loopGain = gain;
  }

  private stopAmbientLoop(): void {
    if (this.loopOsc) {
      try {
        this.loopOsc.stop();
        this.loopOsc.disconnect();
      } catch {
        // ignore already stopped
      }
      this.loopOsc = null;
    }
    if (this.loopGain) {
      this.loopGain.disconnect();
      this.loopGain = null;
    }
  }

  play(effect: SoundEffect): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const profiles: Record<SoundEffect, { freq: number; endFreq: number; dur: number; type: OscillatorType; vol: number }> = {
      menuPull: { freq: 240, endFreq: 520, dur: 0.14, type: 'triangle', vol: 0.08 },
      menuHover: { freq: 480, endFreq: 620, dur: 0.05, type: 'sine', vol: 0.05 },
      slideChange: { freq: 180, endFreq: 340, dur: 0.16, type: 'triangle', vol: 0.07 },
      peel: { freq: 680, endFreq: 320, dur: 0.12, type: 'sawtooth', vol: 0.04 },
      ballHit: { freq: 140, endFreq: 75, dur: 0.09, type: 'sine', vol: 0.06 },
      click: { freq: 520, endFreq: 380, dur: 0.04, type: 'sine', vol: 0.06 },
    };

    const p = profiles[effect];
    osc.type = p.type;
    osc.frequency.setValueAtTime(p.freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, p.endFreq), now + p.dur);

    gain.gain.setValueAtTime(p.vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + p.dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + p.dur + 0.01);
  }
}

export const soundController = new SoundController();
