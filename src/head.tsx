// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { UPDATED } from "./components/Layout.tsx";
import { ALGOLIA_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION, SITE_URL } from "./config.ts";
import { ABOUT, ABOUT_DE, ABOUT_TR, ALTERNATE_NAMES, PERSON, PROFILES } from "./data/profile.ts";
import { PROJECTS, doiUrl } from "./data/projects.ts";
import type { Lang } from "./data/types.ts";
import { clipDescription } from "./lib/description.ts";
import { pathOf, type Route } from "./routes.ts";

interface PageMeta {
  readonly title: string;
  readonly description: string;
  readonly lang: Lang;
  readonly index: boolean;
  readonly robots?: string;
  readonly canonicalUrl?: string;
  readonly jsonLd: object;
}

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const EXTRA_SAME_AS = [
  "https://bsky.app/profile/zuhalsicimkaradavut.com",
  "https://mastodon.social/@Zuhal_Karadavut",
  "https://openalex.org/A5165848826",
  "https://scientia-finita.github.io/",
] as const;

const REL_ME_HREFS: readonly string[] = [
  ...PROFILES.filter((profile) => profile.sameAs).map((profile) => profile.href),
  "https://bsky.app/profile/zuhalsicimkaradavut.com",
  "https://mastodon.social/@Zuhal_Karadavut",
];

const OG_LOCALE: Readonly<Record<Lang, string>> = {
  en: "en_GB",
  de: "de_DE",
  tr: "tr_TR",
};

const OG_IMAGE_ALT: Readonly<Record<Lang, string>> = {
  en: `${PERSON.name} (Zuhal Sicim), computer scientist and software engineer, with checkable results`,
  de: `${PERSON.name} (Zuhal Sicim), Informatikerin und Softwareentwicklerin, mit nachprüfbaren Ergebnissen`,
  tr: `${PERSON.name} (Zuhal Sicim), bilgisayar bilimci ve yazılım mühendisi, doğrulanabilir sonuçlarla`,
};

const JOB_TITLE: Readonly<Record<Lang, string>> = {
  en: "Computer Scientist & Software Engineer",
  de: "Informatikerin & Softwareentwicklerin",
  tr: "Bilgisayar Bilimci & Yazılım Mühendisi",
};

const PERSON_ABOUT: Readonly<Record<Lang, string>> = {
  en: ABOUT,
  de: ABOUT_DE,
  tr: ABOUT_TR,
};

function personLd(lang: Lang) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    givenName: "Zuhal",
    familyName: "Karadavut",
    // Birth name, full combined name and all handles, so any exact-match query finds the same person.
    alternateName: ALTERNATE_NAMES,
    jobTitle: JOB_TITLE[lang],
    // The same facts the page shows above the fold, so search engines and AI crawlers read one story.
    description: PERSON_ABOUT[lang],
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}/portrait.jpg`,
      width: 440,
      height: 440,
      caption: PERSON.name,
    },
    url: `${SITE_URL}/`,
    email: PERSON.email,
    worksFor: {
      "@type": "Organization",
      name: "Inosoft AG",
    },
    address: { "@type": "PostalAddress", addressLocality: "Marburg", addressCountry: "DE" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Philipps-Universität Marburg" },
      { "@type": "CollegeOrUniversity", name: "Türkisch-Deutsche Universität" },
    ],
    knowsLanguage: ["de", "en", "tr"],
    knowsAbout: [
      "AI for Science",
      "Scientific Machine Learning",
      "Scientific computing",
      "Numerical simulation",
      "ODE and PDE solvers",
      "Floating-point precision",
      "Inverse problems",
      "Computational imaging",
      "Differentiable optics",
      "Computational biology",
      "Formal verification",
      "Lean 4",
      "Kani Rust model checking",
      "Z3 SMT solver",
      "Security-by-design",
      "PostgreSQL",
      "Row-Level Security",
      "Python",
      "FastAPI",
      "Rust",
      "C++20",
      "PyTorch",
      "JAX",
      "SciPy",
      "NVIDIA Warp",
      "WebGPU",
      "Kubernetes",
    ],
    sameAs: [
      ...PROFILES.filter((profile) => profile.sameAs).map((profile) => profile.href),
      ...EXTRA_SAME_AS,
    ],
  };
}

function websiteLd(lang: Lang) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: PERSON.name,
    alternateName: [
      "Zuhal",
      "Zuhal Sicim",
      "Zuhal Sicim Karadavut",
      "Zuhal Karadavut Sicim",
      "zuhalsicim",
    ],
    inLanguage: lang,
    publisher: { "@id": PERSON_ID },
  };
}

/** The home page declares both the WebSite brand entity and Google's ProfilePage for one person. */
function homeGraphLd(lang: Lang, pageTitle: string) {
  const pageUrl = lang === "en" ? `${SITE_URL}/` : `${SITE_URL}/${lang}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteLd(lang),
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        name: pageTitle,
        inLanguage: lang,
        url: pageUrl,
        dateModified: UPDATED,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: personLd(lang),
      },
    ],
  };
}

function profilePageLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang,
    url: lang === "en" ? `${SITE_URL}/` : `${SITE_URL}/${lang}/`,
    dateModified: UPDATED,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personLd(lang),
  };
}

function metaFor(route: Route): PageMeta {
  switch (route.page) {
    case "home": {
      if (route.lang === "tr") {
        const title = "Zuhal Karadavut (Zuhal Sicim) | Bilimsel Hesaplama ve Formel Doğrulama";
        return {
          title,
          description:
            "Zuhal Karadavut (Zuhal Sicim), Almanya'da bilgisayar bilimci ve yazılım mühendisi: AI for Science, nümerik solverlar, formel doğrulama, SciPy ve PhiFlow.",
          lang: "tr",
          index: true,
          jsonLd: homeGraphLd("tr", title),
        };
      }
      if (route.lang === "en") {
        const title = "Zuhal Karadavut (Zuhal Sicim) | Scientific Computing & Formal Verification";
        return {
          title,
          description:
            "Zuhal Karadavut (Zuhal Sicim), computer scientist and software engineer in Germany: AI for Science, numerical solvers, formal verification, SciPy & PhiFlow.",
          lang: "en",
          index: true,
          jsonLd: homeGraphLd("en", title),
        };
      }
      const title = "Zuhal Karadavut (Zuhal Sicim) | Wissenschaftliches Rechnen & Verifikation";
      return {
        title,
        description:
          "Zuhal Karadavut (Zuhal Sicim), Informatikerin und Softwareentwicklerin in Deutschland: AI for Science, numerische Solver, formale Verifikation, SciPy & Lean 4.",
        lang: "de",
        index: true,
        jsonLd: homeGraphLd("de", title),
      };
    }
    case "skills": {
      const meta = {
        en: {
          title: "Skills & proof atlas | Zuhal Karadavut",
          description:
            "Interactive skills and proof atlas of Zuhal Karadavut: scientific computing, formal verification, database security, and engineering linked to PRs and DOIs.",
        },
        de: {
          title: "Kompetenzen & Nachweise | Zuhal Karadavut",
          description:
            "Interaktiver Kompetenzen- und Nachweis-Atlas von Zuhal Karadavut: numerisches Rechnen, formale Verifikation und Engineering mit Links zu PRs und DOIs.",
        },
        tr: {
          title: "Beceriler ve kanıt atlası | Zuhal Karadavut",
          description:
            "Zuhal Karadavut'un etkileşimli beceri ve kanıt atlası: bilimsel hesaplama, formel doğrulama ve yazılım mühendisliği becerilerinin PR ve DOI bağlantıları.",
        },
      }[route.lang];
      return {
        title: meta.title,
        description: meta.description,
        lang: route.lang,
        index: true,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          inLanguage: route.lang,
          name: meta.title,
          description: meta.description,
          url: `${SITE_URL}${pathOf(route)}`,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@type": "Person", "@id": PERSON_ID, name: PERSON.name, url: `${SITE_URL}/` },
        },
      };
    }
    case "project": {
      const project = PROJECTS[route.slug];
      const finding = project.hook[route.lang];
      const badge = project.badge[route.lang];
      return {
        title: `${clipDescription(finding, 50)} | Zuhal Karadavut`,
        description: clipDescription(`${badge}: ${finding}`),
        lang: route.lang,
        index: true,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          inLanguage: route.lang,
          name: finding,
          description: finding,
          codeRepository: `https://github.com/zuhalsicim/${route.slug}`,
          url: `${SITE_URL}${pathOf(route)}`,
          isPartOf: { "@id": WEBSITE_ID },
          author: { "@type": "Person", "@id": PERSON_ID, name: PERSON.name, url: `${SITE_URL}/` },
          ...(project.doi === undefined ? {} : { identifier: doiUrl(project.doi) }),
        },
      };
    }
    case "note": {
      if (route.slug === "production-postmortems") {
        const meta = {
          en: {
            headline:
              "Two production postmortems: an OpenShift memory leak and an OCR verification boundary",
            title: "Production postmortems: OpenShift OOM & OCR boundary | Zuhal Karadavut",
            description:
              "Two production trade-offs from backend Python work: finding a real pod memory leak on Red Hat OpenShift and adding a deterministic check to scanned-document OCR.",
          },
          de: {
            headline:
              "Zwei Produktions-Postmortems: ein OpenShift-Speicherleck und eine OCR-Prüfgrenze",
            title: "Produktions-Postmortems: OpenShift OOM & OCR-Grenze | Zuhal Karadavut",
            description:
              "Zwei reale Entscheidungen aus der Python-Produktion: Ursachenanalyse eines Pod-Speicherlecks auf Red Hat OpenShift und deterministische Prüfung für gescannte OCR-Tabellen.",
          },
          tr: {
            headline:
              "İki production incelemesi: bir OpenShift bellek sızıntısı ve bir OCR doğrulama sınırı",
            title: "Production incelemeleri: OpenShift OOM ve OCR sınırı | Zuhal Karadavut",
            description:
              "Canlı Python servislerinden iki gerçek mühendislik kararı: Red Hat OpenShift üzerinde pod bellek sızıntısı kök neden analizi ve taranmış belge OCR doğrulama sınırı.",
          },
        }[route.lang];
        return {
          title: meta.title,
          description: meta.description,
          lang: route.lang,
          index: true,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            inLanguage: route.lang,
            headline: meta.headline,
            datePublished: "2026-12-10",
            url: `${SITE_URL}${pathOf(route)}`,
            isPartOf: { "@id": WEBSITE_ID },
            author: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON.name,
              url: `${SITE_URL}/`,
            },
          },
        };
      }
      if (route.slug === "dead-ends-and-rejected-fixes") {
        const meta = {
          en: {
            headline: "Three dead ends and rejected fixes from solver and benchmark audits",
            title: "Three dead ends and rejected fixes | Zuhal Karadavut",
            description:
              "Why I held a PyPSA rolling-horizon PR after two counterexamples, documented hard ceilings in Spider and Temporal benchmarks, and caught an empty-DB rescore bug.",
          },
          de: {
            headline: "Drei Sackgassen und verworfene Fixes aus Solver- und Benchmark-Prüfungen",
            title: "Drei Sackgassen und verworfene Fixes | Zuhal Karadavut",
            description:
              "Warum ich einen PyPSA-Patch nach zwei Gegenbeispielen zurückhielt, Grenzen in Spider- und Temporal-Benchmarks festhielt und eine leere SQLite-Kopie abfing.",
          },
          tr: {
            headline: "Solver ve benchmark denetimlerinden üç çıkmaz yol ve reddedilen düzeltmeler",
            title: "Üç çıkmaz yol ve reddedilen düzeltmeler | Zuhal Karadavut",
            description:
              "İki karşı örnek sonrası PyPSA PR'ını neden beklettiğim, Spider ve Temporal sınırlarını neden açıkça yazdığım ve boş veritabanı hatasını nasıl yakaladığım.",
          },
        }[route.lang];
        return {
          title: meta.title,
          description: meta.description,
          lang: route.lang,
          index: true,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            inLanguage: route.lang,
            headline: meta.headline,
            datePublished: "2026-12-10",
            url: `${SITE_URL}${pathOf(route)}`,
            isPartOf: { "@id": WEBSITE_ID },
            author: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON.name,
              url: `${SITE_URL}/`,
            },
          },
        };
      }
      if (route.slug === "navi21-infinity-cache-roofline") {
        const meta = {
          en: {
            headline:
              "Mapping the 128 MB Infinity Cache cliff, FMA roofline, and LDS bank conflicts on AMD Radeon RX 6950 XT",
            title: "RX 6950 XT Infinity Cache cliff & FMA roofline | Zuhal Karadavut",
            description:
              "Incompressible float4 STREAM sweeps on Navi 21 (gfx1030): 3,022 to 421 GB/s (7.18x) Infinity Cache cliff, 24.16 TFLOP/s FP32 vs 1.59 TFLOP/s FP64 roofline, and 10.79x LDS conflict penalty.",
          },
          de: {
            headline:
              "Vermessung der 128-MB-Infinity-Cache-Kante, FMA-Roofline und LDS-Bankkonflikte auf AMD Radeon RX 6950 XT",
            title: "RX 6950 XT Infinity-Cache-Kante & FMA-Roofline | Zuhal Karadavut",
            description:
              "Messungen auf Navi 21 (gfx1030): 3.022 auf 421 GB/s (7,18x) Infinity-Cache-Abfall, 24,16 TFLOP/s FP32 zu 1,59 TFLOP/s FP64 Roofline und 10,79x LDS-Bankkonflikt-Strafe.",
          },
          tr: {
            headline:
              "AMD Radeon RX 6950 XT üzerinde 128 MB Infinity Cache sınırı, FMA roofline ve LDS banka çakışmalarının haritalanması",
            title: "RX 6950 XT Infinity Cache sınırı ve FMA roofline | Zuhal Karadavut",
            description:
              "Navi 21 (gfx1030) donanım ölçümleri: 3.022'den 421 GB/s'ye (7,18x) Infinity Cache düşüşü, 24,16 TFLOP/s FP32 / 1,59 TFLOP/s FP64 roofline ve 10,79x LDS banka çakışması.",
          },
        }[route.lang];
        return {
          title: meta.title,
          description: meta.description,
          lang: route.lang,
          index: true,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            inLanguage: route.lang,
            headline: meta.headline,
            datePublished: "2026-12-27",
            url: `${SITE_URL}${pathOf(route)}`,
            isPartOf: { "@id": WEBSITE_ID },
            author: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON.name,
              url: `${SITE_URL}/`,
            },
          },
        };
      }
      if (route.slug === "bf16-rank-collapse") {
        const meta = {
          en: {
            headline:
              "When MSE < 1e-5 hides rank collapse and neighbor flips: RX 6950 XT and BF16 precision audit",
            title: "BF16 rank collapse and RX 6950 XT OpenCL precision audit | Zuhal Karadavut",
            description:
              "Hardware-verified measurements on AMD Radeon RX 6950 XT showing BF16 Top-16 Kendall-tau dropping to 0.3536 at 1.13e-5 MSE, 52.32% crystal neighbor flips, and 26.20x faster fused online-softmax.",
          },
          de: {
            headline:
              "Wenn MSE < 1e-5 Rang-Kollaps und Nachbar-Flips verbirgt: RX-6950-XT- und BF16-Präzisionsprüfung",
            title: "BF16-Rang-Kollaps und RX-6950-XT-Präzisionsprüfung | Zuhal Karadavut",
            description:
              "Hardware-geprüfte Messungen auf AMD Radeon RX 6950 XT: BF16-Kendall-Tau 0,3536 trotz 1,13e-5 MSE, 52,32 % Kristall-Nachbar-Flips und 26,20x schnellerer Online-Softmax.",
          },
          tr: {
            headline:
              "MSE < 1e-5 sıralama çöküşünü ve komşu kaymalarını gizlediğinde: RX 6950 XT ve BF16 precision denetimi",
            title: "BF16 sıralama çöküşü ve RX 6950 XT OpenCL denetimi | Zuhal Karadavut",
            description:
              "AMD Radeon RX 6950 XT üzerinde donanım ölçümleri: 1,13e-5 MSE'de BF16 Kendall-tau 0,3536 düşüşü, %52,32 kristal komşu sapması ve 26,20x hızlı birleşik online-softmax.",
          },
        }[route.lang];
        return {
          title: meta.title,
          description: meta.description,
          lang: route.lang,
          index: true,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            inLanguage: route.lang,
            headline: meta.headline,
            datePublished: "2026-12-27",
            url: `${SITE_URL}${pathOf(route)}`,
            isPartOf: { "@id": WEBSITE_ID },
            author: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON.name,
              url: `${SITE_URL}/`,
            },
          },
        };
      }
      if (route.slug === "sql-engine-divergences") {
        const meta = {
          en: {
            headline:
              "One ORDER BY DESC query, three different answers across SQLite, DuckDB, Polars, and DataFusion",
            title: "Five-engine SQL 3VL and IEEE-754 divergence audit | Zuhal Karadavut",
            description:
              "Live MAX(x), ORDER BY DESC LIMIT 4, and COUNT(DISTINCT x) divergences across sqlite3, duckdb, polars, and datafusion paired with 10 Lean-4 3VL rewrite soundness rules.",
          },
          de: {
            headline:
              "Eine ORDER-BY-DESC-Abfrage, drei verschiedene Antworten in SQLite, DuckDB, Polars und DataFusion",
            title: "Fünf-Engine-SQL-3VL- und IEEE-754-Divergenzprüfung | Zuhal Karadavut",
            description:
              "Reale MAX(x)-, ORDER-BY-DESC- und COUNT(DISTINCT x)-Abweichungen in sqlite3, duckdb, polars und datafusion kombiniert mit 10 Lean-4-geprüften 3VL-Rewrite-Regeln.",
          },
          tr: {
            headline:
              "Tek bir ORDER BY DESC sorgusu, SQLite, DuckDB, Polars ve DataFusion genelinde üç farklı sonuç",
            title: "Beş motorlu SQL 3VL ve IEEE-754 sapma denetimi | Zuhal Karadavut",
            description:
              "sqlite3, duckdb, polars ve datafusion genelinde canlı MAX(x), ORDER BY DESC ve COUNT(DISTINCT x) sapmaları ile 10 Lean-4 doğrulamalı 3VL kuralı.",
          },
        }[route.lang];
        return {
          title: meta.title,
          description: meta.description,
          lang: route.lang,
          index: true,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            inLanguage: route.lang,
            headline: meta.headline,
            datePublished: "2026-12-27",
            url: `${SITE_URL}${pathOf(route)}`,
            isPartOf: { "@id": WEBSITE_ID },
            author: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON.name,
              url: `${SITE_URL}/`,
            },
          },
        };
      }
      if (route.slug === "ghg-precision-audit") {
        const meta = {
          en: {
            headline:
              "Atmospheric greenhouse gas and pressure precision audit: where float32 and CF int16 packing erase background drift",
            title: "Atmospheric GHG float32 & int16 precision audit | Zuhal Karadavut",
            description:
              "One-year hourly accumulation audit of column CO2 (420 ppm), CH4 (1,920 ppb), and surface pressure (101,325 Pa) showing where float32 and int16 drop updates.",
          },
          de: {
            headline:
              "Präzisionsprüfung für atmosphärische Treibhausgase und Luftdruck: wo float32 und CF-int16-Packing Hintergrunddrift auslöschen",
            title: "Treibhausgas-Präzisionsprüfung: float32 & int16 | Zuhal Karadavut",
            description:
              "Einjährige stündliche Akkumulationsprüfung für Säulen-CO2, CH4 und Bodendruck: wie float32 Updates verwirft und CF-int16-Packing Hintergrundtrends löscht.",
          },
          tr: {
            headline:
              "Atmosferik sera gazı ve basınç precision denetimi: float32 ve CF int16 paketlemesinin arka plan kaymasını sildiği yerler",
            title: "Atmosferik sera gazı float32 ve int16 denetimi | Zuhal Karadavut",
            description:
              "Sütun CO2, CH4 ve yüzey basıncının bir yıllık saatlik birikim denetimi: float32 ve günlük CF int16 paketlemesinin arka plan trendlerini nasıl sildiği.",
          },
        }[route.lang];
        return {
          title: meta.title,
          description: meta.description,
          lang: route.lang,
          index: true,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            inLanguage: route.lang,
            headline: meta.headline,
            datePublished: "2026-12-07",
            url: `${SITE_URL}${pathOf(route)}`,
            isPartOf: { "@id": WEBSITE_ID },
            author: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON.name,
              url: `${SITE_URL}/`,
            },
          },
        };
      }
      if (route.slug === "silent-numerical-bugs") {
        const meta = {
          en: {
            headline: "Six bugs where the code returned a plausible number",
            description:
              "Six concrete numerical and invariant failures across PhiFlow, Diffrax, winnow, mistral-common, a diffusion stencil, and a thermal surrogate.",
          },
          de: {
            headline: "Sechs Fehler, bei denen der Code eine plausible Zahl zurückgab",
            description:
              "Sechs konkrete numerische Fehler und Invariantenverletzungen in PhiFlow, Diffrax, winnow, mistral-common, einem Diffusions-Stencil und einem Surrogat.",
          },
          tr: {
            headline: "Kodun makul görünen bir sayı döndürdüğü altı hata",
            description:
              "PhiFlow, Diffrax, winnow, mistral-common, bir difüzyon stencil'i ve bir termal surrogate üzerinde kodun bozuk çıktı verdiği altı somut nümerik hata.",
          },
        }[route.lang];
        return {
          title: `${clipDescription(meta.headline, 50)} | Zuhal Karadavut`,
          description: meta.description,
          lang: route.lang,
          index: true,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            inLanguage: route.lang,
            headline: meta.headline,
            datePublished: "2026-12-07",
            url: `${SITE_URL}${pathOf(route)}`,
            isPartOf: { "@id": WEBSITE_ID },
            author: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: PERSON.name,
              url: `${SITE_URL}/`,
            },
          },
        };
      }
      const meta = {
        en: {
          headline: "Testing for reward hacking on a coarse fluid grid (and finding none)",
          description:
            "Pre-registered RL experiment testing whether policy gradient on a 12-cell lattice Boltzmann grid exploits discretization artifacts on a 48-cell grid.",
        },
        de: {
          headline: "Test auf Reward Hacking auf einem groben Strömungsgitter (ohne Befund)",
          description:
            "Vorab festgelegtes RL-Experiment zur Frage, ob Policy Gradient auf einem 12-Zellen-Lattice-Boltzmann-Gitter Diskretisierungsartefakte ausnutzt.",
        },
        tr: {
          headline: "Kaba bir akışkan ızgarasında reward hacking testi (ve bulunmaması)",
          description:
            "12 hücrelik bir lattice Boltzmann ızgarasında eğitilen policy gradient politikasının 48 hücrelik referans ızgarada kusurları sömürüp sömürmediği.",
        },
      }[route.lang];
      return {
        title: `${clipDescription(meta.headline, 50)} | Zuhal Karadavut`,
        description: meta.description,
        lang: route.lang,
        index: true,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          inLanguage: route.lang,
          headline: meta.headline,
          datePublished: "2026-12-07",
          url: `${SITE_URL}${pathOf(route)}`,
          isPartOf: { "@id": WEBSITE_ID },
          author: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: PERSON.name,
            url: `${SITE_URL}/`,
          },
        },
      };
    }
    case "alias":
      return {
        title: `Zuhal Karadavut (@${route.slug}) | Scientific Computing Portfolio`,
        description: clipDescription(
          `Profile of Zuhal Karadavut (née Sicim, @${route.slug}): computer scientist and software engineer in Germany with fixes merged into SciPy, Qiskit, Slint, PhiFlow, raytrax, and vmecpp.`,
        ),
        lang: "en",
        index: true,
        robots: "noindex, follow",
        canonicalUrl: `${SITE_URL}/`,
        jsonLd: profilePageLd("en"),
      };
    case "notFound":
      return {
        title: "Page not found | Zuhal Karadavut",
        description:
          "This page does not exist. The home page lists every result with its proof, in English, German and Turkish.",
        lang: "en",
        index: false,
        jsonLd: { "@context": "https://schema.org", "@type": "WebPage", name: "Page not found" },
      };
  }
}

/** JSON inside <script> must not contain "</script>"; escaping "<" rules that out. */
function scriptSafeJson(value: object): string {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

export function Head({ route }: { route: Route }) {
  const meta = metaFor(route);
  const url = `${SITE_URL}${pathOf(route)}`;
  const canonical = meta.canonicalUrl ?? url;
  const isHome = route.page === "home";
  const isSkills = route.page === "skills";
  const isProject = route.page === "project";
  const isNote = route.page === "note";
  const alternateLocales: readonly string[] =
    isHome || isSkills || isProject || isNote
      ? (["en", "de", "tr"] as const)
          .filter((code) => code !== meta.lang)
          .map((code) => OG_LOCALE[code])
      : [];
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="author" content={PERSON.name} />
      {!meta.index ? (
        <meta name="robots" content="noindex" />
      ) : (
        <meta
          name="robots"
          content={meta.robots ?? "index, follow, max-image-preview:large, max-snippet:-1"}
        />
      )}
      {meta.index && <link rel="canonical" href={canonical} />}
      {isHome && REL_ME_HREFS.map((href) => <link key={href} rel="me" href={href} />)}
      {isHome && <link rel="alternate" hrefLang="en" href={`${SITE_URL}/`} />}
      {isHome && <link rel="alternate" hrefLang="de" href={`${SITE_URL}/de/`} />}
      {isHome && <link rel="alternate" hrefLang="tr" href={`${SITE_URL}/tr/`} />}
      {isHome && <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/`} />}
      {isSkills && (
        <>
          <link rel="alternate" hrefLang="en" href={`${SITE_URL}/skills/`} />
          <link rel="alternate" hrefLang="de" href={`${SITE_URL}/de/skills/`} />
          <link rel="alternate" hrefLang="tr" href={`${SITE_URL}/tr/skills/`} />
          <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/skills/`} />
        </>
      )}
      {isProject && (
        <>
          <link rel="alternate" hrefLang="en" href={`${SITE_URL}/projects/${route.slug}/`} />
          <link rel="alternate" hrefLang="de" href={`${SITE_URL}/de/projects/${route.slug}/`} />
          <link rel="alternate" hrefLang="tr" href={`${SITE_URL}/tr/projects/${route.slug}/`} />
          <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/projects/${route.slug}/`} />
        </>
      )}
      {isNote && (
        <>
          <link rel="alternate" hrefLang="en" href={`${SITE_URL}/notes/${route.slug}/`} />
          <link rel="alternate" hrefLang="de" href={`${SITE_URL}/de/notes/${route.slug}/`} />
          <link rel="alternate" hrefLang="tr" href={`${SITE_URL}/tr/notes/${route.slug}/`} />
          <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/notes/${route.slug}/`} />
        </>
      )}
      <link
        rel="alternate"
        type="text/plain"
        href={`${SITE_URL}/llms.txt`}
        title="LLM-readable summary"
      />
      {isHome && <meta name="google-site-verification" content={GOOGLE_SITE_VERIFICATION} />}
      {isHome && <meta name="algolia-site-verification" content={ALGOLIA_SITE_VERIFICATION} />}
      {/* The hero poster is the largest element on the home page; CSS alone would find it late.
          Masks load in CORS mode, so the preload must be CORS too or the file downloads twice. */}
      {isHome && (
        <link
          rel="preload"
          href="/hero-poster.png"
          as="image"
          fetchPriority="high"
          crossOrigin="anonymous"
        />
      )}
      {isProject && (
        <link rel="preload" href={`/thumbs/${route.slug}.webp`} as="image" fetchPriority="high" />
      )}
      <meta property="og:type" content={isHome || route.page === "alias" ? "profile" : "website"} />
      {(isHome || route.page === "alias") && (
        <>
          <meta property="profile:first_name" content="Zuhal" />
          <meta property="profile:last_name" content="Karadavut" />
          <meta property="profile:username" content="zuhalsicim" />
        </>
      )}
      <meta property="og:site_name" content={PERSON.name} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE_URL}/og.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={OG_IMAGE_ALT[meta.lang]} />
      <meta property="og:locale" content={OG_LOCALE[meta.lang]} />
      {alternateLocales.map((locale) => (
        <meta key={locale} property="og:locale:alternate" content={locale} />
      ))}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@zuhalsicim" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: scriptSafeJson(meta.jsonLd) }}
      />
    </>
  );
}
