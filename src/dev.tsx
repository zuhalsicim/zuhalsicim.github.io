// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { enhanceCopyEmail } from "./lib/copy-email.ts";
import { enhanceFigures } from "./lib/count-up.ts";
import { observeHome } from "./lib/observe-home.ts";
import { enhanceProjectFilters } from "./lib/project-filter.ts";
import { enhanceReveals } from "./lib/reveal.ts";
import { enhanceSkillsAtlas } from "./lib/skills-filter.ts";
import { resolve } from "./routes.ts";

/** Only for `npm run dev`: built pages are prerendered and never load this module. */
export function renderForDevelopment(): void {
  // The build inlines src/theme-boot.js, which sets this class; the dev template has no copy.
  document.documentElement.classList.add("js");
  const root = document.getElementById("root");
  if (!root) throw new Error("The page has no #root element");
  createRoot(root).render(
    <StrictMode>
      <App route={resolve(window.location.pathname)} />
    </StrictMode>,
  );
  requestAnimationFrame(() => {
    enhanceProjectFilters();
    observeHome();
    enhanceSkillsAtlas();
    enhanceFigures();
    enhanceReveals();
    enhanceCopyEmail();
  });
}
