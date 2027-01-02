// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { ARTICLES, DEMOS } from "../data/pending.ts";
import { MORE_REPOS } from "../data/profile.ts";
import { Home } from "../pages/Home.tsx";
import { enhanceProjectFilters } from "./project-filter.ts";

describe("enhanceProjectFilters", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it.each(["en", "de", "tr"] as const)(
    "keeps the complete archive and demos available in %s without scripting",
    (lang) => {
      document.body.innerHTML = renderToStaticMarkup(<Home lang={lang} />);
      expect(document.querySelectorAll(".skill-stories li")).toHaveLength(22);
      expect(document.querySelectorAll(".repo-links li")).toHaveLength(MORE_REPOS.length);
      expect(document.querySelectorAll("#article a")).toHaveLength(ARTICLES.length);
      const links = [...document.querySelectorAll("#projects a")].map((a) =>
        a.getAttribute("href"),
      );
      for (const demo of DEMOS.filter((d) => d.live)) {
        expect(links).toContain("https://huggingface.co/spaces/" + demo.space);
      }
    },
  );

  it("shows 6 flagship projects initially, expands all 20 on demand, and filters by topic", () => {
    document.body.innerHTML = renderToStaticMarkup(<Home lang="en" />);
    enhanceProjectFilters();

    const cards = [...document.querySelectorAll<HTMLElement>("#projects .card[data-topic]")];
    expect(cards).toHaveLength(20);
    expect(cards.filter((card) => !card.hidden)).toHaveLength(6);

    const showAllBtn = document.querySelector<HTMLButtonElement>("button[data-show-all-projects]");
    const scienceBtn = document.querySelector<HTMLButtonElement>('button[data-filter="science"]');
    const formalBtn = document.querySelector<HTMLButtonElement>(
      'button[data-filter="formal-data"]',
    );
    const systemsBtn = document.querySelector<HTMLButtonElement>('button[data-filter="systems"]');
    const allBtn = document.querySelector<HTMLButtonElement>('button[data-filter="all"]');

    expect(showAllBtn).not.toBeNull();
    expect(showAllBtn?.hidden).toBe(false);
    expect(showAllBtn?.getAttribute("aria-expanded")).toBe("false");
    expect(scienceBtn).not.toBeNull();
    expect(formalBtn).not.toBeNull();
    expect(systemsBtn).not.toBeNull();
    expect(allBtn).not.toBeNull();

    scienceBtn?.click();
    expect(scienceBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(allBtn?.getAttribute("aria-pressed")).toBe("false");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(8);
    expect(showAllBtn?.hidden).toBe(true);

    formalBtn?.click();
    expect(formalBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(6);

    systemsBtn?.click();
    expect(systemsBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(6);

    allBtn?.click();
    expect(allBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(6);
    expect(showAllBtn?.hidden).toBe(false);

    showAllBtn?.click();
    expect(showAllBtn?.getAttribute("aria-expanded")).toBe("true");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(20);

    showAllBtn?.click();
    expect(showAllBtn?.getAttribute("aria-expanded")).toBe("false");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(6);
  });
});
