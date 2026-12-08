// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * Progressive-enhancement topic filter and 2-speed disclosure for the project grid on the home page.
 * With JavaScript disabled, `.needs-js` controls stay hidden and all 13 cards remain visible.
 * With JavaScript enabled, the 6 flagship cards show by default until the visitor expands all 13 or
 * selects a specific topic filter.
 */
export function enhanceProjectFilters(): void {
  const section = document.getElementById("projects");
  if (!section) return;
  const bar = section.querySelector<HTMLElement>("[data-project-filters]");
  if (!bar) return;
  const buttons = [...bar.querySelectorAll<HTMLButtonElement>("button[data-filter]")];
  const cards = [...section.querySelectorAll<HTMLElement>(".card[data-topic]")];
  const showAllBtn = section.querySelector<HTMLButtonElement>("button[data-show-all-projects]");
  if (buttons.length === 0 || cards.length === 0) return;

  let selected = "all";
  let expanded = false;

  const apply = (): void => {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
    }
    for (const card of cards) {
      const visible =
        selected === "all"
          ? expanded || card.dataset.flagship === "true"
          : card.dataset.topic === selected;
      card.hidden = !visible;
      if (visible) {
        card.classList.remove("is-pending");
        for (const fig of card.querySelectorAll<HTMLElement>(".fig[data-shown]")) {
          delete fig.dataset.shown;
        }
      }
    }
    if (showAllBtn) {
      const showToggle = selected === "all";
      showAllBtn.hidden = !showToggle;
      showAllBtn.setAttribute("aria-expanded", String(expanded));
      const nextLabel = expanded
        ? (showAllBtn.dataset.collapseLabel ?? showAllBtn.textContent)
        : (showAllBtn.dataset.expandLabel ?? showAllBtn.textContent);
      showAllBtn.textContent = nextLabel;
    }
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      selected = button.dataset.filter ?? "all";
      apply();
    });
  }

  if (showAllBtn) {
    showAllBtn.addEventListener("click", () => {
      expanded = !expanded;
      apply();
    });
  }

  apply();
}
