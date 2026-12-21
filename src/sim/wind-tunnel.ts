// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * Lightweight 2D lattice-Boltzmann wind tunnel (D2Q9, two-relaxation-time collision, halfway
 * bounce-back walls, Zou-He velocity inlet and pressure outlet, periodic top/bottom, and a viscous
 * outlet sponge). Tuned for smooth 60 FPS interaction on mobile phones and desktops.
 */

export const TUNNEL_NX = 128;
export const TUNNEL_NY = 56;
export const CARGO_X0 = 32;
export const CARGO_X1 = 36;
export const CARGO_Y0 = 22;
export const CARGO_Y1 = 33;
const CARGO_D = CARGO_Y1 - CARGO_Y0 + 1;

const U_IN = 0.075;
const RE = 220;
const DAMPING_RE = 8;
const DAMPING_COLS = 22;
const INLET_SPONGE_COLS = 8;
const OUTLET_SPONGE_COLS = 18;
const BUILD_X_MIN = 10;
const BUILD_X_MAX = TUNNEL_NX - 20;
const BUILD_Y_MIN = 4;
const BUILD_Y_MAX = TUNNEL_NY - 5;

const W0 = 4 / 9;
const W1 = 1 / 9;
const W5 = 1 / 36;

const EAST = 1 << 1;
const NORTH = 1 << 2;
const WEST = 1 << 3;
const SOUTH = 1 << 4;
const NE = 1 << 5;
const NW = 1 << 6;
const SW = 1 << 7;
const SE = 1 << 8;

const CX = [0, 1, 0, -1, 0, 1, -1, -1, 1] as const;
const CY = [0, 0, 1, 0, -1, 1, 1, -1, -1] as const;

export type WindPreset = "bare" | "wedge" | "teardrop";
export type WindChannel = "final" | "velocity" | "vorticity" | "mask";

export interface TunnelMetrics {
  readonly steps: number;
  readonly drag: number;
  readonly baselineDrag: number;
  /** Positive means drag reduction (e.g. 28 means 28% lower drag than bare cargo). */
  readonly reductionPct: number;
  readonly ratio: number;
  readonly settled: boolean;
  /** 0 to 100 progress toward the 90-step settling threshold after the latest shape edit. */
  readonly settlePct: number;
}

export interface WindTunnelSim {
  readonly nx: number;
  readonly ny: number;
  readonly cargoMask: Uint8Array;
  readonly fairingMask: Uint8Array;
  readonly solid: Uint8Array;
  step(): boolean;
  stepMany(count: number): boolean;
  resetFlow(): void;
  applyPreset(preset: WindPreset): { readonly nosePct: number; readonly tailPct: number };
  applyParametric(nosePct: number, tailPct: number): void;
  paintSegment(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    mode: "paint" | "erase",
    radius?: number,
  ): boolean;
  encodeFairing(): string;
  importFairing(encoded: string): boolean;
  setGhostFairing(encoded: string | null): boolean;
  getMetrics(): TunnelMetrics;
  renderToRgba(rgba: Uint8ClampedArray, channel?: WindChannel): void;
  lastDrag?: () => number;
}

const BUILD_W = BUILD_X_MAX - BUILD_X_MIN + 1;
const BUILD_H = BUILD_Y_MAX - BUILD_Y_MIN + 1;
const BUILD_BITS = BUILD_W * BUILD_H;

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function base64UrlToBytes(text: string): Uint8Array | null {
  if (!/^[A-Za-z0-9\-_]+$/.test(text) || text.length > 4096) return null;
  const padded = text
    .replaceAll("-", "+")
    .replaceAll("_", "/")
    .padEnd(Math.ceil(text.length / 4) * 4, "=");
  try {
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

/** RLE-encodes the build-region fairing bitmap into a compact URL-safe token. */
export function encodeFairingMask(fairingMask: Uint8Array): string {
  const runs: number[] = [];
  let current = 0;
  let count = 0;
  for (let i = BUILD_X_MIN; i <= BUILD_X_MAX; i++) {
    for (let j = BUILD_Y_MIN; j <= BUILD_Y_MAX; j++) {
      const bit = fairingMask[idx(i, j)] !== 0 ? 1 : 0;
      if (bit === current && count < 65535) {
        count += 1;
      } else {
        runs.push(count);
        current = bit;
        count = 1;
      }
    }
  }
  runs.push(count);
  // Varint encode each run length (starts implicitly at value 0).
  const bytes: number[] = [1];
  for (const run of runs) {
    let n = run;
    while (n >= 0x80) {
      bytes.push((n & 0x7f) | 0x80);
      n >>>= 7;
    }
    bytes.push(n);
  }
  return bytesToBase64Url(new Uint8Array(bytes));
}

/** Decodes a fairing token into a full-grid mask, returning null on invalid or oversized input. */
export function decodeFairingMask(encoded: string): Uint8Array | null {
  const bytes = base64UrlToBytes(encoded);
  if (!bytes || bytes.length < 2 || bytes[0] !== 1) return null;
  const runs: number[] = [];
  let pos = 1;
  let total = 0;
  while (pos < bytes.length) {
    let value = 0;
    let shift = 0;
    while (pos < bytes.length) {
      const b = bytes[pos++] ?? 0;
      value |= (b & 0x7f) << shift;
      if ((b & 0x80) === 0) break;
      shift += 7;
      if (shift > 21) return null;
    }
    if (value < 0 || total + value > BUILD_BITS) return null;
    runs.push(value);
    total += value;
  }
  if (total !== BUILD_BITS) return null;

  const mask = new Uint8Array(TUNNEL_NX * TUNNEL_NY);
  let bit = 0;
  let i = BUILD_X_MIN;
  let j = BUILD_Y_MIN;
  for (const run of runs) {
    for (let s = 0; s < run; s++) {
      if (bit === 1) mask[idx(i, j)] = 1;
      j += 1;
      if (j > BUILD_Y_MAX) {
        j = BUILD_Y_MIN;
        i += 1;
      }
    }
    bit = 1 - bit;
  }
  return mask;
}

const PRESET_PARAMS: Readonly<
  Record<WindPreset, { readonly nosePct: number; readonly tailPct: number }>
> = {
  bare: { nosePct: 0, tailPct: 0 },
  wedge: { nosePct: 60, tailPct: 45 },
  teardrop: { nosePct: 60, tailPct: 100 },
};

function idx(i: number, j: number): number {
  return i * TUNNEL_NY + j;
}

function buildCargoMask(): Uint8Array {
  const mask = new Uint8Array(TUNNEL_NX * TUNNEL_NY);
  for (let i = CARGO_X0; i <= CARGO_X1; i++) {
    for (let j = CARGO_Y0; j <= CARGO_Y1; j++) {
      mask[idx(i, j)] = 1;
    }
  }
  return mask;
}

function buildRelaxationRates(): {
  readonly omegaEven: Float32Array;
  readonly omegaOdd: Float32Array;
} {
  const viscosity = (U_IN * CARGO_D) / RE;
  const thicker = Math.max(RE / DAMPING_RE, 1) - 1;
  const omegaEven = new Float32Array(TUNNEL_NX);
  const omegaOdd = new Float32Array(TUNNEL_NX);
  for (let i = 0; i < TUNNEL_NX; i++) {
    const wayIn = Math.max((i + 0.5 - TUNNEL_NX) / DAMPING_COLS + 1, 0);
    const tauEven = 3 * viscosity * (1 + thicker * wayIn * wayIn) + 0.5;
    const tauOdd = 0.5 + 3 / 16 / (tauEven - 0.5);
    omegaEven[i] = 1 / tauEven;
    omegaOdd[i] = 1 / tauOdd;
  }
  return { omegaEven, omegaOdd };
}

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/**
 * Steady time-averaged bare-cargo drag coefficient measured on this exact 128 x 56 grid
 * (550 warmup + 450 sample steps, verified by unit tests against measureBareCargoDrag()).
 */
export const BARE_CARGO_BASELINE_DRAG = 1.663;

export function measureBareCargoDrag(warmupSteps = 550, sampleSteps = 450): number {
  const sim = createWindTunnelInternal(BARE_CARGO_BASELINE_DRAG);
  sim.stepMany(warmupSteps);
  let sum = 0;
  for (let s = 0; s < sampleSteps; s++) {
    sim.step();
    sum += sim.lastDrag();
  }
  return sum / sampleSteps;
}

interface InternalWindTunnel extends WindTunnelSim {
  lastDrag(): number;
}

function createWindTunnelInternal(baselineDrag: number): InternalWindTunnel {
  const cells = TUNNEL_NX * TUNNEL_NY;
  const { omegaEven, omegaOdd } = buildRelaxationRates();
  const forceToCoefficient = 2 / (U_IN * U_IN * CARGO_D);

  const f0 = new Float32Array(cells);
  const f1 = new Float32Array(cells);
  const f2 = new Float32Array(cells);
  const f3 = new Float32Array(cells);
  const f4 = new Float32Array(cells);
  const f5 = new Float32Array(cells);
  const f6 = new Float32Array(cells);
  const f7 = new Float32Array(cells);
  const f8 = new Float32Array(cells);

  const g0 = new Float32Array(cells);
  const g1 = new Float32Array(cells);
  const g2 = new Float32Array(cells);
  const g3 = new Float32Array(cells);
  const g4 = new Float32Array(cells);
  const g5 = new Float32Array(cells);
  const g6 = new Float32Array(cells);
  const g7 = new Float32Array(cells);
  const g8 = new Float32Array(cells);

  const uxBuf = new Float32Array(cells);
  const uyBuf = new Float32Array(cells);

  const cargoMask = buildCargoMask();
  const fairingMask = new Uint8Array(cells);
  let ghostMask: Uint8Array | null = null;
  const solid = new Uint8Array(cells);
  const walls = new Uint16Array(cells);

  let steps = 0;
  let stepsSinceShape = 0;
  let lastInstantDrag = baselineDrag;
  let dragEma = baselineDrag;

  function setEquilibriumAt(k: number, ux: number, uy: number): void {
    const usq = 1.5 * (ux * ux + uy * uy);
    f0[k] = g0[k] = W0 * (1 - usq);
    let cu = 3 * ux;
    f1[k] = g1[k] = W1 * (1 + cu + 0.5 * cu * cu - usq);
    f3[k] = g3[k] = W1 * (1 - cu + 0.5 * cu * cu - usq);
    cu = 3 * uy;
    f2[k] = g2[k] = W1 * (1 + cu + 0.5 * cu * cu - usq);
    f4[k] = g4[k] = W1 * (1 - cu + 0.5 * cu * cu - usq);
    cu = 3 * (ux + uy);
    f5[k] = g5[k] = W5 * (1 + cu + 0.5 * cu * cu - usq);
    f7[k] = g7[k] = W5 * (1 - cu + 0.5 * cu * cu - usq);
    cu = 3 * (uy - ux);
    f6[k] = g6[k] = W5 * (1 + cu + 0.5 * cu * cu - usq);
    f8[k] = g8[k] = W5 * (1 - cu + 0.5 * cu * cu - usq);
  }

  function rebuildWallsAndHeal(): void {
    for (let k = 0; k < cells; k++) {
      const nextSolid = (cargoMask[k] ?? 0) | (fairingMask[k] ?? 0);
      if (solid[k] === 1 && nextSolid === 0) {
        setEquilibriumAt(k, U_IN * 0.4, 0);
      }
      solid[k] = nextSolid;
    }
    walls.fill(0);
    for (let i = 0; i < TUNNEL_NX; i++) {
      for (let j = 0; j < TUNNEL_NY; j++) {
        const k = idx(i, j);
        if (solid[k] !== 0) continue;
        let mask = 0;
        for (let d = 1; d < 9; d++) {
          const ni = i + (CX[d] ?? 0);
          if (ni < 0 || ni >= TUNNEL_NX) continue;
          const nj = (j + (CY[d] ?? 0) + TUNNEL_NY) % TUNNEL_NY;
          if (solid[idx(ni, nj)] !== 0) {
            mask |= 1 << d;
          }
        }
        walls[k] = mask;
      }
    }
    stepsSinceShape = 0;
  }

  function resetFlow(): void {
    steps = 0;
    stepsSinceShape = 0;
    lastInstantDrag = baselineDrag;
    dragEma = baselineDrag;
    for (let i = 0; i < TUNNEL_NX; i++) {
      const uy = 0.012 * U_IN * Math.sin((4 * Math.PI * (i + 0.5)) / TUNNEL_NX);
      for (let j = 0; j < TUNNEL_NY; j++) {
        setEquilibriumAt(idx(i, j), U_IN, uy);
      }
    }
  }

  function step(): boolean {
    for (let k = 0; k < cells; k++) {
      if (solid[k] !== 0) continue;
      const col = (k / TUNNEL_NY) | 0;
      const oe = omegaEven[col] ?? 1.8;
      const oo = omegaOdd[col] ?? 1.0;

      const a0 = f0[k] ?? 0;
      const a1 = f1[k] ?? 0;
      const a2 = f2[k] ?? 0;
      const a3 = f3[k] ?? 0;
      const a4 = f4[k] ?? 0;
      const a5 = f5[k] ?? 0;
      const a6 = f6[k] ?? 0;
      const a7 = f7[k] ?? 0;
      const a8 = f8[k] ?? 0;

      const rho = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8;
      const invRho = rho > 1e-6 ? 1 / rho : 1;
      const ux = (a1 - a3 + a5 - a6 - a7 + a8) * invRho;
      const uy = (a2 - a4 + a5 + a6 - a7 - a8) * invRho;
      const usq = 1.5 * (ux * ux + uy * uy);

      g0[k] = a0 - oe * (a0 - W0 * rho * (1 - usq));

      let cu = 3 * ux;
      let even = W1 * rho * (1 + 0.5 * cu * cu - usq);
      let odd = W1 * rho * cu;
      let dEven = oe * (0.5 * (a1 + a3) - even);
      let dOdd = oo * (0.5 * (a1 - a3) - odd);
      g1[k] = a1 - dEven - dOdd;
      g3[k] = a3 - dEven + dOdd;

      cu = 3 * uy;
      even = W1 * rho * (1 + 0.5 * cu * cu - usq);
      odd = W1 * rho * cu;
      dEven = oe * (0.5 * (a2 + a4) - even);
      dOdd = oo * (0.5 * (a2 - a4) - odd);
      g2[k] = a2 - dEven - dOdd;
      g4[k] = a4 - dEven + dOdd;

      cu = 3 * (ux + uy);
      even = W5 * rho * (1 + 0.5 * cu * cu - usq);
      odd = W5 * rho * cu;
      dEven = oe * (0.5 * (a5 + a7) - even);
      dOdd = oo * (0.5 * (a5 - a7) - odd);
      g5[k] = a5 - dEven - dOdd;
      g7[k] = a7 - dEven + dOdd;

      cu = 3 * (uy - ux);
      even = W5 * rho * (1 + 0.5 * cu * cu - usq);
      odd = W5 * rho * cu;
      dEven = oe * (0.5 * (a6 + a8) - even);
      dOdd = oo * (0.5 * (a6 - a8) - odd);
      g6[k] = a6 - dEven - dOdd;
      g8[k] = a8 - dEven + dOdd;
    }

    let fx = 0;
    const last = TUNNEL_NX - 1;
    for (let i = 0; i < TUNNEL_NX; i++) {
      const west = i > 0;
      const east = i < last;
      const colOffset = i * TUNNEL_NY;
      for (let j = 0; j < TUNNEL_NY; j++) {
        const k = colOffset + j;
        if (solid[k] !== 0) continue;
        const below = j === 0 ? TUNNEL_NY - 1 : j - 1;
        const above = j === TUNNEL_NY - 1 ? 0 : j + 1;
        const wall = walls[k] ?? 0;

        f0[k] = g0[k] ?? 0;
        f2[k] = (wall & SOUTH) !== 0 ? (g4[k] ?? 0) : (g2[colOffset + below] ?? 0);
        f4[k] = (wall & NORTH) !== 0 ? (g2[k] ?? 0) : (g4[colOffset + above] ?? 0);

        if (west) {
          if ((wall & WEST) !== 0) {
            const v = g3[k] ?? 0;
            f1[k] = v;
            fx -= 2 * v;
          } else {
            f1[k] = g1[k - TUNNEL_NY] ?? 0;
          }
          if ((wall & SW) !== 0) {
            const v = g7[k] ?? 0;
            f5[k] = v;
            fx -= 2 * v;
          } else {
            f5[k] = g5[(i - 1) * TUNNEL_NY + below] ?? 0;
          }
          if ((wall & NW) !== 0) {
            const v = g6[k] ?? 0;
            f8[k] = v;
            fx -= 2 * v;
          } else {
            f8[k] = g8[(i - 1) * TUNNEL_NY + above] ?? 0;
          }
        } else {
          f1[k] = g1[k] ?? 0;
          f5[k] = g5[k] ?? 0;
          f8[k] = g8[k] ?? 0;
        }

        if (east) {
          if ((wall & EAST) !== 0) {
            const v = g1[k] ?? 0;
            f3[k] = v;
            fx += 2 * v;
          } else {
            f3[k] = g3[k + TUNNEL_NY] ?? 0;
          }
          if ((wall & SE) !== 0) {
            const v = g8[k] ?? 0;
            f6[k] = v;
            fx += 2 * v;
          } else {
            f6[k] = g6[(i + 1) * TUNNEL_NY + below] ?? 0;
          }
          if ((wall & NE) !== 0) {
            const v = g5[k] ?? 0;
            f7[k] = v;
            fx += 2 * v;
          } else {
            f7[k] = g7[(i + 1) * TUNNEL_NY + above] ?? 0;
          }
        } else {
          f3[k] = g3[k] ?? 0;
          f6[k] = g6[k] ?? 0;
          f7[k] = g7[k] ?? 0;
        }
      }
    }

    const outlet = last * TUNNEL_NY;
    for (let j = 0; j < TUNNEL_NY; j++) {
      const a0 = f0[j] ?? 0;
      const a2 = f2[j] ?? 0;
      const a3 = f3[j] ?? 0;
      const a4 = f4[j] ?? 0;
      const a6 = f6[j] ?? 0;
      const a7 = f7[j] ?? 0;
      const rhoIn = (a0 + a2 + a4 + 2 * (a3 + a6 + a7)) / (1 - U_IN);
      f1[j] = a3 + (2 / 3) * rhoIn * U_IN;
      f5[j] = a7 - 0.5 * (a2 - a4) + (1 / 6) * rhoIn * U_IN;
      f8[j] = a6 + 0.5 * (a2 - a4) + (1 / 6) * rhoIn * U_IN;

      const k = outlet + j;
      const b0 = f0[k] ?? 0;
      const b1 = f1[k] ?? 0;
      const b2 = f2[k] ?? 0;
      const b4 = f4[k] ?? 0;
      const b5 = f5[k] ?? 0;
      const b8 = f8[k] ?? 0;
      const uOut = -1 + (b0 + b2 + b4 + 2 * (b1 + b5 + b8));
      f3[k] = b1 - (2 / 3) * uOut;
      f7[k] = b5 + 0.5 * (b2 - b4) - (1 / 6) * uOut;
      f6[k] = b8 - 0.5 * (b2 - b4) - (1 / 6) * uOut;
    }

    // Absorbing acoustic sponge near inlet and outlet prevents standing pressure waves while
    // leaving the interior fluid domain and vortex street completely untouched.
    const usqIn = 1.5 * U_IN * U_IN;
    const eq0 = W0 * (1 - usqIn);
    const cuX = 3 * U_IN;
    const eq1 = W1 * (1 + cuX + 0.5 * cuX * cuX - usqIn);
    const eq3 = W1 * (1 - cuX + 0.5 * cuX * cuX - usqIn);
    const eq24 = W1 * (1 - usqIn);
    const eq58 = W5 * (1 + cuX + 0.5 * cuX * cuX - usqIn);
    const eq67 = W5 * (1 - cuX + 0.5 * cuX * cuX - usqIn);

    for (let i = 0; i < INLET_SPONGE_COLS; i++) {
      const s = 1 - i / INLET_SPONGE_COLS;
      const blend = 0.25 * s * s;
      const colOffset = i * TUNNEL_NY;
      for (let j = 0; j < TUNNEL_NY; j++) {
        const k = colOffset + j;
        if (solid[k] !== 0) continue;
        f0[k] = (f0[k] ?? 0) + blend * (eq0 - (f0[k] ?? 0));
        f1[k] = (f1[k] ?? 0) + blend * (eq1 - (f1[k] ?? 0));
        f2[k] = (f2[k] ?? 0) + blend * (eq24 - (f2[k] ?? 0));
        f3[k] = (f3[k] ?? 0) + blend * (eq3 - (f3[k] ?? 0));
        f4[k] = (f4[k] ?? 0) + blend * (eq24 - (f4[k] ?? 0));
        f5[k] = (f5[k] ?? 0) + blend * (eq58 - (f5[k] ?? 0));
        f6[k] = (f6[k] ?? 0) + blend * (eq67 - (f6[k] ?? 0));
        f7[k] = (f7[k] ?? 0) + blend * (eq67 - (f7[k] ?? 0));
        f8[k] = (f8[k] ?? 0) + blend * (eq58 - (f8[k] ?? 0));
      }
    }

    for (let i = TUNNEL_NX - OUTLET_SPONGE_COLS; i < TUNNEL_NX; i++) {
      const s = (i - (TUNNEL_NX - OUTLET_SPONGE_COLS)) / OUTLET_SPONGE_COLS;
      const blend = 0.22 * s * s;
      const colOffset = i * TUNNEL_NY;
      for (let j = 0; j < TUNNEL_NY; j++) {
        const k = colOffset + j;
        if (solid[k] !== 0) continue;
        f0[k] = (f0[k] ?? 0) + blend * (eq0 - (f0[k] ?? 0));
        f1[k] = (f1[k] ?? 0) + blend * (eq1 - (f1[k] ?? 0));
        f2[k] = (f2[k] ?? 0) + blend * (eq24 - (f2[k] ?? 0));
        f3[k] = (f3[k] ?? 0) + blend * (eq3 - (f3[k] ?? 0));
        f4[k] = (f4[k] ?? 0) + blend * (eq24 - (f4[k] ?? 0));
        f5[k] = (f5[k] ?? 0) + blend * (eq58 - (f5[k] ?? 0));
        f6[k] = (f6[k] ?? 0) + blend * (eq67 - (f6[k] ?? 0));
        f7[k] = (f7[k] ?? 0) + blend * (eq67 - (f7[k] ?? 0));
        f8[k] = (f8[k] ?? 0) + blend * (eq58 - (f8[k] ?? 0));
      }
    }

    const cd = fx * forceToCoefficient;
    if (!Number.isFinite(cd) || Math.abs(cd) > 250) {
      resetFlow();
      return false;
    }

    lastInstantDrag = cd;
    steps += 1;
    stepsSinceShape += 1;
    if (stepsSinceShape > 25) {
      const alpha = stepsSinceShape < 90 ? 0.06 : 0.012;
      dragEma = dragEma + alpha * (cd - dragEma);
    }
    return true;
  }

  function stepMany(count: number): boolean {
    for (let s = 0; s < count; s++) {
      if (!step()) return false;
    }
    return true;
  }

  function applyParametric(nosePct: number, tailPct: number): void {
    const nose = Math.max(0, Math.min(100, nosePct)) / 100;
    const tail = Math.max(0, Math.min(100, tailPct)) / 100;
    fairingMask.fill(0);

    const yCenter = (CARGO_Y0 + CARGO_Y1) / 2;
    const halfH = CARGO_D / 2;
    const noseLen = nose * 14;
    const tailLen = tail * 36;

    if (noseLen >= 1) {
      const xStart = Math.max(BUILD_X_MIN, Math.floor(CARGO_X0 - noseLen));
      for (let i = xStart; i < CARGO_X0; i++) {
        const s = clamp01((i + 0.5 - (CARGO_X0 - noseLen)) / noseLen);
        // Smooth elliptical airfoil leading edge.
        const h = halfH * Math.sqrt(Math.max(0, 1 - (1 - s) * (1 - s)));
        for (let j = BUILD_Y_MIN; j <= BUILD_Y_MAX; j++) {
          if (Math.abs(j - yCenter) <= h - 0.1) {
            const k = idx(i, j);
            if (cargoMask[k] === 0) fairingMask[k] = 1;
          }
        }
      }
    }

    if (tailLen >= 1) {
      const xEnd = Math.min(BUILD_X_MAX, Math.ceil(CARGO_X1 + tailLen));
      for (let i = CARGO_X1 + 1; i <= xEnd; i++) {
        const s = clamp01((i + 0.5 - (CARGO_X1 + 1)) / tailLen);
        // Smooth convex-linear airfoil boat-tail closing the wake behind the cargo.
        const h = halfH * (1 - 0.6 * s - 0.4 * s * s);
        for (let j = BUILD_Y_MIN; j <= BUILD_Y_MAX; j++) {
          if (Math.abs(j - yCenter) <= h - 0.1) {
            const k = idx(i, j);
            if (cargoMask[k] === 0) fairingMask[k] = 1;
          }
        }
      }
    }

    rebuildWallsAndHeal();
  }

  function applyPreset(preset: WindPreset): { readonly nosePct: number; readonly tailPct: number } {
    const params = PRESET_PARAMS[preset];
    applyParametric(params.nosePct, params.tailPct);
    return params;
  }

  function paintDisk(cx: number, cy: number, mode: "paint" | "erase", radius: number): boolean {
    const r2 = radius * radius;
    const iMin = Math.max(BUILD_X_MIN, Math.floor(cx - radius));
    const iMax = Math.min(BUILD_X_MAX, Math.ceil(cx + radius));
    const jMin = Math.max(BUILD_Y_MIN, Math.floor(cy - radius));
    const jMax = Math.min(BUILD_Y_MAX, Math.ceil(cy + radius));
    const target = mode === "paint" ? 1 : 0;
    let changed = false;

    for (let i = iMin; i <= iMax; i++) {
      const dx = i - cx;
      for (let j = jMin; j <= jMax; j++) {
        const dy = j - cy;
        if (dx * dx + dy * dy > r2) continue;
        const k = idx(i, j);
        if (cargoMask[k] !== 0) continue;
        if (fairingMask[k] !== target) {
          fairingMask[k] = target;
          changed = true;
        }
      }
    }
    return changed;
  }

  function paintSegment(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    mode: "paint" | "erase",
    radius = 2.1,
  ): boolean {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const samples = Math.max(1, Math.ceil(dist * 1.5));
    let changed = false;
    for (let s = 0; s <= samples; s++) {
      const t = s / samples;
      if (paintDisk(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, mode, radius)) {
        changed = true;
      }
    }
    if (changed) rebuildWallsAndHeal();
    return changed;
  }

  function encodeFairing(): string {
    return encodeFairingMask(fairingMask);
  }

  function importFairing(encoded: string): boolean {
    const decoded = decodeFairingMask(encoded);
    if (!decoded) return false;
    for (let k = 0; k < cells; k++) {
      fairingMask[k] = cargoMask[k] !== 0 ? 0 : (decoded[k] ?? 0);
    }
    rebuildWallsAndHeal();
    return true;
  }

  function setGhostFairing(encoded: string | null): boolean {
    if (!encoded) {
      ghostMask = null;
      return true;
    }
    const decoded = decodeFairingMask(encoded);
    if (!decoded) return false;
    ghostMask = decoded;
    return true;
  }

  function getMetrics(): TunnelMetrics {
    const drag = Math.max(0.05, dragEma);
    const ratio = drag / baselineDrag;
    const reductionPct = (1 - ratio) * 100;
    return {
      steps,
      drag,
      baselineDrag,
      reductionPct,
      ratio,
      settled: stepsSinceShape >= 90,
      settlePct: Math.min(100, Math.round((stepsSinceShape / 90) * 100)),
    };
  }

  function renderToRgba(rgba: Uint8ClampedArray, channel: WindChannel = "final"): void {
    for (let k = 0; k < cells; k++) {
      if (solid[k] !== 0) {
        uxBuf[k] = 0;
        uyBuf[k] = 0;
        continue;
      }
      const a0 = f0[k] ?? 0;
      const a1 = f1[k] ?? 0;
      const a2 = f2[k] ?? 0;
      const a3 = f3[k] ?? 0;
      const a4 = f4[k] ?? 0;
      const a5 = f5[k] ?? 0;
      const a6 = f6[k] ?? 0;
      const a7 = f7[k] ?? 0;
      const a8 = f8[k] ?? 0;
      const rho = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8;
      const invRho = rho > 1e-6 ? 1 / rho : 1;
      uxBuf[k] = (a1 - a3 + a5 - a6 - a7 + a8) * invRho;
      uyBuf[k] = (a2 - a4 + a5 + a6 - a7 - a8) * invRho;
    }

    for (let j = 0; j < TUNNEL_NY; j++) {
      const jUp = j === 0 ? TUNNEL_NY - 1 : j - 1;
      const jDn = j === TUNNEL_NY - 1 ? 0 : j + 1;
      for (let i = 0; i < TUNNEL_NX; i++) {
        const k = idx(i, j);
        const p = (j * TUNNEL_NX + i) * 4;
        if (cargoMask[k] !== 0) {
          // Fixed coral-red cargo block with a crisp edge highlight.
          const isEdge = i === CARGO_X0 || i === CARGO_X1 || j === CARGO_Y0 || j === CARGO_Y1;
          rgba[p] = isEdge ? 255 : 224;
          rgba[p + 1] = isEdge ? 142 : 76;
          rgba[p + 2] = isEdge ? 124 : 58;
          rgba[p + 3] = 255;
          continue;
        }
        if (fairingMask[k] !== 0) {
          // Sculpted fairing in crisp light metallic slate.
          const isEdge =
            (i > 0 && solid[idx(i - 1, j)] === 0) ||
            (i < TUNNEL_NX - 1 && solid[idx(i + 1, j)] === 0) ||
            solid[idx(i, jUp)] === 0 ||
            solid[idx(i, jDn)] === 0;
          rgba[p] = isEdge ? 241 : 204;
          rgba[p + 1] = isEdge ? 245 : 214;
          rgba[p + 2] = isEdge ? 255 : 234;
          rgba[p + 3] = 255;
          continue;
        }

        const iLeft = i > 0 ? i - 1 : 0;
        const iRight = i < TUNNEL_NX - 1 ? i + 1 : TUNNEL_NX - 1;
        let r: number;
        let g: number;
        let b: number;

        if (channel === "mask") {
          // Binary G-buffer view: buildable domain vs inlet/outlet sponge regions.
          const inBuild =
            i >= BUILD_X_MIN && i <= BUILD_X_MAX && j >= BUILD_Y_MIN && j <= BUILD_Y_MAX;
          if (inBuild) {
            r = 26;
            g = 38;
            b = 62;
          } else {
            r = 12;
            g = 17;
            b = 29;
          }
          if ((i === BUILD_X_MIN || i === BUILD_X_MAX) && j >= BUILD_Y_MIN && j <= BUILD_Y_MAX) {
            r = 58;
            g = 86;
            b = 132;
          }
          if ((j === BUILD_Y_MIN || j === BUILD_Y_MAX) && i >= BUILD_X_MIN && i <= BUILD_X_MAX) {
            r = 58;
            g = 86;
            b = 132;
          }
        } else if (channel === "velocity") {
          const speed = Math.hypot(uxBuf[k] ?? 0, uyBuf[k] ?? 0) / (U_IN * 1.55);
          const s = clamp01(speed);
          r = 10 + s * s * 220;
          g = 24 + s * 195;
          b = 58 + (1 - Math.abs(s - 0.5) * 1.6) * 150 + s * 45;
        } else if (channel === "vorticity") {
          const dvyDx = ((uyBuf[idx(iRight, j)] ?? 0) - (uyBuf[idx(iLeft, j)] ?? 0)) * 0.5;
          const dvxDy = ((uxBuf[idx(i, jDn)] ?? 0) - (uxBuf[idx(i, jUp)] ?? 0)) * 0.5;
          const curl = dvyDx - dvxDy;
          const cNorm = Math.tanh(curl * 38);
          r = 17;
          g = 22;
          b = 31;
          if (cNorm > 0) {
            r += cNorm * 238;
            g += cNorm * 138;
            b += cNorm * 24;
          } else {
            const w = -cNorm;
            r += w * 32;
            g += w * 188;
            b += w * 224;
          }
        } else {
          const dvyDx = ((uyBuf[idx(iRight, j)] ?? 0) - (uyBuf[idx(iLeft, j)] ?? 0)) * 0.5;
          const dvxDy = ((uxBuf[idx(i, jDn)] ?? 0) - (uxBuf[idx(i, jUp)] ?? 0)) * 0.5;
          const curl = dvyDx - dvxDy;
          const speed = Math.hypot(uxBuf[k] ?? 0, uyBuf[k] ?? 0) / (U_IN * 1.55);
          const s = clamp01(speed);

          // Base deep navy fluid field modulated by speed, overlaid with vivid signed vorticity.
          r = 13 + s * 24;
          g = 23 + s * 62;
          b = 46 + s * 96;

          const cNorm = Math.tanh(curl * 38);
          if (cNorm > 0) {
            // Warm amber / coral-gold clockwise vortex.
            const w = cNorm;
            r += w * 228;
            g += w * 132;
            b += w * 32 - w * 28;
          } else {
            // Electric cyan / cobalt counter-clockwise vortex.
            const w = -cNorm;
            r += w * 28;
            g += w * 165;
            b += w * 210;
          }
        }

        rgba[p] = r < 0 ? 0 : r > 255 ? 255 : r;
        rgba[p + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
        rgba[p + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
        rgba[p + 3] = 255;

        if (ghostMask && ghostMask[k] !== 0) {
          const isGhostEdge =
            (i > 0 && (ghostMask[idx(i - 1, j)] ?? 0) === 0) ||
            (i < TUNNEL_NX - 1 && (ghostMask[idx(i + 1, j)] ?? 0) === 0) ||
            (ghostMask[idx(i, jUp)] ?? 0) === 0 ||
            (ghostMask[idx(i, jDn)] ?? 0) === 0;
          if (isGhostEdge && (i + j) % 2 === 0) {
            rgba[p] = 110;
            rgba[p + 1] = 231;
            rgba[p + 2] = 183;
          }
        }
      }
    }
  }

  rebuildWallsAndHeal();
  resetFlow();

  return {
    nx: TUNNEL_NX,
    ny: TUNNEL_NY,
    cargoMask,
    fairingMask,
    solid,
    step,
    stepMany,
    resetFlow,
    applyPreset,
    applyParametric,
    paintSegment,
    encodeFairing,
    importFairing,
    setGhostFairing,
    getMetrics,
    renderToRgba,
    lastDrag: () => lastInstantDrag,
  };
}

export function createWindTunnel(): WindTunnelSim {
  return createWindTunnelInternal(BARE_CARGO_BASELINE_DRAG);
}
