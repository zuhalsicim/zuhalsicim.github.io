// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

// The home page as plain Markdown for language models, in the form llmstxt.org describes: a title,
// a one-paragraph summary, free text, then headed lists in which every item starts with a link.
// It is built from the same data as the pages, so it cannot state a number they do not state.
import { SITE_URL } from "./config.ts";
import { PULL_REQUESTS } from "./data/open-source.ts";
import { ARTICLES, DEMOS } from "./data/pending.ts";
import {
  ABOUT,
  EDUCATION,
  HANDLES,
  HOURS,
  INTERESTS,
  REVIEWER_PATH,
  MORE_REPOS,
  PERSON,
  PLACE,
  PROFILES,
  PUBLISHED_TOOLS,
  USERNAMES,
  WORK,
  WORK_INTRO,
} from "./data/profile.ts";
import { projectList } from "./data/projects.ts";
import { RESULTS } from "./data/results.ts";
import { formatDate } from "./i18n.ts";
import { plainText, sourceOf } from "./lib/claim.ts";
import { ALIAS_SLUGS, NOTE_SLUGS } from "./routes.ts";

const GITHUB = "https://github.com/zuhalsicim";

function link(label: string, url: string): string {
  return `[${label}](${url})`;
}

/** The sites where a username is mine, as an English list: "GitHub, Kaggle, X and DEV". */
function sitesOf(username: string): string {
  const sites = PROFILES.filter((profile) => profile.handle?.replace(/^@/, "") === username);
  return new Intl.ListFormat("en-GB").format(sites.map((profile) => profile.label));
}

/** A headed list; a section without entries is left out, as the page leaves it out. */
function section(title: string, items: readonly string[]): string[] {
  return items.length === 0 ? [] : [`## ${title}`, "", ...items.map((item) => `- ${item}`), ""];
}

export function llmsTxt(): string {
  const [github, huggingFace] = USERNAMES;

  // Prioritize scientific, formal, and database-security results before earlier inference benchmarks.
  const deprioritizedIds = new Set(["spec-decode", "int4-gemv", "llama-cpp"]);
  const orderedResults = [
    ...RESULTS.filter((r) => !deprioritizedIds.has(r.id) && r.id !== "scientia-finita"),
    ...RESULTS.filter((r) => r.id === "scientia-finita"),
    ...RESULTS.filter((r) => deprioritizedIds.has(r.id)),
  ];
  const results = orderedResults.map((result) => {
    const proof = result.proof.map((id) => {
      const source = sourceOf(result.sources, id);
      return link(source.label, source.url);
    });
    return `- ${plainText(result.claim.en)} Proof: ${proof.join(", ")}`;
  });

  const projects = projectList.map((project) => {
    const extras = (project.extraLinks ?? [])
      .map((item) => ` ${link(item.label.en, item.href)}`)
      .join("");
    return `${link(project.slug, `${SITE_URL}/projects/${project.slug}/`)}: ${plainText(project.question)} ${plainText(project.answer)}${extras} ${link("Code", `${GITHUB}/${project.slug}`)}`;
  });

  const demos = DEMOS.filter((demo) => demo.live).map(
    (demo) => `${link(demo.space, `https://huggingface.co/spaces/${demo.space}`)}: ${demo.what.en}`,
  );

  const writing = ARTICLES.map(
    (article) =>
      `${link(article.title.en, article.url)}: published on ${formatDate(article.published, "en")}`,
  );

  const pullRequests = PULL_REQUESTS.map((pr) => {
    const state = pr.merged
      ? `merged on ${formatDate(pr.merged, "en")}`
      : pr.approved
        ? "open (approved)"
        : "open";
    return `${link(`${pr.repo} #${String(pr.number)}`, pr.url)}: ${state}. ${pr.what.en}`;
  });

  const published = PUBLISHED_TOOLS.map(
    (tool) => `${link(tool.label, tool.href)}: ${tool.summary}`,
  );

  const profiles = [
    ...PROFILES.map((profile) => {
      const label =
        profile.published === undefined ? profile.label : `${profile.label} (${profile.published})`;
      const item = link(label, profile.href);
      return profile.handle === undefined ? item : `${item}: ${profile.handle}`;
    }),
    link("Für Teams", `${SITE_URL}/de/for-teams/`),
    link("Ekipler için", `${SITE_URL}/tr/for-teams/`),
    link("Özgeçmiş", `${SITE_URL}/tr/cv/`),
    link(
      "For game studios and graphics teams (interactive physics & VRAM labs)",
      `${SITE_URL}/for-games/`,
    ),
    link("Bugs & counterexamples log (with RSS feed)", `${SITE_URL}/bugs-log/`),
    link("CV (PDF, English)", `${SITE_URL}${PERSON.cv}`),
    link("Lebenslauf (PDF, German)", `${SITE_URL}${PERSON.cvDe}`),
    link(PERSON.email, `mailto:${PERSON.email}`),
  ];

  const more = [
    `${link("Skills & proof atlas", `${SITE_URL}/skills/`)}: interactive visual index of every skill paired with merged PRs, Zenodo DOIs, and live simulators`,
    `${link("Skills & proof atlas (German)", `${SITE_URL}/de/skills/`)}: German edition of the skills and proof atlas`,
    `${link("Skills & proof atlas (Turkish)", `${SITE_URL}/tr/skills/`)}: Turkish edition of the skills and proof atlas`,
    `${link("The home page in German", `${SITE_URL}/de/`)}: the same results, in German`,
    `${link("The home page in Turkish", `${SITE_URL}/tr/`)}: the same results, in Turkish`,
    ...projectList.map(
      (project) =>
        `${link(`${project.slug} (German)`, `${SITE_URL}/de/projects/${project.slug}/`)}: ${project.hook.de}`,
    ),
    ...NOTE_SLUGS.map(
      (slug) =>
        `${link(`${slug} (German)`, `${SITE_URL}/de/notes/${slug}/`)}: German edition of the engineering note`,
    ),
    ...projectList.map(
      (project) =>
        `${link(`${project.slug} (Turkish)`, `${SITE_URL}/tr/projects/${project.slug}/`)}: ${project.hook.tr}`,
    ),
    ...NOTE_SLUGS.map(
      (slug) =>
        `${link(`${slug} (Turkish)`, `${SITE_URL}/tr/notes/${slug}/`)}: Turkish edition of the engineering note`,
    ),
    `${link("VeriCore (v1.2.0), ten systems and cyber-physical domains checked in Lean 4 and WebAssembly", `${SITE_URL}/vericore/`)}: compare naive implementations against safe Rust kernels in WebAssembly and search 861 constructive Lean 4.36.0 theorems`,
    `${link("PhysDeck (v1.2.0), seven physical and systems simulations in the browser", `${SITE_URL}/physdeck/`)}: 2D lattice-Boltzmann fluid flow, time-reversible HPP lattice gas, 2000 Hz wheel suspension and FFB spectra, 16 MB Vulkan page sub-allocation, sparse Radon tomography, float32 stencils, and a universal PhysDeckTrace and BeamNG .jbeam inspector (<physdeck-trace-viewer>)`,
    `${link("Invaria (v1.2.0), twenty-two Python and NumPy checks across six domains in WebAssembly", `${SITE_URL}/invaria/`)}: run numerical, physical, biomolecular, geometric, statistical, and agent-safety invariant checks directly in the browser via Pyodide`,
    `${link("Tunnel-Taught, the browser wind tunnel", `${SITE_URL}/tunnel-taught/`)}: draw a fairing and measure its drag`,
    `${link("Dynamics Release Gate (v1.2.0), live Ritchie 2023 power-grid simulator", `${SITE_URL}/dynamics-release-gate/`)}: interactive browser RK4 power-grid tipping simulator, TipBox early-warning ROC gate, CausalDynamics context-budget harness, and symplectic vs RK4 energy-drift diagnostic`,
    `${link("Why Float32 Eats Small Updates", `${SITE_URL}/float32/`)}: interactive IEEE-754 number-line microscope and live 1D diffusion race`,
    `${link("Blackwell sm_120 Scientific Precision Atlas", `${SITE_URL}/blackwell-atlas/`)}: interactive explorer for seven live NVIDIA RTX PRO 6000 Blackwell (sm_120) verification studies across 3D CFD, 3D light-sheet optics, R-tipping, Rydberg QEC, MD NVE, federated clinical AI, and differentiable adjoints`,
    `${link("SQL Three-Valued Logic and Lean 4 Rewrite Guard", `${SITE_URL}/sql-null/`)}: interactive Kleene 3VL sandbox paired with machine-checked Lean 4 proofs`,
    `${link("SQL Rewrite Scorecard in the browser", `${SITE_URL}/sql-rewrite-scorecard/`)}: paste a SQLite or PostgreSQL schema and queries, and see which rewrites can change the rows`,
    `${link("Five Bugs 655 Ordinary LLM Answers Found in My Physics Reward", `${SITE_URL}/five-judge-bugs/`)}: illustrated catalog of five Judge v1 failure modes in tunnel-taught`,
    ...ALIAS_SLUGS.map(
      (slug) =>
        `${link(`Handle alias @${slug}`, `${SITE_URL}/${slug}/`)}: concise overview page for ${slug}`,
    ),
    ...MORE_REPOS.map(
      (repo) => `${link(repo.name, repo.href ?? `${GITHUB}/${repo.name}`)}: ${repo.what.en}`,
    ),
  ];

  return [
    `# ${PERSON.name}`,
    "",
    `> ${ABOUT} Born Zuhal ${PERSON.birthName} (also Zuhal ${PERSON.birthName} Karadavut, Zuhal Karadavut ${PERSON.birthName}). My handles are ${HANDLES.join(", ")} (${github} on ${sitesOf(github)}, ${huggingFace} on ${sitesOf(huggingFace)}).`,
    "",
    `${PLACE.en}. ${INTERESTS.en} ${HOURS.en}`,
    "",
    `${link("Portfolio", `${SITE_URL}/`)} · ${link("For teams and hiring", `${SITE_URL}/for-teams/`)} · ${link("CV", `${SITE_URL}/cv/`)} · ${link("Lebenslauf", `${SITE_URL}/de/cv/`)} · ${link("Plain text CV", `${SITE_URL}/cv/resume.txt`)} · ${link(PERSON.email, `mailto:${PERSON.email}`)}`,
    "",
    WORK_INTRO.en,
    "",
    ...REVIEWER_PATH.map(
      ({ heading, body, href }) =>
        `- ${link(heading.en, new URL(href, SITE_URL).href)}. ${body.en}`,
    ),
    "",
    "Independent projects and benchmark results",
    "",
    ...results,
    "",
    "Production work at Inosoft AG",
    "",
    ...WORK.map((item) => `- ${item.en}`),
    "",
    "Education, honours and languages",
    "",
    ...EDUCATION.map((item) => `- ${item.en}`),
    "",
    ...section(
      "Engineering notes",
      NOTE_SLUGS.map((slug) => link(slug.replaceAll("-", " "), `${SITE_URL}/notes/${slug}/`)),
    ),
    ...section("Projects", projects),
    ...section("Live demos on Hugging Face", demos),
    ...section("Writing", writing),
    ...section("Open-source contributions", pullRequests),
    ...section("Published packages and GitHub Actions", published),
    ...section("Profiles and contact", profiles),
    ...section("Optional", more),
  ].join("\n");
}
