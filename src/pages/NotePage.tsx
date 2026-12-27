// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "../data/types.ts";
import type { NoteSlug } from "../routes.ts";
import { Bf16RankCollapseNote } from "./notes/Bf16RankCollapseNote.tsx";
import { DeadEndsAndRejectedFixesNote } from "./notes/DeadEndsAndRejectedFixesNote.tsx";
import { GhgPrecisionAuditNote } from "./notes/GhgPrecisionAuditNote.tsx";
import { Navi21CacheRooflineNote } from "./notes/Navi21CacheRooflineNote.tsx";
import { ProductionPostmortemsNote } from "./notes/ProductionPostmortemsNote.tsx";
import { RewardHackingNote } from "./notes/RewardHackingNote.tsx";
import { SilentNumericalBugsNote } from "./notes/SilentNumericalBugsNote.tsx";
import { SqlEngineDivergencesNote } from "./notes/SqlEngineDivergencesNote.tsx";

export function NotePage({ slug, lang = "en" }: { slug: NoteSlug; lang?: Lang }) {
  if (slug === "navi21-infinity-cache-roofline") return <Navi21CacheRooflineNote lang={lang} />;
  if (slug === "bf16-rank-collapse") return <Bf16RankCollapseNote lang={lang} />;
  if (slug === "sql-engine-divergences") return <SqlEngineDivergencesNote lang={lang} />;
  if (slug === "silent-numerical-bugs") return <SilentNumericalBugsNote lang={lang} />;
  if (slug === "ghg-precision-audit") return <GhgPrecisionAuditNote lang={lang} />;
  if (slug === "production-postmortems") return <ProductionPostmortemsNote lang={lang} />;
  if (slug === "dead-ends-and-rejected-fixes") return <DeadEndsAndRejectedFixesNote lang={lang} />;
  return <RewardHackingNote lang={lang} />;
}
