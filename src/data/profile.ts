// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { SITE_URL } from "../config.ts";
import { PULL_REQUESTS } from "./open-source.ts";
import type { Lang, Localized } from "./types.ts";

export const PERSON = {
  name: "Zuhal Karadavut",
  birthName: "Sicim",
  /** Spelled out in full on the home page, so a search for the exact name finds it. */
  birthFullName: "Zuhal Sicim",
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
    published: "6 packages",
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
    label: "PyPI (6 packages)",
    href: "https://pypi.org/user/zuhalsicim/",
    summary:
      "sql-rewrite-scorecard, sciml-precision-audit, sim-tools-mcp, how-many-questions, table-aware-chunking, resumable-eval",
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

export const ALTERNATE_NAMES = [
  "Zuhal Sicim",
  "Zuhal Sicim Karadavut",
  "Zuhal Karadavut Sicim",
  ...HANDLES,
] as const;

export const ABOUT =
  "Software engineer in Marburg, Germany. I build production Python services at Inosoft AG. My open-source work covers scientific computing, numerical simulation and formal verification, including merged contributions to SciPy and PhiFlow. I maintain SQL Rewrite Scorecard and am first author of the Tunnel-Taught preprint.";
export const ABOUT_DE =
  "Softwareentwicklerin in Marburg. Bei der Inosoft AG entwickle und betreibe ich Python-Dienste. In der freien Software arbeite ich an Numerik, Simulation und formaler Verifikation. SciPy und PhiFlow haben meine Änderungen übernommen. Ich betreue SQL Rewrite Scorecard und bin Erstautorin des Preprints Tunnel-Taught.";
export const ABOUT_TR =
  "Marburg, Almanya'da yazılım mühendisiyim. Inosoft AG'de Python servisleri geliştiriyor ve işletiyorum. Açık kaynak çalışmalarım bilimsel hesaplama, sayısal simülasyon ve biçimsel doğrulama üzerine. SciPy ve PhiFlow'a katkıda bulundum. SQL Rewrite Scorecard'ın bakımını yapıyorum ve Tunnel-Taught ön baskısının ilk yazarıyım.";

export const ROLE: Localized<string> = {
  en: "Software engineer · Scientific computing and verification",
  de: "Softwareentwicklerin · Numerik und Verifikation",
  tr: "Yazılım mühendisi · Bilimsel hesaplama ve doğrulama",
};

export const PLACE: Localized<string> = {
  en: "Marburg, Germany · Remote preferred",
  de: "Marburg · Bevorzugt remote aus Deutschland",
  tr: "Marburg, Almanya · Uzaktan çalışmayı tercih ediyorum",
};

export const LEAD: Localized<{ before: string; link: string; after: string }> = {
  en: {
    before: "I’ve always liked physics. One of my side projects is a little ",
    link: "wind tunnel",
    after: " where you can draw a shape and watch the air flow around it.",
  },
  de: {
    before: "Physik mochte ich schon immer. In meiner Freizeit habe ich einen kleinen ",
    link: "Windkanal",
    after:
      " programmiert. Da kann man eine Form zeichnen und sehen, wie die Luft um sie herumströmt.",
  },
  tr: {
    before: "Fiziği hep sevdim. Boş zamanlarımda bir ",
    link: "rüzgâr tüneli simülasyonu",
    after: " yazdım. Bir şekil çizip havanın etrafından nasıl aktığını izleyebilirsiniz.",
  },
};

export const INTERESTS: Localized<string> = {
  en: "I’m looking for scientific software or research engineering roles in simulation, scientific machine learning and formal verification.",
  de: "Ich suche eine Stelle in der wissenschaftlichen Softwareentwicklung oder im Research Engineering. Besonders interessieren mich Simulation, maschinelles Lernen für die Wissenschaft und formale Verifikation.",
  tr: "Simülasyon, bilimsel makine öğrenmesi ve biçimsel doğrulama alanlarında bilimsel yazılım veya araştırma mühendisliği pozisyonları arıyorum.",
};

export const HOURS: Localized<string> = {
  en: "I’m open to a permanent full-time role. I also consider fully remote part-time roles of 20 to 32 hours a week or a four-day week.",
  de: "Ich suche eine unbefristete Vollzeitstelle. Für reine Remote-Stellen kommen auch 20 bis 32 Wochenstunden oder eine Vier-Tage-Woche infrage.",
  tr: "Süresiz tam zamanlı bir iş arıyorum. Tamamen uzaktan çalışabileceğim, haftada 20 ila 32 saatlik veya dört günlük pozisyonlara da açığım.",
};

export const ABOUT_ME: Localized<string> = { en: "About me", de: "Über mich", tr: "Hakkımda" };

const MERGED_PR_COUNT = PULL_REQUESTS.filter((pr) => pr.state === "merged").length;
const APPROVED_PR_COUNT = PULL_REQUESTS.filter((pr) => pr.state === "open" && pr.approved).length;
const OPEN_PR_COUNT = PULL_REQUESTS.filter((pr) => pr.state === "open").length;
const TOTAL_PR_COUNT = PULL_REQUESTS.length;

export interface ProofBadge {
  readonly label: Localized<string>;
  readonly href: string;
  readonly merged?: true;
}

export const PROOF_STRIP: readonly ProofBadge[] = [
  {
    label: {
      en: `${String(MERGED_PR_COUNT)} merged pull requests`,
      de: `${String(MERGED_PR_COUNT)} übernommene Pull Requests`,
      tr: `${String(MERGED_PR_COUNT)} kabul edilen katkı`,
    },
    href: "#open-source",
    merged: true,
  },
  {
    label: { en: "Wind tunnel", de: "Windkanal", tr: "Rüzgâr tüneli" },
    href: SITE_URL + "/tunnel-taught/",
  },
  {
    label: { en: "GPU precision atlas", de: "GPU-Präzisionsatlas", tr: "GPU hassasiyet atlası" },
    href: "/blackwell-atlas/",
  },
  {
    label: {
      en: "Interactive bug puzzles",
      de: "Fehlersuche zum Ausprobieren",
      tr: "Hata bulmacaları",
    },
    href: "#playground",
  },
];

export interface BriefCard<Id extends string = string> {
  readonly id: Id;
  readonly heading: Localized<string>;
  readonly body: Localized<string>;
  readonly href: string;
  readonly linkLabel: Localized<string>;
}

/** Examples link directly to the work and stay usable without JavaScript. */
export const REVIEWER_PATH: readonly BriefCard<"numerics" | "simulation" | "verification">[] = [
  {
    id: "numerics",
    heading: {
      en: "Restoring fourth-order accuracy",
      de: "Wieder vierte Ordnung",
      tr: "Dördüncü mertebeye dönüş",
    },
    body: {
      en: "PhiFlow’s Runge-Kutta solver reused the wrong intermediate value. I fixed the update and added a test that measures how fast the error shrinks as the time step gets smaller.",
      de: "Im Runge-Kutta-Verfahren von PhiFlow wurde der falsche Zwischenwert verwendet. Ich habe das korrigiert und einen Test ergänzt, der misst, wie schnell der Fehler bei kleineren Zeitschritten sinkt.",
      tr: "PhiFlow'un Runge-Kutta çözücüsü yanlış ara değeri kullanıyordu. Hesabı düzelttim ve zaman adımı küçüldükçe hatanın ne hızla azaldığını ölçen bir test ekledim.",
    },
    href: "https://github.com/tum-pbs/PhiFlow/pull/219",
    linkLabel: {
      en: "Read the merged fix",
      de: "Änderung und Test ansehen",
      tr: "Kabul edilen düzeltme",
    },
  },
  {
    id: "simulation",
    heading: {
      en: "The test shape was in the training data",
      de: "Die Testform war im Trainingssatz",
      tr: "Test şekli eğitim verisindeydi",
    },
    body: {
      en: "My model led the drag benchmark in a GPU wind tunnel I built. I found training data overlap, reran the experiment on unseen shapes and published both results. The model lost its lead.",
      de: "Im GPU-Windkanal lag mein Modell vorn. Dann fand ich die Testform in den Trainingsdaten und wiederholte den Versuch mit unbekannten Formen. Das Modell verlor den Vorsprung. Ich habe beide Ergebnisse veröffentlicht.",
      tr: "Geliştirdiğim GPU rüzgâr tünelinde modelim ilk sıradaydı. Test şeklini eğitim verisinde bulunca deneyi yeni şekillerle tekrarladım. Model liderliği kaybetti. İki sonucu da yayımladım.",
    },
    href: "https://arxiv.org/abs/2612.35076",
    linkLabel: {
      en: "Read Tunnel-Taught",
      de: "Tunnel-Taught lesen",
      tr: "Tunnel-Taught makalesi",
    },
  },
  {
    id: "verification",
    heading: {
      en: "When a SQL rewrite drops rows",
      de: "Wenn bei SQL Zeilen fehlen",
      tr: "SQL sorgusu satır kaybedince",
    },
    body: {
      en: "A query rewrite can change the answer when a column contains NULL. I maintain SQL Rewrite Scorecard, which pairs Lean proofs with examples you can run against database engines.",
      de: "Enthält eine Spalte NULL, kann eine umgeschriebene Abfrage andere Zeilen liefern. Ich betreue SQL Rewrite Scorecard. Das Projekt verbindet Beweise in Lean mit ausführbaren Gegenbeispielen.",
      tr: "Bir sütunda NULL varsa eşdeğer görünen iki sorgu farklı satırlar döndürebilir. Bakımını yaptığım SQL Rewrite Scorecard, Lean ispatlarını çalıştırılabilir karşı örneklerle birleştiriyor.",
    },
    href: "/sql-null/",
    linkLabel: { en: "Try the NULL example", de: "NULL-Beispiel testen", tr: "NULL örneğini dene" },
  },
];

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
      en: "My contributions include numerical fixes in SciPy, PhiFlow and raytrax, parser fixes in Z3 and cvc5, and a documentation correction in Django.",
      de: "Ich habe unter anderem Fehler in SciPy, PhiFlow und raytrax behoben, die Parser von Z3 und cvc5 korrigiert und die Django-Dokumentation verbessert.",
      tr: "Katkılarım arasında SciPy, PhiFlow ve raytrax'ta sayısal düzeltmeler, Z3 ve cvc5'te ayrıştırıcı düzeltmeleri ve Django belgelerinde bir düzeltme var.",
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
      en: "I built the GPU wind tunnel for Tunnel-Taught and maintain SQL Rewrite Scorecard, which checks how NULL affects query rewrites.",
      de: "Ich habe den GPU-Windkanal für Tunnel-Taught gebaut und betreue SQL Rewrite Scorecard. Damit prüfe ich die Wirkung von NULL bei SQL-Umformungen.",
      tr: "Tunnel-Taught için GPU rüzgâr tünelini geliştirdim. NULL değerlerinin sorgu dönüşümlerini nasıl etkilediğini denetleyen SQL Rewrite Scorecard'ın bakımını yapıyorum.",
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
      en: "B.Sc. in Computer Science from Philipps-Universität Marburg. I evaluated text-to-SQL on MIMIC-IV for my thesis. I speak German, English and Turkish.",
      de: "B.Sc. Informatik an der Philipps-Universität Marburg. In meiner Abschlussarbeit habe ich Text-to-SQL mit MIMIC-IV untersucht. Ich spreche Deutsch, Englisch und Türkisch.",
      tr: "Philipps-Universität Marburg Bilgisayar Bilimleri mezunuyum. Tezimde MIMIC-IV üzerinde metinden SQL üretimini değerlendirdim. Almanca, İngilizce ve Türkçe konuşuyorum.",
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
  en: "Since November 2025 I’ve worked full time as a software developer at Inosoft AG in Marburg. I build and run Python services with FastAPI, PostgreSQL, Docker and Kubernetes on Red Hat OpenShift. I also work with Amazon S3.",
  de: "Seit November 2025 arbeite ich in Vollzeit als Softwareentwicklerin bei der Inosoft AG in Marburg. Ich entwickle und betreibe Python-Dienste mit FastAPI, PostgreSQL, Docker und Kubernetes auf Red Hat OpenShift. Ich arbeite auch mit Amazon S3.",
  tr: "Kasım 2025'ten beri Marburg'da Inosoft AG'de tam zamanlı yazılım mühendisi olarak çalışıyorum. FastAPI, PostgreSQL, Docker ve Red Hat OpenShift üzerinde Kubernetes kullanarak Python servisleri geliştiriyor ve işletiyorum. Amazon S3 de kullanıyorum.",
};

export const WORK: readonly Localized<string>[] = [
  {
    en: "I built checks that compare tables extracted by OCR with the source document, so a plausible but incorrect value is flagged before it reaches a user.",
    de: "Ich habe Prüfungen eingebaut, die per OCR ausgelesene Tabellen mit dem Originaldokument abgleichen. So fallen auch plausible, aber falsche Werte auf, bevor sie bei den Nutzern ankommen.",
    tr: "OCR ile çıkarılan tabloları kaynak belgeyle karşılaştıran kontroller geliştirdim. Böylece makul görünen hatalı değerler kullanıcıya ulaşmadan fark ediliyor.",
  },
  {
    en: "I built a regression suite for language model outputs. It combines deterministic checks with a model evaluator calibrated against human judgments and runs in CI on every pull request.",
    de: "Für die Ausgaben von Sprachmodellen habe ich Regressionstests entwickelt. Sie kombinieren feste Prüfregeln mit einer an menschlichen Urteilen kalibrierten Modellbewertung und laufen bei jedem Pull Request in der CI.",
    tr: "Dil modeli çıktılarını denetleyen bir regresyon test takımı geliştirdim. Sabit kuralları insan değerlendirmelerine göre kalibre edilmiş bir modelle birleştiren testler her değişiklikte CI içinde çalışıyor.",
  },
  {
    en: "When a service ran out of memory under load, I used OpenShift logs and runtime metrics to find and fix the cause.",
    de: "Als einem Dienst unter Last der Speicher ausging, konnte ich die Ursache mit OpenShift-Logs und Laufzeitmetriken eingrenzen und beheben.",
    tr: "Bir servisin yük altında belleği tükendiğinde OpenShift günlüklerini ve çalışma zamanı ölçümlerini inceleyerek sorunun kaynağını buldum ve düzelttim.",
  },
  {
    en: "I built a document parser that keeps tables and lists together, a multilingual step for masking personal data and search tools that link answers to their source passages.",
    de: "Ich habe einen Parser entwickelt, der Tabellen und Listen zusammenhält. Außerdem habe ich die Maskierung personenbezogener Daten in mehreren Sprachen umgesetzt und Suchwerkzeuge gebaut, die auf die Quellen der Antworten verweisen.",
    tr: "Tabloları ve listeleri bölmeden işleyen bir belge ayrıştırıcı, kişisel verileri farklı dillerde maskeleyen bir adım ve yanıtları kaynak metne bağlayan arama araçları geliştirdim.",
  },
];

export const WORK_NOTE: Localized<string> = {
  en: "This is customer work, so there are no links here. The projects test the same kind of questions in public.",
  de: "Das ist Kundenarbeit, deshalb gibt es hier keine Links. Die Projekte prüfen dieselbe Art von Fragen öffentlich.",
  tr: "Bunlar müşteri projeleri olduğu için burada bağlantı yok. Projeler bölümünde aynı türden soruları herkese açık şekilde test ediyorum.",
};

export interface MoreRepo {
  readonly name: string;
  readonly href?: string;
  readonly liveUrl?: string;
  readonly what: Localized<string>;
}

export const MORE_REPOS: readonly MoreRepo[] = [
  {
    name: "vericore",
    liveUrl: "https://zuhalsicimkaradavut.com/vericore/",
    what: {
      en: "861 exported constructive Lean 4.36.0 theorems across 13 libraries (zero sorry, zero Classical.choice) paired with a 13-crate unsafe-free, zero-dependency Rust workspace, a C11/C++20 header (include/vericore.h), WebAssembly bindings, and an exploit-aware SARIF 2.1.0 certifier across constant-time crypto, Vulkan bufferImageGranularity, VirtIO/MMIO bounds, rational probability, ClawVM and Steno crash recovery, three-valued SQL NULL rewrites, reversible automata and 2D grid synthesis, quantum gate cancellation, delegated MCP taint, and exact rational SOS Lyapunov and Whitney contact shields.",
      de: "861 konstruktive Lean-4.36.0-Sätze über 13 Bibliotheken (null sorry, null Classical.choice) kombiniert mit einem 13-Crate-Rust-Workspace ohne unsafe und ohne externe Abhängigkeiten, C11/C++20-Header (include/vericore.h), WebAssembly-Kernel und SARIF-2.1.0-Zertifizierer für zeitkonstante Kryptographie, Vulkan-Seitentrennung, VirtIO-/MMIO-Grenzen, rationale Wahrscheinlichkeit, ClawVM/Steno-Recovery, dreiwertige SQL-Logik, reversible Automaten, Quantengatter-Kürzung, MCP-Informationsfluss sowie exakte SOS-Lyapunov- und Whitney-Kontaktschilde.",
      tr: "13 kütüphanede 861 yapıcı Lean 4.36.0 teoremi (sıfır sorry, sıfır Classical.choice), dış bağımlılıksız ve unsafe içermeyen 13 Rust paketi, C11/C++20 başlığı (include/vericore.h), WebAssembly çekirdeği ve SARIF 2.1.0 sertifikalayıcısı: sabit zamanlı kriptografi, Vulkan sayfa ayrımı, VirtIO/MMIO sınırları, rasyonel olasılık, ClawVM/Steno kurtarma, üç değerli SQL mantığı, tersinir otomatlar, kuantum kapı sadeleştirmesi, MCP bilgi akışı ve kesin rasyonel SOS Lyapunov ile Whitney temas kalkanlarını doğrular.",
    },
  },
  {
    name: "physdeck",
    liveUrl: "https://zuhalsicimkaradavut.com/physdeck/",
    what: {
      en: "Seven real-time browser simulations pairing WebGPU WGSL compute kernels with deterministic CPU execution: a 2D lattice-Boltzmann wind tunnel, a time-reversible HPP lattice gas and Rule 30 automaton, a 2000 Hz soft-body wheel suspension with a >35 Hz force-feedback FFT trace, a 16 MB Vulkan page-granularity allocator, sparse-angle Radon tomography and 2D FFT wave optics, shifted-origin float32 stencils beside an 8-GPU backfill queue, and a drag-and-drop PhysDeckTrace JSON and BeamNG .jbeam failure-vs-repair inspector.",
      de: "Sieben Echtzeit-Simulationen im Browser mit WebGPU-WGSL-Kernen und deterministischem CPU-Pfad: 2D-Lattice-Boltzmann-Windkanal, zeitreversibles HPP-Gittergas samt Rule-30-Automat, 2000-Hz-Radaufhängung mit >35-Hz-Force-Feedback-FFT, 16-MB-Vulkan-Seitenallokator, Sparse-Angle-Radon-Tomographie und 2D-FFT-Wellenoptik, verschobene float32-Stencils neben einem 8-GPU-Backfill-Scheduler sowie ein Drag-and-Drop-Inspektor für PhysDeckTrace-JSON und BeamNG-.jbeam-Dateien.",
      tr: "WebGPU WGSL çekirdekleri ve deterministik CPU eşliğiyle tarayıcıda çalışan yedi gerçek zamanlı simülasyon: 2D lattice-Boltzmann rüzgar tüneli, zaman-tersinir HPP örgü gazı ve Rule 30 otomatı, >35 Hz geri besleme FFT izli 2000 Hz süspansiyon modeli, 16 MB Vulkan sayfa ayırıcısı, seyrek açılı Radon tomografisi ve 2D FFT dalga optiği, 8-GPU backfill kuyruğuyla kaydırılmış float32 şablonları ve sürükle-bırak PhysDeckTrace JSON ile BeamNG .jbeam inceleyicisi.",
    },
  },
  {
    name: "invaria",
    liveUrl: "https://zuhalsicimkaradavut.com/invaria/",
    what: {
      en: "Twenty-two typed Python invariant checks with zero-copy Python Array API, DLPack, and Apache Arrow PyCapsule ingestion plus drop-in adapters for Tesseract/JAX, PyMC/ArviZ, Inspect AI, EleutherAI, Genesis/Warp, Prime RL verifiers, and Trackio. Catches float32 rounding loss, eps-free JVP/VJP adjoint mismatches, conservation breaches, 2000 Hz Verlet instability, chiral flips, underpowered benchmarks, and sandbox drift, exporting visual failure permalinks straight into PhysDeck.",
      de: "Zweiundzwanzig typisierte Python-Invariantenprüfungen mit Zero-Copy-Ingestion über Python Array API, DLPack und Apache Arrow PyCapsule sowie Drop-in-Adaptern für Tesseract/JAX, PyMC/ArviZ, Inspect AI, EleutherAI, Genesis/Warp, Prime-RL-Verifiers und Trackio. Erkennt float32-Rundungsverlust, eps-freie JVP/VJP-Adjungiertenfehler, verletzte Erhaltungssätze, 2000-Hz-Verlet-Instabilität, Chiralitätsfehler und schwach gepowerte Benchmarks samt direktem PhysDeck-Trace-Export.",
      tr: "Sıfır kopyalı Python Array API, DLPack ve Apache Arrow PyCapsule desteği ile Tesseract/JAX, PyMC/ArviZ, Inspect AI, EleutherAI, Genesis/Warp, Prime RL verifiers ve Trackio adaptörlerine sahip yirmi iki tipli Python değişmez kontrolü. float32 yuvarlama kaybını, eps gerektirmeyen JVP/VJP eşlenik hatalarını, korunum ihlallerini, 2000 Hz Verlet kararsızlığını, kiralite hatalarını ve düşük güçlü kıstasları yakalayıp PhysDeck'e doğrudan görsel iz aktarır.",
    },
  },
  {
    name: "volumetric-dose-audit",
    href: "https://github.com/zuhalsicim/volumetric-dose-audit",
    what: {
      en: "Exact forward and analytical adjoint dose-shaping simulator for dual-color volumetric light-sheet curing on 2D CPU and 3D 128x128x128 NVIDIA Warp CUDA and Blackwell sm_120 (73 ms IEEE fp32 with 0.00% channel overcure vs bf16 silent micro-channel overcure at 99.0% aggregate voxel IoU).",
      de: "Exakter Vorwärts- und analytischer Adjungierten-Simulator für zweifarbige volumetrische Lichtblatt-Aushärtung auf 2D-CPU sowie 3D-128x128x128-NVIDIA-Warp-CUDA und Blackwell sm_120 (73 ms IEEE-fp32 mit 0,00 % Kanal-Überhärtung gegenüber stiller bf16-Mikrokanal-Überhärtung bei 99,0 % Gesamt-IoU).",
      tr: "Çift renkli hacimsel ışık tabakası kürleme için 2B CPU ve 3B 128x128x128 NVIDIA Warp CUDA / Blackwell sm_120 üzerinde kesin ileri ve analitik eşlenik doz optimizatörü (Blackwell üzerinde %0,00 kanal aşırı kürlemeyle 73 ms IEEE fp32'ye karşılık %99,0 toplam IoU altında sessiz bf16 mikro-kanal tıkanması).",
    },
  },
  {
    name: "causal-tipping-audit",
    href: "https://github.com/zuhalsicim/causal-tipping-audit",
    what: {
      en: "Integrator and IEEE-754 precision audit for rate-induced power-grid tipping (10,100-trajectory Blackwell sm_120 ensemble), Kelvin Critical Slowing Down AUROC, and ULP-asymmetry causal reversal where raw bfloat16 Kelvin storage fabricates a false reverse Granger edge (F = 353.3 vs 1.41 when centered).",
      de: "Integrator- und IEEE-754-Präzisionsaudit für rateninduziertes Stromnetz-Kippen (10.100-Trajektorien-Blackwell-sm_120-Ensemble), Kelvin-CSD-AUROC und ULP-Asymmetrie-Kausalitätsumkehr, bei der rohe bfloat16-Kelvin-Werte eine falsche Rückwärts-Granger-Kante erzeugen (F = 353,3 vs. 1,41 zentriert).",
      tr: "Hıza bağlı şebeke devrilmesi (10.100 yörüngeli Blackwell sm_120 topluluğu), Kelvin Kritik Yavaşlama AUROC'u ve ham bfloat16 Kelvin depolamasının tek yönlü sistemde sahte ters Granger kenarı ürettiği (merkezlenmişte 1,41'e karşı F = 353,3) ULP asimetrisi nedensellik tersinmesi denetimi.",
    },
  },
  {
    name: "qec-lindblad-audit",
    href: "https://github.com/zuhalsicim/qec-lindblad-audit",
    what: {
      en: "Open-system Rydberg-chain Lindblad positivity audit on Blackwell sm_120 (Euler preserves Tr(rho)=1 to 4.4e-16 while min eigenvalue explodes to -2,620.6; Kraus CPTP fp32 runs 4.7x faster with zero negative probability vs bf16 Hermiticity breakdown) plus 200,000-shot neutral-atom erasure QEC (105x suppression at d=9) and Z-biased cat-qubit crossover.",
      de: "Positivitäts-Audit für offene Rydberg-Lindblad-Gleichungen auf Blackwell sm_120 (Euler hält Tr(rho)=1 auf 4,4e-16, während der kleinste Eigenwert auf -2.620,6 explodiert; Kraus CPTP fp32 läuft 4,7x schneller ohne negative Wahrscheinlichkeiten) samt 200.000-Shot-Erasure-QEC (105x bei d=9) und Z-Bias-Cat-Qubit-Crossover.",
      tr: "Blackwell sm_120 üzerinde açık sistem Rydberg Lindblad pozitiflik denetimi (Euler Tr(rho)=1'i 4,4e-16'da korurken en küçük özdeğer -2.620,6'ya patlar; Kraus CPTP fp32 negatif olasılık olmadan 4,7x hızlı çalışır), 200.000 atışlık nötr atom silinme QEC (d=9'da 105x baskılama) ve Z-yanlı kedi kübit geçişi.",
    },
  },
  {
    name: "federated-clinical-audit",
    href: "https://github.com/zuhalsicim/federated-clinical-audit",
    what: {
      en: "Blackwell sm_120 audit of multi-hospital non-IID federated clinical risk models (sample-weighted FedAvg drops specialty_2 to 0.436 AUROC while equal-site FedProx lifts worst-site AUROC +25.2 pts and cuts ECE 30%) and DP-SGD L2-sensitivity clipping where native bf16 violates ||g_clip||_2 <= C on 30.04% of gradients.",
      de: "Blackwell-sm_120-Audit für föderierte klinische Risikomodelle über ungleiche Kliniken (stichprobengewichtetes FedAvg drückt specialty_2 auf 0,436 AUROC, während gleichgewichtetes FedProx +25,2 Punkte hebt und ECE um 30 % senkt) sowie DP-SGD-Clipping, bei dem natives bf16 bei 30,04 % der Gradienten ||g_clip||_2 <= C verletzt.",
      tr: "Blackwell sm_120 üzerinde çok hastanelli non-IID federe klinik risk modelleri (örnek ağırlıklı FedAvg specialty_2'yi 0,436 AUROC'a düşürürken eşit ağırlıklı FedProx en kötü hastaneyi +25,2 puan artırır) ve yerel bf16'nın gradyanların %30,04'ünde ||g_clip||_2 <= C sınırını ihlal ettiği DP-SGD kırpma denetimi.",
    },
  },
  {
    name: "ecmwf-s2s-quest",
    href: "https://github.com/zuhalsicim/ecmwf-s2s-quest",
    what: {
      en: "Strictly causal 21-winter leave-one-year-out probabilistic subseasonal forecasting model submitted to the ECMWF AI Weather Quest (6/6 positive LOYO RPSS across tas, mslp, and pr for Weeks 3-4 and 5-6) with deterministic quintile-calibration checks.",
      de: "Strikt kausales probabilistisches Subseasonal-Vorhersagemodell mit 21-Winter-Leave-One-Year-Out-Validierung für die ECMWF AI Weather Quest (6/6 positive LOYO-RPSS für tas, mslp und pr in Woche 3-4 und 5-6) samt deterministischen Quintil-Kalibrierungsprüfungen.",
      tr: "ECMWF AI Weather Quest'e gönderilen, 21 kışlık kesin nedensel leave-one-year-out olasılıksal alt-mevsimsel hava tahmin modeli (3-4 ve 5-6. haftalarda tas, mslp ve pr için 6/6 pozitif LOYO RPSS) ve deterministik beşlik kalibrasyon kontrolleri.",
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
    name: "dynamics-release-gate",
    liveUrl: "https://zuhalsicimkaradavut.com/dynamics-release-gate/",
    what: {
      en: "Calibrated three-state capability release gate (SHIP, HOLD, INSUFFICIENT_POWER) for dynamical systems (v1.2.0): playable real-time 3-bus Grid Operator blackout game and RK4 parameter inspector (Ritchie et al., 2023), TipBox early-warning ROC bounds, CausalDynamics context-budget and confounder audits, and a symplectic vs RK4 energy-drift diagnostic.",
      de: "Kalibriertes dreistufiges Release-Gate (SHIP, HOLD, INSUFFICIENT_POWER) für dynamische Systeme (v1.2.0): spielbares 3-Bus-Stromnetz-Blackout-Spiel in Echtzeit und RK4-Parameter-Inspektor nach Ritchie et al. (2023), TipBox-Frühwarn-ROC-Grenzen, CausalDynamics-Kontextbudget- und Confounder-Audits sowie eine Symplektisch-gegen-RK4-Energiedrift-Diagnose.",
      tr: "Dinamik sistemler için kalibre edilmiş üç durumlu yetenek kapısı (SHIP, HOLD, INSUFFICIENT_POWER, v1.2.0): tarayıcıda gerçek zamanlı oynanabilir 3 baralı şebeke kesinti oyunu ve RK4 parametre inceleyicisi (Ritchie et al., 2023), TipBox erken uyarı ROC sınırları, CausalDynamics bağlam-bütçe ve karıştırıcı denetimleri ile simplektik-RK4 enerji sapması tanısı.",
    },
  },
  {
    name: "sciml-precision-audit",
    liveUrl: "https://zuhalsicimkaradavut.com/invaria/#gate=precision.quantization_collapse",
    what: {
      en: "PyTorch numerical invariant auditing, layer-group quantization attribution, and selective fp32 guards (DOI 10.5281/zenodo.24952426; companion 5-domain preprint DOI 10.5281/zenodo.24952062; interactive browser WebAssembly checks in Invaria).",
      de: "PyTorch-Paket für numerische Invarianten-Audits, Layer-Group-Quantisierungs-Attribution und selektive fp32-Guards (DOI 10.5281/zenodo.24952426; begleitendes 5-Domain-Preprint DOI 10.5281/zenodo.24952062; interaktive WebAssembly-Prüfungen im Browser in Invaria).",
      tr: "PyTorch için nümerik değişmez denetimi, katman grubu bazlı quantization etki analizi ve seçici fp32 korumaları (DOI 10.5281/zenodo.24952426; eşlik eden 5 alanlı preprint DOI 10.5281/zenodo.24952062; Invaria üzerinde tarayıcı içi etkileşimli WebAssembly kontrolleri).",
    },
  },
  {
    name: "sql-rewrite-scorecard",
    liveUrl: "https://zuhalsicimkaradavut.com/sql-null/",
    what: {
      en: "I maintain a Python and Lean 4 tool for checking SQL rewrites under three-valued logic. Comparing results across engines exposed wrong rows in Polars, Apache DataFusion and sqlglot. DOI 10.5281/zenodo.24952532.",
      de: "Ich betreue ein Werkzeug in Python und Lean 4, das SQL-Umformungen mit dreiwertiger Logik prüft. Beim Vergleich der Ergebnisse fielen falsche Zeilen in Polars, Apache DataFusion und sqlglot auf. DOI 10.5281/zenodo.24952532.",
      tr: "Üç değerli mantıkla SQL dönüşümlerini denetleyen Python ve Lean 4 aracının bakımını yapıyorum. Sonuçları karşılaştırırken Polars, Apache DataFusion ve sqlglot'ta yanlış satırlar buldum. DOI 10.5281/zenodo.24952532.",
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
    name: "Text-2-SQL",
    what: {
      en: "My bachelor thesis: open 7B to 15B models on 1,163 clinical database questions (MIMIC-IV). As reported: best Execution F1 33.14 % for Arctic 7B at f16. OmniSQL 14B at Q8_0 scored below OmniSQL 7B at f16, and one 4-bit setting rerun three times moved by more than the reported 1.33-point 4-bit gap.",
      de: "Meine Bachelorarbeit: offene Modelle mit 7B bis 15B Parametern auf 1.163 Fragen an eine klinische Datenbank (MIMIC-IV). Laut Arbeit: beste Execution F1 33,14 % für Arctic 7B bei f16. OmniSQL 14B bei Q8_0 schnitt schlechter ab als OmniSQL 7B bei f16, und eine dreimal wiederholte 4-Bit-Einstellung schwankte stärker als die berichtete Lücke von 1,33 Punkten.",
      tr: "Lisans tezim: 1.163 klinik veritabanı sorusunda (MIMIC-IV) 7B ile 15B arası açık modeller. Raporda belirtildiği gibi: f16'da Arctic 7B için en yüksek Execution F1 %33,14. Q8_0'da OmniSQL 14B, f16'daki OmniSQL 7B'nin gerisinde kaldı ve üç kez tekrarlanan bir 4-bit ayarı raporlanan 1,33 puanlık 4-bit farkından daha fazla oynadı.",
    },
  },
  {
    name: "lyapunov-lean4-certificate",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-cps",
    what: {
      en: "Exact rational Sum-of-Squares Lyapunov synthesis, slow-manifold falsification, and constructive Lean 4.36.0 proof generation for nonlinear and switched cyber-physical systems.",
      de: "Exakte rationale Sum-of-Squares-Lyapunov-Synthese, Slow-Manifold-Falsifikation und konstruktive Lean-4.36.0-Beweiserzeugung für nichtlineare und geschaltete cyber-physische Systeme.",
      tr: "Doğrusal olmayan ve anahtarlamalı siber-fiziksel sistemler için kesin rasyonel Sum-of-Squares Lyapunov sentezi, yavaş manifold yanlışlama ve yapıcı Lean 4.36.0 ispat üretimi.",
    },
  },
  {
    name: "compositional-grid-synth",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-automata",
    what: {
      en: "Compositional 2D-grid program synthesis in Python with Lean 4 completeness-proved algebraic and observational search pruning.",
      de: "Kompositionelle 2D-Gitter-Programmsynthese in Python mit in Lean 4 bewiesenem algebraischem und beobachtungsbasiertem Such-Pruning.",
      tr: "Lean 4 ile tamlığı kanıtlanmış cebirsel ve gözlemsel arama budaması kullanan Python tabanlı bileşimsel 2B ızgara program sentezi.",
    },
  },
  {
    name: "delegated-mcp-ifc-lean4",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-ifc",
    what: {
      en: "Lean 4 and Python multi-agent MCP information-flow and capability-attenuation gateway with machine-checked non-exfiltration and mutant-rejection proofs.",
      de: "Lean-4- und Python-Gateway für Informationsfluss- und Fähigkeitsbegrenzung in Multi-Agenten-MCP-Systemen mit maschinengeprüften Nicht-Exfiltrations- und Mutanten-Ablehnungsbeweisen.",
      tr: "Makine doğrulamalı sızıntı engelleme ve mutant reddi ispatlarına sahip Lean 4 ve Python tabanlı çok ajanlı MCP bilgi akışı ve yetki kısıtlama geçidi.",
    },
  },
  {
    name: "fusion-transport-tesseract",
    href: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/physics_sim",
    what: {
      en: "Conservative 1D spherical flux-limited electron thermal transport in float64 JAX with a Tesseract-compatible differentiable API and inverse pulse-shaping audit.",
      de: "Konservativer 1D-sphärischer flussbegrenzter Elektronen-Wärmetransport in float64-JAX mit Tesseract-kompatibler differenzierbarer API und inversem Pulsformungs-Audit.",
      tr: "Tesseract uyumlu türevlenebilir API ve ters darbe şekillendirme denetimiyle float64 JAX içinde korunumlu 1B küresel akı sınırlı elektron ısı taşınımı.",
    },
  },
  {
    name: "multifidelity-fno-cfd",
    href: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/physics_sim",
    what: {
      en: "Fixed-budget multi-fidelity CFD corpus design and Laplace-regularized Fourier Neural Operator conservation gating for 2D Kolmogorov shear flows.",
      de: "Multi-Fidelity-CFD-Korpusentwurf unter festem Budget und Laplace-regularisiertes Erhaltungs-Gating für Fourier Neural Operators bei 2D-Kolmogorov-Scherströmungen.",
      tr: "2B Kolmogorov kayma akışları için sabit bütçeli çok sadakatli CFD veri tasarımı ve Laplace düzenlileştirmeli Fourier Neural Operator korunum kapısı.",
    },
  },
  {
    name: "cad-peg-residual-rl",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-cps",
    what: {
      en: "Parameterized CAD-to-simulation tight-clearance peg insertion with Code-as-Policy trajectories, PyTorch residual RL, and a Lean 4 verified Whitney contact-jamming safety shield.",
      de: "Parametrisierte CAD-zu-Simulation-Passung mit Code-as-Policy-Trajektorien, PyTorch-Residual-RL und einem in Lean 4 verifizierten Whitney-Kontaktsicherheitsschild.",
      tr: "Code-as-Policy yörüngeleri, PyTorch artık RL ve Lean 4 doğrulanmış Whitney temas sıkışma güvenlik kalkanı ile parametrik CAD'den simülasyona hassas geçme.",
    },
  },
  {
    name: "prob-consistency-guard",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-prob",
    what: {
      en: "Constructive Lean 4 proof kernel paired with a zero-unsafe 128-bit exact rational Rust propagator to verify modular probabilistic consistency and interval-uncertainty bounds without floating-point rounding drift.",
      de: "Konstruktiver Lean-4-Beweiskern kombiniert mit einem unsafe-freien 128-Bit-Rational-Propagator in Rust, der modulare probabilistische Konsistenz und Intervall-Unsicherheitsschranken ohne Gleitkomma-Rundungsdrift prüft.",
      tr: "Kayan nokta yuvarlama sapması olmadan modüler olasılıksal tutarlılığı ve aralık belirsizliği sınırlarını doğrulamak için yapıcı bir Lean 4 ispat çekirdeğini unsafe içermeyen 128-bit kesin rasyonel Rust motoruyla birleştirir.",
    },
  },
  {
    name: "libcrux-lean4-verify",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-crypto",
    what: {
      en: "75 constructive Lean 4.36.0 theorems (zero sorry, zero Classical.choice) verifying libcrux-ml-kem modular arithmetic bounds and libcrux-secrets primitives alongside a zero-unsafe exhaustive Rust oracle.",
      de: "75 konstruktive Lean-4.36.0-Theoreme (null sorry, null Classical.choice) zur Verifikation modularer Arithmetikgrenzen in libcrux-ml-kem und von libcrux-secrets-Primitiven samt unsafe-freiem erschöpfendem Rust-Orakel.",
      tr: "Unsafe içermeyen kapsamlı bir Rust kâhiniyle birlikte libcrux-ml-kem modüler aritmetik sınırlarını ve libcrux-secrets ilkellerini doğrulayan 75 yapıcı Lean 4.36.0 teoremi (sıfır sorry, sıfır Classical.choice).",
    },
  },
  {
    name: "gpu-suballoc-lean4",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-gpu-alloc",
    what: {
      en: "57 constructive Lean 4.36.0 theorems and 16,000 zero-unsafe Rust stress operations verifying GPU sub-allocator alignment, Vulkan bufferImageGranularity separation, VRAM non-overlap, and free-list coalescing.",
      de: "57 konstruktive Lean-4.36.0-Theoreme und 16.000 unsafe-freie Rust-Stressoperationen zur Verifikation von GPU-Suballokator-Alignment, Vulkan-bufferImageGranularity-Trennung, VRAM-Überlappungsfreiheit und Free-List-Coalescing.",
      tr: "GPU alt ayırıcı hizalamasını, Vulkan bufferImageGranularity ayrımını, VRAM çakışmazlığını ve serbest liste birleştirmesini doğrulayan 57 yapıcı Lean 4.36.0 teoremi ve 16.000 unsafe içermeyen Rust stres işlemi.",
    },
  },
  {
    name: "l4virtio-ring-lean4",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-virtio",
    what: {
      en: "32 constructive Lean 4.36.0 theorems and 6,000 adversarial zero-unsafe Rust trials verifying L4Re l4virtio split-virtqueue ring math, DMA containment, TOCTOU snapshotting, and cross-port non-interference.",
      de: "32 konstruktive Lean-4.36.0-Theoreme und 6.000 adversarielle unsafe-freie Rust-Läufe zur Verifikation der L4Re-l4virtio-Split-Virtqueue-Ringarithmetik, DMA-Eingrenzung, TOCTOU-Snapshots und Port-Nichtinterferenz.",
      tr: "L4Re l4virtio split-virtqueue halka matematiğini, DMA sınırlandırmasını, TOCTOU anlık görüntülemeyi ve portlar arası etkileşimsizliği doğrulayan 32 yapıcı Lean 4.36.0 teoremi ve 6.000 çekişmeli güvenli Rust denemesi.",
    },
  },
  {
    name: "beamng-jbeam-stability-verifier",
    href: "https://github.com/zuhalsicim/physdeck",
    what: {
      en: "24 explicit 2000 Hz Verlet, Gershgorin, and 3D modal JBeam structural stability and sim-racing force-feedback telemetry verification checks.",
      de: "24 explizite 2000-Hz-Verlet-, Gershgorin- und 3D-Modal-Prüfungen für JBeam-Strukturstabilität und Sim-Racing-Force-Feedback-Telemetrie.",
      tr: "JBeam yapısal kararlılığı ve sim-racing force-feedback telemetrisi için 24 açık 2000 Hz Verlet, Gershgorin ve 3B modal doğrulama kontrolü.",
    },
  },
  {
    name: "monty-diff-fuzz",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "Deterministic differential fuzzer and delta minimizer comparing pydantic-monty against CPython across 2,000 seeds, surfacing 5 semantic divergences.",
      de: "Deterministischer Differential-Fuzzer und Delta-Minimierer, der pydantic-monty über 2.000 Seeds gegen CPython vergleicht und 5 semantische Abweichungen aufdeckt.",
      tr: "pydantic-monty ile CPython'ı 2.000 tohum boyunca karşılaştırıp 5 anlamsal ayrışmayı ortaya çıkaran deterministik diferansiyel fuzzer ve delta küçültücü.",
    },
  },
  {
    name: "qec-compiler-verifier",
    href: "https://github.com/zuhalsicim/qec-compiler-verifier",
    liveUrl: "https://proof-api.sicimzuhal.workers.dev",
    what: {
      en: "Zero-crate Rust planar surface-code QEC decoder (640,000 shots, 74 ns/shot at d=3, >=99.945% INT8 FPGA LLR agreement, wasm32 target) paired with PyZX (-55.17% T-count), Z3 exhaustive 2^17 adder proofs (67 ms), and OR-Tools CP-SAT (-42.86% optimal ancillas), plus a live Cloudflare Edge QEC API.",
      de: "Abhängigkeitsfreier Rust-Surface-Code-QEC-Decoder (640.000 Shots, 74 ns/Shot bei d=3, >=99,945 % INT8-FPGA-LLR-Treue, wasm32-kompatibel) mit PyZX (-55,17 % T-Count), erschöpfenden Z3-2^17-Beweisen (67 ms), OR-Tools CP-SAT (-42,86 % Ancillas) und Live-Cloudflare-Edge-API.",
      tr: "Bağımlılıksız Rust düzlemsel yüzey kodu QEC çözücüsü (640.000 atış, d=3'te 74 ns/atış, >=%99,945 INT8 FPGA LLR uyumu, wasm32 uyumlu), PyZX (-%55,17 T-sayısı), Z3 kapsamlı 2^17 ispatları (67 ms), OR-Tools CP-SAT (-%42,86 ancilla) ve canlı Cloudflare Edge API.",
    },
  },
  {
    name: "rt-lockfree-telemetry-bench",
    href: "https://github.com/zuhalsicim/rt-lockfree-telemetry-bench",
    what: {
      en: "Pure-Rust cache-padded wait-free SPSC ring (59.78M frames/s, 3.09x vs Mutex, 8.0x lower p99 at 8.8 us), 1M-entity 3D kinematics (3.84 ms/frame), CRC32 WAL crash recovery (0 silent corruptions), and a Go 64-shard striped RWMutex tombstone store (34.23 Mops/s).",
      de: "Reiner Rust-Wait-Free-SPSC-Ringbuffer (59,78M Frames/s, 3,09x vs. Mutex, 8,0x geringere p99 bei 8,8 us), 1M-Entity-3D-Kinematik (3,84 ms/Frame), CRC32-WAL-Crash-Recovery (0 stille Korruptionen) und ein 64-Shard-Go-Tombstone-Store (34,23 Mops/s).",
      tr: "Saf Rust beklemesiz SPSC halkası (59,78M kare/sn, Mutex'e karşı 3,09x hız ve 8,8 us ile 8,0x düşük p99), 1M varlıklı 3D kinematik (3,84 ms/kare), CRC32 WAL kurtarma (0 sessiz bozulma) ve 64 parçalı Go RWMutex deposu (34,23 Mops/sn).",
    },
  },
  {
    name: "rx6950xt-gpu-kernel-suite",
    href: "https://github.com/zuhalsicim/rx6950xt-gpu-kernel-suite",
    what: {
      en: "Custom OpenCL C GPU kernels benchmarked on AMD Radeon RX 6950 XT (gfx1030, 17.16 GB, cl_khr_fp64): 3,074.2 GFLOP/s FP32 and 1,230.0 GFLOP/s FP64 16x16 LDS-tiled GEMM, 12.42B pair-evals/s Velocity-Verlet 3D Lennard-Jones NVE MD, and 26.20x faster (0.517 ms, 259.61 GB/s) fused local online-softmax.",
      de: "Eigene OpenCL-C-GPU-Kernel vermessen auf AMD Radeon RX 6950 XT (gfx1030, 17,16 GB, cl_khr_fp64): 3.074,2 GFLOP/s FP32 und 1.230,0 GFLOP/s FP64 16x16-LDS-GEMM, 12,42 Mrd. Paar-Evals/s Velocity-Verlet-3D-LJ-MD sowie 26,20x schnellerer (0,517 ms, 259,61 GB/s) Online-Softmax.",
      tr: "AMD Radeon RX 6950 XT (gfx1030, 17,16 GB, cl_khr_fp64) üzerinde ölçülen özel OpenCL C GPU çekirdekleri: 3.074,2 GFLOP/s FP32 ve 1.230,0 GFLOP/s FP64 16x16 LDS-GEMM, 12,42 milyar çift/sn Velocity-Verlet 3D LJ MD ve 26,20x hızlı (0,517 ms, 259,61 GB/s) birleşik online-softmax.",
    },
  },
  {
    name: "boltz-invariants-gate",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "5 deterministic Python and NumPy verification gates for Boltz-2 YAML constraints, paired MSA uniqueness, C-alpha L/D and sp3 chirality, template axis normalization, and batch seed reproducibility.",
      de: "5 deterministische Python- und NumPy-Prüfgates für Boltz-2-YAML-Constraints, eindeutige gekoppelte MSAs, C-alpha-L/D- und sp3-Chiralität, Template-Achsennormierung und Batch-Seed-Reproduzierbarkeit.",
      tr: "Boltz-2 YAML kısıtları, eşlenmiş MSA tekilliği, C-alfa L/D ve sp3 kiralitesi, şablon ekseni normalizasyonu ve toplu tohum tekrarlanabilirliği için 5 deterministik Python ve NumPy doğrulama kapısı.",
    },
  },
  {
    name: "thermal-conservation-env",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "Physics-gated scientific RL environment built on Prime Intellect verifiers v1 with a 96-cell Crank-Nicolson finite-volume heat solver that penalizes unverified quantized surrogates.",
      de: "Physikgeprüfte wissenschaftliche RL-Umgebung auf Basis von Prime Intellect verifiers v1 mit einem 96-Zellen-Crank-Nicolson-Wärmesolver, die ungeprüfte quantisierte Surrogate abstraft.",
      tr: "Doğrulanmamış nicemlenmiş vekil modelleri cezalandıran 96 hücreli Crank-Nicolson sonlu hacim ısı çözücüsüyle Prime Intellect verifiers v1 üzerine kurulu fizik kapılı bilimsel RL ortamı.",
    },
  },
  {
    name: "ringtest-eval-audit",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "Cluster-aware, judge-error-propagating statistical evaluation harness for multi-variant biomedical peer-review benchmarks using manuscript cluster bootstrap and Rogan-Gladen calibration.",
      de: "Cluster-bewusstes statistisches Evaluations-Harness mit Richterfehler-Fortpflanzung für mehrvariantige biomedizinische Peer-Review-Benchmarks mittels Manuskript-Cluster-Bootstrap und Rogan-Gladen-Kalibrierung.",
      tr: "Makale küme bootstrap'i ve Rogan-Gladen kalibrasyonu kullanarak çok varyantlı biyomedikal hakem değerlendirme benchmark'ları için küme duyarlı ve hakem hatası yayan istatistiksel değerlendirme aracı.",
    },
  },
  {
    name: "inverse-uq-bench",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "C++20, OpenMP, GoogleTest, and nanobind 2D P1 FEM solver (L2 order 1.999, H1 0.999) and Zernike Levenberg-Marquardt wavefront inverter paired with PyTorch PINN/ONNX parity (2.98e-7), Split Conformal UQ (recovering coarse-to-fine coverage from 8.3% to 96.7%), GP Bayesian Optimization, CF-1.8 xarray/NetCDF4/Zarr/HDF5 archives, and Slurm/MPI scripts.",
      de: "C++20-, OpenMP-, GoogleTest- und nanobind-2D-P1-FEM-Solver (L2-Ordnung 1,999, H1 0,999) samt Zernike-Levenberg-Marquardt-Wellenfrontinversion, PyTorch-PINN/ONNX-Parität (2,98e-7), Split-Conformal-UQ (Abdeckung 8,3 % auf 96,7 %), GP-Bayes-Optimierung, CF-1.8-xarray/NetCDF4/Zarr/HDF5-Archiven und Slurm/MPI-Skripten.",
      tr: "C++20, OpenMP, GoogleTest ve nanobind 2D P1 FEM çözücü (L2 1,999, H1 0,999) ve Zernike Levenberg-Marquardt ters çözücüsü; PyTorch PINN/ONNX paritesi (2,98e-7), Split Conformal UQ (%8,3'ten %96,7'ye), GP Bayes optimizasyonu ve CF-1.8 xarray/NetCDF4/Zarr/HDF5 arşivleri.",
    },
  },
  {
    name: "verified-bio-ledger",
    href: "https://github.com/zuhalsicim/vericore",
    what: {
      en: "Zero-unsafe Rust biological sequence QC and columnar range filter verified by 4 Kani bounded model-checking proofs and 3 Z3 SMT theorems (plus an explicit off-by-one counterexample), served over Protobuf/gRPC with Biopython FASTA QC, PyArrow/Parquet row-group pruning, DuckDB cross-checks, OpenTelemetry spans, and Prometheus metrics.",
      de: "Unsafe-freier Rust-Sequenz-QC- und Bereichsfilter mit 4 Kani-Bounded-Model-Checking-Beweisen und 3 Z3-SMT-Theoremen (samt Gegenbeispiel), angebunden über Protobuf/gRPC mit Biopython-FASTA-QC, PyArrow/Parquet-Pruning, DuckDB-Gegenprüfung, OpenTelemetry-Spans und Prometheus-Metriken.",
      tr: "4 Kani sınırlı model denetimi ispatı ve 3 Z3 SMT teoremiyle doğrulanan güvenli Rust biyolojik dizi kalite kontrolü ve sütun filtresi; Biopython FASTA, PyArrow/Parquet, DuckDB, Protobuf/gRPC, OpenTelemetry ve Prometheus entegrasyonuyla.",
    },
  },
  {
    name: "geo-med-vision",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "Bit-exact DICOM and NIfTI 3D volume verification, SimpleITK rigid registration (Dice 0.402 to 0.990), 3D U-Net anisotropic-spacing failure audit (0.926 vs 0.680 Dice), OpenCV Brown-Conrady calibration (0.34 px), PnP-RANSAC (70/70 inliers), sparse LM bundle adjustment (22.08 to 0.395 px), and SVD Kabsch/ICP point-cloud registration.",
      de: "Bitgenauer DICOM- und NIfTI-3D-Roundtrip, SimpleITK-Registrierung (Dice 0,402 auf 0,990), 3D-U-Net-Audit zu anisotropen Voxeln (0,926 vs. 0,680 Dice), OpenCV-Kalibrierung (0,34 px), PnP-RANSAC (70/70 Inlier), Sparse-LM-Bundle-Adjustment (22,08 auf 0,395 px) und Kabsch/ICP-Punktwolkenregistrierung.",
      tr: "Bit-kesin DICOM/NIfTI 3D hacim doğrulaması, SimpleITK rijit hizalama (Dice 0,402'den 0,990'a), 3D U-Net anizotropik voksel denetimi, OpenCV kalibrasyonu (0,34 px), PnP-RANSAC, seyrek LM bundle adjustment (22,08'den 0,395 px'e) ve Kabsch/ICP.",
    },
  },
  {
    name: "mol-equivariant-pipeline",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "72 RDKit MMFF-converged 3D organic conformers, an E(3)-equivariant GNN verified to 2.98e-7 energy invariance and 2.62e-6 dipole equivariance (8.1x lower rotated error than a raw-coordinate GNN), and an AnnData single-cell perturbation QC ledger (15/15 markers, batch R2 0.983 to 0.0) orchestrated end-to-end in Snakemake.",
      de: "72 RDKit-MMFF-3D-Konformere, ein E(3)-äquivariantes GNN mit 2,98e-7 Energie-Invarianz und 2,62e-6 Dipol-Äquivarianz (8,1x geringerer Rotationsfehler) sowie ein AnnData-Single-Cell-QC-Ledger (15/15 Marker, Batch-R2 0,983 auf 0,0), vollständig orchestriert in Snakemake.",
      tr: "72 RDKit MMFF 3D organik konformeri, 2,98e-7 enerji değişmezliği ve 2,62e-6 dipol eşdeğişirliği doğrulanan E(3)-eşdeğişir GNN (8,1x düşük rotasyon hatası) ve Snakemake ile orkestre edilen AnnData tek hücre QC boru hattı.",
    },
  },
  {
    name: "dist-sciml-lab",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "2-rank PyTorch DDP Burgers PDE surrogate (0.0 rank drift vs 4.86x misconfigured degradation), 4-device JAX SPMD Mesh sharding (0.0 forward and gradient diff), Dask parallel trajectory sweep (1.39e-17 diff), MLflow round-trip tracking, a race-checked Go worker pool, and validated Terraform AWS Batch/S3 infrastructure.",
      de: "2-Rank-PyTorch-DDP-Burgers-PDE-Surrogat (0,0 Rank-Drift vs. 4,86x Verschlechterung bei Fehlkonfiguration), 4-Device-JAX-SPMD-Mesh-Sharding (0,0 Vorwärts- und Gradientendiff), Dask-Sweep (1,39e-17 Diff), MLflow-Tracking, Race-geprüfter Go-Worker-Pool und validiertes Terraform-AWS-Batch/S3-IaC.",
      tr: "2-rank PyTorch DDP Burgers PDE modeli (0,0 rank sapması, hatalı yapılandırmada 4,86x bozulma), 4-cihaz JAX SPMD Mesh sharding (0,0 fark), Dask paralel tarama (1,39e-17 fark), MLflow takibi, Go işçi havuzu ve doğrulanmış Terraform IaC.",
    },
  },
  {
    name: "esm2-precision-audit",
    href: "https://github.com/zuhalsicim/invaria",
    liveUrl: "https://huggingface.co/spaces/ZuhalSicim/esm2-precision-explorer",
    what: {
      en: "Controlled precision audit of Meta ESM-2 (8M to 15B on single-card Blackwell) and 3D ESMFold (DOI 10.5281/zenodo.24952003), isolating a 241-parameter contact_head bottleneck, 171.2x FFN outlier scaling at 15B, and overconfident W8A8 pLDDT inflation.",
      de: "Kontrolliertes Präzisions-Audit von Meta ESM-2 (8M bis 15B auf einer Blackwell-GPU) und 3D-ESMFold (DOI 10.5281/zenodo.24952003): 241-Parameter-contact_head-Engpass, 171,2x-FFN-Ausreißer bei 15B und überkonfidente W8A8-pLDDT-Drift.",
      tr: "Meta ESM-2 (tek Blackwell GPU üzerinde 8M'den 15B'ye) ve 3D ESMFold kontrollü precision denetimi (DOI 10.5281/zenodo.24952003): 241 parametrelik contact_head darboğazı, 15B ölçeğinde 171,2x FFN sivriliği ve yanıltıcı W8A8 pLDDT artışı.",
    },
  },
  {
    name: "sparse-tomography-lab",
    href: "https://github.com/zuhalsicim/physdeck",
    what: {
      en: "Sparse-angle 2D Radon tomography benchmark (v1.1.0, DOI 10.5281/zenodo.24948707) comparing filtered back-projection, SIRT, and Chambolle-Pock total-variation reconstruction under noise with a forward-model sinogram residual gate and thin-SVD null-space audit.",
      de: "Benchmark für spärliche 2D-Radon-Tomographie (v1.1.0, DOI 10.5281/zenodo.24948707): Vergleich von gefilterter Rückprojektion, SIRT und Chambolle-Pock-TV-Rekonstruktion unter Rauschen mit Vorwärtsmodell-Sinogramm-Residuum-Gate und Thin-SVD-Nullraum-Audit.",
      tr: "Seyrek açılı 2D Radon tomografi benchmark'ı (v1.1.0, DOI 10.5281/zenodo.24948707): gürültü altında filtered back-projection, SIRT ve Chambolle-Pock total-variation rekonstrüksiyonunu ileri model sinogram kalıntı kapısı ve thin-SVD sıfır uzayı denetimiyle karşılaştırıyor.",
    },
  },
  {
    name: "lean4-sql-rewrite-guard",
    href: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-sql",
    what: {
      en: "Machine-checked Lean 4 proofs for SQL three-valued logic rewrites paired with a schema-grounded rewrite validator (DOI 10.5281/zenodo.24948711).",
      de: "Maschinengeprüfte Lean-4-Beweise für SQL-Rewrites in dreiwertiger Logik kombiniert mit einem schemageprüften Rewrite-Validator (DOI 10.5281/zenodo.24948711).",
      tr: "SQL üç değerli mantık rewrite'ları için makine tarafından doğrulanmış Lean 4 ispatları ve şemaya dayalı bir rewrite doğrulayıcısı (DOI 10.5281/zenodo.24948711).",
    },
  },
  {
    name: "resumable-eval",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "An LLM benchmark as a Temporal workflow with retries, a fallback model and a budget; it survives a killed worker and a killed server.",
      de: "Ein LLM-Benchmark als Temporal-Workflow mit Retries, Fallback-Modell und Budget; er übersteht einen beendeten Worker und einen beendeten Server.",
      tr: "Retry, yedek model ve bütçe kontrollü bir Temporal workflow olarak LLM benchmark'ı; sonlandırılan bir worker'a ve çöken bir sunucuya dayanıyor.",
    },
  },
  {
    name: "masking-roundtrip",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "How much personal data gets past rules plus spaCy, and whether the model hands the placeholders back unchanged.",
      de: "Wie viele personenbezogene Daten an Regeln plus spaCy vorbeikommen und ob das Modell die Platzhalter unverändert zurückgibt.",
      tr: "Kurallar ve spaCy'den ne kadar kişisel verinin sızdığı ve modelin yer tutucuları değiştirmeden geri verip vermediği üzerine ölçüm.",
    },
  },
  {
    name: "retrieval-model-choice",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "e5-small against e5-base on German questions: faster encoding, no proven quality gap.",
      de: "e5-small gegen e5-base auf deutschen Fragen: schnellere Kodierung, kein nachgewiesener Qualitätsunterschied.",
      tr: "Almanca sorularda e5-small ile e5-base karşılaştırması: daha hızlı kodlama, kanıtlanmış bir kalite farkı yok.",
    },
  },
  {
    name: "warp-mixed-precision",
    href: "https://github.com/zuhalsicim/mixed-precision-stencils",
    what: {
      en: "On an offset diffusion problem on an RTX 3050 GPU, float32 KrylovSolve in NVIDIA Warp loses small updates on a 288 K background; fixed-step iterative refinement restores float64 accuracy.",
      de: "Bei einem Diffusionsproblem mit Offset auf einer RTX-3050-GPU verliert float32-KrylovSolve in NVIDIA Warp kleine Updates auf einem 288-K-Hintergrund; iterative Nachbesserung mit fester Schrittzahl stellt die float64-Genauigkeit wieder her.",
      tr: "Bir RTX 3050 GPU üzerinde offset'li difüzyon probleminde NVIDIA Warp içindeki float32 KrylovSolve, 288 K arka planda küçük güncellemeleri kaybediyor; sabit adımlı iterative refinement float64 doğruluğunu geri kazandırıyor.",
    },
  },
  {
    name: "mailbox-env",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "Synthetic company mailboxes with hidden business processes as graded agent tasks: the reference solver earns 1 and eight reward-hacking shortcuts earn 0 across all 60 audited instances.",
      de: "Synthetische Firmenpostfächer mit verborgenen Geschäftsprozessen als bewertete Agenten-Aufgaben: Der Referenz-Solver erzielt 1 und acht Abkürzungen erzielen 0 auf allen 60 geprüften Instanzen.",
      tr: "Gizli iş süreçleri içeren sentetik şirket posta kutularından oluşan puanlı ajan görevleri: denetlenen 60 örneğin tamamında referans solver 1 alırken sekiz reward-hacking kestirmesi 0 alıyor.",
    },
  },
  {
    name: "quantum-vs-classical",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "A quantum classifier and a quantum kernel against tuned classical models on four datasets; the quantum models won on none.",
      de: "Ein Quanten-Klassifikator und ein Quanten-Kernel gegen getunte klassische Modelle auf vier Datensätzen; die Quantenmodelle gewannen auf keinem.",
      tr: "Dört veri setinde bir kuantum sınıflandırıcı ve kuantum çekirdeğinin ayarlanmış klasik modellere karşı testi; kuantum modelleri hiçbirinde kazanmadı.",
    },
  },
  {
    name: "battery-fade-explorer",
    href: "https://github.com/zuhalsicim/invaria",
    what: {
      en: "With half a cell's life known, a recent-trend line misses end of life by 13.5 discharges on average, a whole-history line by 47. Four NASA cells; FastAPI, Angular, ECharts.",
      de: "Wenn die halbe Lebensdauer einer Zelle bekannt ist, verfehlt eine Trendlinie der letzten Entladungen das Lebensende im Mittel um 13,5 Entladungen, eine Linie über die ganze Historie um 47. Vier NASA-Zellen; FastAPI, Angular, ECharts.",
      tr: "Bir pil hücresinin ömrünün yarısı bilindiğinde, son deşarjlara dayalı eğilim çizgisi kullanım ömrü sonunu ortalama 13,5 deşarj, tüm geçmiş çizgisi ise 47 deşarj sapmayla tahmin ediyor. Dört NASA hücresi; FastAPI, Angular, ECharts.",
    },
  },
  {
    name: "ChessMania",
    href: "https://github.com/zuhalsicim/physdeck",
    what: {
      en: "Chess in Godot with four modes (Standard, Fischer, Tamerlane, Total War). A game jam, team of three.",
      de: "Schach in Godot mit vier Modi (Standard, Fischer, Tamerlane, Total War). Ein Game Jam, Team zu dritt.",
      tr: "Godot'da dört modlu satranç (Standard, Fischer, Tamerlane, Total War). Üç kişilik bir game jam projesi.",
    },
  },
  {
    name: "results-api",
    href: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/api",
    what: {
      en: "Read-only API over the public result files, backing the live summary check for sql-under-compression.",
      de: "Nur-Lese-API über die öffentlichen Ergebnisdateien, die den Live-Check für sql-under-compression speist.",
      tr: "Herkese açık sonuç dosyaları üzerinde salt okunur API; sql-under-compression için canlı özet kontrolünü besliyor.",
    },
  },
];

export const EDUCATION: readonly Localized<string>[] = [
  {
    en: "B.Sc. Computer Science, Philipps-Universität Marburg, 2022 to 2025. For my thesis, I evaluated text-to-SQL models by running their queries on MIMIC-IV.",
    de: "B.Sc. Informatik, Philipps-Universität Marburg, 2022 bis 2025. Für meine Abschlussarbeit habe ich die von Sprachmodellen erzeugten SQL-Abfragen auf MIMIC-IV ausgeführt und ausgewertet.",
    tr: "Bilgisayar Bilimleri Lisans (B.Sc.), Philipps-Universität Marburg, 2022 ile 2025. Tezimde modellerin ürettiği SQL sorgularını MIMIC-IV üzerinde çalıştırarak değerlendirdim.",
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
];

export const CONTACT_PRIVACY_NOTE: Localized<string> = {
  en: "Full postal address and telephone number are provided in direct applications.",
  de: "Vollständige Anschrift und Telefonnummer erhalten Sie in der direkten Bewerbung.",
  tr: "Açık adres ve telefon bilgileri doğrudan başvurularda paylaşılır.",
};
