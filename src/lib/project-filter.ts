// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * Progressive-enhancement topic filter for the project card grid on the home page.
 * With JavaScript disabled, the filter bar stays hidden via `.needs-js` and all cards remain visible.
 */
export function enhanceProjectFilters(): void {
  const section = document.getElementById("projects");
  if (!section) return;
  const bar = section.querySelector<HTMLElement>("[data-project-filters]");
  if (!bar) return;
  const buttons = [...bar.querySelectorAll<HTMLButtonElement>("button[data-filter]")];
  const areas = [...section.querySelectorAll<HTMLElement>(".area")];
  const cards = [...section.querySelectorAll<HTMLElement>(".card[data-topic]")];
  if (buttons.length === 0 || cards.length === 0) return;

  const apply = (selected: string): void => {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
    }
    for (const card of cards) {
      const match = selected === "all" || card.dataset.topic === selected;
      card.hidden = !match;
      if (match) card.classList.remove("is-pending");
    }
    for (const area of areas) {
      const hasVisible = [...area.querySelectorAll<HTMLElement>(".card[data-topic]")].some(
        (card) => !card.hidden,
      );
      area.hidden = !hasVisible;
    }
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      apply(button.dataset.filter ?? "all");
    });
  }
}
