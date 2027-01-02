// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import {
  ADDITIONAL_PRS,
  PR_STATES_CHECKED,
  PULL_REQUESTS,
  type PullRequest,
} from "../data/open-source.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS, formatDate } from "../i18n.ts";
import { PublishedItems } from "./ProfileLinks.tsx";

import { FEATURED_PRS } from "../data/featured-prs.ts";
import { plainText } from "../lib/claim.ts";
import { ClaimText } from "./ClaimText.tsx";
const copy = {
  en: {
    title: "Merged pull requests",
    how: "How I checked it",
    user: "What changed for users",
    files: "Files changed",
    also: "Also merged in",
    merged: "All merged pull requests",
    open: "Open pull requests",
    tools: "Published tools",
    note: "Public pull requests to other projects, including directory listings",
    prev: "Previous",
    next: "Next",
  },
  de: {
    title: "Übernommene Pull Requests",
    how: "So habe ich es geprüft",
    user: "Was sich bei der Installation ändert",
    files: "Geänderte Dateien",
    also: "Weitere Beiträge",
    merged: "Alle übernommenen Pull Requests",
    open: "Offene Pull Requests",
    tools: "Veröffentlichte Werkzeuge",
    note: "Öffentliche Pull Requests für andere Projekte, einschließlich Verzeichniseinträgen",
    prev: "Zurück",
    next: "Weiter",
  },
  tr: {
    title: "Birleştirilen değişiklikler",
    how: "Nasıl test ettim?",
    user: "Kullanıcılar için ne değişti?",
    files: "Değişen dosyalar",
    also: "Diğer katkılarım",
    merged: "Birleştirilen tüm istekler",
    open: "Açık istekler",
    tools: "Yayımladığım araçlar",
    note: "Dizin kayıtları dahil diğer projelerdeki herkese açık değişiklik istekleri",
    prev: "Önceki",
    next: "Sonraki",
  },
};
function PrTable({ rows, lang }: { rows: readonly PullRequest[]; lang: Lang }) {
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
          <tr key={pr.url}>
            <td>
              <a href={pr.url}>
                {pr.repo} #{pr.number}
              </a>
            </td>
            <td lang={ADDITIONAL_PRS.includes(pr) ? "en" : lang}>{pr.what[lang]}</td>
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
  const c = copy[lang];
  const all = [...PULL_REQUESTS, ...ADDITIONAL_PRS].sort(
    (a, b) => a.repo.localeCompare(b.repo, "en") || b.number - a.number,
  );
  return (
    <section id="open-source" aria-labelledby="oss-title">
      <h2 id="oss-title">{t.openSource}</h2>
      <h3>{c.title}</h3>
      {FEATURED_PRS.map((item) => {
        const pr = PULL_REQUESTS.find(
          (p) => p.repo === item.repo && p.number === item.number && p.state === "merged",
        );
        if (!pr?.merged) return null;
        const sources = { pr: { label: item.name, url: pr.url } };
        return (
          <details key={pr.url} className="fold contribution">
            <summary>
              <span>
                {item.name} <small>#{pr.number}</small>
                <span className="subline">{plainText(item.summary[lang])}</span>
              </span>
            </summary>
            <div className="pr-details">
              <h4>{pr.repo === "vmecpp" ? c.user : c.how}</h4>
              <p>
                <ClaimText claim={item.detail[lang]} sources={sources} />
              </p>
              <div className="link-row">
                <span className="minor">
                  {t.merged} {formatDate(pr.merged, lang)}
                </span>
                <a href={pr.url}>{t.pullRequest} ↗</a>
                <a href={pr.url + "/files"}>{c.files} ↗</a>
              </div>
            </div>
          </details>
        );
      })}
      <div className="link-row also">
        <span>{c.also}</span>
        {[
          [26906, "SciPy"],
          [219, "PhiFlow"],
          [110, "raytrax"],
          [12293, "Z3"],
        ].map(([n, name]) => {
          const pr = PULL_REQUESTS.find(
            (p) =>
              p.number === n &&
              p.repo.toLowerCase() === String(name).toLowerCase() &&
              p.state === "merged",
          );
          return pr ? (
            <a key={pr.url} href={pr.url}>
              {name}
            </a>
          ) : null;
        })}
      </div>
      {(["merged", "open"] as const).map((status) => {
        const rows = all.filter((p) => p.state === status);
        return (
          <details className="fold pr-archive" key={status}>
            <summary>
              <span>
                {c[status]} <small>{rows.length}</small>
              </span>
            </summary>
            <PrTable lang={lang} rows={rows} />
            <div className="page-controls" hidden>
              <button type="button" className="btn-secondary">
                ← {c.prev}
              </button>
              <span aria-live="polite" />
              <button type="button" className="btn-secondary">
                {c.next} →
              </button>
            </div>
          </details>
        );
      })}
      <details className="fold">
        <summary>{c.tools}</summary>
        <ul className="contact oss-published">
          <PublishedItems />
        </ul>
      </details>
      <p className="minor">
        {c.note} · {formatDate(PR_STATES_CHECKED, lang)}
      </p>
    </section>
  );
}
