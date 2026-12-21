// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { TECH_CHIPS, TECH_GROUPS } from "../data/tech-chips.ts";
import type { Lang } from "../data/types.ts";
import { renderCloudOrSecurityLogo } from "./tech-logos/CloudAndSecurityLogos.tsx";
import { renderLanguageOrDataLogo } from "./tech-logos/LanguageAndDataLogos.tsx";
import { renderScimlOrBioLogo } from "./tech-logos/ScimlAndBioLogos.tsx";

function TechLogo({ id }: { readonly id: string }) {
  return (
    renderLanguageOrDataLogo(id) ??
    renderScimlOrBioLogo(id) ??
    renderCloudOrSecurityLogo(id) ?? (
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  );
}

interface Props {
  readonly lang: Lang;
  readonly heading?: string;
  readonly hint?: string;
  /** When set (e.g. on the home page), each logo chip renders as a link to the skills atlas pre-filtered to that tool. */
  readonly chipHrefBase?: string;
  /** Render inside an existing section without adding an inner <section> or <h2>. */
  readonly embedded?: boolean;
}

/**
 * Recognizable individual technology & tool logo wall. Every chip uses canonical ATS/SEO tool
 * names and either filters the proof cards on /skills/ or links directly into the filtered atlas.
 */
export function TechLogoWall({ lang, heading, hint, chipHrefBase, embedded = false }: Props) {
  const groups = (
    <div className="tech-wall-groups">
      {TECH_GROUPS.map((group) => {
        const items = TECH_CHIPS.filter((chip) => chip.group === group.id);
        return (
          <div key={group.id} className="tech-wall-group">
            <h3>{group.label[lang]}</h3>
            <ul className="tech-chip-list">
              {items.map((chip) => (
                <li key={chip.id}>
                  {chipHrefBase ? (
                    <a
                      className="tech-chip"
                      href={`${chipHrefBase}#q=${encodeURIComponent(chip.query)}`}
                    >
                      <TechLogo id={chip.id} />
                      <span>{chip.label}</span>
                      {chip.badge === "merged" && (
                        <span className="tech-chip-dot tech-chip-dot-ok" aria-hidden="true" />
                      )}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="tech-chip"
                      data-tech-chip={chip.query}
                      aria-pressed="false"
                    >
                      <TechLogo id={chip.id} />
                      <span>{chip.label}</span>
                      {chip.badge === "merged" && (
                        <span className="tech-chip-dot tech-chip-dot-ok" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );

  if (embedded) {
    return <div className="tech-wall tech-wall-embedded">{groups}</div>;
  }

  return (
    <section className="tech-wall" aria-labelledby="tech-wall-title">
      {heading && (
        <div className="skills-coverage-head">
          <h2 id="tech-wall-title">{heading}</h2>
          {hint && <span className="skills-coverage-hint needs-js">{hint}</span>}
        </div>
      )}
      {groups}
    </section>
  );
}
