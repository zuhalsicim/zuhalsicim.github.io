// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * 1D periodic heat diffusion comparing IEEE-754 float32 state updates against float64.
 * Adding a small diffusive tendency onto a large background temperature (such as 288 K) causes
 * most float32 increments to fall below half a ULP and silently round back to zero.
 */

const FLOAT32_GRID_N = 96;
export const FLOAT32_BUMP_K = 0.01;
const SIGMA_CELLS = 9.5;
const DIFFUSION_R = 0.24;

export interface Float32Sim {
  readonly n: number;
  readonly backgroundK: number;
  readonly steps: number;
  readonly initialDelta: Float64Array;
  readonly f64Delta: Float64Array;
  readonly f32Delta: Float64Array;
  readonly droppedPct: number;
  readonly ulpAtBackground: number;
  setBackground(backgroundK: number): void;
  step(count?: number): void;
  reset(): void;
}

/** Exact IEEE-754 float32 unit in the last place at |x|. */
export function float32Ulp(value: number): number {
  const x = Math.fround(Math.abs(value));
  if (x === 0) return Math.pow(2, -149);
  const exp = Math.floor(Math.log2(x));
  return Math.pow(2, exp - 23);
}

export function createFloat32Sim(initialBackgroundK = 288): Float32Sim {
  const n = FLOAT32_GRID_N;
  const initialDelta = new Float64Array(n);
  const f64 = new Float64Array(n);
  const f64Next = new Float64Array(n);
  const f32 = new Float32Array(n);
  const f32Next = new Float32Array(n);
  const f64Delta = new Float64Array(n);
  const f32Delta = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    const d = (i - n / 2) / SIGMA_CELLS;
    initialDelta[i] = FLOAT32_BUMP_K * Math.exp(-0.5 * d * d);
  }

  let backgroundK = initialBackgroundK;
  let steps = 0;
  let totalUpdates = 0;
  let droppedUpdates = 0;

  function syncDeltas(): void {
    const bg32 = Math.fround(backgroundK);
    for (let i = 0; i < n; i++) {
      f64Delta[i] = (f64[i] ?? 0) - backgroundK;
      f32Delta[i] = (f32[i] ?? 0) - bg32;
    }
  }

  function reset(): void {
    steps = 0;
    totalUpdates = 0;
    droppedUpdates = 0;
    for (let i = 0; i < n; i++) {
      const val = backgroundK + (initialDelta[i] ?? 0);
      f64[i] = val;
      f32[i] = Math.fround(val);
    }
    syncDeltas();
  }

  function stepOnce(): void {
    for (let i = 0; i < n; i++) {
      const left = i === 0 ? n - 1 : i - 1;
      const right = i === n - 1 ? 0 : i + 1;

      const c64 = f64[i] ?? 0;
      const lap64 = (f64[left] ?? 0) - 2 * c64 + (f64[right] ?? 0);
      f64Next[i] = c64 + DIFFUSION_R * lap64;

      const c32 = f32[i] ?? 0;
      const lap32 = Math.fround(
        Math.fround((f32[left] ?? 0) - c32) + Math.fround((f32[right] ?? 0) - c32),
      );
      const dq32 = Math.fround(Math.fround(DIFFUSION_R) * lap32);
      const updated = Math.fround(c32 + dq32);
      f32Next[i] = updated;

      if (Math.abs(lap64) > 1e-12) {
        totalUpdates += 1;
        if (updated === c32) {
          droppedUpdates += 1;
        }
      }
    }
    f64.set(f64Next);
    f32.set(f32Next);
    steps += 1;
  }

  function step(count = 1): void {
    for (let s = 0; s < count; s++) {
      stepOnce();
    }
    syncDeltas();
  }

  function setBackground(nextBg: number): void {
    backgroundK = Math.max(0, Math.min(500, Math.round(nextBg)));
    reset();
  }

  reset();

  return {
    n,
    get backgroundK() {
      return backgroundK;
    },
    get steps() {
      return steps;
    },
    initialDelta,
    f64Delta,
    f32Delta,
    get droppedPct() {
      return totalUpdates === 0 ? 0 : (droppedUpdates / totalUpdates) * 100;
    },
    get ulpAtBackground() {
      return float32Ulp(backgroundK);
    },
    setBackground,
    step,
    reset,
  };
}
