// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { PULL_REQUESTS } from "./open-source.ts";
import type { Lang, Localized } from "./types.ts";

export const PERSON = {
  name: "Zuhal Karadavut",
  birthName: "Sicim",
  email: "sicimzuhal@gmail.com",
  cv: "/Zuhal_Karadavut_CV.pdf",
  cvDe: "/Zuhal_Karadavut_Lebenslauf.pdf",
} as const;

interface Profile {
  /** Also names its logo in src/components/logos.ts. */
  readonly id: string;
  /** The visible text of the link, and so its accessible name. */
  readonly label: string;
  readonly href: string;
  /** My name there, for llms.txt, when it is one of my usernames. */
  readonly handle?: string;
  /** What I published there. The open-source section lists every profile that has one. */
  readonly published?: string;
  /** A page about me, not about one project, so the Person record names it in sameAs. */
  readonly sameAs: boolean;
  /** Printed with its address on the one-page summary, which has room for six. */
  readonly printed: boolean;
}

/**
 * Every profile, in the order the contact list shows them. Adding a profile is one entry here
 * and its logo; the pages, the Person record, llms.txt and the command palette read this list.
 * Bluesky is linked by its DID, which stays the same when the handle changes.
 */
const PROFILE_LIST = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/zuhalsicim",
    handle: "zuhalsicim",
    sameAs: true,
    printed: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zuhal-sicim-70908b167",
    sameAs: true,
    printed: true,
  },
  {
    id: "huggingface",
    label: "Hugging Face",
    href: "https://huggingface.co/ZuhalSicim",
    handle: "ZuhalSicim",
    sameAs: true,
    printed: true,
  },
  {
    id: "kaggle",
    label: "Kaggle",
    href: "https://www.kaggle.com/zuhalsicim",
    handle: "zuhalsicim",
    sameAs: true,
    printed: false,
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/zuhalsicim",
    handle: "@zuhalsicim",
    sameAs: true,
    printed: false,
  },
  {
    id: "bluesky",
    label: "Bluesky",
    href: "https://bsky.app/profile/did:plc:coo2sbjk23pqqift2ujo5lqh",
    handle: "@zuhalsicimkaradavut.com",
    sameAs: true,
    printed: false,
  },
  {
    id: "xing",
    label: "XING",
    href: "https://www.xing.com/profile/Zuhal_Karadavut",
    sameAs: true,
    printed: true,
  },
  {
    id: "wellfound",
    label: "Wellfound",
    href: "https://wellfound.com/u/zuhal-karadavut",
    sameAs: true,
    printed: false,
  },
  {
    id: "devto",
    label: "DEV",
    href: "https://dev.to/zuhalsicim",
    handle: "zuhalsicim",
    sameAs: true,
    printed: true,
  },
  {
    id: "medium",
    label: "Medium",
    href: "https://medium.com/@sicimzuhal",
    sameAs: true,
    printed: false,
  },
  {
    id: "orcid",
    label: "ORCID",
    href: "https://orcid.org/0009-0008-0228-3282",
    sameAs: true,
    printed: true,
  },
  {
    id: "scholar",
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=pVUq4UUAAAAJ",
    sameAs: true,
    printed: false,
  },
  {
    id: "pypi",
    label: "PyPI",
    href: "https://pypi.org/user/zuhalsicim/",
    published: "5 packages",
    sameAs: true,
    printed: false,
  },
  {
    id: "marketplace",
    label: "GitHub Marketplace",
    href: "https://github.com/marketplace/actions/sciml-precision-audit-gate",
    published: "7 actions",
    sameAs: false,
    printed: false,
  },
  {
    id: "mcpRegistry",
    label: "Official MCP Registry",
    href: "https://registry.modelcontextprotocol.io/v0.1/servers?search=sim-tools-mcp",
    published: "sim-tools-mcp",
    sameAs: false,
    printed: false,
  },
] as const satisfies readonly Profile[];

export type ProfileId = (typeof PROFILE_LIST)[number]["id"];

export const PROFILES: readonly (Profile & { readonly id: ProfileId })[] = PROFILE_LIST;

export interface PublishedTool {
  readonly icon: ProfileId;
  readonly label: string;
  readonly href: string;
  readonly summary: string;
}

/** Live packages and GitHub Actions shown in the open-source section and llms.txt. */
export const PUBLISHED_TOOLS: readonly PublishedTool[] = [
  {
    icon: "pypi",
    label: "PyPI (5 packages)",
    href: "https://pypi.org/user/zuhalsicim/",
    summary:
      "sciml-precision-audit, sim-tools-mcp, how-many-questions, table-aware-chunking, resumable-eval",
  },
  {
    icon: "marketplace",
    label: "SciML Precision Audit Gate",
    href: "https://github.com/marketplace/actions/sciml-precision-audit-gate",
    summary: "GitHub Action checking quantized scientific ML models against physical invariants",
  },
  {
    icon: "marketplace",
    label: "SQL 3VL Rewrite Guard",
    href: "https://github.com/marketplace/actions/sql-3vl-rewrite-guard",
    summary: "GitHub Action verifying SQL rewrites against Lean 4 three-valued logic proofs",
  },
  {
    icon: "marketplace",
    label: "Float Underflow Audit Gate",
    href: "https://github.com/marketplace/actions/float-underflow-audit-gate",
    summary: "GitHub Action detecting float32 small-update rounding loss on large backgrounds",
  },
  {
    icon: "marketplace",
    label: "Release Gate for Model Evals",
    href: "https://github.com/marketplace/actions/release-gate-for-model-evals",
    summary: "GitHub Action running exact paired sign-test release gates for model evaluations",
  },
  {
    icon: "marketplace",
    label: "Physics Conservation Audit Gate",
    href: "https://github.com/marketplace/actions/physics-conservation-audit-gate",
    summary:
      "GitHub Action blocking quantized thermal surrogates that violate physical conservation laws",
  },
  {
    icon: "marketplace",
    label: "Protein Geometry Audit Gate",
    href: "https://github.com/marketplace/actions/protein-geometry-audit-gate",
    summary:
      "GitHub Action auditing protein language model quantization against residue contact geometry",
  },
  {
    icon: "marketplace",
    label: "Postgres RLS Migration Guard",
    href: "https://github.com/marketplace/actions/postgres-rls-migration-guard",
    summary: "GitHub Action auditing PostgreSQL migration SQL for row-level security policies",
  },
  {
    icon: "mcpRegistry",
    label: "Official MCP Registry (sim-tools-mcp)",
    href: "https://registry.modelcontextprotocol.io/v0.1/servers?search=sim-tools-mcp",
    summary: "MCP server pairing a finite-volume thermal solver with a physics-gated surrogate",
  },
];

export function cvFor(lang: Lang): string {
  return lang === "de" ? PERSON.cvDe : PERSON.cv;
}

/** My usernames still carry my birth name: the first on GitHub, Kaggle, X and DEV, the second on Hugging Face. */
export const USERNAMES = ["zuhalsicim", "ZuhalSicim"] as const;

/** Every handle and concatenated name variant recruiters or search engines query. */
export const HANDLES = [
  "zuhalsicim",
  "ZuhalSicim",
  "zuhalkaradavut",
  "zuhalsicimkaradavut",
] as const;

export const ALTERNATE_NAMES = ["Zuhal Sicim", "Zuhal Sicim Karadavut", ...HANDLES] as const;

/** One sentence about me for machines: the Person record and llms.txt both use it. */
export const ABOUT =
  "Computer scientist and software engineer in Marburg, Germany (Python, FastAPI, PostgreSQL, PyTorch, JAX, NVIDIA Warp, Rust, Lean 4, WebGPU), working on AI for Science, numerical reliability, formal verification, and security-by-design systems, with fixes merged into SciPy, Qiskit, Slint, parselmouth (prefix.dev), PhiFlow (TUM), raytrax and vmecpp (Proxima Fusion), earthkit-data (ECMWF), e3j (InstaDeep), kraftkit (Unikraft), pyopencl, solver-benchmark, and ClickHouse mcp-clickhouse.";

export const ABOUT_DE =
  "Informatikerin und Softwareentwicklerin in Marburg (Python, FastAPI, PostgreSQL, PyTorch, JAX, NVIDIA Warp, Rust, Lean 4, WebGPU), Schwerpunkt AI for Science, numerische Zuverlässigkeit, formale Verifikation und Security-by-Design-Systeme, mit in SciPy, Qiskit, Slint, parselmouth (prefix.dev), PhiFlow (TUM), raytrax und vmecpp (Proxima Fusion), earthkit-data (ECMWF), e3j (InstaDeep), kraftkit (Unikraft), pyopencl, solver-benchmark und ClickHouse mcp-clickhouse gemergten Fixes.";

export const ABOUT_TR =
  "Marburg, Almanya'da yaşayan bilgisayar bilimci ve yazılım mühendisi (Python, FastAPI, PostgreSQL, PyTorch, JAX, NVIDIA Warp, Rust, Lean 4, WebGPU); AI for Science, nümerik güvenilirlik, formel doğrulama ve security-by-design sistemler üzerine çalışıyor; SciPy, Qiskit, Slint, parselmouth (prefix.dev), PhiFlow (TUM), raytrax ve vmecpp (Proxima Fusion), earthkit-data (ECMWF), e3j (InstaDeep), kraftkit (Unikraft), pyopencl, solver-benchmark ve ClickHouse mcp-clickhouse repolarına merge edilen düzeltmeleri bulunuyor.";

export const ROLE: Localized<string> = {
  en: "Software Engineer & Computer Scientist: Python Backend Systems, AI for Science & Formal Verification",
  de: "Softwareentwicklerin & Informatikerin: Python-Backend-Systeme, AI for Science & formale Verifikation",
  tr: "Yazılım Mühendisi & Bilgisayar Bilimci: Python Backend Sistemleri, AI for Science & Formel Doğrulama",
};

export const PLACE: Localized<string> = {
  en: "Marburg, Germany · Full German work authorization (EU Blue Card, no sponsorship) · Available early 2027 by agreement · German C2 (DSH-3), English C1",
  de: "Marburg, Deutschland · Volle Arbeitserlaubnis in Deutschland (EU Blue Card, kein Sponsoring) · Verfügbar Anfang 2027 nach Absprache · Deutsch C2 (DSH-3), Englisch C1",
  tr: "Marburg, Almanya · Almanya'da tam çalışma izni (EU Blue Card, sponsorluk gerekmez) · 2027 başı itibarıyla anlaşmalı başlangıç · Almanca C2 (DSH-3), İngilizce C1",
};

export interface ProofBadge {
  readonly label: Localized<string>;
  readonly href: string;
  readonly merged?: true;
}

export const PROOF_STRIP: readonly ProofBadge[] = [
  {
    label: {
      en: "PhysDeck · 6 WebGPU Labs",
      de: "PhysDeck · 6 WebGPU-Labs",
      tr: "PhysDeck · 6 WebGPU Lab",
    },
    href: "https://zuhalsicimkaradavut.com/physdeck/",
  },
  {
    label: {
      en: "Tunnel-Taught · WebGPU Fluid",
      de: "Tunnel-Taught · WebGPU-Strömung",
      tr: "Tunnel-Taught · WebGPU Akışkan",
    },
    href: "https://zuhalsicimkaradavut.com/tunnel-taught/",
  },
  {
    label: {
      en: "Dynamics Release Gate · Live RK4",
      de: "Dynamics Release Gate · Live-RK4",
      tr: "Dynamics Release Gate · Canlı RK4",
    },
    href: "https://zuhalsicimkaradavut.com/dynamics-release-gate/",
  },
  {
    label: {
      en: "Scientia Finita · Lean 4 & WebGPU",
      de: "Scientia Finita · Lean 4 & WebGPU",
      tr: "Scientia Finita · Lean 4 & WebGPU",
    },
    href: "https://scientia-finita.github.io/",
  },
  {
    label: {
      en: "sciml-precision-audit · PyPI & DOI",
      de: "sciml-precision-audit · PyPI & DOI",
      tr: "sciml-precision-audit · PyPI & DOI",
    },
    href: "https://doi.org/10.5281/zenodo.24952426",
  },
  {
    label: {
      en: "Merged: Slint #15457",
      de: "Gemerged: Slint #15457",
      tr: "Merge edildi: Slint #15457",
    },
    href: "https://github.com/slint-ui/slint/pull/15457",
    merged: true,
  },
  {
    label: {
      en: "Merged: SciPy #26906",
      de: "Gemerged: SciPy #26906",
      tr: "Merge edildi: SciPy #26906",
    },
    href: "https://github.com/scipy/scipy/pull/26906",
    merged: true,
  },
  {
    label: {
      en: "Merged: PhiFlow #219",
      de: "Gemerged: PhiFlow #219",
      tr: "Merge edildi: PhiFlow #219",
    },
    href: "https://github.com/tum-pbs/PhiFlow/pull/219",
    merged: true,
  },
  {
    label: {
      en: "Merged: raytrax #110",
      de: "Gemerged: raytrax #110",
      tr: "Merge edildi: raytrax #110",
    },
    href: "https://github.com/proximafusion/raytrax/pull/110",
    merged: true,
  },
];

const MERGED_PR_COUNT = PULL_REQUESTS.filter((pr) => pr.state === "merged").length;
const APPROVED_PR_COUNT = PULL_REQUESTS.filter((pr) => pr.state === "open" && pr.approved).length;
const OPEN_PR_COUNT = PULL_REQUESTS.filter((pr) => pr.state === "open").length;
const TOTAL_PR_COUNT = PULL_REQUESTS.length;

export interface BriefCard {
  readonly id: string;
  readonly heading: Localized<string>;
  readonly body: Localized<string>;
  readonly href: string;
  readonly linkLabel: Localized<string>;
}

export const STACK_SUMMARY: Localized<string> = {
  en: "Python, async FastAPI, PostgreSQL (row-level security), Kubernetes (OpenShift), PyTorch, JAX, NVIDIA Warp, Rust, Lean 4, TypeScript, WebGPU, and CUDA.",
  de: "Python, async FastAPI, PostgreSQL (Row-Level Security), Kubernetes (OpenShift), PyTorch, JAX, NVIDIA Warp, Rust, Lean 4, TypeScript, WebGPU und CUDA.",
  tr: "Python, async FastAPI, PostgreSQL (row-level security), Kubernetes (OpenShift), PyTorch, JAX, NVIDIA Warp, Rust, Lean 4, TypeScript, WebGPU ve CUDA.",
};

export const EXECUTIVE_BRIEF: readonly BriefCard[] = [
  {
    id: "stack",
    heading: {
      en: "Scientific & production stack",
      de: "Wissenschaftlicher & Produktiv-Stack",
      tr: "Bilimsel & production teknoloji yığını",
    },
    body: STACK_SUMMARY,
    href: "#work",
    linkLabel: {
      en: "Production systems",
      de: "Produktivbetrieb",
      tr: "Production sistemleri",
    },
  },
  {
    id: "oss",
    heading: {
      en: "Upstream open source",
      de: "Upstream-Open-Source",
      tr: "Upstream açık kaynak",
    },
    body: {
      en: `${String(MERGED_PR_COUNT)} merged fixes (parselmouth #105, SciPy #26906, Qiskit #17753, Slint #15457, PhiFlow #219, raytrax #110, vmecpp #1116, earthkit-data #1247, e3j #14, kraftkit #2993, pyopencl #947, solver-benchmark #691, ClickHouse #275, and 2 additional fixes) and ${String(OPEN_PR_COUNT)} open PRs (${String(APPROVED_PR_COUNT)} approved, including SonarSource #83 and PrunaAI #805/#807) across steno #505, hax #2425, libcrux #1716, boltz #758, o11y-bench #84, SciPy #27114, mpi-dsg/clawvm #1, Apache DataFusion #28195, MONAI #9369, CPython #163371, Qiskit #17750, JAX, Diffrax, NVIDIA/warp, and Lean 4 Mathlib.`,
      de: `${String(MERGED_PR_COUNT)} gemergte Fixes (parselmouth #105, SciPy #26906, Qiskit #17753, Slint #15457, PhiFlow #219, raytrax #110, vmecpp #1116, earthkit-data #1247, e3j #14, kraftkit #2993, pyopencl #947, solver-benchmark #691, ClickHouse #275 und 2 weitere Fixes) sowie ${String(OPEN_PR_COUNT)} offene PRs (${String(APPROVED_PR_COUNT)} approved, darunter SonarSource #83 und PrunaAI #805/#807) in steno #505, hax #2425, libcrux #1716, boltz #758, o11y-bench #84, SciPy #27114, mpi-dsg/clawvm #1, Apache DataFusion #28195, MONAI #9369, CPython #163371, Qiskit #17750, JAX, Diffrax, NVIDIA/warp und Lean 4 Mathlib.`,
      tr: `${String(MERGED_PR_COUNT)} merge edilmiş düzeltme (parselmouth #105, SciPy #26906, Qiskit #17753, Slint #15457, PhiFlow #219, raytrax #110, vmecpp #1116, earthkit-data #1247, e3j #14, kraftkit #2993, pyopencl #947, solver-benchmark #691, ClickHouse #275 ve 2 ek düzeltme) ile steno #505, hax #2425, libcrux #1716, boltz #758, o11y-bench #84, SciPy #27114, mpi-dsg/clawvm #1, Apache DataFusion #28195, MONAI #9369, CPython #163371, Qiskit #17750, JAX, Diffrax, NVIDIA/warp ve Lean 4 Mathlib repolarında ${String(OPEN_PR_COUNT)} açık PR (${String(APPROVED_PR_COUNT)} onaylı: SonarSource #83 ve PrunaAI #805/#807 dahil).`,
    },
    href: "#open-source",
    linkLabel: {
      en: `All ${String(TOTAL_PR_COUNT)} pull requests (${String(MERGED_PR_COUNT)} merged, ${String(APPROVED_PR_COUNT)} approved, ${String(OPEN_PR_COUNT)} open)`,
      de: `Alle ${String(TOTAL_PR_COUNT)} Pull Requests (${String(MERGED_PR_COUNT)} gemerged, ${String(APPROVED_PR_COUNT)} approved, ${String(OPEN_PR_COUNT)} offen)`,
      tr: `Tüm ${String(TOTAL_PR_COUNT)} pull request (${String(MERGED_PR_COUNT)} merge, ${String(APPROVED_PR_COUNT)} onaylı, ${String(OPEN_PR_COUNT)} açık)`,
    },
  },
  {
    id: "benchmarks",
    heading: {
      en: "Selected independent work",
      de: "Ausgewählte eigene Arbeiten",
      tr: "Seçili bağımsız çalışmalar",
    },
    body: {
      en: "Published sciml-precision-audit (PyPI v0.2.2, DOI 10.5281/zenodo.24952426) and the SciML Precision Workbench, seven GitHub Marketplace verification actions, an ESM-2 protein language model precision audit (DOI 10.5281/zenodo.24952003), and a Lean 4 SQL rewrite scorecard verified against SQLite3, DuckDB, and sqlglot (DOI 10.5281/zenodo.24952532). Built a 2D lattice-Boltzmann fluid solver on NVIDIA Warp and WebGPU (Tunnel-Taught, listed in Liquid AI's official Cookbook) and paired constructive Lean 4 proofs with a bit-parallel Rust engine (Scientia Finita).",
      de: "Veröffentlichte sciml-precision-audit (PyPI v0.2.2, DOI 10.5281/zenodo.24952426) und die SciML Precision Workbench, sieben GitHub-Marketplace-Prüf-Actions, ein Präzisions-Audit von ESM-2-Proteinsprachmodellen (DOI 10.5281/zenodo.24952003) und eine Lean-4-SQL-Rewrite-Scorecard, geprüft gegen SQLite3, DuckDB und sqlglot (DOI 10.5281/zenodo.24952532). Entwickelte zudem einen 2D-Lattice-Boltzmann-Strömungssolver auf NVIDIA Warp und WebGPU (Tunnel-Taught, aufgenommen in das offizielle Cookbook von Liquid AI) sowie konstruktive Lean-4-Beweise mit bitparalleler Rust-Engine (Scientia Finita).",
      tr: "sciml-precision-audit (PyPI v0.2.2, DOI 10.5281/zenodo.24952426) ile SciML Precision Workbench'i, yedi GitHub Marketplace doğrulama action'ını, bir ESM-2 protein dil modeli precision denetimini (DOI 10.5281/zenodo.24952003) ve SQLite3, DuckDB ile sqlglot üzerinde doğrulanan bir Lean 4 SQL rewrite scorecard çalışmasını (DOI 10.5281/zenodo.24952532) yayımladım. Ayrıca NVIDIA Warp ve WebGPU üzerinde 2D lattice-Boltzmann akışkan solverı (Tunnel-Taught, Liquid AI resmi Cookbook listesinde) ve yapıcı Lean 4 ispatlarını bit-paralel bir Rust motoruyla birleştiren Scientia Finita'yı geliştirdim.",
    },
    href: "#projects",
    linkLabel: { en: "All projects", de: "Alle Projekte", tr: "Tüm projeler" },
  },
  {
    id: "background",
    heading: {
      en: "Background & languages",
      de: "Hintergrund & Sprachen",
      tr: "Eğitim & diller",
    },
    body: {
      en: "B.Sc. Computer Science at Philipps-Universität Marburg (clinical Text-to-SQL thesis on MIMIC-IV, PhysioNet credentialed), prior Electrical Engineering studies at Turkish-German University in Istanbul, top 0.5 % in YKS. German C2 (DSH-3), English C1, Turkish native. Authorized to work full-time in Germany (EU Blue Card eligible); available early 2027 by agreement.",
      de: "B.Sc. Informatik an der Philipps-Universität Marburg (klinisches Text-to-SQL auf MIMIC-IV, PhysioNet-zugelassen), vorheriges Elektrotechnikstudium an der Türkisch-Deutschen Universität in Istanbul, Top 0,5 % im YKS. Deutsch C2 (DSH-3), Englisch C1, Türkisch Muttersprache. Arbeitsberechtigung für Vollzeitstellen in Deutschland vorhanden (EU Blue Card fähig); verfügbar Anfang 2027 nach Absprache.",
      tr: "Philipps-Universität Marburg Bilgisayar Bilimleri lisans (MIMIC-IV üzerinde klinik Text-to-SQL tezi, PhysioNet yetkili araştırmacı), öncesinde Türk-Alman Üniversitesi (İstanbul) Elektrik Mühendisliği eğitimi, YKS'de ilk %0,5. Almanca C2 (DSH-3), İngilizce C1, Türkçe anadil. Almanya'da tam zamanlı çalışma yetkisine sahip (EU Blue Card uygunluğu); 2027 başı itibarıyla anlaşmalı başlangıç.",
    },
    href: "#education",
    linkLabel: { en: "Education & CV", de: "Ausbildung & Lebenslauf", tr: "Eğitim & CV" },
  },
];

export const INTRO: Localized<string> = {
  en: "I am a computer scientist and software engineer in Germany. I like problems with elegant solutions, and I have always liked physics, science, and formal reasoning. I want my work to actually matter for people. When I am not working, I spend time with cinema, art, and good deduction puzzles. I care a lot about working with kind, thoughtful people who respect good ideas and take the work seriously.",
  de: "Ich bin Informatikerin und Softwareentwicklerin in Deutschland. Ich mag Probleme mit eleganten Lösungen, und Physik, Wissenschaft und formale Logik haben mich schon immer interessiert. Mir ist wichtig, dass meine Arbeit für Menschen wirklich etwas bedeutet. Wenn ich nicht arbeite, verbringe ich Zeit mit Kino, Kunst und guten Logikrätseln. Mir liegt viel daran, mit freundlichen, reflektierten Menschen zusammenzuarbeiten, die gute Ideen respektieren und die Arbeit ernst nehmen.",
  tr: "Almanya'da yaşayan bir bilgisayar bilimci ve yazılım mühendisiyim. Zarif çözümleri olan problemleri seviyorum; fizik, bilim ve formel akıl yürütme her zaman ilgimi çekti. Yaptığım işin insanlar için gerçekten anlamlı olmasını istiyorum. Çalışmadığım zamanlarda sinema, sanat ve iyi mantık bulmacalarıyla vakit geçiriyorum. İyi fikirlere saygı duyan, işini ciddiye alan nazik ve düşünceli insanlarla çalışmaya çok önem veriyorum.",
};

export const WORK_INTRO: Localized<string> = {
  en: "Since November 2025 I build LLM systems in production as a software developer at Inosoft AG in Marburg, in Python: async FastAPI, Pydantic, LangChain, LangGraph, PostgreSQL. Other engineers on the team run my CI evaluation tool on every pull request and operate the production services alongside me.",
  de: "Seit November 2025 baue ich als Softwareentwicklerin bei der Inosoft AG in Marburg LLM-Systeme für den Produktivbetrieb, in Python: async FastAPI, Pydantic, LangChain, LangGraph, PostgreSQL. Andere Entwickler im Team lassen mein CI-Evaluationswerkzeug bei jedem Pull Request laufen und betreiben die Produktivdienste gemeinsam mit mir.",
  tr: "Kasım 2025'ten bu yana Marburg'da Inosoft AG bünyesinde yazılım geliştirici olarak Python ile production ortamında LLM sistemleri geliştiriyorum: async FastAPI, Pydantic, LangChain, LangGraph, PostgreSQL. Ekipteki diğer mühendisler geliştirdiğim CI değerlendirme aracını her pull request üzerinde çalıştırıyor ve production servislerini benimle birlikte işletiyor.",
};

export const WORK: readonly Localized<string>[] = [
  {
    en: "I built the evaluation tool for our LLM agents: fixed tests plus an LLM judge that I checked against human labels, on a golden dataset I built. It runs in CI on every change, has caught regressions before a release, and is how we compare models and prompt versions before choosing one. It replaced checking answers by hand.",
    de: "Ich habe das Evaluationswerkzeug für unsere LLM-Agenten gebaut: feste Tests plus ein LLM als Richter, den ich gegen menschliche Labels geprüft habe, auf einem Golden Dataset, das ich aufgebaut habe. Es läuft bei jeder Änderung in der CI, hat Regressionen vor einem Release gefunden, und mit ihm vergleichen wir Modelle und Prompt-Versionen, bevor wir uns entscheiden. Es hat das Prüfen von Hand ersetzt.",
    tr: "LLM ajanlarımız için değerlendirme aracını geliştirdim: kendi hazırladığım golden dataset üzerinde sabit testler ve insan etiketleriyle doğruladığım bir LLM hakeminden oluşuyor. Her değişiklikte CI içinde çalışıyor, release öncesinde gerilemeleri yakaladı ve model ile prompt sürümlerini seçmeden önce karşılaştırmak için kullandığımız temel araç oldu. Yanıtları elle kontrol etmenin yerini aldı.",
  },
  {
    en: "I built the search and question tools of an agent, connected over MCP, and co-developed its orchestrator. Staff at customers use it every day: they ask in plain language, and each answer shows the passage it came from.",
    de: "Ich habe die Such- und Frage-Tools eines Agenten gebaut, angebunden über MCP, und seinen Orchestrator mitentwickelt. Mitarbeitende bei Kunden nutzen ihn täglich: Sie fragen in normaler Sprache, und jede Antwort zeigt die Textstelle, aus der sie stammt.",
    tr: "MCP üzerinden bağlanan bir ajanın arama ve soru araçlarını geliştirdim ve orkestratörünü birlikte tasarladım. Müşteri çalışanları bunu her gün kullanıyor: düz dilde soru soruyorlar ve her yanıt dayandığı metin pasajını gösteriyor.",
  },
  {
    en: "I designed a chunking algorithm alone. It cuts documents by structure instead of length, so tables and lists stay whole, and retrieval answers got better. It runs in production.",
    de: "Einen Chunking-Algorithmus habe ich allein entworfen. Er schneidet Dokumente nach ihrer Struktur statt nach Länge, sodass Tabellen und Listen ganz bleiben, und die Antworten im Retrieval wurden besser. Er läuft produktiv.",
    tr: "Tek başıma bir chunking algoritması tasarladım. Belgeleri uzunluğa göre değil yapıya göre böldüğü için tablolar ve listeler bütün kalıyor, retrieval yanıtları da belirgin biçimde iyileşti. Şu an production ortamında çalışıyor.",
  },
  {
    en: "I operate parts of our Kubernetes (OpenShift) cluster and run self-hosted open models in-house so sensitive data stays inside our infrastructure without per-request API billing. When memory ran out under production load, I traced the failure in the cluster logs and fixed the root cause.",
    de: "Ich betreue Teile unseres Kubernetes-Clusters (OpenShift) und betreibe offene Modelle im eigenen Haus, sodass sensible Daten in unserer Infrastruktur bleiben und keine Kosten pro Anfrage entstehen. Als unter Produktivlast der Speicher ausging, habe ich die Ursache in den Traces gefunden und behoben.",
    tr: "Kubernetes (OpenShift) cluster'ımızın bir bölümünü işletiyor ve hassas verilerin kendi altyapımızda kalması ve istek başına API maliyeti oluşmaması için açık modelleri kurum içinde barındırıyorum. Production yükü altında bellek tükendiğinde sorunu trace kayıtlarından bulup kök nedenini düzelttim.",
  },
  {
    en: "For a web app that turns scanned tables into data, I chose the architecture and built the AI backend and middleware. It is in use at customers: values are no longer typed off scans, and there are fewer mistakes.",
    de: "Für eine Web-App, die gescannte Tabellen in Daten verwandelt, habe ich die Architektur gewählt und das KI-Backend und die Middleware gebaut. Sie ist bei Kunden im Einsatz: Werte werden nicht mehr von Scans abgetippt, und es gibt weniger Fehler.",
    tr: "Taranmış tabloları veriye dönüştüren bir web uygulaması için mimariyi seçtim, AI backend'ini ve ara katmanını geliştirdim. Müşterilerde aktif kullanılıyor: değerler artık taramalardan elle girilmiyor ve hata oranı düştü.",
  },
  {
    en: "I built a step that masks personal data in any language before a text reaches a model, so nobody has to black out names by hand.",
    de: "Ich habe einen Schritt gebaut, der personenbezogene Daten in jeder Sprache maskiert, bevor ein Text ein Modell erreicht, sodass niemand mehr Namen von Hand schwärzen muss.",
    tr: "Metin bir modele ulaşmadan önce herhangi bir dildeki kişisel verileri maskeleyen bir adım geliştirdim; böylece kimsenin isimleri elle karartması gerekmiyor.",
  },
];

export const WORK_NOTE: Localized<string> = {
  en: "This is customer work, so there are no links here. The projects test the same kind of questions in public.",
  de: "Das ist Kundenarbeit, deshalb gibt es hier keine Links. Die Projekte prüfen dieselbe Art von Fragen öffentlich.",
  tr: "Bunlar müşteri projeleri olduğu için burada bağlantı yok. Projeler bölümünde aynı türden soruları herkese açık şekilde test ediyorum.",
};

export interface MoreRepo {
  readonly name: string;
  readonly liveUrl?: string;
  readonly what: Localized<string>;
}

export const MORE_REPOS: readonly MoreRepo[] = [
  {
    name: "vericore",
    liveUrl: "https://zuhalsicimkaradavut.com/vericore/",
    what: {
      en: "Proof-carrying systems verification workspace pairing 436 constructive Lean 4.36.0 theorems (zero sorry, zero Classical.choice) across nine formal libraries with a nine-crate zero-unsafe, zero-dependency Rust workspace and SHA-256 Merkle / SARIF 2.1.0 certificate CLI unifying constant-time ML-KEM cryptography, Vulkan bufferImageGranularity sub-allocation, L4virtio split-virtqueue DMA rings, exact rational probability intervals, ClawVM and Steno saga recovery, Kleene three-valued SQL rewrites, reversible cellular automata, and pre-unroll quantum self-inverse gate cancellation.",
      de: "Beweistragender Systems-Verifikations-Workspace mit 436 konstruktiven Lean-4.36.0-Theoremen (null sorry, null Classical.choice) über neun formale Bibliotheken, gepaart mit einem unsafe- und abhängigkeitsfreien Rust-Workspace aus neun Crates sowie einer SHA-256-Merkle- und SARIF-2.1.0-Zertifikats-CLI für konstante ML-KEM-Kryptographie, Vulkan-bufferImageGranularity-Suballokation, L4virtio-DMA-Ringe, exakte rationale Wahrscheinlichkeitsintervalle, ClawVM- und Steno-Saga-Recovery, dreiwertige Kleene-SQL-Rewrites, reversible Zellularautomaten und Quantengatter-Inversenkürzung.",
      tr: "Sabit zamanlı ML-KEM kriptografisi, Vulkan bufferImageGranularity alt ayırıcısı, L4virtio DMA halkaları, kesin rasyonel olasılık aralıkları, ClawVM ve Steno saga kurtarma, üç değerli Kleene SQL dönüşümleri, tersinir hücresel otomatlar ve kuantum öz-ters kapı sadeleştirmesini birleştiren; dokuz formel kütüphanede 436 yapıcı Lean 4.36.0 teoremini (sıfır sorry, sıfır Classical.choice) dokuz crate'lik unsafe ve dış bağımlılık içermeyen bir Rust çalışma alanı ve SHA-256 Merkle / SARIF 2.1.0 sertifika CLI aracıyla eşleştiren ispat-taşıyıcı doğrulama platformu.",
    },
  },
  {
    name: "physdeck",
    liveUrl: "https://zuhalsicimkaradavut.com/physdeck/",
    what: {
      en: "Interactive 60 FPS WebGPU and deterministic CPU browser simulation studio unifying twelve scientific computing and GPU repositories into six playable decks: a D2Q9 lattice-Boltzmann wind tunnel, bit-parallel Rule 30 and time-reversible HPP lattice gas, 2000 Hz soft-body JBeam suspension with a >35 Hz FFT force-feedback rattle oscilloscope, a 16 MB Vulkan VRAM sub-allocator page-hazard heatmap, sparse-angle Radon tomography with Morozov discrepancy monitoring, and shifted-origin float32 climate stencils alongside an 8-GPU backfill cluster scheduler.",
      de: "Interaktives 60-FPS-WebGPU- und deterministisches CPU-Simulationsstudio im Browser, das zwölf Scientific-Computing- und GPU-Repositories in sechs spielbaren Decks vereint: D2Q9-Lattice-Boltzmann-Windkanal, bitparalleles Rule 30 und zeitreversibles HPP-Gittergas, 2000-Hz-JBeam-Radaufhängung mit >35-Hz-FFT-Force-Feedback-Oszilloskop, 16-MB-Vulkan-VRAM-Suballokator-Seitenheatmap, Sparse-Angle-Radon-Tomographie mit Morozov-Diskrepanzprüfung sowie Shifted-Origin-float32-Klimastencils samt 8-GPU-Backfill-Scheduler.",
      tr: "On iki bilimsel hesaplama ve GPU reposunu tarayıcıda çalışan altı etkileşimli 60 FPS WebGPU ve deterministik CPU simülasyon masasında birleştiren stüdyo: D2Q9 lattice-Boltzmann rüzgâr tüneli, bit-paralel Rule 30 ve zaman-tersinir HPP örgü gazı, >35 Hz FFT direksiyon titreşim osiloskoplu 2000 Hz JBeam süspansiyon fiziği, 16 MB Vulkan VRAM alt ayırıcı sayfa ısı haritası, Morozov uyuşmazlık denetimli seyrek açılı Radon tomografisi ve kaydırılmış başlangıçlı float32 iklim şablonları ile 8-GPU backfill küme zamanlayıcısı.",
    },
  },
  {
    name: "invaria",
    liveUrl: "https://zuhalsicimkaradavut.com/invaria/",
    what: {
      en: "Unified scientific, physical, biomolecular, statistical, and agent verification control plane consolidating twenty-six domain audit repositories into fifteen typed verification gates across precision, conservation and 2000 Hz stability, stereochemistry and E(3) equivariance, paired score intervals and cluster-adjusted judge power, and Python sandbox / SQL execution parity, backed by atomic JSONL checkpointing, a SHA-256 hash-chained PostgreSQL 16 FORCE ROW LEVEL SECURITY audit ledger, FastAPI Mission Control, a JSON-RPC 2.0 MCP server, and a SARIF 2.1.0 GitHub Action.",
      de: "Vereinheitlichte Verifikationsplattform für Wissenschaft, Physik, Biomoleküle, Statistik und Agentensicherheit, die sechsundzwanzig Domänen-Audit-Repositories in fünfzehn typisierten Prüfgates bündelt, gestützt durch atomares JSONL-Checkpointing, ein SHA-256-verkettetes PostgreSQL-16-Audit-Ledger mit FORCE ROW LEVEL SECURITY, FastAPI Mission Control, einen JSON-RPC-2.0-MCP-Server und eine SARIF-2.1.0-GitHub-Action.",
      tr: "Yirmi altı alan denetim reposunu sayısal duyarlılık, fiziksel korunum ve 2000 Hz kararlılık, biyomoleküler stereokimya ve E(3) eşdeğişkenlik, eşleştirilmiş istatistiksel güç ve Python kum havuzu / SQL yürütme eşliği genelinde on beş tipli doğrulama kapısında birleştiren; atomik JSONL kontrol noktaları, SHA-256 zincirli PostgreSQL 16 FORCE ROW LEVEL SECURITY denetim defteri, FastAPI Mission Control, JSON-RPC 2.0 MCP sunucusu ve SARIF 2.1.0 GitHub Action içeren bütünleşik doğrulama düzlemi.",
    },
  },
  {
    name: "when-tests-pass",
    liveUrl: "https://zuhalsicimkaradavut.com/when-tests-pass/",
    what: {
      en: "Interactive invariant-deduction bench, compiled safe Rust-to-WebAssembly diagnostic prober, zero-dependency Python 3.12 CLI, and composite GitHub Action covering eight green-CI failure modes across RK4 PDE integrators, binary32 offsets, Arrow signed-zero TopK filters, Kleene three-valued SQL rewrites, -1024 HU CT registration windows, and PostgreSQL FORCE ROW LEVEL SECURITY (DOI 10.5281/zenodo.25073926; mirrored on Hugging Face Spaces).",
      de: "Interaktive Invarianten-Deduktionsumgebung, kompilierter unsafe-freier Rust-zu-WebAssembly-Diagnoseprober, abhängigkeitsfreie Python-3.12-CLI und GitHub Action zu acht Green-CI-Fehlermodi aus RK4-PDE-Integratoren, binary32-Offsets, Arrow-TopK-Filtern mit vorzeichenbehafteter Null, dreiwertiger Kleene-SQL-Logik, -1024-HU-CT-Fenstern und PostgreSQL FORCE ROW LEVEL SECURITY (DOI 10.5281/zenodo.25073926; gespiegelt auf Hugging Face Spaces).",
      tr: "RK4 PDE integratörleri, binary32 offset kaybı, Arrow işaretli sıfır TopK filtreleri, üç değerli Kleene SQL dönüşümleri, -1024 HU BT pencereleri ve PostgreSQL FORCE ROW LEVEL SECURITY genelinde yeşil CI altında gizlenen sekiz hata modunu kapsayan etkileşimli değişmez çıkarım laboratuvarı, güvenli Rust-WebAssembly tanı motoru ve bağımlılıksız Python 3.12 CLI (DOI 10.5281/zenodo.25073926; Hugging Face Spaces yansısı).",
    },
  },
  {
    name: "prob-consistency-guard",
    what: {
      en: "Constructive Lean 4 proof kernel paired with a zero-unsafe 128-bit exact rational Rust propagator to verify modular probabilistic consistency and interval-uncertainty bounds without floating-point rounding drift.",
      de: "Konstruktiver Lean-4-Beweiskern kombiniert mit einem unsafe-freien 128-Bit-Rational-Propagator in Rust, der modulare probabilistische Konsistenz und Intervall-Unsicherheitsschranken ohne Gleitkomma-Rundungsdrift prüft.",
      tr: "Kayan nokta yuvarlama sapması olmadan modüler olasılıksal tutarlılığı ve aralık belirsizliği sınırlarını doğrulamak için yapıcı bir Lean 4 ispat çekirdeğini unsafe içermeyen 128-bit kesin rasyonel Rust motoruyla birleştirir.",
    },
  },
  {
    name: "libcrux-lean4-verify",
    what: {
      en: "75 constructive Lean 4.36.0 theorems (zero sorry, zero Classical.choice) verifying libcrux-ml-kem modular arithmetic bounds and libcrux-secrets primitives alongside a zero-unsafe exhaustive Rust oracle.",
      de: "75 konstruktive Lean-4.36.0-Theoreme (null sorry, null Classical.choice) zur Verifikation modularer Arithmetikgrenzen in libcrux-ml-kem und von libcrux-secrets-Primitiven samt unsafe-freiem erschöpfendem Rust-Orakel.",
      tr: "Unsafe içermeyen kapsamlı bir Rust kâhiniyle birlikte libcrux-ml-kem modüler aritmetik sınırlarını ve libcrux-secrets ilkellerini doğrulayan 75 yapıcı Lean 4.36.0 teoremi (sıfır sorry, sıfır Classical.choice).",
    },
  },
  {
    name: "gpu-suballoc-lean4",
    what: {
      en: "57 constructive Lean 4.36.0 theorems and 16,000 zero-unsafe Rust stress operations verifying GPU sub-allocator alignment, Vulkan bufferImageGranularity separation, VRAM non-overlap, and free-list coalescing.",
      de: "57 konstruktive Lean-4.36.0-Theoreme und 16.000 unsafe-freie Rust-Stressoperationen zur Verifikation von GPU-Suballokator-Alignment, Vulkan-bufferImageGranularity-Trennung, VRAM-Überlappungsfreiheit und Free-List-Coalescing.",
      tr: "GPU alt ayırıcı hizalamasını, Vulkan bufferImageGranularity ayrımını, VRAM çakışmazlığını ve serbest liste birleştirmesini doğrulayan 57 yapıcı Lean 4.36.0 teoremi ve 16.000 unsafe içermeyen Rust stres işlemi.",
    },
  },
  {
    name: "l4virtio-ring-lean4",
    what: {
      en: "32 constructive Lean 4.36.0 theorems and 6,000 adversarial zero-unsafe Rust trials verifying L4Re l4virtio split-virtqueue ring math, DMA containment, TOCTOU snapshotting, and cross-port non-interference.",
      de: "32 konstruktive Lean-4.36.0-Theoreme und 6.000 adversarielle unsafe-freie Rust-Läufe zur Verifikation der L4Re-l4virtio-Split-Virtqueue-Ringarithmetik, DMA-Eingrenzung, TOCTOU-Snapshots und Port-Nichtinterferenz.",
      tr: "L4Re l4virtio split-virtqueue halka matematiğini, DMA sınırlandırmasını, TOCTOU anlık görüntülemeyi ve portlar arası etkileşimsizliği doğrulayan 32 yapıcı Lean 4.36.0 teoremi ve 6.000 çekişmeli güvenli Rust denemesi.",
    },
  },
  {
    name: "beamng-jbeam-stability-verifier",
    what: {
      en: "24 explicit 2000 Hz Verlet, Gershgorin, and 3D modal JBeam structural stability and sim-racing force-feedback telemetry verification checks.",
      de: "24 explizite 2000-Hz-Verlet-, Gershgorin- und 3D-Modal-Prüfungen für JBeam-Strukturstabilität und Sim-Racing-Force-Feedback-Telemetrie.",
      tr: "JBeam yapısal kararlılığı ve sim-racing force-feedback telemetrisi için 24 açık 2000 Hz Verlet, Gershgorin ve 3B modal doğrulama kontrolü.",
    },
  },
  {
    name: "monty-diff-fuzz",
    what: {
      en: "Deterministic differential fuzzer and delta minimizer comparing pydantic-monty against CPython across 2,000 seeds, surfacing 5 semantic divergences.",
      de: "Deterministischer Differential-Fuzzer und Delta-Minimierer, der pydantic-monty über 2.000 Seeds gegen CPython vergleicht und 5 semantische Abweichungen aufdeckt.",
      tr: "pydantic-monty ile CPython'ı 2.000 tohum boyunca karşılaştırıp 5 anlamsal ayrışmayı ortaya çıkaran deterministik diferansiyel fuzzer ve delta küçültücü.",
    },
  },
  {
    name: "boltz-invariants-gate",
    what: {
      en: "5 deterministic Python and NumPy verification gates for Boltz-2 YAML constraints, paired MSA uniqueness, C-alpha L/D and sp3 chirality, template axis normalization, and batch seed reproducibility.",
      de: "5 deterministische Python- und NumPy-Prüfgates für Boltz-2-YAML-Constraints, eindeutige gekoppelte MSAs, C-alpha-L/D- und sp3-Chiralität, Template-Achsennormierung und Batch-Seed-Reproduzierbarkeit.",
      tr: "Boltz-2 YAML kısıtları, eşlenmiş MSA tekilliği, C-alfa L/D ve sp3 kiralitesi, şablon ekseni normalizasyonu ve toplu tohum tekrarlanabilirliği için 5 deterministik Python ve NumPy doğrulama kapısı.",
    },
  },
  {
    name: "thermal-conservation-env",
    what: {
      en: "Physics-gated scientific RL environment built on Prime Intellect verifiers v1 with a 96-cell Crank-Nicolson finite-volume heat solver that penalizes unverified quantized surrogates.",
      de: "Physikgeprüfte wissenschaftliche RL-Umgebung auf Basis von Prime Intellect verifiers v1 mit einem 96-Zellen-Crank-Nicolson-Wärmesolver, die ungeprüfte quantisierte Surrogate abstraft.",
      tr: "Doğrulanmamış nicemlenmiş vekil modelleri cezalandıran 96 hücreli Crank-Nicolson sonlu hacim ısı çözücüsüyle Prime Intellect verifiers v1 üzerine kurulu fizik kapılı bilimsel RL ortamı.",
    },
  },
  {
    name: "ringtest-eval-audit",
    what: {
      en: "Cluster-aware, judge-error-propagating statistical evaluation harness for multi-variant biomedical peer-review benchmarks using manuscript cluster bootstrap and Rogan-Gladen calibration.",
      de: "Cluster-bewusstes statistisches Evaluations-Harness mit Richterfehler-Fortpflanzung für mehrvariantige biomedizinische Peer-Review-Benchmarks mittels Manuskript-Cluster-Bootstrap und Rogan-Gladen-Kalibrierung.",
      tr: "Makale küme bootstrap'i ve Rogan-Gladen kalibrasyonu kullanarak çok varyantlı biyomedikal hakem değerlendirme benchmark'ları için küme duyarlı ve hakem hatası yayan istatistiksel değerlendirme aracı.",
    },
  },
  {
    name: "inverse-uq-bench",
    what: {
      en: "C++20, OpenMP, GoogleTest, and nanobind 2D P1 FEM solver (L2 order 1.999, H1 0.999) and Zernike Levenberg-Marquardt wavefront inverter paired with PyTorch PINN/ONNX parity (2.98e-7), Split Conformal UQ (recovering coarse-to-fine coverage from 8.3% to 96.7%), GP Bayesian Optimization, CF-1.8 xarray/NetCDF4/Zarr/HDF5 archives, and Slurm/MPI scripts.",
      de: "C++20-, OpenMP-, GoogleTest- und nanobind-2D-P1-FEM-Solver (L2-Ordnung 1,999, H1 0,999) samt Zernike-Levenberg-Marquardt-Wellenfrontinversion, PyTorch-PINN/ONNX-Parität (2,98e-7), Split-Conformal-UQ (Abdeckung 8,3 % auf 96,7 %), GP-Bayes-Optimierung, CF-1.8-xarray/NetCDF4/Zarr/HDF5-Archiven und Slurm/MPI-Skripten.",
      tr: "C++20, OpenMP, GoogleTest ve nanobind 2D P1 FEM çözücü (L2 1,999, H1 0,999) ve Zernike Levenberg-Marquardt ters çözücüsü; PyTorch PINN/ONNX paritesi (2,98e-7), Split Conformal UQ (%8,3'ten %96,7'ye), GP Bayes optimizasyonu ve CF-1.8 xarray/NetCDF4/Zarr/HDF5 arşivleri.",
    },
  },
  {
    name: "verified-bio-ledger",
    what: {
      en: "Zero-unsafe Rust biological sequence QC and columnar range filter verified by 4 Kani bounded model-checking proofs and 3 Z3 SMT theorems (plus an explicit off-by-one counterexample), served over Protobuf/gRPC with Biopython FASTA QC, PyArrow/Parquet row-group pruning, DuckDB cross-checks, OpenTelemetry spans, and Prometheus metrics.",
      de: "Unsafe-freier Rust-Sequenz-QC- und Bereichsfilter mit 4 Kani-Bounded-Model-Checking-Beweisen und 3 Z3-SMT-Theoremen (samt Gegenbeispiel), angebunden über Protobuf/gRPC mit Biopython-FASTA-QC, PyArrow/Parquet-Pruning, DuckDB-Gegenprüfung, OpenTelemetry-Spans und Prometheus-Metriken.",
      tr: "4 Kani sınırlı model denetimi ispatı ve 3 Z3 SMT teoremiyle doğrulanan güvenli Rust biyolojik dizi kalite kontrolü ve sütun filtresi; Biopython FASTA, PyArrow/Parquet, DuckDB, Protobuf/gRPC, OpenTelemetry ve Prometheus entegrasyonuyla.",
    },
  },
  {
    name: "geo-med-vision",
    what: {
      en: "Bit-exact DICOM and NIfTI 3D volume verification, SimpleITK rigid registration (Dice 0.402 to 0.990), 3D U-Net anisotropic-spacing failure audit (0.926 vs 0.680 Dice), OpenCV Brown-Conrady calibration (0.34 px), PnP-RANSAC (70/70 inliers), sparse LM bundle adjustment (22.08 to 0.395 px), and SVD Kabsch/ICP point-cloud registration.",
      de: "Bitgenauer DICOM- und NIfTI-3D-Roundtrip, SimpleITK-Registrierung (Dice 0,402 auf 0,990), 3D-U-Net-Audit zu anisotropen Voxeln (0,926 vs. 0,680 Dice), OpenCV-Kalibrierung (0,34 px), PnP-RANSAC (70/70 Inlier), Sparse-LM-Bundle-Adjustment (22,08 auf 0,395 px) und Kabsch/ICP-Punktwolkenregistrierung.",
      tr: "Bit-kesin DICOM/NIfTI 3D hacim doğrulaması, SimpleITK rijit hizalama (Dice 0,402'den 0,990'a), 3D U-Net anizotropik voksel denetimi, OpenCV kalibrasyonu (0,34 px), PnP-RANSAC, seyrek LM bundle adjustment (22,08'den 0,395 px'e) ve Kabsch/ICP.",
    },
  },
  {
    name: "mol-equivariant-pipeline",
    what: {
      en: "72 RDKit MMFF-converged 3D organic conformers, an E(3)-equivariant GNN verified to 2.98e-7 energy invariance and 2.62e-6 dipole equivariance (8.1x lower rotated error than a raw-coordinate GNN), and an AnnData single-cell perturbation QC ledger (15/15 markers, batch R2 0.983 to 0.0) orchestrated end-to-end in Snakemake.",
      de: "72 RDKit-MMFF-3D-Konformere, ein E(3)-äquivariantes GNN mit 2,98e-7 Energie-Invarianz und 2,62e-6 Dipol-Äquivarianz (8,1x geringerer Rotationsfehler) sowie ein AnnData-Single-Cell-QC-Ledger (15/15 Marker, Batch-R2 0,983 auf 0,0), vollständig orchestriert in Snakemake.",
      tr: "72 RDKit MMFF 3D organik konformeri, 2,98e-7 enerji değişmezliği ve 2,62e-6 dipol eşdeğişirliği doğrulanan E(3)-eşdeğişir GNN (8,1x düşük rotasyon hatası) ve Snakemake ile orkestre edilen AnnData tek hücre QC boru hattı.",
    },
  },
  {
    name: "dist-sciml-lab",
    what: {
      en: "2-rank PyTorch DDP Burgers PDE surrogate (0.0 rank drift vs 4.86x misconfigured degradation), 4-device JAX SPMD Mesh sharding (0.0 forward and gradient diff), Dask parallel trajectory sweep (1.39e-17 diff), MLflow round-trip tracking, a race-checked Go worker pool, and validated Terraform AWS Batch/S3 infrastructure.",
      de: "2-Rank-PyTorch-DDP-Burgers-PDE-Surrogat (0,0 Rank-Drift vs. 4,86x Verschlechterung bei Fehlkonfiguration), 4-Device-JAX-SPMD-Mesh-Sharding (0,0 Vorwärts- und Gradientendiff), Dask-Sweep (1,39e-17 Diff), MLflow-Tracking, Race-geprüfter Go-Worker-Pool und validiertes Terraform-AWS-Batch/S3-IaC.",
      tr: "2-rank PyTorch DDP Burgers PDE modeli (0,0 rank sapması, hatalı yapılandırmada 4,86x bozulma), 4-cihaz JAX SPMD Mesh sharding (0,0 fark), Dask paralel tarama (1,39e-17 fark), MLflow takibi, Go işçi havuzu ve doğrulanmış Terraform IaC.",
    },
  },
  {
    name: "dynamics-release-gate",
    liveUrl: "https://zuhalsicimkaradavut.com/dynamics-release-gate/",
    what: {
      en: "Calibrated three-state capability release gate (SHIP, HOLD, INSUFFICIENT_POWER) for dynamical systems (v1.1.0): live browser Ritchie et al. (2023) 3-bus power-grid RK4 simulator, TipBox early-warning ROC bounds, CausalDynamics context-budget harness, and a symplectic vs RK4 energy-drift diagnostic on Kepler and pendulum benchmarks.",
      de: "Kalibriertes dreistufiges Release-Gate (SHIP, HOLD, INSUFFICIENT_POWER) für dynamische Systeme (v1.1.0): Live-RK4-Simulator des 3-Bus-Stromnetzes nach Ritchie et al. (2023) im Browser, TipBox-Frühwarn-ROC-Grenzen, CausalDynamics-Kontextbudget-Harness und eine Symplektisch-gegen-RK4-Energiedrift-Diagnose auf Kepler- und Pendel-Benchmarks.",
      tr: "Dinamik sistemler için kalibre edilmiş üç durumlu yetenek kapısı (SHIP, HOLD, INSUFFICIENT_POWER, v1.1.0): tarayıcıda canlı Ritchie et al. (2023) 3 baralı elektrik şebekesi RK4 simülatörü, TipBox erken uyarı ROC sınırları, CausalDynamics bağlam-bütçe testi ve Kepler ile sarkaç benchmark'larında simplektik-RK4 enerji sapması tanısı.",
    },
  },
  {
    name: "sciml-precision-audit",
    liveUrl: "https://huggingface.co/spaces/ZuhalSicim/sciml-precision-workbench",
    what: {
      en: "PyTorch numerical invariant auditing, layer-group quantization attribution, and selective fp32 guards (DOI 10.5281/zenodo.24952426; companion 5-domain preprint DOI 10.5281/zenodo.24952062; interactive Gradio 5 workbench on Hugging Face Spaces).",
      de: "PyTorch-Paket für numerische Invarianten-Audits, Layer-Group-Quantisierungs-Attribution und selektive fp32-Guards (DOI 10.5281/zenodo.24952426; begleitendes 5-Domain-Preprint DOI 10.5281/zenodo.24952062; interaktive Gradio-5-Workbench auf Hugging Face Spaces).",
      tr: "PyTorch için nümerik değişmez denetimi, katman grubu bazlı quantization etki analizi ve seçici fp32 korumaları (DOI 10.5281/zenodo.24952426; eşlik eden 5 alanlı preprint DOI 10.5281/zenodo.24952062; Hugging Face Spaces üzerinde etkileşimli Gradio 5 çalışma ortamı).",
    },
  },
  {
    name: "esm2-precision-audit",
    what: {
      en: "Controlled precision audit of Meta ESM-2 8M and 35M protein language models (v1.1.0, DOI 10.5281/zenodo.24952003) isolating a 241-parameter contact_head bottleneck, a sub-1% fp32 guard, and a protein geometry audit gate.",
      de: "Kontrolliertes Präzisions-Audit von Meta ESM-2 8M und 35M (v1.1.0, DOI 10.5281/zenodo.24952003), das einen 241-Parameter-contact_head-Engpass, einen Sub-1-%-fp32-Guard und ein Proteingeometrie-Audit-Gate isoliert.",
      tr: "Meta ESM-2 8M ve 35M protein dil modellerinin kontrollü precision denetimi (v1.1.0, DOI 10.5281/zenodo.24952003): 241 parametrelik contact_head darboğazı, %1 altı fp32 koruması ve protein geometrisi denetim kapısı.",
    },
  },
  {
    name: "sql-rewrite-scorecard",
    liveUrl: "https://zuhalsicimkaradavut.com/sql-null/",
    what: {
      en: "Constructive Lean 4.36.0 verification of 10 SQL three-valued logic rewrites paired with SQLite3, DuckDB, and sqlglot empirical audits (DOI 10.5281/zenodo.24952532; upstream issue tobymao/sqlglot#9542).",
      de: "Konstruktive Lean-4.36.0-Verifikation von 10 SQL-Rewrites in dreiwertiger Logik kombiniert mit empirischen Audits gegen SQLite3, DuckDB und sqlglot (DOI 10.5281/zenodo.24952532; Upstream-Issue tobymao/sqlglot#9542).",
      tr: "10 SQL üç değerli mantık rewrite kuralının yapıcı Lean 4.36.0 doğrulaması ve SQLite3, DuckDB ile sqlglot üzerinde ampirik denetimler (DOI 10.5281/zenodo.24952532; upstream issue tobymao/sqlglot#9542).",
    },
  },
  {
    name: "sparse-tomography-lab",
    what: {
      en: "Sparse-angle 2D Radon tomography benchmark (v1.1.0, DOI 10.5281/zenodo.24948707) comparing filtered back-projection, SIRT, and Chambolle-Pock total-variation reconstruction under noise with a forward-model sinogram residual gate and thin-SVD null-space audit.",
      de: "Benchmark für spärliche 2D-Radon-Tomographie (v1.1.0, DOI 10.5281/zenodo.24948707): Vergleich von gefilterter Rückprojektion, SIRT und Chambolle-Pock-TV-Rekonstruktion unter Rauschen mit Vorwärtsmodell-Sinogramm-Residuum-Gate und Thin-SVD-Nullraum-Audit.",
      tr: "Seyrek açılı 2D Radon tomografi benchmark'ı (v1.1.0, DOI 10.5281/zenodo.24948707): gürültü altında filtered back-projection, SIRT ve Chambolle-Pock total-variation rekonstrüksiyonunu ileri model sinogram kalıntı kapısı ve thin-SVD sıfır uzayı denetimiyle karşılaştırıyor.",
    },
  },
  {
    name: "lean4-sql-rewrite-guard",
    what: {
      en: "Machine-checked Lean 4 proofs for SQL three-valued logic rewrites paired with a schema-grounded rewrite validator (DOI 10.5281/zenodo.24948711).",
      de: "Maschinengeprüfte Lean-4-Beweise für SQL-Rewrites in dreiwertiger Logik kombiniert mit einem schemageprüften Rewrite-Validator (DOI 10.5281/zenodo.24948711).",
      tr: "SQL üç değerli mantık rewrite'ları için makine tarafından doğrulanmış Lean 4 ispatları ve şemaya dayalı bir rewrite doğrulayıcısı (DOI 10.5281/zenodo.24948711).",
    },
  },
  {
    name: "resumable-eval",
    what: {
      en: "An LLM benchmark as a Temporal workflow with retries, a fallback model and a budget; it survives a killed worker and a killed server.",
      de: "Ein LLM-Benchmark als Temporal-Workflow mit Retries, Fallback-Modell und Budget; er übersteht einen beendeten Worker und einen beendeten Server.",
      tr: "Retry, yedek model ve bütçe kontrollü bir Temporal workflow olarak LLM benchmark'ı; sonlandırılan bir worker'a ve çöken bir sunucuya dayanıyor.",
    },
  },
  {
    name: "masking-roundtrip",
    what: {
      en: "How much personal data gets past rules plus spaCy, and whether the model hands the placeholders back unchanged.",
      de: "Wie viele personenbezogene Daten an Regeln plus spaCy vorbeikommen und ob das Modell die Platzhalter unverändert zurückgibt.",
      tr: "Kurallar ve spaCy'den ne kadar kişisel verinin sızdığı ve modelin yer tutucuları değiştirmeden geri verip vermediği üzerine ölçüm.",
    },
  },
  {
    name: "retrieval-model-choice",
    what: {
      en: "e5-small against e5-base on German questions: faster encoding, no proven quality gap.",
      de: "e5-small gegen e5-base auf deutschen Fragen: schnellere Kodierung, kein nachgewiesener Qualitätsunterschied.",
      tr: "Almanca sorularda e5-small ile e5-base karşılaştırması: daha hızlı kodlama, kanıtlanmış bir kalite farkı yok.",
    },
  },
  {
    name: "sim-tools-mcp",
    what: {
      en: "MCP tools that let an agent use the cooling solver and its surrogate without ever getting a surrogate number it should not trust.",
      de: "MCP-Tools, mit denen ein Agent den Abkühl-Solver und sein Surrogat nutzt, ohne je eine Surrogat-Zahl zu bekommen, der er nicht trauen sollte.",
      tr: "Bir ajanın soğuma solverını ve surrogate'ini güvenmemesi gereken bir surrogate sayısı almadan kullanmasını sağlayan MCP araçları.",
    },
  },
  {
    name: "warp-mixed-precision",
    what: {
      en: "On an offset diffusion problem on an RTX 3050 GPU, float32 KrylovSolve in NVIDIA Warp loses small updates on a 288 K background; fixed-step iterative refinement restores float64 accuracy.",
      de: "Bei einem Diffusionsproblem mit Offset auf einer RTX-3050-GPU verliert float32-KrylovSolve in NVIDIA Warp kleine Updates auf einem 288-K-Hintergrund; iterative Nachbesserung mit fester Schrittzahl stellt die float64-Genauigkeit wieder her.",
      tr: "Bir RTX 3050 GPU üzerinde offset'li difüzyon probleminde NVIDIA Warp içindeki float32 KrylovSolve, 288 K arka planda küçük güncellemeleri kaybediyor; sabit adımlı iterative refinement float64 doğruluğunu geri kazandırıyor.",
    },
  },
  {
    name: "mailbox-env",
    what: {
      en: "Synthetic company mailboxes with hidden business processes as graded agent tasks: the reference solver earns 1 and eight reward-hacking shortcuts earn 0 across all 60 audited instances.",
      de: "Synthetische Firmenpostfächer mit verborgenen Geschäftsprozessen als bewertete Agenten-Aufgaben: Der Referenz-Solver erzielt 1 und acht Abkürzungen erzielen 0 auf allen 60 geprüften Instanzen.",
      tr: "Gizli iş süreçleri içeren sentetik şirket posta kutularından oluşan puanlı ajan görevleri: denetlenen 60 örneğin tamamında referans solver 1 alırken sekiz reward-hacking kestirmesi 0 alıyor.",
    },
  },
  {
    name: "quantum-vs-classical",
    what: {
      en: "A quantum classifier and a quantum kernel against tuned classical models on four datasets; the quantum models won on none.",
      de: "Ein Quanten-Klassifikator und ein Quanten-Kernel gegen getunte klassische Modelle auf vier Datensätzen; die Quantenmodelle gewannen auf keinem.",
      tr: "Dört veri setinde bir kuantum sınıflandırıcı ve kuantum çekirdeğinin ayarlanmış klasik modellere karşı testi; kuantum modelleri hiçbirinde kazanmadı.",
    },
  },
  {
    name: "Text-2-SQL",
    what: {
      en: "My bachelor thesis: open 7B to 15B models on 1,163 clinical database questions (MIMIC-IV). As reported: best Execution F1 33.14 % for Arctic 7B at f16. OmniSQL 14B at Q8_0 scored below OmniSQL 7B at f16, and one 4-bit setting rerun three times moved by more than the reported 1.33-point 4-bit gap.",
      de: "Meine Bachelorarbeit: offene Modelle mit 7B bis 15B Parametern auf 1.163 Fragen an eine klinische Datenbank (MIMIC-IV). Laut Arbeit: beste Execution F1 33,14 % für Arctic 7B bei f16. OmniSQL 14B bei Q8_0 schnitt schlechter ab als OmniSQL 7B bei f16, und eine dreimal wiederholte 4-Bit-Einstellung schwankte stärker als die berichtete Lücke von 1,33 Punkten.",
      tr: "Lisans tezim: 1.163 klinik veritabanı sorusunda (MIMIC-IV) 7B ile 15B arası açık modeller. Raporda belirtildiği gibi: f16'da Arctic 7B için en yüksek Execution F1 %33,14. Q8_0'da OmniSQL 14B, f16'daki OmniSQL 7B'nin gerisinde kaldı ve üç kez tekrarlanan bir 4-bit ayarı raporlanan 1,33 puanlık 4-bit farkından daha fazla oynadı.",
    },
  },
  {
    name: "battery-fade-explorer",
    what: {
      en: "With half a cell's life known, a recent-trend line misses end of life by 13.5 discharges on average, a whole-history line by 47. Four NASA cells; FastAPI, Angular, ECharts.",
      de: "Wenn die halbe Lebensdauer einer Zelle bekannt ist, verfehlt eine Trendlinie der letzten Entladungen das Lebensende im Mittel um 13,5 Entladungen, eine Linie über die ganze Historie um 47. Vier NASA-Zellen; FastAPI, Angular, ECharts.",
      tr: "Bir pil hücresinin ömrünün yarısı bilindiğinde, son deşarjlara dayalı eğilim çizgisi kullanım ömrü sonunu ortalama 13,5 deşarj, tüm geçmiş çizgisi ise 47 deşarj sapmayla tahmin ediyor. Dört NASA hücresi; FastAPI, Angular, ECharts.",
    },
  },
  {
    name: "ChessMania",
    what: {
      en: "Chess in Godot with four modes (Standard, Fischer, Tamerlane, Total War). A game jam, team of three.",
      de: "Schach in Godot mit vier Modi (Standard, Fischer, Tamerlane, Total War). Ein Game Jam, Team zu dritt.",
      tr: "Godot'da dört modlu satranç (Standard, Fischer, Tamerlane, Total War). Üç kişilik bir game jam projesi.",
    },
  },
  {
    name: "Spinfood",
    what: {
      en: "Plans a running dinner: from 237 sample registrations it forms 152 pairs and 144 groups. Matching algorithm and Java Swing app, a university team project.",
      de: "Plant ein Running Dinner: aus 237 Beispielanmeldungen entstehen 152 Paare und 144 Gruppen. Matching-Algorithmus und Java-Swing-App, ein Universitätsprojekt im Team.",
      tr: "Bir running dinner planlayıcısı: 237 örnek kayıttan 152 çift ve 144 grup oluşturuyor. Eşleştirme algoritması ve Java Swing uygulaması, bir üniversite ekip projesi.",
    },
  },
  {
    name: "results-api",
    what: {
      en: "Read-only API over the public result files, backing the live summary check for sql-under-compression.",
      de: "Nur-Lese-API über die öffentlichen Ergebnisdateien, die den Live-Check für sql-under-compression speist.",
      tr: "Herkese açık sonuç dosyaları üzerinde salt okunur API; sql-under-compression için canlı özet kontrolünü besliyor.",
    },
  },
];

export const EDUCATION: readonly Localized<string>[] = [
  {
    en: "B.Sc. Computer Science, Philipps-Universität Marburg, 2022 to 2025. Thesis on text-to-SQL for clinical data.",
    de: "B.Sc. Informatik, Philipps-Universität Marburg, 2022 bis 2025. Abschlussarbeit zu Text-to-SQL für klinische Daten.",
    tr: "Bilgisayar Bilimleri Lisans (B.Sc.), Philipps-Universität Marburg, 2022 ile 2025. Klinik veriler için Text-to-SQL üzerine bitirme tezi.",
  },
  {
    en: "Applied Computer Science coursework, Hochschule Fulda, October 2021 to February 2022 (transferred to Marburg).",
    de: "Studium der Angewandten Informatik, Hochschule Fulda, Oktober 2021 bis Februar 2022 (Wechsel nach Marburg).",
    tr: "Uygulamalı Bilgisayar Bilimleri eğitimi, Hochschule Fulda, Ekim 2021 ile Şubat 2022 (Marburg'a geçiş).",
  },
  {
    en: "Electrical and Electronics Engineering coursework and German preparatory year (German-taught), Turkish-German University (Türkisch-Deutsche Universität), Istanbul, 2019 to 2021.",
    de: "Studium der Elektrotechnik und Elektronik mit Sprachvorbereitungsjahr (deutschsprachig), Türkisch-Deutsche Universität, Istanbul, 2019 bis 2021.",
    tr: "Elektrik-Elektronik Mühendisliği eğitimi ve Almanca hazırlık yılı (Almanca), Türk-Alman Üniversitesi, İstanbul, 2019 ile 2021.",
  },
  {
    en: "Top 0.5 % in Turkey's national university entrance exam (YKS 2019).",
    de: "Unter den besten 0,5 % in der türkischen Hochschulaufnahmeprüfung (YKS 2019).",
    tr: "Türkiye üniversite giriş sınavında (YKS 2019) ilk %0,5'lik dilim.",
  },
  {
    en: "PhysioNet credentialed researcher, with access to protected clinical databases such as MIMIC-IV.",
    de: "Bei PhysioNet als Forscherin zugelassen, mit Zugang zu geschützten klinischen Datenbanken wie MIMIC-IV.",
    tr: "MIMIC-IV gibi korumalı klinik veritabanlarına erişimi olan PhysioNet yetkili araştırmacısı.",
  },
  {
    en: "German C2 (DSH-3; I studied for my degree in German), English C1, Turkish native.",
    de: "Deutsch C2 (DSH-3; mein Studium war auf Deutsch), Englisch C1, Türkisch Muttersprache.",
    tr: "Almanca C2 (DSH-3; lisans eğitimimi Almanca tamamladım), İngilizce C1, Türkçe anadil.",
  },
  {
    en: "Authorized to work full-time in Germany (EU Blue Card eligible); notice period 2 months (available early 2027 by agreement).",
    de: "Arbeitsberechtigung für Vollzeitstellen in Deutschland vorhanden (EU Blue Card fähig); Kündigungsfrist 2 Monate (verfügbar Anfang 2027 nach Absprache).",
    tr: "Almanya'da tam zamanlı çalışma yetkisine sahip (EU Blue Card uygunluğu); ihbar süresi 2 ay (2027 başı itibarıyla anlaşmalı başlangıç).",
  },
];

export const CONTACT_PRIVACY_NOTE: Localized<string> = {
  en: "Full postal address and telephone number are provided in direct applications.",
  de: "Vollständige Anschrift und Telefonnummer erhalten Sie in der direkten Bewerbung.",
  tr: "Açık adres ve telefon bilgileri doğrudan başvurularda paylaşılır.",
};
