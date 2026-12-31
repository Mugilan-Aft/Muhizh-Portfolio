export type ArcPresetKey =
  | 'homeHero'
  | 'aboutLine1'
  | 'aboutLine2'
  | 'news'
  | 'contact'
  | 'footer'
  | 'sliderWord'
  | 'none';

export interface ArcPreset {
  drop: number;
  tilt: number;
  mobileDrop?: number;
  mobileTilt?: number;
}

export const ARC_PRESETS: Record<ArcPresetKey, ArcPreset> = {
  homeHero: { drop: 1.2, tilt: 7, mobileDrop: 2, mobileTilt: 5 },
  aboutLine1: { drop: 1.3, tilt: 7 },
  aboutLine2: { drop: 4.2, tilt: 12 },
  news: { drop: 1.1, tilt: 5.5 },
  contact: { drop: 1.778, tilt: 7 },
  footer: { drop: 0.85, tilt: 7 },
  sliderWord: { drop: 1.3, tilt: 8 },
  none: { drop: 0, tilt: 0 },
};

export interface LetterTransform {
  yVw: number;
  rotateDeg: number;
  dxVw: number;
}

/**
 * Computes per-letter parabolic arc transform per DESIGN.md §2.5:
 * u = 2 * i / (n - 1) - 1
 * y = drop * (1 - u^2) + dy
 * rotate = tilt * u * -1 + dr
 */
export function computeArcLetter(
  index: number,
  total: number,
  preset: ArcPresetKey,
  isMobile = false,
  correction?: { dx?: number; dy?: number; dr?: number }
): LetterTransform {
  if (preset === 'none' || total <= 1) {
    return { yVw: 0, rotateDeg: 0, dxVw: 0 };
  }

  const config = ARC_PRESETS[preset];
  const drop = isMobile && config.mobileDrop !== undefined ? config.mobileDrop : config.drop;
  const tilt = isMobile && config.mobileTilt !== undefined ? config.mobileTilt : config.tilt;

  const u = (2 * index) / (total - 1) - 1;
  const yVw = drop * (1 - u * u) + (correction?.dy ?? 0);
  const rotateDeg = tilt * u * -1 + (correction?.dr ?? 0);
  const dxVw = correction?.dx ?? 0;

  return { yVw, rotateDeg, dxVw };
}

/**
 * Deterministic Fisher-Yates shuffle for letter-rise reveal order.
 */
export function shuffledIndices(count: number, seed = 42): number[] {
  const arr = Array.from({ length: count }, (_, i) => i);
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}
