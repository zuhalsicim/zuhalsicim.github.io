// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../components/Layout.tsx";
import { SkillIcon } from "../components/SkillIcon.tsx";
import { TechLogoWall } from "../components/TechLogoWall.tsx";
import { PULL_REQUESTS } from "../data/open-source.ts";
import {
  PROVENANCE_LABELS,
  PROVENANCE_ORDER,
  SKILL_DOMAINS,
  SKILLS,
  type SkillDomainId,
} from "../data/skills.ts";
import type { Lang } from "../data/types.ts";

interface SkillsCopy {
  readonly backHome: string;
  readonly kicker: string;
  readonly title: string;
  readonly lead: string;
  readonly kpiMerged: string;
  readonly kpiOpen: string;
  readonly kpiOpenValue: string;
  readonly kpiLean: string;
  readonly kpiDois: string;
  readonly kpiProofs: string;
  readonly coverageTitle: string;
  readonly coverageHint: string;
  readonly techWallTitle: string;
  readonly techWallHint: string;
  readonly searchLabel: string;
  readonly searchPlaceholder: string;
  readonly allDomains: string;
  readonly allProv: string;
  readonly filterDomainLabel: string;
  readonly filterProvLabel: string;
  readonly countTemplate: string;
  readonly emptyMessage: string;
  readonly resetFilters: string;
  readonly skillsUnit: string;
  readonly skillSingular: string;
  readonly proofsUnit: string;
  readonly legendTitle: string;
}

const COPY: Readonly<Record<Lang, SkillsCopy>> = {
  en: {
    backHome: "Back to portfolio",
    kicker: "Verified inventory · 21 Dec 2026",
    title: "Skills & proof atlas",
    lead: "Every technical skill paired directly with its upstream pull requests, self-archived Zenodo code snapshots, live browser simulators, thesis code, or production work.",
    kpiMerged: "Merged upstream PRs",
    kpiOpen: "Open upstream PRs",
    kpiOpenValue: "{open} ({approved} approved)",
    kpiLean: "Lean 4 theorems",
    kpiDois: "Zenodo snapshots",
    kpiProofs: "Direct proof links",
    coverageTitle: "Proof coverage by domain",
    coverageHint: "Click any bar to filter",
    techWallTitle: "Technologies & tools with verified proof",
    techWallHint: "Click any logo to filter proofs · green dot = merged upstream PR",
    searchLabel: "Search skills, tools, pull requests, or repositories",
    searchPlaceholder:
      "Search skills, tools, PRs, or repos (e.g. JAX, Lean, PhiFlow, PostgreSQL, AWS)...",
    allDomains: "All domains",
    allProv: "All proof types",
    filterDomainLabel: "Filter skills by domain",
    filterProvLabel: "Filter skills by proof type",
    countTemplate: "Showing {shown} of {total} skill areas ({links} direct proof links)",
    emptyMessage: "No skill areas match this combination of filters.",
    resetFilters: "Reset filters",
    skillsUnit: "areas",
    skillSingular: "area",
    proofsUnit: "proofs",
    legendTitle: "Proof types:",
  },
  de: {
    backHome: "Zurück zum Portfolio",
    kicker: "Geprüfte Übersicht · 21. Dez. 2026",
    title: "Kompetenzen & Nachweise",
    lead: "Jede technische Kompetenz direkt verknüpft mit gemergten Upstream-PRs, selbst archivierten Zenodo-Snapshots, interaktiven Browser-Simulatoren, Thesis-Code oder Produktivarbeit.",
    kpiMerged: "Gemergte Upstream-PRs",
    kpiOpen: "Offene Upstream-PRs",
    kpiOpenValue: "{open} ({approved} approved)",
    kpiLean: "Lean-4-Theoreme",
    kpiDois: "Zenodo-Snapshots",
    kpiProofs: "Direkte Nachweis-Links",
    coverageTitle: "Nachweisdichte nach Bereich",
    coverageHint: "Balken anklicken zum Filtern",
    techWallTitle: "Technologien & Tools mit geprüften Nachweisen",
    techWallHint: "Logo anklicken zum Filtern · grüner Punkt = gemergter Upstream-PR",
    searchLabel: "Kompetenzen, Tools, Pull Requests oder Repositories durchsuchen",
    searchPlaceholder:
      "Filtern nach Tool, PR oder Repo (z. B. JAX, Lean, PhiFlow, PostgreSQL, AWS)...",
    allDomains: "Alle Bereiche",
    allProv: "Alle Nachweistypen",
    filterDomainLabel: "Kompetenzen nach Bereich filtern",
    filterProvLabel: "Kompetenzen nach Nachweistyp filtern",
    countTemplate: "{shown} von {total} Kompetenzfeldern ({links} direkte Nachweis-Links)",
    emptyMessage: "Keine Kompetenzfelder passen zu dieser Filterkombination.",
    resetFilters: "Filter zurücksetzen",
    skillsUnit: "Felder",
    skillSingular: "Feld",
    proofsUnit: "Nachweise",
    legendTitle: "Nachweistypen:",
  },
  tr: {
    backHome: "Portfolyoya dön",
    kicker: "Doğrulanmış envanter · 21 Ara 2026",
    title: "Beceriler ve kanıt atlası",
    lead: "Her teknik beceri, doğrudan ilgili upstream pull request, kendi arşivlediğim Zenodo kod anlık görüntüleri, canlı tarayıcı simülatörü, tez kodu veya production deneyimi ile eşleştirilmiştir.",
    kpiMerged: "Merge edilen PR",
    kpiOpen: "Açık upstream PR",
    kpiOpenValue: "{open} ({approved} onaylı)",
    kpiLean: "Lean 4 teoremi",
    kpiDois: "Zenodo arşivi",
    kpiProofs: "Doğrudan kanıt bağlantısı",
    coverageTitle: "Alana göre kanıt dağılımı",
    coverageHint: "Filtrelemek için bir çubuğa tıklayın",
    techWallTitle: "Doğrulanmış kanıtlı teknolojiler ve araçlar",
    techWallHint: "Kanıtları filtrelemek için logoya tıklayın · yeşil nokta = merge edilen PR",
    searchLabel: "Beceri, araç, pull request veya repo ara",
    searchPlaceholder: "Araç, PR veya repo ara (örn. JAX, Lean, PhiFlow, PostgreSQL, AWS)...",
    allDomains: "Tüm alanlar",
    allProv: "Tüm kanıt türleri",
    filterDomainLabel: "Becerileri alana göre filtrele",
    filterProvLabel: "Becerileri kanıt türüne göre filtrele",
    countTemplate: "{total} beceri alanından {shown} tanesi gösteriliyor ({links} doğrudan kanıt)",
    emptyMessage: "Bu filtre birleşimiyle eşleşen beceri alanı bulunamadı.",
    resetFilters: "Filtreleri sıfırla",
    skillsUnit: "alan",
    skillSingular: "alan",
    proofsUnit: "kanıt",
    legendTitle: "Kanıt türleri:",
  },
};

function localizeHref(url: string, lang: Lang): string {
  if (!url.startsWith("/") || lang === "en") return url;
  if (url.startsWith("/#")) return `/${lang}/${url.slice(1)}`;
  return `/${lang}${url}`;
}

export function SkillsPage({ lang }: { readonly lang: Lang }) {
  const c = COPY[lang];
  const home = lang === "en" ? "/" : `/${lang}/`;
  const totalProofLinks = SKILLS.reduce((sum, skill) => sum + skill.proofs.length, 0);
  const mergedPrCount = PULL_REQUESTS.filter((pr) => pr.state === "merged").length;
  const openPrCount = PULL_REQUESTS.filter((pr) => pr.state === "open").length;
  const approvedPrCount = PULL_REQUESTS.filter((pr) => pr.state === "open" && pr.approved).length;

  const domainStats = SKILL_DOMAINS.map((domain) => {
    const matching = SKILLS.filter((skill) => skill.domain === domain.id);
    const proofs = matching.reduce((sum, skill) => sum + skill.proofs.length, 0);
    return { domain, count: matching.length, proofs };
  });
  const maxProofs = Math.max(...domainStats.map((entry) => entry.proofs), 1);

  const initialCount = c.countTemplate
    .replace("{shown}", String(SKILLS.length))
    .replace("{total}", String(SKILLS.length))
    .replace("{links}", String(totalProofLinks));

  return (
    <Layout lang={lang} languages={{ en: "/skills/", de: "/de/skills/", tr: "/tr/skills/" }}>
      <div className="skills-page" id="skills-atlas">
        <header className="skills-header">
          <p className="skills-breadcrumb">
            <a href={home}>← {c.backHome}</a>
          </p>
          <p className="kicker">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p className="skills-lead">{c.lead}</p>

          <dl className="skills-kpis">
            <div className="skills-kpi">
              <dt>{c.kpiMerged}</dt>
              <dd className="skills-kpi-ok">{mergedPrCount}</dd>
            </div>
            <div className="skills-kpi">
              <dt>{c.kpiOpen}</dt>
              <dd>
                {c.kpiOpenValue
                  .replace("{open}", String(openPrCount))
                  .replace("{approved}", String(approvedPrCount))}
              </dd>
            </div>
            <div className="skills-kpi">
              <dt>{c.kpiLean}</dt>
              <dd>861 (0 sorry)</dd>
            </div>
            <div className="skills-kpi">
              <dt>{c.kpiDois}</dt>
              <dd>10</dd>
            </div>
            <div className="skills-kpi">
              <dt>{c.kpiProofs}</dt>
              <dd>{totalProofLinks}</dd>
            </div>
          </dl>
        </header>

        <TechLogoWall lang={lang} heading={c.techWallTitle} hint={c.techWallHint} />

        <section className="skills-coverage" aria-labelledby="skills-coverage-title">
          <div className="skills-coverage-head">
            <h2 id="skills-coverage-title">{c.coverageTitle}</h2>
            <span className="skills-coverage-hint needs-js">{c.coverageHint}</span>
          </div>
          <div className="skills-bars">
            {domainStats.map(({ domain, count, proofs }) => {
              const pct = Math.max(8, Math.round((proofs / maxProofs) * 100));
              return (
                <button
                  key={domain.id}
                  type="button"
                  className="skill-bar-btn"
                  data-skill-bar={domain.id}
                  aria-pressed="false"
                >
                  <span className="skill-bar-row">
                    <span className="skill-bar-label">{domain.shortLabel[lang]}</span>
                    <span className="skill-bar-meta">
                      {count} {count === 1 ? c.skillSingular : c.skillsUnit} · {proofs}{" "}
                      {c.proofsUnit}
                    </span>
                  </span>
                  <svg
                    className="skill-bar-track"
                    viewBox="0 0 100 6"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <rect className="skill-bar-bg" x="0" y="0" width="100" height="6" rx="3" />
                    <rect
                      className={`skill-bar-fill skill-bar-fill-${domain.id}`}
                      x="0"
                      y="0"
                      width={pct}
                      height="6"
                      rx="3"
                    />
                  </svg>
                </button>
              );
            })}
          </div>
        </section>

        <div className="skills-controls needs-js" data-skills-controls>
          <div className="skills-controls-top">
            <label className="skills-sr-only" htmlFor="skills-search">
              {c.searchLabel}
            </label>
            <input
              id="skills-search"
              className="skills-search"
              type="search"
              placeholder={c.searchPlaceholder}
              autoComplete="off"
              data-skills-search
            />
            <div
              className="skills-prov-filters"
              role="group"
              aria-label={c.filterProvLabel}
              data-skills-prov-filters
            >
              <button
                type="button"
                className="skill-prov-btn"
                data-prov-filter="all"
                aria-pressed="true"
              >
                {c.allProv}
              </button>
              {PROVENANCE_ORDER.map((provId) => (
                <button
                  key={provId}
                  type="button"
                  className="skill-prov-btn"
                  data-prov-filter={provId}
                  aria-pressed="false"
                >
                  {PROVENANCE_LABELS[provId][lang]}
                </button>
              ))}
            </div>
          </div>

          <div
            className="skills-domain-tabs"
            role="group"
            aria-label={c.filterDomainLabel}
            data-skills-domain-tabs
          >
            <button
              type="button"
              className="skill-tab-btn"
              data-domain-filter="all"
              aria-pressed="true"
            >
              {c.allDomains} <span className="filter-count">{SKILLS.length}</span>
            </button>
            {domainStats.map(({ domain, count }) => (
              <button
                key={domain.id}
                type="button"
                className="skill-tab-btn"
                data-domain-filter={domain.id}
                aria-pressed="false"
              >
                {domain.shortLabel[lang]} <span className="filter-count">{count}</span>
              </button>
            ))}
          </div>

          <p
            className="skills-status"
            data-skills-count
            data-template={c.countTemplate}
            aria-live="polite"
          >
            {initialCount}
          </p>
        </div>

        <ul className="skills-grid" data-skills-grid>
          {SKILLS.map((skill) => {
            const domainMeta = SKILL_DOMAINS.find(
              (d): d is (typeof SKILL_DOMAINS)[number] & { id: SkillDomainId } =>
                d.id === skill.domain,
            );
            const searchHaystack = [
              skill.name.en,
              skill.name[lang],
              skill.summary.en,
              skill.summary[lang],
              skill.keywords,
              domainMeta?.label[lang] ?? "",
              ...skill.proofs.map((p) => p.label),
            ]
              .join(" ")
              .toLowerCase();

            return (
              <li
                key={skill.id}
                className="skill-card"
                data-skill-card
                data-domain={skill.domain}
                data-prov={skill.prov.join(" ")}
                data-proof-count={String(skill.proofs.length)}
                data-search={searchHaystack}
              >
                <div className="skill-card-head">
                  <div className="skill-icon-box">
                    <SkillIcon id={skill.icon} />
                  </div>
                  <div className="skill-card-title-wrap">
                    <h3>{skill.name[lang]}</h3>
                    <div className="skill-badges">
                      {skill.prov.map((provId) => (
                        <span key={provId} className={`skill-badge skill-badge-${provId}`}>
                          {PROVENANCE_LABELS[provId][lang]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="skill-summary">{skill.summary[lang]}</p>
                <ul className="skill-proofs">
                  {skill.proofs.map((proof) => {
                    const href = localizeHref(proof.url, lang);
                    const external = href.startsWith("http");
                    return (
                      <li key={`${skill.id}-${proof.label}`}>
                        <a
                          className={
                            proof.merged
                              ? "skill-proof-link skill-proof-merged"
                              : "skill-proof-link"
                          }
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                        >
                          {proof.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="skills-empty" data-skills-empty hidden>
          <p>{c.emptyMessage}</p>
          <button type="button" className="filter-button" data-skills-reset>
            {c.resetFilters}
          </button>
        </div>

        <aside className="skills-legend" aria-label={c.legendTitle}>
          <span className="skills-legend-title">{c.legendTitle}</span>
          {PROVENANCE_ORDER.map((provId) => (
            <span key={provId} className={`skill-badge skill-badge-${provId}`}>
              {PROVENANCE_LABELS[provId][lang]}
            </span>
          ))}
        </aside>
      </div>
    </Layout>
  );
}
