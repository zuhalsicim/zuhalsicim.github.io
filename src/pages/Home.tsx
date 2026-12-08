// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { ClaimText } from "../components/ClaimText.tsx";
import { Layout } from "../components/Layout.tsx";
import { Island } from "../components/Island.tsx";
import { Portrait } from "../components/Portrait.tsx";
import { ProfileItems, PublishedItems } from "../components/ProfileLinks.tsx";
import { ProjectVisual } from "../components/ProjectVisual.tsx";
import { ExecutiveBrief, ProofStrip } from "../components/ProofAndBrief.tsx";
import { RuleSection } from "../components/RuleSection.tsx";
import { PR_STATES_CHECKED, PULL_REQUESTS } from "../data/open-source.ts";
import { ARTICLES, DEMOS } from "../data/pending.ts";
import {
  EDUCATION,
  INTRO,
  MORE_REPOS,
  PERSON,
  PLACE,
  ROLE,
  WORK,
  WORK_INTRO,
  WORK_NOTE,
  cvFor,
} from "../data/profile.ts";
import { PROJECT_TOPICS, projectList } from "../data/projects.ts";
import type { Lang, Project, ProjectTopic } from "../data/types.ts";
import { STRINGS, formatDate } from "../i18n.ts";

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = STRINGS[lang];
  const projectHref =
    lang === "en" ? `/projects/${project.slug}/` : `/${lang}/projects/${project.slug}/`;
  const projectHrefLang = lang;
  return (
    <li className="card reveal" data-topic={PROJECT_TOPICS[project.slug]}>
      <a className="card-visual" href={projectHref} aria-hidden="true" tabIndex={-1}>
        <ProjectVisual slug={project.slug} badge={project.badge[lang]} />
      </a>
      <div className="card-body">
        <p className="card-slug">{project.slug}</p>
        <h4>
          <a href={projectHref}>{project.hook[lang]}</a>
        </h4>
        <p className="card-summary">
          <ClaimText claim={project.summary[lang]} sources={project.sources} />
        </p>
        <p className="card-links">
          <a href={projectHref} hrefLang={projectHrefLang}>
            {t.readProject}
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl}>{project.liveLabel?.[lang] ?? project.slug}</a>
          )}
          <a href={`https://github.com/zuhalsicim/${project.slug}`}>{t.code}</a>
        </p>
      </div>
    </li>
  );
}

export function Home({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const liveDemos = DEMOS.filter((demo) => demo.live);
  const projectPrefix = lang === "en" ? "/projects" : `/${lang}/projects`;
  const neeLabel = lang === "de" ? "geb." : lang === "tr" ? "doğ." : "née";
  const filterTopics: readonly {
    readonly key: "all" | ProjectTopic;
    readonly label: string;
    readonly count: number;
  }[] = [
    { key: "all", label: t.filterAll, count: projectList.length },
    {
      key: "science",
      label: t.filterScience,
      count: projectList.filter((project) => PROJECT_TOPICS[project.slug] === "science").length,
    },
    {
      key: "formal-data",
      label: t.filterFormalData,
      count: projectList.filter((project) => PROJECT_TOPICS[project.slug] === "formal-data").length,
    },
    {
      key: "systems",
      label: t.filterSystems,
      count: projectList.filter((project) => PROJECT_TOPICS[project.slug] === "systems").length,
    },
  ];
  return (
    <Layout lang={lang} languages={{ en: "/", de: "/de/", tr: "/tr/" }}>
      <Island name="automaton" lang={lang} />

      <section className="intro" aria-labelledby="name">
        <div className="intro-head">
          <h1 id="name">
            {PERSON.name}{" "}
            <span className="nee">
              {neeLabel} {PERSON.birthName} · @zuhalsicim
            </span>
          </h1>
          <div className="intro-meta">
            <p className="role">{ROLE[lang]}</p>
            <p className="place">{PLACE[lang]}</p>
          </div>
          <Portrait lang={lang} />
        </div>
        <ProofStrip lang={lang} />
        <p className="lede">{INTRO[lang]}</p>
        <ul className="contact">
          <li className="contact-email">
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            <button
              type="button"
              className="copy-email needs-js"
              data-copy-email={PERSON.email}
              data-label={t.copyEmailShort}
              data-copied={t.copiedShort}
              aria-label={t.copyEmail}
              title={t.copyEmail}
            >
              {t.copyEmailShort}
            </button>
          </li>
          <ProfileItems />
          <li>
            <a href={cvFor(lang)}>{t.cvPdf}</a>
          </li>
        </ul>
      </section>

      <Island name="hero" lang={lang} />

      <ExecutiveBrief lang={lang} />

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">{t.projects}</h2>
        <div
          className="project-filters needs-js"
          role="group"
          aria-label={t.filterProjectsLabel}
          data-project-filters=""
        >
          {filterTopics.map((topic) => (
            <button
              key={topic.key}
              type="button"
              className="filter-pill"
              data-filter={topic.key}
              aria-pressed={topic.key === "all" ? "true" : "false"}
            >
              {topic.label} <span className="filter-count">{topic.count}</span>
            </button>
          ))}
        </div>
        {(["science", "llm"] as const).map((area) => (
          <div key={area} className="area">
            <h3>{area === "llm" ? t.areaLlm : t.areaScience}</h3>
            <ul className="cards">
              {projectList
                .filter((project) => project.area === area)
                .map((project) => (
                  <ProjectCard key={project.slug} project={project} lang={lang} />
                ))}
            </ul>
          </div>
        ))}
      </section>

      {liveDemos.length > 0 && (
        <section id="demos" aria-labelledby="demos-title">
          <h2 id="demos-title">{t.demos}</h2>
          <ul className="plain">
            {liveDemos.map((demo) => (
              <li key={demo.space}>
                <a href={`https://huggingface.co/spaces/${demo.space}`}>{demo.space}</a>:{" "}
                {demo.what[lang]}{" "}
                {demo.project ? (
                  <a href={`${projectPrefix}/${demo.project}/`}>{t.projectPage}</a>
                ) : demo.repo ? (
                  <a href={`https://github.com/zuhalsicim/${demo.repo}`}>{t.code}</a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      )}

      {ARTICLES.length > 0 && (
        <section id="article" aria-labelledby="article-title">
          <h2 id="article-title">{t.article}</h2>
          <ul className="plain">
            {ARTICLES.map((article) => {
              const href =
                lang === "de" && article.urlDe
                  ? article.urlDe
                  : lang === "tr" && article.urlTr
                    ? article.urlTr
                    : article.url;
              const hrefLang =
                lang === "de" && article.urlDe
                  ? "de"
                  : lang === "tr" && article.urlTr
                    ? "tr"
                    : "en";
              return (
                <li key={article.url}>
                  <a href={href} hrefLang={hrefLang}>
                    {article.title[lang]}
                  </a>
                  , {formatDate(article.published, lang)}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section id="open-source" aria-labelledby="oss-title">
        <h2 id="oss-title">{t.openSource}</h2>
        <p className="section-lede">
          {t.checkedOn} {formatDate(PR_STATES_CHECKED, lang)}.
        </p>
        <ul className="contact">
          <PublishedItems />
        </ul>
        <table className="oss">
          <thead>
            <tr>
              <th scope="col">{t.pullRequest}</th>
              <th scope="col">{t.whatItDoes}</th>
              <th scope="col">{t.state}</th>
            </tr>
          </thead>
          <tbody>
            {PULL_REQUESTS.map((pr) => (
              <tr key={pr.url} className="reveal">
                <td>
                  <a href={pr.url}>
                    {pr.repo} #{pr.number}
                  </a>
                </td>
                <td>{pr.what[lang]}</td>
                <td>
                  <span className={`state state-${pr.state}`}>
                    {pr.state === "merged" ? t.merged : t.open}
                  </span>
                  {pr.merged && <span className="state-date">{formatDate(pr.merged, lang)}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title">{t.work}</h2>
        <p>{WORK_INTRO[lang]}</p>
        <ul className="plain">
          {WORK.map((item) => (
            <li key={item.en}>{item[lang]}</li>
          ))}
        </ul>
        <p className="note">{WORK_NOTE[lang]}</p>
      </section>

      <section id="more" aria-labelledby="more-title">
        <h2 id="more-title">{t.moreRepos}</h2>
        <ul className="plain">
          {MORE_REPOS.map((repo) => (
            <li key={repo.name}>
              <a href={`https://github.com/zuhalsicim/${repo.name}`}>{repo.name}</a>:{" "}
              {repo.what[lang]}
            </li>
          ))}
        </ul>
      </section>

      <section id="education" aria-labelledby="education-title">
        <h2 id="education-title">{t.education}</h2>
        <ul className="plain">
          {EDUCATION.map((item) => (
            <li key={item.en}>{item[lang]}</li>
          ))}
        </ul>
        <p>
          <a className="cv" href={cvFor(lang)}>
            {t.cvPdf}
          </a>
        </p>
      </section>

      <RuleSection lang={lang} />
    </Layout>
  );
}
