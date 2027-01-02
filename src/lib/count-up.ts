// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { COUNT_UP_MS } from "../config.ts";
import { prefersReducedMotion } from "./motion.ts";
import { countUpFrame, isCountable } from "./numbers.ts";
import { observeVisibility } from "./visibility.ts";

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Figures below the fold count up from zero the first time they scroll into view. The count runs
 * in data-shown, which CSS draws over the figure; the figure's own text never changes, so copying,
 * printing, searching and screen readers always get the proven value. Figures already on screen,
 * figures that wrap onto two lines, and visitors who prefer reduced motion get no count.
 */
export function enhanceFigures(): void {
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
  const docLang = document.documentElement.lang;
  const lang = docLang === "de" || docLang === "tr" ? docLang : "en";
  // Measuring every link up front forces the browser to lay out offscreen sections.
  // Keep the real value in place until the first time a reader scrolls to the link.
  for (const figure of document.querySelectorAll<HTMLElement>(".fig")) {
    if (figure.closest("details:not([open]), [hidden]") || !isCountable(figure.textContent))
      continue;
    let belowFold = false;
    const stop = observeVisibility(figure, (visible) => {
      if (!visible) {
        belowFold = true;
        return;
      }
      stop();
      if (!belowFold || figure.getClientRects().length !== 1) return;
      const frame = countUpFrame(figure.textContent, lang);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.max(0, (now - start) / COUNT_UP_MS);
        if (progress < 1) {
          figure.dataset.shown = frame(easeOutCubic(progress));
          requestAnimationFrame(tick);
        } else {
          delete figure.dataset.shown;
        }
      };
      requestAnimationFrame(tick);
    });
  }
}
