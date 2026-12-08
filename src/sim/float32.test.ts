// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { describe, expect, it } from "vitest";
import { createFloat32Sim, float32Ulp } from "./float32.ts";

describe("float32 diffusion freeze simulation", () => {
  it("diffuses cleanly at 0 K with zero silently dropped updates", () => {
    const sim = createFloat32Sim(0);
    sim.step(240);
    expect(sim.droppedPct).toBe(0);
    expect(Math.abs((sim.f64Delta[48] ?? 0) - (sim.f32Delta[48] ?? 0))).toBeLessThan(1e-5);
  });

  it("freezes over 80% of float32 updates at 288 K while float64 keeps diffusing", () => {
    const sim = createFloat32Sim(288);
    sim.step(240);
    expect(sim.droppedPct).toBeGreaterThanOrEqual(80);
    expect(sim.f32Delta[48] ?? 0).toBeGreaterThan((sim.f64Delta[48] ?? 0) + 0.0015);
    expect(float32Ulp(288)).toBeCloseTo(Math.pow(2, -15), 10);
  });
});
