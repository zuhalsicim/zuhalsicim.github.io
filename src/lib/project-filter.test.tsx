// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { Home } from "../pages/Home.tsx";
import { enhanceProjectFilters } from "./project-filter.ts";

describe("enhanceProjectFilters", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("filters cards by topic and restores all cards on All", () => {
    document.body.innerHTML = renderToStaticMarkup(<Home lang="en" />);
    enhanceProjectFilters();

    const cards = [...document.querySelectorAll<HTMLElement>("#projects .card[data-topic]")];
    expect(cards).toHaveLength(13);

    const scienceBtn = document.querySelector<HTMLButtonElement>('button[data-filter="science"]');
    const formalBtn = document.querySelector<HTMLButtonElement>(
      'button[data-filter="formal-data"]',
    );
    const systemsBtn = document.querySelector<HTMLButtonElement>('button[data-filter="systems"]');
    const allBtn = document.querySelector<HTMLButtonElement>('button[data-filter="all"]');

    expect(scienceBtn).not.toBeNull();
    expect(formalBtn).not.toBeNull();
    expect(systemsBtn).not.toBeNull();
    expect(allBtn).not.toBeNull();

    scienceBtn?.click();
    expect(scienceBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(allBtn?.getAttribute("aria-pressed")).toBe("false");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(5);

    formalBtn?.click();
    expect(formalBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(4);

    systemsBtn?.click();
    expect(systemsBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(4);

    allBtn?.click();
    expect(allBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(cards.filter((card) => !card.hidden)).toHaveLength(13);
  });
});
