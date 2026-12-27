// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { describe, expect, it } from "vitest";
import { buildSurfaceCodeLattice, decodeSurfaceCode, samplePhysicalErrors } from "./qec.ts";

describe("planar surface-code Union-Find decoder", () => {
  it("constructs exact data-qubit and stabilizer counts for d=3, 5, 7", () => {
    const l3 = buildSurfaceCodeLattice(3);
    const l5 = buildSurfaceCodeLattice(5);
    const l7 = buildSurfaceCodeLattice(7);
    expect(l3.nChecks).toBe(6);
    expect(l3.edges.length).toBe(13);
    expect(l5.nChecks).toBe(20);
    expect(l5.edges.length).toBe(41);
    expect(l7.nChecks).toBe(42);
    expect(l7.edges.length).toBe(85);
  });

  it("recovers every single-qubit error cleanly on d=3 and d=5 in FP64 and INT8", () => {
    for (const d of [3, 5] as const) {
      const lattice = buildSurfaceCodeLattice(d);
      for (const edge of lattice.edges) {
        const res64 = decodeSurfaceCode(d, [edge.index], "fp64");
        const res8 = decodeSurfaceCode(d, [edge.index], "int8");
        expect(res64.logicalError).toBe(false);
        expect(res8.logicalError).toBe(false);
      }
    }
  });

  it("flags an undetectable full-row logical X chain across left and right boundaries", () => {
    // Row 0 horizontal edges for d=3 are indices 0, 1, 2 (spanning B_L to B_R with zero defects).
    const res = decodeSurfaceCode(3, [0, 1, 2], "fp64");
    expect(res.syndromeDefects).toEqual([]);
    expect(res.actualLogicalParity).toBe(1);
    expect(res.predictedLogicalParity).toBe(0);
    expect(res.logicalError).toBe(true);
  });

  it("matches FP64 and INT8 LLR decoding across deterministic low-noise shots", () => {
    let agree = 0;
    const shots = 40;
    for (let s = 1; s <= shots; s++) {
      const errs = samplePhysicalErrors(5, 0.03, s * 97);
      const r64 = decodeSurfaceCode(5, errs, "fp64");
      const r8 = decodeSurfaceCode(5, errs, "int8");
      if (r64.logicalError === r8.logicalError) agree++;
    }
    expect(agree).toBeGreaterThanOrEqual(38);
  });
});
