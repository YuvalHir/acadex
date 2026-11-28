let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!sharedCtx) {
    sharedCtx = new Ctx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(params: {
  freqStart: number;
  freqEnd?: number;
  durationSec: number;
  gainPeak: number;
  type?: OscillatorType;
  delaySec?: number;
}) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + (params.delaySec ?? 0);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = params.type ?? 'sine';
  osc.frequency.setValueAtTime(params.freqStart, start);
  if (params.freqEnd && params.freqEnd !== params.freqStart) {
    osc.frequency.exponentialRampToValueAtTime(params.freqEnd, start + params.durationSec);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(params.gainPeak, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + params.durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + params.durationSec + 0.01);
}

/** Soft, muted mechanical tick on pill tap */
export function playTapTick(enabled: boolean): void {
  if (!enabled) return;
  playTone({
    freqStart: 620,
    freqEnd: 340,
    durationSec: 0.025,
    gainPeak: 0.04,
    type: 'triangle',
  });
}

/** Gentle warm two-note chime on correct answer / combo bump */
export function playSuccessChime(enabled: boolean, combo = 1): void {
  if (!enabled) return;
  const pitchBoost = combo >= 5 ? 1.12 : combo >= 3 ? 1.06 : 1;
  playTone({
    freqStart: 523.25 * pitchBoost,
    durationSec: 0.09,
    gainPeak: 0.06,
    type: 'sine',
  });
  playTone({
    freqStart: 659.25 * pitchBoost,
    durationSec: 0.14,
    gainPeak: 0.065,
    type: 'sine',
    delaySec: 0.06,
  });
}

/** Soft low thud on miss */
export function playMissThud(enabled: boolean): void {
  if (!enabled) return;
  playTone({
    freqStart: 155,
    freqEnd: 92,
    durationSec: 0.12,
    gainPeak: 0.075,
    type: 'sine',
  });
}

/** Warm 3-note arpeggio on Sprint completion */
export function playSprintComplete(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, i) => {
    playTone({
      freqStart: freq,
      durationSec: 0.16,
      gainPeak: 0.06,
      type: 'sine',
      delaySec: i * 0.07,
    });
  });
}
