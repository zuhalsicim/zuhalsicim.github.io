// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { ClaimText } from "../components/ClaimText.tsx";
import { Layout } from "../components/Layout.tsx";
import { Island } from "../components/Island.tsx";
import { Portrait } from "../components/Portrait.tsx";
import { ProfileItems } from "../components/ProfileLinks.tsx";
import { ProjectVisual } from "../components/ProjectVisual.tsx";
import { ReviewerPath } from "../components/ProofAndBrief.tsx";
import { RuleSection } from "../components/RuleSection.tsx";
import { TechLogoWall } from "../components/TechLogoWall.tsx";
import { PEERPUSH_ATLAS } from "../config.ts";
import { OpenSource } from "../components/OpenSource.tsx";
import { ARTICLES, DEMOS } from "../data/pending.ts";
import {
  ABOUT_ME,
  CONTACT_PRIVACY_NOTE,
  LEAD,
  INTERESTS,
  EDUCATION,
  INTRO,
  MORE_REPOS,
  PERSON,
  PLACE,
  ROLE,
  STACK_SUMMARY,
  WORK,
  WORK_INTRO,
  WORK_NOTE,
  cvFor,
} from "../data/profile.ts";
import { localPath } from "../routes.ts";
import { PROJECT_TOPICS, projectList } from "../data/projects.ts";
import { SKILL_DOMAINS, SKILLS, skillProofUrls } from "../data/skills.ts";
import type { Lang, Project, ProjectSlug, ProjectTopic } from "../data/types.ts";
import { STRINGS, formatDate } from "../i18n.ts";

const FLAGSHIP_SLUGS: readonly ProjectSlug[] = [
  "tunnel-taught",
  "mixed-precision-stencils",
  "cooling-surrogate",
  "differentiable-optics",
  "tenant-guard",
  "cancel-before-synthesis",
];

const FLAGSHIP_SET = new Set<ProjectSlug>(FLAGSHIP_SLUGS);

const ORDERED_PROJECTS: readonly Project[] = [
  ...FLAGSHIP_SLUGS.map((slug) => projectList.find((project) => project.slug === slug)).filter(
    (project): project is Project => project !== undefined,
  ),
  ...projectList.filter((project) => !FLAGSHIP_SET.has(project.slug)),
];

const FEATURED_REPO_COUNT = 3;

function ProjectCard({
  project,
  lang,
  flagship,
}: {
  project: Project;
  lang: Lang;
  flagship: boolean;
}) {
  const t = STRINGS[lang];
  const projectHref =
    lang === "en" ? `/projects/${project.slug}/` : `/${lang}/projects/${project.slug}/`;
  return (
    <li
      className="card reveal"
      data-topic={PROJECT_TOPICS[project.slug]}
      data-flagship={flagship ? "true" : undefined}
    >
      <a className="card-visual" href={projectHref} aria-hidden="true" tabIndex={-1}>
        <ProjectVisual lang={lang} slug={project.slug} badge={project.badge[lang]} />
      </a>
      <div className="card-body">
        <p className="card-slug">{project.slug}</p>
        <h3>
          <a href={projectHref}>{project.hook[lang]}</a>
        </h3>
        <p className="card-summary">
          <ClaimText claim={project.summary[lang]} sources={project.sources} />
        </p>
        <p className="card-links">
          <a href={projectHref} hrefLang={lang}>
            {t.readProject}
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl}>{project.liveLabel?.[lang] ?? project.slug}</a>
          )}
          {project.extraLinks?.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label[lang]}
            </a>
          ))}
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
  const skillsHref = lang === "en" ? "/skills/" : `/${lang}/skills/`;
  const totalSkillProofs = skillProofUrls().size;
  const skillsCtaLabel = t.skillsHomeCta
    .replace("{areas}", String(SKILLS.length))
    .replace("{proofs}", String(totalSkillProofs));
  const neeLabel = lang === "de" ? "geb." : lang === "tr" ? "doğ." : "née";
  const lead = LEAD[lang];
  const featuredRepos = MORE_REPOS.slice(0, FEATURED_REPO_COUNT);
  const secondaryRepos = MORE_REPOS.slice(FEATURED_REPO_COUNT);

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

      <section className="intro profile-intro" aria-labelledby="name">
        <div className="intro-head">
          <div className="intro-name">
            <h1 id="name">{PERSON.name}</h1>
            <p className="nee">
              {neeLabel} {PERSON.birthFullName} · @zuhalsicim
            </p>
          </div>
          <div className="intro-meta">
            <p className="role">{ROLE[lang]}</p>
            <p className="place">{PLACE[lang]}</p>
          </div>
          <p className="lede">
            {lead.before}
            <a href="#playground">{lead.link}</a>
            {lead.after}
          </p>
          <Portrait lang={lang} />
        </div>

        <div className="intro-actions">
          <a className="btn-primary" href={localPath(lang, "/cv/")}>
            {t.readCv}
          </a>
          <a className="btn-secondary" href={cvFor(lang)}>
            {t.cvPdf}
          </a>
          <a className="intro-email" href={`mailto:${PERSON.email}`}>
            {PERSON.email}
          </a>
          <button
            type="button"
            className="copy-email needs-js"
            data-fallback={t.copyFallback}
            aria-live="polite"
            data-copy-email={PERSON.email}
            data-label={t.copyEmailShort}
            data-copied={t.copiedShort}
            title={t.copyEmail}
          >
            {t.copyEmailShort}
          </button>
        </div>

        <ul className="contact">
          <ProfileItems group="primary" />
        </ul>
        <div className="role-fit">
          <p>{INTERESTS[lang]}</p>
          <a href={localPath(lang, "/for-teams/")}>
            {t.forTeams} <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <ReviewerPath lang={lang} />

      <section id="background" className="section-surface" aria-labelledby="background-title">
        <h2 id="background-title">{t.backgroundSection}</h2>
        <div className="background-grid">
          <div id="work" className="background-card">
            <h3 id="work-title">{t.work}</h3>
            <p className="background-intro">{WORK_INTRO[lang]}</p>
            <ul className="plain">
              {WORK.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
            <p className="note">{WORK_NOTE[lang]}</p>
          </div>

          <div id="education" className="background-card">
            <h3 id="education-title">{t.education}</h3>
            <ul className="plain">
              {EDUCATION.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
            <div className="stack-box">
              <h4>{t.stackHeading}</h4>
              <p>{STACK_SUMMARY[lang]}</p>
              <p className="card-links">
                <a href={skillsHref}>{t.skillsAtlasLink} →</a>
              </p>
            </div>
            <p className="background-cv">
              <a className="btn-secondary" href={cvFor(lang)}>
                {t.downloadCv}
              </a>
            </p>
            <p className="note">{CONTACT_PRIVACY_NOTE[lang]}</p>
          </div>
        </div>
      </section>

      <Island name="hero" lang={lang} />

      <Island name="playground" lang={lang} />

      <section
        id="skills"
        className="section-surface home-skills"
        aria-labelledby="skills-home-title"
      >
        <h2 id="skills-home-title">{t.skillsHomeTitle}</h2>
        <p className="section-lede">{t.skillsHomeLead}</p>
        <ul className="home-skill-domains">
          {SKILL_DOMAINS.map((domain) => {
            const count = SKILLS.filter((skill) => skill.domain === domain.id).length;
            return (
              <li key={domain.id}>
                <a className="pill" href={`${skillsHref}#domain=${encodeURIComponent(domain.id)}`}>
                  <span>{domain.shortLabel[lang]}</span>
                  <span className="filter-count">{count}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <details className="oss-more">
          <summary>{t.browseTools}</summary>
          <div className="oss-more-body">
            <TechLogoWall lang={lang} embedded chipHrefBase={skillsHref} />
          </div>
        </details>
        <p className="home-skills-footer">
          <a className="btn-secondary" href={skillsHref}>
            {skillsCtaLabel} <span aria-hidden="true">→</span>
          </a>
        </p>
      </section>

      {liveDemos.length > 0 && (
        <section id="demos" className="section-surface" aria-labelledby="demos-title">
          <h2 id="demos-title">{t.demosSection}</h2>
          <ul className="demo-grid">
            {liveDemos.slice(0, 6).map((demo) => {
              const shortName = demo.space.split("/")[1] ?? demo.space;
              return (
                <li key={demo.space} className="demo-card reveal">
                  <p className="demo-kicker">{demo.space}</p>
                  <p className="demo-title">{shortName}</p>
                  <p className="demo-desc">{demo.what[lang]}</p>
                  <div className="demo-actions">
                    <a className="btn-demo" href={`https://huggingface.co/spaces/${demo.space}`}>
                      {t.tryDemo} <span aria-hidden="true">→</span>
                    </a>
                    {demo.siteUrl && (
                      <a className="demo-secondary" href={demo.siteUrl}>
                        zuhalsicimkaradavut.com
                      </a>
                    )}
                    {demo.project ? (
                      <a className="demo-secondary" href={`${projectPrefix}/${demo.project}/`}>
                        {t.projectPage}
                      </a>
                    ) : demo.repo ? (
                      <a
                        className="demo-secondary"
                        href={`https://github.com/zuhalsicim/${demo.repo}`}
                      >
                        {t.code}
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
          {liveDemos.length > 6 && (
            <details className="oss-more">
              <summary>{t.showMoreDemos.replace("{count}", String(liveDemos.length - 6))}</summary>
              <div className="oss-more-body">
                <ul className="demo-grid">
                  {liveDemos.slice(6).map((demo) => {
                    const shortName = demo.space.split("/")[1] ?? demo.space;
                    return (
                      <li key={demo.space} className="demo-card">
                        <p className="demo-kicker">{demo.space}</p>
                        <p className="demo-title">{shortName}</p>
                        <p className="demo-desc">{demo.what[lang]}</p>
                        <div className="demo-actions">
                          <a
                            className="btn-demo"
                            href={`https://huggingface.co/spaces/${demo.space}`}
                          >
                            {t.tryDemo} <span aria-hidden="true">→</span>
                          </a>
                          {demo.siteUrl && (
                            <a className="demo-secondary" href={demo.siteUrl}>
                              zuhalsicimkaradavut.com
                            </a>
                          )}
                          {demo.project ? (
                            <a
                              className="demo-secondary"
                              href={`${projectPrefix}/${demo.project}/`}
                            >
                              {t.projectPage}
                            </a>
                          ) : demo.repo ? (
                            <a
                              className="demo-secondary"
                              href={`https://github.com/zuhalsicim/${demo.repo}`}
                            >
                              {t.code}
                            </a>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </details>
          )}
          {lang === "en" && (
            <p className="atlas-more">
              <a href="/blackwell-atlas/">Blackwell GPU precision atlas</a>
              {" · "}
              <a href="https://github.com/zuhalsicim/invaria/blob/main/benchmarks/BLACKWELL_GPU_VERIFICATION_STUDY.md">
                Read the verification study
              </a>
            </p>
          )}
          {lang === "en" && (
            <p className="launch-listing">
              <a href={PEERPUSH_ATLAS.href} target="_blank" rel="noopener">
                <img
                  src={PEERPUSH_ATLAS.badgeUrl}
                  alt="Blackwell sm_120 Precision Atlas on PeerPush"
                  width={230}
                  height={65}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </a>
            </p>
          )}
        </section>
      )}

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
        <ul className="cards">
          {ORDERED_PROJECTS.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              lang={lang}
              flagship={FLAGSHIP_SET.has(project.slug)}
            />
          ))}
        </ul>
        <div className="projects-more needs-js">
          <button
            type="button"
            className="btn-secondary show-all-projects"
            data-show-all-projects=""
            data-expand-label={t.showAllProjects}
            data-collapse-label={t.showFeaturedProjects}
            aria-expanded="false"
          >
            {t.showAllProjects}
          </button>
        </div>
      </section>

      <OpenSource lang={lang} />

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

      <section id="more" aria-labelledby="more-title">
        <h2 id="more-title">{t.moreRepos}</h2>
        <ul className="plain">
          {featuredRepos.map((repo) => (
            <li key={repo.name}>
              <a href={repo.href ?? `https://github.com/zuhalsicim/${repo.name}`}>{repo.name}</a>:{" "}
              {repo.what[lang]}
              {repo.liveUrl && (
                <>
                  {" "}
                  <a href={repo.liveUrl}>{t.tryDemo}</a>.
                </>
              )}
            </li>
          ))}
        </ul>
        {secondaryRepos.length > 0 && (
          <details className="more-repos-details">
            <summary>{t.showMoreRepos.replace("{count}", String(secondaryRepos.length))}</summary>
            <ul className="plain more-repos-list">
              {secondaryRepos.map((repo) => (
                <li key={repo.name}>
                  <a href={repo.href ?? `https://github.com/zuhalsicim/${repo.name}`}>
                    {repo.name}
                  </a>
                  : {repo.what[lang]}
                  {repo.liveUrl && (
                    <>
                      {" "}
                      <a href={repo.liveUrl}>{t.tryDemo}</a>.
                    </>
                  )}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">{ABOUT_ME[lang]}</h2>
        <p>{INTRO[lang]}</p>
        <p className="career-links">
          <a href={localPath(lang, "/for-teams/")}>{t.forTeams}</a>
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        </p>
      </section>
      <RuleSection lang={lang} />
    </Layout>
  );
}
