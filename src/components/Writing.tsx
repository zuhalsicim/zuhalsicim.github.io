// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { ARTICLES, type Article } from "../data/pending.ts";
import { LEADS, READING_LIST } from "../data/reading.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS, formatDate } from "../i18n.ts";
const labels = {
  en: ["More writing", "Numerical methods and physics", "Machine learning", "Software and systems"],
  de: ["Weitere Texte", "Numerik und Physik", "Maschinelles Lernen", "Software und Systeme"],
  tr: ["Diğer yazılar", "Sayısal yöntemler ve fizik", "Makine öğrenmesi", "Yazılım ve sistemler"],
};
function link(article: Article, lang: Lang) {
  const localized = lang === "de" ? article.urlDe : lang === "tr" ? article.urlTr : undefined;
  return { href: localized ?? article.url, hrefLang: localized ? lang : "en" };
}
const catalogue = new Map(ARTICLES.map((a) => [a.url, a]));
const featured = new Set(LEADS.map((a) => a.url));
const groups = READING_LIST.map((group, i) =>
  ARTICLES.filter(
    (a) =>
      !featured.has(a.url) &&
      (group.some((r) => r.url === a.url) ||
        (i === 2 && !READING_LIST.flat().some((r) => r.url === a.url))),
  ).sort((a, b) => b.published.localeCompare(a.published)),
);
export function Writing({ lang }: { lang: Lang }) {
  const l = labels[lang];
  return (
    <section id="article" aria-labelledby="article-title">
      <h2 id="article-title">{STRINGS[lang].article}</h2>
      {LEADS.map((lead) => {
        const a = catalogue.get(lead.url);
        if (!a) return null;
        return (
          <article key={a.url} className="essay">
            <div className="minor">
              <span>{lead.topic[lang]}</span>
              <time dateTime={a.published}>{formatDate(a.published, lang)}</time>
            </div>
            <h3>
              <a {...link(a, lang)}>
                {lead.title[lang]} <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>{lead.text[lang]}</p>
            {lead.sortExample && (
              <dl className="sort-result">
                <div>
                  <dt>SQLite</dt>
                  <dd>+Inf</dd>
                </div>
                <div>
                  <dt>DuckDB</dt>
                  <dd>NaN</dd>
                </div>
                <div>
                  <dt>Polars &amp; DataFusion</dt>
                  <dd>NULL</dd>
                </div>
              </dl>
            )}
          </article>
        );
      })}
      <h3>{l[0]}</h3>
      {groups.map((group, i) => (
        <details className="fold" key={l[i + 1]}>
          <summary>
            <span>
              {l[i + 1]} <small>{group.length}</small>
            </span>
          </summary>
          <ul className="reading-list">
            {group.map((a) => (
              <li key={a.url}>
                <a {...link(a, lang)}>
                  {lang === "en"
                    ? (READING_LIST[i]?.find((r) => r.url === a.url)?.short ?? a.title.en)
                    : a.title[lang]}
                </a>
                <time className="minor" dateTime={a.published}>
                  {formatDate(a.published, lang)}
                </time>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
