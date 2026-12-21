// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * Tiny eager listener for the optional F3 engine debug HUD. The HUD module itself is dynamically
 * imported only when the visitor presses F3 or clicks the footer HUD button.
 */
let mounted = false;
let toggleFn: (() => void) | null = null;
let loading = false;

function openOrToggleHud(): void {
  if (toggleFn) {
    toggleFn();
    return;
  }
  if (loading) return;
  loading = true;
  void import("../components/engine-hud.ts")
    .then((mod) => {
      toggleFn = mod.toggleEngineHud;
      mounted = true;
      toggleFn();
    })
    .finally(() => {
      loading = false;
    });
}

export function enhanceEngineHud(): void {
  if (typeof window === "undefined") return;
  window.addEventListener("keydown", (event) => {
    if (event.key !== "F3" || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
    ) {
      return;
    }
    event.preventDefault();
    openOrToggleHud();
  });

  for (const btn of document.querySelectorAll<HTMLElement>("[data-hud-trigger]")) {
    btn.addEventListener("click", () => {
      openOrToggleHud();
    });
  }

  // Expose nothing on window; reset guard cleanly if torn down in tests.
  if (mounted && toggleFn) return;
}
