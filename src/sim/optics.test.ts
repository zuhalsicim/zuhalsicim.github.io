// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { describe, expect, it } from "vitest";
import { OPTICS_ZC_WIDE_MM, fft1d, propagateGaussian } from "./optics.ts";

describe("optics angular spectrum FFT propagator", () => {
  it("round-trips a signal through fft1d forward and inverse to machine precision", () => {
    const re = new Float64Array(64);
    const im = new Float64Array(64);
    for (let i = 0; i < 64; i++) {
      re[i] = Math.cos((2 * Math.PI * 3 * i) / 64) + 0.5 * Math.sin((2 * Math.PI * 7 * i) / 64);
    }
    const orig = new Float64Array(re);
    fft1d(re, im, false);
    fft1d(re, im, true);
    for (let i = 0; i < 64; i++) {
      expect(Math.abs((re[i] ?? 0) - (orig[i] ?? 0))).toBeLessThan(1e-13);
      expect(Math.abs(im[i] ?? 0)).toBeLessThan(1e-13);
    }
  });

  it("matches exact analytical Gaussian propagation below z_c and aliases sharply past z_c", () => {
    const clean = propagateGaussian(10, "wide");
    expect(clean.zCriticalMm).toBeCloseTo(OPTICS_ZC_WIDE_MM, 1);
    expect(clean.relativeL2Error).toBeLessThan(0.001);

    const aliased = propagateGaussian(70, "wide");
    expect(aliased.relativeL2Error).toBeGreaterThan(0.2);

    const narrow = propagateGaussian(OPTICS_ZC_WIDE_MM, "narrow");
    expect(narrow.zCriticalMm).toBeLessThan(OPTICS_ZC_WIDE_MM);
    expect(narrow.relativeL2Error).toBeGreaterThan(0.2);
  });
});
