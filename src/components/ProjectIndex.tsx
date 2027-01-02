// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { DEMOS } from "../data/pending.ts";
import { CATALOG } from "../data/project-index.ts";
import { projectList } from "../data/projects.ts";
import type { Lang, ProjectTopic } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";
import { localPath } from "../routes.ts";
import { ClaimText } from "./ClaimText.tsx";
import { CodeIndex } from "./CodeIndex.tsx";
import { ProjectVisual } from "./ProjectVisual.tsx";

const copy = {
  en: {
    ml: "Machine learning",
    science: "Scientific computing",
    with: "With demos",
    count: "projects",
    study: "Case study",
    related: "Related work",
    extra: "Two more demos and research links",
    choose: "Watch the model design a shell",
    compare: "Compare designs",
    close: "Close preview",
    atlas: "GPU precision atlas",
  },
  de: {
    ml: "Maschinelles Lernen",
    science: "Wissenschaftliches Rechnen",
    with: "Mit Demo",
    count: "Projekte",
    study: "Fallstudie",
    related: "Weitere Arbeiten",
    extra: "Zwei weitere Demos und Forschungslinks",
    choose: "Dem Modell beim Entwerfen zusehen",
    compare: "Entwürfe vergleichen",
    close: "Vorschau schließen",
    atlas: "GPU-Präzisionsatlas",
  },
  tr: {
    ml: "Makine öğrenmesi",
    science: "Bilimsel hesaplama",
    with: "Demolu",
    count: "proje",
    study: "İnceleme",
    related: "İlgili çalışmalar",
    extra: "İki demo ve araştırma bağlantıları",
    choose: "Modelin kaplama tasarımını izle",
    compare: "Tasarımları karşılaştır",
    close: "Önizlemeyi kapat",
    atlas: "GPU hassasiyet atlası",
  },
};
const demos = DEMOS.filter((d) => d.live);
const previewIds = new Set([
  "tunnel-taught",
  "cooling-surrogate",
  "mixed-precision-stencils",
  "differentiable-optics",
]);
function ProjectRow({
  lang,
  item,
  featured,
}: {
  lang: Lang;
  item: (typeof CATALOG)[number];
  featured: boolean;
}) {
  const c = copy[lang],
    t = STRINGS[lang],
    id = item.id;
  const study = projectList.find((p) => p.slug === id);
  const space = demos.find((d) => d.space === "ZuhalSicim/" + id);
  const external = space ? "https://huggingface.co/spaces/" + space.space : undefined;
  const caseUrl = study ? localPath(lang, "/projects/" + id + "/") : undefined;
  const code = study?.slug ?? space?.repo;
  const preview = previewIds.has(id);
  const mainUrl = space?.siteUrl ?? external;
  const wind = id === "tunnel-taught";
  const extra = wind ? demos.filter((d) => d.project === id && d !== space) : [];
  return (
    <li
      className="card project-entry"
      data-topic={item.topics}
      data-flagship={featured ? "true" : undefined}
      data-demo={item.action ? "true" : undefined}
    >
      <div className="project-line">
        {study && (
          <a className="project-image card-visual" href={caseUrl} aria-hidden="true" tabIndex={-1}>
            <ProjectVisual lang={lang} slug={study.slug} badge={study.badge[lang]} />
          </a>
        )}
        <div>
          <h3>{caseUrl ? <a href={caseUrl}>{item.title[lang]}</a> : item.title[lang]}</h3>
          <p>
            {study ? (
              <ClaimText claim={item.blurb[lang]} sources={study.sources} />
            ) : (
              item.blurb[lang]
            )}
          </p>
          <div className="link-row">
            {preview && item.action ? (
              <button
                type="button"
                className="run-project needs-js"
                data-preview={id}
                data-close={c.close}
                data-open={item.action[lang]}
                aria-expanded="false"
                aria-controls={"trial-" + id}
              >
                {item.action[lang]}
              </button>
            ) : item.action && mainUrl ? (
              <a className="run-project" href={mainUrl}>
                {item.action[lang]} ↗
              </a>
            ) : null}
            {caseUrl && <a href={caseUrl}>{c.study}</a>}
            {code && <a href={"https://github.com/zuhalsicim/" + code}>{t.code}</a>}
            {study?.liveUrl && <a href={study.liveUrl}>{study.liveLabel?.[lang] ?? t.tryDemo} ↗</a>}
            {external && !wind && (preview || space?.siteUrl) && (
              <a href={external}>Hugging Face ↗</a>
            )}
            {id === "scientia-finita" && (
              <a href={localPath(lang, "/projects/mixed-precision-stencils/")}>{c.study}</a>
            )}
            {id === "invaria" && <a href="/blackwell-atlas/">{c.atlas}</a>}
            {id === "esm2-precision-explorer" && (
              <a href="https://doi.org/10.5281/zenodo.24952003">DOI ↗</a>
            )}
          </div>
        </div>
      </div>
      {preview && <div className="trial" hidden id={"trial-" + id} data-lang={lang} />}
      {study?.extraLinks && (
        <details className="project-extra">
          <summary>{wind ? c.extra : c.related}</summary>
          {extra.map((d, i) => (
            <div key={d.space}>
              <a href={"https://huggingface.co/spaces/" + d.space}>
                {i === 0 ? c.choose : c.compare} ↗
              </a>
              <p>{d.what[lang]}</p>
            </div>
          ))}
          <div className="link-row">
            {wind && external && <a href={external}>Hugging Face ↗</a>}
            {study.extraLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label[lang]}
              </a>
            ))}
          </div>
        </details>
      )}
    </li>
  );
}
export function ProjectIndex({ lang }: { lang: Lang }) {
  const t = STRINGS[lang],
    c = copy[lang];
  const topics: readonly [ProjectTopic | "all", string][] = [
    ["all", t.filterAll],
    ["science", c.science],
    ["ml", c.ml],
    ["formal-data", t.filterFormalData],
    ["systems", t.filterSystems],
  ];
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">{t.projects}</h2>
      <div id="demos">
        <div
          className="project-filters needs-js"
          role="group"
          aria-label={t.filterProjectsLabel}
          data-project-filters=""
        >
          {topics.map(([key, label]) => (
            <button
              type="button"
              key={key}
              className="filter-pill"
              data-filter={key}
              aria-pressed={key === "all"}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="demo-check needs-js">
          <label>
            <input type="checkbox" data-with-demos="" /> {c.with}
          </label>
          <span aria-live="polite">
            <span data-project-count="" /> {c.count}
          </span>
        </div>
      </div>
      <ul className="project-list">
        {CATALOG.map((item, i) => (
          <ProjectRow key={item.id} item={item} lang={lang} featured={i < 6} />
        ))}
      </ul>
      <button
        type="button"
        className="needs-js show-all-projects"
        data-show-all-projects=""
        data-expand-label={t.showAllProjects.replace("{count}", String(CATALOG.length))}
        data-collapse-label={t.showFeaturedProjects}
        aria-expanded="false"
      >
        {t.showAllProjects.replace("{count}", String(CATALOG.length))}
      </button>
      <CodeIndex lang={lang} />
    </section>
  );
}
