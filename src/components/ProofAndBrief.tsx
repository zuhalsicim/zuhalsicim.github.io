// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { EXECUTIVE_BRIEF, PROOF_STRIP, REVIEWER_PATH, cvFor } from "../data/profile.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";

export function ProofStrip({
  lang,
  baseHref = "",
  showCv = true,
}: {
  lang: Lang;
  baseHref?: string;
  showCv?: boolean;
}) {
  const t = STRINGS[lang];
  return (
    <nav className="proof-nav" aria-label={t.proofStripLabel}>
      <ul className="proof-strip">
        {PROOF_STRIP.map((item) => (
          <li key={item.href}>
            <a
              className={item.merged ? "pill pill-merged" : "pill"}
              href={item.href.startsWith("#") ? baseHref + item.href : item.href}
            >
              {item.label[lang]}
            </a>
          </li>
        ))}
        <li>
          <a className="pill pill-accent" href={`${baseHref}#skills`}>
            {t.skillsPill}
          </a>
        </li>
        <li>
          <a className="pill" href={`${baseHref}#demos`}>
            {t.demosShort}
          </a>
        </li>
        {showCv && (
          <li>
            <a className="pill pill-accent" href={cvFor(lang)}>
              {t.cvPdf}
            </a>
          </li>
        )}
      </ul>
    </nav>
  );
}

export function ReviewerPath({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  return (
    <section id="highlights" aria-labelledby="highlights-title">
      <h2 id="highlights-title">{t.reviewerPath}</h2>
      <ul className="brief-grid">
        {REVIEWER_PATH.map((card) => (
          <li key={card.id} className="brief-card">
            <span className="field-label">{t[card.id]}</span>
            <h3>{card.heading[lang]}</h3>
            <p>{card.body[lang]}</p>
            <p className="card-links">
              <a href={card.href}>{card.linkLabel[lang]} →</a>
            </p>
          </li>
        ))}
      </ul>
      <ProofStrip lang={lang} showCv={false} />
    </section>
  );
}

export function ExecutiveBrief({ lang, baseHref = "" }: { lang: Lang; baseHref?: string }) {
  const t = STRINGS[lang];
  return (
    <section id="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">{t.summary}</h2>
      <ul className="brief-grid">
        {EXECUTIVE_BRIEF.map((card) => (
          <li key={card.id} className="brief-card">
            <h3>{card.heading[lang]}</h3>
            <p>{card.body[lang]}</p>
            <p className="card-links">
              <a href={`${baseHref}${card.href}`}>{card.linkLabel[lang]}</a>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
