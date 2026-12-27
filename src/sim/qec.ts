// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

export type QecDistance = 3 | 5 | 7;
export type QecPrecision = "fp64" | "int8";

export interface QecEdge {
  readonly index: number;
  readonly u: number;
  readonly v: number;
  readonly orientation: "h" | "v";
  readonly row: number;
  readonly col: number;
}

export interface QecLattice {
  readonly d: QecDistance;
  readonly cols: number;
  readonly nChecks: number;
  readonly bLeft: number;
  readonly bRight: number;
  readonly edges: readonly QecEdge[];
}

export interface QecDecodeResult {
  readonly d: QecDistance;
  readonly precision: QecPrecision;
  readonly errorEdges: readonly number[];
  readonly syndromeDefects: readonly number[];
  readonly correctionEdges: readonly number[];
  readonly actualLogicalParity: 0 | 1;
  readonly predictedLogicalParity: 0 | 1;
  readonly logicalError: boolean;
}

function xorshift32(seed: number): () => number {
  let x = seed >>> 0 || 0x9e3779b9;
  return () => {
    x ^= (x << 13) >>> 0;
    x ^= x >>> 17;
    x ^= (x << 5) >>> 0;
    return (x >>> 0) / 4294967296;
  };
}

export function buildSurfaceCodeLattice(d: QecDistance): QecLattice {
  const cols = d - 1;
  const nChecks = d * cols;
  const bLeft = nChecks;
  const bRight = nChecks + 1;
  const edges: QecEdge[] = [];

  for (let r = 0; r < d; r++) {
    for (let c = 0; c < d; c++) {
      const u = c === 0 ? bLeft : r * cols + (c - 1);
      const v = c === d - 1 ? bRight : r * cols + c;
      edges.push({ index: edges.length, u, v, orientation: "h", row: r, col: c });
    }
  }
  for (let r = 0; r < d - 1; r++) {
    for (let c = 0; c < cols; c++) {
      const u = r * cols + c;
      const v = (r + 1) * cols + c;
      edges.push({ index: edges.length, u, v, orientation: "v", row: r, col: c });
    }
  }

  return { d, cols, nChecks, bLeft, bRight, edges };
}

export function samplePhysicalErrors(d: QecDistance, p: number, seed: number): number[] {
  const lattice = buildSurfaceCodeLattice(d);
  const rng = xorshift32(seed);
  const errors: number[] = [];
  for (const edge of lattice.edges) {
    if (rng() < p) errors.push(edge.index);
  }
  return errors;
}

/**
 * Union-Find peeling decoder on an unrotated planar surface code matching
 * qec-compiler-verifier (Rust). Supports FP64 and FPGA-quantized INT8 LLR weights.
 */
export function decodeSurfaceCode(
  d: QecDistance,
  errorEdges: readonly number[],
  precision: QecPrecision = "fp64",
): QecDecodeResult {
  const lattice = buildSurfaceCodeLattice(d);
  const { nChecks, bLeft, edges } = lattice;
  const nEdges = edges.length;

  const errMask = new Uint8Array(nEdges);
  for (const idx of errorEdges) {
    if (idx >= 0 && idx < nEdges) errMask[idx] = (errMask[idx] ?? 0) ^ 1;
  }

  const normalizedErrors: number[] = [];
  const syndrome = new Uint8Array(nChecks);
  let actualParity = 0;

  for (const edge of edges) {
    if (!errMask[edge.index]) continue;
    normalizedErrors.push(edge.index);
    if (edge.u < nChecks) syndrome[edge.u] = (syndrome[edge.u] ?? 0) ^ 1;
    if (edge.v < nChecks) syndrome[edge.v] = (syndrome[edge.v] ?? 0) ^ 1;
    if (edge.u === bLeft || edge.v === bLeft) actualParity ^= 1;
  }

  const syndromeDefects: number[] = [];
  for (let i = 0; i < nChecks; i++) {
    if (syndrome[i]) syndromeDefects.push(i);
  }

  const rng = xorshift32(0x51a70000 ^ d);
  const edgeThreshold = new Int32Array(nEdges);
  for (let i = 0; i < nEdges; i++) {
    const mult = 0.65 + 0.9 * rng();
    const p = Math.min(0.45, Math.max(1e-4, 0.03 * mult));
    const llr = Math.log((1 - p) / p);
    edgeThreshold[i] =
      precision === "int8"
        ? Math.max(2, Math.min(254, Math.round((llr / 8.0) * 127) * 2))
        : Math.max(2, Math.round(llr * 20) * 2);
  }

  const parent = Int32Array.from({ length: nChecks }, (_, i) => i);
  const odd = new Uint8Array(syndrome);
  const touchesBoundary = new Int8Array(nChecks).fill(-1);
  const find = (start: number): number => {
    let x = start;
    while ((parent[x] ?? x) !== x) {
      const px = parent[x] ?? x;
      parent[x] = parent[px] ?? px;
      x = parent[x] ?? px;
    }
    return x;
  };

  const edgeSupport = new Int32Array(nEdges);
  const activeEdge = new Uint8Array(nEdges);
  const forestEdges: number[] = [];
  const inFrontier = new Uint8Array(nChecks);

  for (let round = 0; round < 512; round++) {
    let hasOdd = false;
    for (let v = 0; v < nChecks; v++) {
      const r = find(v);
      const active = odd[r] && touchesBoundary[r] === -1 ? 1 : 0;
      inFrontier[v] = active;
      if (active) hasOdd = true;
    }
    if (!hasOdd) break;

    for (const edge of edges) {
      if (activeEdge[edge.index]) continue;
      const gu = edge.u < nChecks ? (inFrontier[edge.u] ?? 0) : 0;
      const gv = edge.v < nChecks ? (inFrontier[edge.v] ?? 0) : 0;
      if (gu + gv === 0) continue;

      const nextSupport = (edgeSupport[edge.index] ?? 0) + gu + gv;
      edgeSupport[edge.index] = nextSupport;
      if (nextSupport >= (edgeThreshold[edge.index] ?? 2)) {
        activeEdge[edge.index] = 1;
        if (edge.u < nChecks && edge.v < nChecks) {
          const ru = find(edge.u);
          const rv = find(edge.v);
          if (ru !== rv) {
            parent[rv] = ru;
            odd[ru] = (odd[ru] ?? 0) ^ (odd[rv] ?? 0);
            if (touchesBoundary[ru] === -1) touchesBoundary[ru] = touchesBoundary[rv] ?? -1;
            forestEdges.push(edge.index);
          }
        } else {
          const inner = edge.u < nChecks ? edge.u : edge.v;
          const b = edge.u === bLeft || edge.v === bLeft ? 0 : 1;
          const ri = find(inner);
          if (touchesBoundary[ri] === -1) {
            touchesBoundary[ri] = b;
            forestEdges.push(edge.index);
          }
        }
      }
    }
  }

  const treeAdj: [number, number][][] = Array.from({ length: nChecks + 2 }, () => []);
  for (const eIdx of forestEdges) {
    const edge = edges[eIdx];
    if (!edge) continue;
    treeAdj[edge.u]?.push([edge.v, eIdx]);
    treeAdj[edge.v]?.push([edge.u, eIdx]);
  }

  const deg = Int32Array.from(treeAdj, (adj) => adj.length);
  const rem = new Uint8Array(syndrome);
  const used = new Uint8Array(nEdges);
  const correctionEdges: number[] = [];
  const queue: number[] = [];
  for (let v = 0; v < nChecks; v++) {
    if (deg[v] === 1) queue.push(v);
  }

  let qHead = 0;
  while (qHead < queue.length) {
    const u = queue[qHead++] ?? -1;
    if (u < 0 || deg[u] !== 1) continue;
    const neighbors = treeAdj[u] ?? [];
    for (const [nb, eIdx] of neighbors) {
      if (used[eIdx]) continue;
      used[eIdx] = 1;
      deg[u] = (deg[u] ?? 1) - 1;
      deg[nb] = (deg[nb] ?? 1) - 1;
      if (rem[u]) {
        correctionEdges.push(eIdx);
        rem[u] = 0;
        if (nb < nChecks) rem[nb] = (rem[nb] ?? 0) ^ 1;
      }
      if (nb < nChecks && deg[nb] === 1) queue.push(nb);
      break;
    }
  }

  let corrParity = 0;
  for (const eIdx of correctionEdges) {
    const edge = edges[eIdx];
    if (edge && (edge.u === bLeft || edge.v === bLeft)) corrParity ^= 1;
  }

  return {
    d,
    precision,
    errorEdges: normalizedErrors,
    syndromeDefects,
    correctionEdges,
    actualLogicalParity: actualParity as 0 | 1,
    predictedLogicalParity: corrParity as 0 | 1,
    logicalError: (actualParity ^ corrParity) === 1,
  };
}
