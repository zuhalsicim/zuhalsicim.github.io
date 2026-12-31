// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

const RESET_MS = 2000;

/**
 * Progressive-enhancement 1-click copy handler for inline email copy buttons.
 * With JavaScript disabled, buttons carrying `.needs-js` stay hidden while the mailto link works.
 */
export function enhanceCopyEmail(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("button[data-copy-email]");
  for (const button of buttons) {
    let timer = 0;
    const idleLabel = button.dataset.label ?? button.textContent;
    function feedback(label: string, copied: boolean) {
      button.textContent = label;
      button.classList.toggle("is-copied", copied);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.textContent = idleLabel;
        button.classList.remove("is-copied");
      }, RESET_MS);
    }
    async function copyAddress() {
      const address = button.dataset.copyEmail;
      if (!address) return;
      try {
        const clipboard = navigator.clipboard as Clipboard | undefined;
        if (clipboard?.writeText) {
          await clipboard.writeText(address);
          feedback(button.dataset.copied ?? idleLabel, true);
          return;
        }
      } catch {
        // A disabled clipboard may throw immediately or reject the write.
      }
      const link = button.parentElement?.querySelector("a[href^='mailto:']");
      const selection = window.getSelection();
      if (link && selection) {
        selection.selectAllChildren(link);
        feedback(button.dataset.fallback ?? idleLabel, false);
      }
    }
    button.addEventListener("click", () => {
      void copyAddress();
    });
  }
}
