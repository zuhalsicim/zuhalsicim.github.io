// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { isIslandName, ISLANDS } from "./islands.tsx";
import { enhanceCopyEmail } from "./lib/copy-email.ts";
import { enhanceFigures } from "./lib/count-up.ts";
import { enhanceEngineHud } from "./lib/hud-boot.ts";
import { observeHome } from "./lib/observe-home.ts";
import { enhanceProjectFilters } from "./lib/project-filter.ts";
import { enhanceReveals } from "./lib/reveal.ts";
import { enhanceSkillsAtlas } from "./lib/skills-filter.ts";
import "./styles/site.css";

function hydrateIslands(): void {
  for (const element of document.querySelectorAll<HTMLElement>("[data-island]")) {
    const name = element.dataset.island ?? "";
    if (!isIslandName(name)) throw new Error(`Unknown island "${name}"`);
    const Component = ISLANDS[name];
    const rawLang = element.dataset.lang;
    const lang = rawLang === "de" || rawLang === "tr" ? rawLang : "en";
    hydrateRoot(
      element,
      <StrictMode>
        <Component lang={lang} />
      </StrictMode>,
    );
  }
}

const root = document.getElementById("root");
// A prerendered page has the page's elements in #root. The dev server sends the template, whose
// #root holds only the <!--app--> placeholder: a node, but no element.
if (root?.firstElementChild) {
  hydrateIslands();
  enhanceProjectFilters();
  enhanceFigures();
  observeHome();
  enhanceSkillsAtlas();
  // Let the browser paint before the optional reveal effect measures card positions.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      enhanceReveals();
    });
  });
  enhanceCopyEmail();
  enhanceEngineHud();
} else if (import.meta.env.DEV) {
  // The dev server sends the empty template, so the whole page renders in the browser there.
  void import("./dev.tsx").then(({ renderForDevelopment }) => {
    renderForDevelopment();
  });
}
