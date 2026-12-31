// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { describe, expect, it } from "vitest";
import { SITE_URL } from "../config.ts";
import { PULL_REQUESTS } from "./open-source.ts";
import { ABOUT, ABOUT_DE, ABOUT_TR, EDUCATION, PLACE, PROOF_STRIP } from "./profile.ts";

describe("public profile accuracy", () => {
  it("counts a pull request only once, including case changes in an owner or repository", () => {
    const urls = PULL_REQUESTS.map((pr) => pr.url.toLowerCase());
    expect(new Set(urls).size).toBe(urls.length);
  });
  it("resolves demos from separate Pages deployments on the production domain", () => {
    expect(PROOF_STRIP.map((badge) => badge.href)).toContain(SITE_URL + "/tunnel-taught/");
  });
  it("uses the listed merged pull requests for each visible total", () => {
    const count = PULL_REQUESTS.filter((pr) => pr.state === "merged").length;
    const badge = PROOF_STRIP.find(({ href }) => href === "#open-source");
    expect(badge).toBeDefined();
    for (const lang of ["en", "de", "tr"] as const) {
      expect(badge?.label[lang].split(" ")[0]).toBe(String(count));
    }
  });
  it("keeps private employment details and expiring start dates out of public summaries", () => {
    for (const text of [
      ABOUT,
      ABOUT_DE,
      ABOUT_TR,
      ...Object.values(PLACE),
      ...EDUCATION.flatMap((entry) => Object.values(entry)),
    ]) {
      expect(text).not.toMatch(
        /sponsorship|work permit|Arbeitserlaubnis|çalışma izni|2027|external contributors|\d+ fixes merged/i,
      );
    }
  });
});
