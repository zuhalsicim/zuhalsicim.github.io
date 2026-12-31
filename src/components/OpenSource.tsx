// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { PR_STATES_CHECKED, PULL_REQUESTS, type PullRequest } from "../data/open-source.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS, formatDate } from "../i18n.ts";
import { PublishedItems } from "./ProfileLinks.tsx";

// A short reading list across solvers, fusion, numerical methods, logic and compilers.
// Keep all other entries accessible through native disclosures, even without JavaScript.
const PICKS = [
  "https://github.com/tum-pbs/PhiFlow/pull/219",
  "https://github.com/scipy/scipy/pull/26906",
  "https://github.com/proximafusion/raytrax/pull/110",
  "https://github.com/Z3Prover/z3/pull/12293",
  "https://github.com/Qiskit/qiskit/pull/17753",
];

function PrTable({
  rows,
  lang,
  reveal = false,
}: {
  rows: readonly PullRequest[];
  lang: Lang;
  reveal?: boolean;
}) {
  const t = STRINGS[lang];
  return (
    <table className="oss">
      <thead>
        <tr>
          <th scope="col">{t.pullRequest}</th>
          <th scope="col">{t.whatItDoes}</th>
          <th scope="col">{t.state}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((pr) => (
          <tr key={pr.url} className={reveal ? "reveal" : undefined}>
            <td>
              <a href={pr.url}>
                {pr.repo} #{pr.number}
              </a>
            </td>
            <td>{pr.what[lang]}</td>
            <td>
              <span className={`state state-${pr.state}`}>
                {pr.state === "merged"
                  ? t.merged
                  : pr.approved
                    ? `${t.open} · ${t.approved}`
                    : t.open}
              </span>
              {pr.merged && <span className="state-date">{formatDate(pr.merged, lang)}</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function OpenSource({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const mergedPrs = PULL_REQUESTS.filter((pr) => pr.state === "merged");
  const openPrs = PULL_REQUESTS.filter((pr) => pr.state === "open");
  const approvedPrs = openPrs.filter((pr) => pr.approved);
  const featured = mergedPrs
    .filter((pr) => PICKS.includes(pr.url))
    .sort((a, b) => PICKS.indexOf(a.url) - PICKS.indexOf(b.url));
  const more = mergedPrs.filter((pr) => !PICKS.includes(pr.url));
  return (
    <section id="open-source" aria-labelledby="oss-title">
      <h2 id="oss-title">{t.openSource}</h2>
      <p className="section-lede">
        {t.prSummary
          .replace("{merged}", String(mergedPrs.length))
          .replace("{approved}", String(approvedPrs.length))
          .replace("{open}", String(openPrs.length))}{" "}
        · {t.checkedOn} {formatDate(PR_STATES_CHECKED, lang)}.
      </p>
      <ul className="contact oss-published">
        <PublishedItems />
      </ul>
      <PrTable rows={featured} lang={lang} reveal />
      {more.length > 0 && (
        <details className="oss-more">
          <summary>{t.showMergedPrs.replace("{count}", String(more.length))}</summary>
          <div className="oss-more-body">
            <PrTable rows={more} lang={lang} />
          </div>
        </details>
      )}
      {openPrs.length > 0 && (
        <details className="oss-more">
          <summary>
            {t.showOpenPrs
              .replace("{count}", String(openPrs.length))
              .replace("{approved}", String(approvedPrs.length))}
          </summary>
          <div className="oss-more-body">
            <PrTable rows={openPrs} lang={lang} />
          </div>
        </details>
      )}
    </section>
  );
}
