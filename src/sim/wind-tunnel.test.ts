// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { describe, expect, it } from "vitest";
import {
  BARE_CARGO_BASELINE_DRAG,
  CARGO_X0,
  CARGO_X1,
  CARGO_Y0,
  CARGO_Y1,
  TUNNEL_NX,
  TUNNEL_NY,
  createWindTunnel,
  decodeFairingMask,
  encodeFairingMask,
  measureBareCargoDrag,
} from "./wind-tunnel.ts";

describe("wind-tunnel D2Q9 solver", () => {
  it("matches the calibrated bare-cargo baseline drag constant", () => {
    const measured = measureBareCargoDrag();
    expect(Math.abs(measured - BARE_CARGO_BASELINE_DRAG) / measured).toBeLessThan(0.01);
  });

  it("genuinely reduces aerodynamic drag for wedge and teardrop presets", () => {
    const wedge = createWindTunnel();
    wedge.applyPreset("wedge");
    expect(wedge.stepMany(1100)).toBe(true);
    expect(wedge.getMetrics().reductionPct).toBeGreaterThanOrEqual(15);

    const teardrop = createWindTunnel();
    teardrop.applyPreset("teardrop");
    expect(teardrop.stepMany(850)).toBe(true);
    expect(teardrop.getMetrics().reductionPct).toBeGreaterThanOrEqual(27);
  });

  it("paints and erases fairing cells without ever erasing the fixed cargo block", () => {
    const sim = createWindTunnel();
    const painted = sim.paintSegment(
      CARGO_X0 - 6,
      CARGO_Y0 + 3,
      CARGO_X0 - 2,
      CARGO_Y0 + 3,
      "paint",
    );
    expect(painted).toBe(true);
    expect(sim.fairingMask[(CARGO_X0 - 4) * TUNNEL_NY + (CARGO_Y0 + 3)]).toBe(1);

    // Attempt to erase straight across the cargo block.
    sim.paintSegment(CARGO_X0 - 6, CARGO_Y0 + 3, CARGO_X1 + 2, CARGO_Y0 + 3, "erase", 3);
    for (let i = CARGO_X0; i <= CARGO_X1; i++) {
      for (let j = CARGO_Y0; j <= CARGO_Y1; j++) {
        const k = i * TUNNEL_NY + j;
        expect(sim.cargoMask[k]).toBe(1);
        expect(sim.solid[k]).toBe(1);
      }
    }
  });

  it("renders RGBA pixels cleanly with fixed cargo highlighted", () => {
    const sim = createWindTunnel();
    sim.stepMany(10);
    const rgba = new Uint8ClampedArray(TUNNEL_NX * TUNNEL_NY * 4);
    sim.renderToRgba(rgba);
    const cargoPixel = (CARGO_Y0 * TUNNEL_NX + CARGO_X0) * 4;
    expect(rgba[cargoPixel]).toBeGreaterThan(200);
    expect(rgba[cargoPixel + 3]).toBe(255);
  });

  it("round-trips fairing masks through URL-safe RLE tokens and rejects bad input", () => {
    const sim = createWindTunnel();
    sim.applyPreset("teardrop");
    const token = encodeFairingMask(sim.fairingMask);
    expect(token).toMatch(/^[A-Za-z0-9\-_]+$/);

    const decoded = decodeFairingMask(token);
    expect(decoded).not.toBeNull();
    expect(decoded).toEqual(sim.fairingMask);

    expect(decodeFairingMask("")).toBeNull();
    expect(decodeFairingMask("!!!not-base64!!!")).toBeNull();
    expect(decodeFairingMask("AgAA")).toBeNull();
    expect(decodeFairingMask("A".repeat(4097))).toBeNull();
    expect(sim.setGhostFairing(token)).toBe(true);
    expect(sim.setGhostFairing("bad!")).toBe(false);
    expect(sim.setGhostFairing(null)).toBe(true);
  });

  it("renders distinct buffers for velocity, vorticity, and mask channels", () => {
    const sim = createWindTunnel();
    sim.applyPreset("wedge");
    sim.stepMany(80);
    const outFinal = new Uint8ClampedArray(TUNNEL_NX * TUNNEL_NY * 4);
    const outVel = new Uint8ClampedArray(TUNNEL_NX * TUNNEL_NY * 4);
    const outVort = new Uint8ClampedArray(TUNNEL_NX * TUNNEL_NY * 4);
    const outMask = new Uint8ClampedArray(TUNNEL_NX * TUNNEL_NY * 4);
    sim.renderToRgba(outFinal, "final");
    sim.renderToRgba(outVel, "velocity");
    sim.renderToRgba(outVort, "vorticity");
    sim.renderToRgba(outMask, "mask");
    expect(outVel).not.toEqual(outFinal);
    expect(outVort).not.toEqual(outVel);
    expect(outMask).not.toEqual(outVort);
    // Cargo pixel stays opaque coral-red across all debug views.
    const cargoPixel = (CARGO_Y0 * TUNNEL_NX + CARGO_X0) * 4;
    expect(outMask[cargoPixel]).toBeGreaterThan(200);
    expect(outVel[cargoPixel + 3]).toBe(255);
  });
});
