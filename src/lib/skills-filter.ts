// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * Progressive-enhancement filter, provenance toggle, coverage-bar interaction, and live search
 * for /skills/ (and /de/skills/, /tr/skills/). Without JavaScript, all cards and proof links
 * remain visible in static HTML.
 */
export function enhanceSkillsAtlas(): void {
  const root = document.getElementById("skills-atlas");
  if (!root) return;

  const cards = [...root.querySelectorAll<HTMLElement>("[data-skill-card]")];
  const domainTabs = [...root.querySelectorAll<HTMLButtonElement>("[data-domain-filter]")];
  const domainBars = [...root.querySelectorAll<HTMLButtonElement>("[data-skill-bar]")];
  const provButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-prov-filter]")];
  const techChips = [...root.querySelectorAll<HTMLButtonElement>("[data-tech-chip]")];
  const searchInput = root.querySelector<HTMLInputElement>("[data-skills-search]");
  const countEl = root.querySelector<HTMLElement>("[data-skills-count]");
  const emptyEl = root.querySelector<HTMLElement>("[data-skills-empty]");
  const resetBtn = root.querySelector<HTMLButtonElement>("[data-skills-reset]");

  if (cards.length === 0) return;

  const cardSources = cards.map((card) => ({
    card,
    urls: [...card.querySelectorAll<HTMLAnchorElement>(".skill-proof-link")].map(
      (link) => link.href,
    ),
  }));

  let activeDomain = "all";
  let activeProv = "all";
  let query = "";

  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const searchParams = new URLSearchParams(window.location.search);
  const initialDomain = (hashParams.get("domain") ?? searchParams.get("domain"))?.trim();
  if (initialDomain && domainTabs.some((btn) => btn.dataset.domainFilter === initialDomain)) {
    activeDomain = initialDomain;
  }
  const initialQuery = (hashParams.get("q") ?? searchParams.get("q"))?.trim();
  if (initialQuery) {
    query = initialQuery;
    if (searchInput) searchInput.value = query;
  }

  const apply = (): void => {
    const terms = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter((term) => term !== "");

    let shown = 0;
    const proofLinks = new Set<string>();

    for (const { card, urls } of cardSources) {
      const domainMatch = activeDomain === "all" || card.dataset.domain === activeDomain;
      const provList = (card.dataset.prov ?? "").split(" ");
      const provMatch = activeProv === "all" || provList.includes(activeProv);
      const haystack = card.dataset.search ?? "";
      const searchMatch = terms.every((term) => haystack.includes(term));

      const visible = domainMatch && provMatch && searchMatch;
      card.hidden = !visible;
      if (visible) {
        shown += 1;
        for (const url of urls) proofLinks.add(url);
      }
    }

    for (const btn of domainTabs) {
      btn.setAttribute("aria-pressed", String(btn.dataset.domainFilter === activeDomain));
    }
    for (const bar of domainBars) {
      bar.setAttribute("aria-pressed", String(bar.dataset.skillBar === activeDomain));
    }
    for (const btn of provButtons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.provFilter === activeProv));
    }
    const normalizedQuery = query.trim().toLowerCase();
    for (const chip of techChips) {
      const chipQuery = (chip.dataset.techChip ?? "").toLowerCase();
      chip.setAttribute(
        "aria-pressed",
        String(normalizedQuery !== "" && normalizedQuery === chipQuery),
      );
    }

    if (countEl) {
      const template = countEl.dataset.template ?? "{shown} / {total} ({links})";
      countEl.textContent = template
        .replace("{shown}", String(shown))
        .replace("{total}", String(cards.length))
        .replace("{links}", String(proofLinks.size));
    }

    if (emptyEl) {
      emptyEl.hidden = shown > 0;
    }
  };

  for (const btn of domainTabs) {
    btn.addEventListener("click", () => {
      activeDomain = btn.dataset.domainFilter ?? "all";
      apply();
    });
  }

  for (const bar of domainBars) {
    bar.addEventListener("click", () => {
      const clicked = bar.dataset.skillBar ?? "all";
      activeDomain = activeDomain === clicked ? "all" : clicked;
      apply();
    });
  }

  for (const btn of provButtons) {
    btn.addEventListener("click", () => {
      activeProv = btn.dataset.provFilter ?? "all";
      apply();
    });
  }

  for (const chip of techChips) {
    chip.addEventListener("click", () => {
      const target = chip.dataset.techChip ?? "";
      const togglingOff = query.trim().toLowerCase() === target.toLowerCase();
      query = togglingOff ? "" : target;
      if (!togglingOff) {
        activeDomain = "all";
        activeProv = "all";
      }
      if (searchInput) searchInput.value = query;
      apply();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      query = searchInput.value;
      apply();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeDomain = "all";
      activeProv = "all";
      query = "";
      if (searchInput) searchInput.value = "";
      apply();
    });
  }

  apply();
}
