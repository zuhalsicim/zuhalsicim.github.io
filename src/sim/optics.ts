// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * 1D Discrete Angular Spectrum (FFT) beam propagator compared against the exact analytical
 * paraxial Gaussian solution. Uses a symmetric modulated Gaussian beam whose high-frequency
 * sidebands remain well below Nyquist at z = 0, then reach the periodic window edge right around
 * the critical transfer-function distance z_c = 40.4 mm and wrap back through the beam.
 */

const OPTICS_N = 256;
export const OPTICS_ZC_WIDE_MM = 40.4;
const LAMBDA_MM = 0.000532;
const DX_WIDE_MM = Math.sqrt((OPTICS_ZC_WIDE_MM * LAMBDA_MM) / OPTICS_N);
const NARROW_SCALE = 0.72;
const WAIST_MM = 0.11;
const RAYLEIGH_MM = (Math.PI * WAIST_MM * WAIST_MM) / LAMBDA_MM;
/** Fixed spatial carrier (cycles/mm) below Nyquist in both wide and narrow modes. */
const CARRIER_F0 = 0.42 / DX_WIDE_MM;
const CARRIER_AMP = 0.42;

export type OpticsWindowMode = "wide" | "narrow";

export interface OpticsResult {
  readonly n: number;
  readonly zMm: number;
  readonly zCriticalMm: number;
  readonly windowWidthMm: number;
  readonly xMm: Float64Array;
  readonly exactIntensity: Float64Array;
  readonly fftIntensity: Float64Array;
  readonly relativeL2Error: number;
  readonly peakIntensity: number;
}

/** In-place radix-2 Cooley-Tukey FFT. Set inverse=true for the inverse transform (normalized). */
export function fft1d(re: Float64Array, im: Float64Array, inverse = false): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; (j & bit) !== 0; bit >>= 1) {
      j ^= bit;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i] ?? 0;
      const ti = im[i] ?? 0;
      re[i] = re[j] ?? 0;
      im[i] = im[j] ?? 0;
      re[j] = tr;
      im[j] = ti;
    }
  }

  const sign = inverse ? 1 : -1;
  for (let len = 2; len <= n; len <<= 1) {
    const angle = (sign * 2 * Math.PI) / len;
    const wLenRe = Math.cos(angle);
    const wLenIm = Math.sin(angle);
    const half = len >> 1;
    for (let start = 0; start < n; start += len) {
      let wRe = 1;
      let wIm = 0;
      for (let k = 0; k < half; k++) {
        const uIdx = start + k;
        const vIdx = uIdx + half;
        const uRe = re[uIdx] ?? 0;
        const uIm = im[uIdx] ?? 0;
        const vRe0 = re[vIdx] ?? 0;
        const vIm0 = im[vIdx] ?? 0;
        const vRe = vRe0 * wRe - vIm0 * wIm;
        const vIm = vRe0 * wIm + vIm0 * wRe;
        re[uIdx] = uRe + vRe;
        im[uIdx] = uIm + vIm;
        re[vIdx] = uRe - vRe;
        im[vIdx] = uIm - vIm;
        const nextWRe = wRe * wLenRe - wIm * wLenIm;
        wIm = wRe * wLenIm + wIm * wLenRe;
        wRe = nextWRe;
      }
    }
  }

  if (inverse) {
    const invN = 1 / n;
    for (let i = 0; i < n; i++) {
      re[i] = (re[i] ?? 0) * invN;
      im[i] = (im[i] ?? 0) * invN;
    }
  }
}

function complexSqrt(a: number, b: number): readonly [number, number] {
  const r = Math.hypot(a, b);
  const re = Math.sqrt(0.5 * (r + a));
  const im = (b < 0 ? -1 : 1) * Math.sqrt(Math.max(0, 0.5 * (r - a)));
  return [re, im];
}

/** Exact analytical Fresnel propagation of exp(-x^2/w0^2) * exp(i 2 pi f0 x) at distance z. */
function evalTiltedGaussian(
  x: number,
  zMm: number,
  f0: number,
  ampRe: number,
  ampIm: number,
  eta: number,
  qNorm: number,
  invW0Sq: number,
): readonly [number, number] {
  const xc = LAMBDA_MM * f0 * zMm;
  const dx = x - xc;
  const u = (dx * dx * invW0Sq) / qNorm;
  const decay = Math.exp(-u);
  const phase = u * eta + 2 * Math.PI * f0 * x - Math.PI * LAMBDA_MM * zMm * f0 * f0;
  const c = decay * Math.cos(phase);
  const s = decay * Math.sin(phase);
  return [ampRe * c - ampIm * s, ampRe * s + ampIm * c];
}

export function propagateGaussian(zMm: number, mode: OpticsWindowMode): OpticsResult {
  const n = OPTICS_N;
  const dx = mode === "wide" ? DX_WIDE_MM : DX_WIDE_MM * NARROW_SCALE;
  const windowWidthMm = n * dx;
  const zCriticalMm = (n * dx * dx) / LAMBDA_MM;

  const xMm = new Float64Array(n);
  const fftRe = new Float64Array(n);
  const fftIm = new Float64Array(n);

  const invW0Sq = 1 / (WAIST_MM * WAIST_MM);
  const baseWeight = 1 - CARRIER_AMP;
  const sideWeight = 0.5 * CARRIER_AMP;

  for (let i = 0; i < n; i++) {
    const x = (i - n / 2) * dx;
    xMm[i] = x;
    const env = Math.exp(-x * x * invW0Sq);
    fftRe[i] = env * (baseWeight + CARRIER_AMP * Math.cos(2 * Math.PI * CARRIER_F0 * x));
    fftIm[i] = 0;
  }

  if (zMm > 0) {
    fft1d(fftRe, fftIm, false);
    const invL = 1 / windowWidthMm;
    const phaseFactor = -Math.PI * LAMBDA_MM * zMm;
    for (let k = 0; k < n; k++) {
      const freqIndex = k < n / 2 ? k : k - n;
      const fx = freqIndex * invL;
      const phase = phaseFactor * fx * fx;
      const c = Math.cos(phase);
      const s = Math.sin(phase);
      const r = fftRe[k] ?? 0;
      const im = fftIm[k] ?? 0;
      fftRe[k] = r * c - im * s;
      fftIm[k] = r * s + im * c;
    }
    fft1d(fftRe, fftIm, true);
  }

  const exactIntensity = new Float64Array(n);
  const fftIntensity = new Float64Array(n);

  const eta = zMm / RAYLEIGH_MM;
  const [sqRe, sqIm] = complexSqrt(1, eta);
  const sqNorm = sqRe * sqRe + sqIm * sqIm;
  const ampRe = sqRe / sqNorm;
  const ampIm = -sqIm / sqNorm;
  const qNorm = 1 + eta * eta;

  let diffSq = 0;
  let exactSq = 0;
  let peakIntensity = 0;

  for (let i = 0; i < n; i++) {
    const x = xMm[i] ?? 0;
    const [bRe, bIm] = evalTiltedGaussian(x, zMm, 0, ampRe, ampIm, eta, qNorm, invW0Sq);
    const [pRe, pIm] = evalTiltedGaussian(x, zMm, CARRIER_F0, ampRe, ampIm, eta, qNorm, invW0Sq);
    const [mRe, mIm] = evalTiltedGaussian(x, zMm, -CARRIER_F0, ampRe, ampIm, eta, qNorm, invW0Sq);

    const exRe = baseWeight * bRe + sideWeight * (pRe + mRe);
    const exIm = baseWeight * bIm + sideWeight * (pIm + mIm);

    const exI = exRe * exRe + exIm * exIm;
    const fRe = fftRe[i] ?? 0;
    const fIm = fftIm[i] ?? 0;
    const fI = fRe * fRe + fIm * fIm;

    exactIntensity[i] = exI;
    fftIntensity[i] = fI;
    if (exI > peakIntensity) peakIntensity = exI;
    if (fI > peakIntensity) peakIntensity = fI;

    const dr = fRe - exRe;
    const di = fIm - exIm;
    diffSq += dr * dr + di * di;
    exactSq += exI;
  }

  return {
    n,
    zMm,
    zCriticalMm,
    windowWidthMm,
    xMm,
    exactIntensity,
    fftIntensity,
    relativeL2Error: exactSq > 0 ? Math.sqrt(diffSq / exactSq) : 0,
    peakIntensity: Math.max(peakIntensity, 1e-6),
  };
}
