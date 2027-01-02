// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/** Filter a fully rendered catalogue. Without scripting, every project and link stays visible. */
export function enhanceProjectFilters(): void {
  const section = document.getElementById("projects");
  if (!section) return;
  const bar = section.querySelector<HTMLElement>("[data-project-filters]");
  if (!bar) return;
  const buttons = [...bar.querySelectorAll<HTMLButtonElement>("button[data-filter]")];
  const cards = [...section.querySelectorAll<HTMLElement>(".card[data-topic]")];
  const showAllBtn = section.querySelector<HTMLButtonElement>("button[data-show-all-projects]");
  if (buttons.length === 0 || cards.length === 0) return;

  const demos = bar.parentElement?.querySelector<HTMLInputElement>("[data-with-demos]");
  const count = section.querySelector("[data-project-count]");
  const closePreview = () =>
    section.querySelector<HTMLButtonElement>('[data-preview][aria-expanded="true"]')?.click();
  let selected = "all";
  let expanded = false;

  const apply = (): void => {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
    }
    let shown = 0;
    const showToggle = selected === "all" && !demos?.checked;
    for (const card of cards) {
      const visible =
        (!demos?.checked || card.dataset.demo === "true") &&
        (selected === "all" || card.dataset.topic?.split(" ").includes(selected)) &&
        (!showToggle || expanded || card.dataset.flagship === "true");
      card.hidden = !visible;
      if (visible) shown++;
      if (visible) {
        card.classList.remove("is-pending");
        for (const fig of card.querySelectorAll<HTMLElement>(".fig[data-shown]")) {
          delete fig.dataset.shown;
        }
      }
    }
    if (count)
      count.textContent =
        showToggle && !expanded ? String(shown) + " / " + String(cards.length) : String(shown);
    if (showAllBtn) {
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
      closePreview();
      selected = button.dataset.filter ?? "all";
      apply();
    });
  }

  if (showAllBtn) {
    showAllBtn.addEventListener("click", () => {
      closePreview();
      expanded = !expanded;
      apply();
    });
  }

  demos?.addEventListener("change", () => {
    closePreview();
    apply();
  });
  function onHash() {
    if (demos && location.hash === "#demos") {
      closePreview();
      demos.checked = true;
      selected = "all";
      apply();
    }
  }
  if (demos) demos.checked = location.hash === "#demos";
  window.addEventListener("hashchange", onHash);
  for (const button of section.querySelectorAll<HTMLButtonElement>("button[data-preview]")) {
    const panel = document.getElementById(button.getAttribute("aria-controls") ?? "");
    if (!panel) continue;
    let dispose: (() => void) | undefined;
    let revision = 0;
    button.addEventListener("click", () => {
      const opening = panel.hidden;
      const current = ++revision;
      if (opening) closePreview();
      button.setAttribute("aria-expanded", String(opening));
      button.textContent = (opening ? button.dataset.close : button.dataset.open) ?? "";
      panel.hidden = !opening;
      if (!opening) {
        dispose?.();
        dispose = undefined;
        panel.replaceChildren();
        return;
      }
      panel.textContent = "…";
      void import("../components/ProjectTrial.tsx")
        .then(({ mountTrial }) => {
          if (current === revision) dispose = mountTrial(panel, button.dataset.preview ?? "");
        })
        .catch(() => {
          if (current === revision)
            panel.textContent =
              (button.dataset.open ?? "") +
              " · " +
              (panel.dataset.lang === "de"
                ? "Bitte neu laden"
                : panel.dataset.lang === "tr"
                  ? "Sayfayı yenileyin"
                  : "Please reload");
        });
    });
  }
  apply();
}
