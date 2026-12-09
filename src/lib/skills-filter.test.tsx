// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TECH_CHIPS } from "../components/TechLogoWall.tsx";
import { SKILLS } from "../data/skills.ts";
import { SkillsPage } from "../pages/SkillsPage.tsx";
import { enhanceSkillsAtlas } from "./skills-filter.ts";

describe("enhanceSkillsAtlas", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("filters by domain tab, coverage bar toggle, provenance tag, and search query", () => {
    const { container } = render(<SkillsPage lang="en" />);
    enhanceSkillsAtlas();

    const visibleCards = () =>
      [...container.querySelectorAll<HTMLElement>("[data-skill-card]")].filter((c) => !c.hidden);

    expect(visibleCards()).toHaveLength(SKILLS.length);

    // Filter by domain tab: bio
    const bioTab = container.querySelector<HTMLButtonElement>('[data-domain-filter="bio"]');
    expect(bioTab).not.toBeNull();
    bioTab?.click();
    const expectedBio = SKILLS.filter((s) => s.domain === "bio").length;
    expect(visibleCards()).toHaveLength(expectedBio);
    expect(bioTab?.getAttribute("aria-pressed")).toBe("true");

    // Clicking the matching coverage bar toggles back to all
    const bioBar = container.querySelector<HTMLButtonElement>('[data-skill-bar="bio"]');
    bioBar?.click();
    expect(visibleCards()).toHaveLength(SKILLS.length);

    // Filter by provenance: merged
    const mergedBtn = container.querySelector<HTMLButtonElement>('[data-prov-filter="merged"]');
    mergedBtn?.click();
    const expectedMerged = SKILLS.filter((s) => s.prov.includes("merged")).length;
    expect(visibleCards()).toHaveLength(expectedMerged);

    // Search narrows further, and reset restores all cards
    const search = container.querySelector<HTMLInputElement>("[data-skills-search]");
    expect(search).not.toBeNull();
    if (search) {
      search.value = "phiflow";
      search.dispatchEvent(new Event("input", { bubbles: true }));
    }
    expect(visibleCards().length).toBeGreaterThan(0);
    expect(visibleCards().length).toBeLessThan(expectedMerged);

    // Non-matching search reveals empty state; reset brings everything back
    if (search) {
      search.value = "zzznomatchzzz";
      search.dispatchEvent(new Event("input", { bubbles: true }));
    }
    expect(visibleCards()).toHaveLength(0);
    const emptyEl = container.querySelector<HTMLElement>("[data-skills-empty]");
    expect(emptyEl?.hidden).toBe(false);

    const resetBtn = container.querySelector<HTMLButtonElement>("[data-skills-reset]");
    resetBtn?.click();
    expect(visibleCards()).toHaveLength(SKILLS.length);
    expect(emptyEl?.hidden).toBe(true);
  });

  it("matches at least one proven skill card for every technology logo chip", () => {
    const { container } = render(<SkillsPage lang="en" />);
    enhanceSkillsAtlas();

    const visibleCards = () =>
      [...container.querySelectorAll<HTMLElement>("[data-skill-card]")].filter((c) => !c.hidden);

    expect(TECH_CHIPS.length).toBeGreaterThanOrEqual(50);

    for (const chip of TECH_CHIPS) {
      const btn = container.querySelector<HTMLButtonElement>(
        `button[data-tech-chip="${chip.query}"]`,
      );
      expect(btn, `Missing chip button for ${chip.label}`).not.toBeNull();
      btn?.click();
      expect(
        visibleCards().length,
        `Tech chip "${chip.label}" (query "${chip.query}") must match at least 1 proven card`,
      ).toBeGreaterThan(0);
      // Click again to toggle off
      btn?.click();
      expect(visibleCards()).toHaveLength(SKILLS.length);
    }
  });
});
