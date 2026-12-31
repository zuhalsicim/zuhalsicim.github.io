// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ARTICLES } from "../../data/pending.ts";
import type { Lang } from "../../data/types.ts";
import { type NoteSlug, localPath } from "../../routes.ts";
import { NotePage } from "../NotePage.tsx";
import { SkillsPage } from "../SkillsPage.tsx";

function note(slug: NoteSlug, lang: Lang) {
  const markup = renderToStaticMarkup(<NotePage slug={slug} lang={lang} />);
  const doc = new DOMParser().parseFromString(markup, "text/html");
  const article = ARTICLES.find((a) => a.url.endsWith("/notes/" + slug + "/"));
  expect(doc.querySelector("h1")?.textContent).toBe(article?.title[lang]);
  return doc;
}

describe.each(["en", "de", "tr"] as const)("measurements and sources in %s", (lang) => {
  it("distinguishes DISTINCT rows from non-null COUNT(DISTINCT x)", () => {
    const doc = note("sql-engine-divergences", lang);
    const rows = Array.from(doc.querySelectorAll(".measurement-grid > div"), (el) => [
      el.querySelector("h3")?.textContent,
      ...Array.from(el.querySelectorAll("dd"), (v) => v.textContent),
    ]);
    expect(rows).toEqual([
      ["SQLite", "+Inf", "5", "4"],
      ["DuckDB", "NaN", "6", "5"],
      ["Polars", "+Inf", "6", "5"],
      ["DataFusion", "NaN", "6", "5"],
    ]);
    expect(doc.querySelector('a[href$="cross_engine_3vl_ieee754.json"]')).not.toBeNull();
  });
  it("shows all 13 GPU measurements as text even without a chart", () => {
    const doc = note("navi21-infinity-cache-roofline", lang);
    const samples = doc.querySelectorAll(".sweep li");
    expect(samples).toHaveLength(13);
    const fmt = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    expect(samples[2]?.textContent).toBe("8 MB" + fmt.format(3022.07) + " GB/s");
    expect(samples[12]?.textContent).toBe("512 MB" + fmt.format(420.87) + " GB/s");
    expect(doc.querySelector('a[href$="rx6950xt_cache_roofline.json"]')).not.toBeNull();
  });
  it("does not claim the LayerNorm MSE of 1.131e-5 is below 1e-5", () => {
    const doc = note("bf16-rank-collapse", lang);
    expect(doc.querySelector("h1")?.textContent).not.toContain("< 1e-5");
    expect(doc.querySelector("#bf16-numbers + ul")?.textContent).toMatch(/1[.,]131 × 10⁻⁵/);
    expect(doc.querySelector('a[href$="cross_domain_precision_drift.json"]')).not.toBeNull();
  });
  it("links to the relevant language from the skills directory", () => {
    const html = renderToStaticMarkup(<SkillsPage lang={lang} />);
    for (const path of [
      "/notes/navi21-infinity-cache-roofline/",
      "/notes/sql-engine-divergences/",
      "/notes/silent-numerical-bugs/",
      "/projects/differentiable-optics/",
      "/projects/cooling-surrogate/",
      "/projects/how-many-questions/",
      "/projects/mixed-precision-stencils/",
    ]) {
      expect(html.includes('href="' + localPath(lang, path) + '"'), path).toBe(true);
    }
  });
});
