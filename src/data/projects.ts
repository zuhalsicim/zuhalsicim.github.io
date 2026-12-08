// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { cancelBeforeSynthesis } from "./projects/cancel-before-synthesis.ts";
import { coolingSurrogate } from "./projects/cooling-surrogate.ts";
import { differentiableOptics } from "./projects/differentiable-optics.ts";
import { gpuFleetScheduling } from "./projects/gpu-fleet-scheduling.ts";
import { howManyQuestions } from "./projects/how-many-questions.ts";
import { int4GemvCuda } from "./projects/int4-gemv-cuda.ts";
import { mixedPrecisionStencils } from "./projects/mixed-precision-stencils.ts";
import { releaseGate } from "./projects/release-gate.ts";
import { specDecodeUnderLoad } from "./projects/spec-decode-under-load.ts";
import { sqlUnderCompression } from "./projects/sql-under-compression.ts";
import { tableAwareChunking } from "./projects/table-aware-chunking.ts";
import { tenantGuard } from "./projects/tenant-guard.ts";
import { tunnelTaught } from "./projects/tunnel-taught.ts";
import { PROJECT_SLUGS, type Project, type ProjectSlug, type ProjectTopic } from "./types.ts";

export const PROJECTS: Readonly<Record<ProjectSlug, Project>> = {
  "tunnel-taught": tunnelTaught,
  "mixed-precision-stencils": mixedPrecisionStencils,
  "cooling-surrogate": coolingSurrogate,
  "differentiable-optics": differentiableOptics,
  "cancel-before-synthesis": cancelBeforeSynthesis,
  "tenant-guard": tenantGuard,
  "release-gate": releaseGate,
  "table-aware-chunking": tableAwareChunking,
  "how-many-questions": howManyQuestions,
  "sql-under-compression": sqlUnderCompression,
  "spec-decode-under-load": specDecodeUnderLoad,
  "int4-gemv-cuda": int4GemvCuda,
  "gpu-fleet-scheduling": gpuFleetScheduling,
};

export const PROJECT_TOPICS: Readonly<Record<ProjectSlug, ProjectTopic>> = {
  "tunnel-taught": "science",
  "mixed-precision-stencils": "science",
  "cooling-surrogate": "science",
  "differentiable-optics": "science",
  "cancel-before-synthesis": "science",
  "tenant-guard": "formal-data",
  "release-gate": "systems",
  "table-aware-chunking": "formal-data",
  "how-many-questions": "formal-data",
  "sql-under-compression": "formal-data",
  "spec-decode-under-load": "systems",
  "int4-gemv-cuda": "systems",
  "gpu-fleet-scheduling": "systems",
};

export const projectList: readonly Project[] = PROJECT_SLUGS.map((slug) => PROJECTS[slug]);

/** The resolver link of an archive DOI. */
export function doiUrl(doi: string): string {
  return `https://doi.org/${doi}`;
}
