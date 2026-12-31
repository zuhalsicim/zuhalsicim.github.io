// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { TECH_CHIPS } from "../data/tech-chips.ts";
import { SKILLS } from "../data/skills.ts";
import { Home } from "../pages/Home.tsx";
import { SkillsPage } from "../pages/SkillsPage.tsx";
import { enhanceSkillsAtlas } from "./skills-filter.ts";

describe("enhanceSkillsAtlas", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    window.history.replaceState({}, "", "/");
  });

  it("counts each linked source once in the static page and after filtering or reset", () => {
    const { container } = render(<SkillsPage lang="en" />);
    const expectLinks = () => {
      const links = [
        ...container.querySelectorAll<HTMLAnchorElement>(
          "[data-skill-card]:not([hidden]) .skill-proof-link",
        ),
      ];
      const unique = new Set(links.map((link) => link.href));
      expect(container.querySelector("[data-skills-count]")?.textContent).toContain(
        "(" + String(unique.size) + " direct proof links)",
      );
      return unique;
    };
    const initial = expectLinks();
    const records = [...initial].filter((url) => url.startsWith("https://doi.org/10.5281/zenodo."));
    expect(container.querySelector(".skills-kpi:nth-child(4) dd")?.textContent).toBe(
      String(records.length),
    );
    enhanceSkillsAtlas();
    container.querySelector<HTMLButtonElement>('[data-domain-filter="bio"]')?.click();
    expect(expectLinks().size).toBeLessThan(initial.size);
    container.querySelector<HTMLButtonElement>("[data-skills-reset]")?.click();
    expect(expectLinks()).toEqual(initial);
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

  it("pre-filters from URL #q=/#domain= hash fragments and legacy ?q=/?domain= queries", () => {
    window.history.replaceState({}, "", "/skills/#q=jax");
    const first = render(<SkillsPage lang="en" />);
    enhanceSkillsAtlas();

    const visibleFirst = [
      ...first.container.querySelectorAll<HTMLElement>("[data-skill-card]"),
    ].filter((c) => !c.hidden);
    expect(visibleFirst.length).toBeGreaterThan(0);
    expect(visibleFirst.length).toBeLessThan(SKILLS.length);
    const search = first.container.querySelector<HTMLInputElement>("[data-skills-search]");
    expect(search?.value).toBe("jax");
    const jaxChip = first.container.querySelector<HTMLButtonElement>(
      'button[data-tech-chip="jax"]',
    );
    expect(jaxChip?.getAttribute("aria-pressed")).toBe("true");
    first.unmount();

    window.history.replaceState({}, "", "/skills/#domain=bio");
    const second = render(<SkillsPage lang="en" />);
    enhanceSkillsAtlas();
    const visibleBioHash = [
      ...second.container.querySelectorAll<HTMLElement>("[data-skill-card]"),
    ].filter((c) => !c.hidden);
    expect(visibleBioHash).toHaveLength(SKILLS.filter((s) => s.domain === "bio").length);
    second.unmount();

    window.history.replaceState({}, "", "/skills/?q=jax");
    const third = render(<SkillsPage lang="en" />);
    enhanceSkillsAtlas();
    const visibleLegacyQuery = [
      ...third.container.querySelectorAll<HTMLElement>("[data-skill-card]"),
    ].filter((c) => !c.hidden);
    expect(visibleLegacyQuery).toHaveLength(visibleFirst.length);
    third.unmount();

    window.history.replaceState({}, "", "/skills/?domain=bio");
    const fourth = render(<SkillsPage lang="en" />);
    enhanceSkillsAtlas();
    const visibleLegacyDomain = [
      ...fourth.container.querySelectorAll<HTMLElement>("[data-skill-card]"),
    ].filter((c) => !c.hidden);
    expect(visibleLegacyDomain).toHaveLength(SKILLS.filter((s) => s.domain === "bio").length);
  });

  it("renders the inline #skills technology wall and topbar link directly on the main Home page", () => {
    document.body.innerHTML = renderToStaticMarkup(<Home lang="en" />);
    const topbarSkills = document.querySelector<HTMLAnchorElement>("header.topbar a.topbar-link");
    expect(topbarSkills?.getAttribute("href")).toBe("/skills/");

    const section = document.querySelector<HTMLElement>("section#skills");
    expect(section).not.toBeNull();
    const domainLinks = section?.querySelectorAll<HTMLAnchorElement>("a.pill") ?? [];
    expect(domainLinks.length).toBeGreaterThan(0);
    expect(domainLinks[0]?.getAttribute("href")).toMatch(/^\/skills\/#domain=/);

    const chipLinks = section?.querySelectorAll<HTMLAnchorElement>("a.tech-chip") ?? [];
    expect(chipLinks.length).toBe(TECH_CHIPS.length);
    expect(chipLinks[0]?.getAttribute("href")).toMatch(/^\/skills\/#q=/);
  });
});
