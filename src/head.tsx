// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { ALGOLIA_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION, SITE_URL } from "./config.ts";
import { ABOUT, ABOUT_DE, ABOUT_TR, ALTERNATE_NAMES, PERSON, PROFILES } from "./data/profile.ts";
import { PROJECT_DESCRIPTIONS, PROJECT_TITLES } from "./data/project-search.ts";
import { PROJECTS, doiUrl } from "./data/projects.ts";
import type { Lang } from "./data/types.ts";
import { clipDescription } from "./lib/description.ts";
import { alternatesFor, pathOf, type Route } from "./routes.ts";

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
  en: `${PERSON.name} in Marburg, Germany. Scientific software and formal verification. Python, SciPy, PhiFlow and Z3.`,
  de: `${PERSON.name} in Marburg. Wissenschaftliche Software und formale Verifikation. Python, SciPy, PhiFlow und Z3.`,
  tr: `${PERSON.name}, Marburg, Almanya. Bilimsel yazılım ve biçimsel doğrulama. Python, SciPy, PhiFlow ve Z3.`,
};

const JOB_TITLE: Readonly<Record<Lang, string>> = {
  en: "Software Developer",
  de: "Softwareentwicklerin",
  tr: "Yazılım Mühendisi",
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
    // The job title describes the current role. Interests are separate from employment.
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
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Bachelor of Science in Computer Science",
      recognizedBy: { "@type": "CollegeOrUniversity", name: "Philipps-Universität Marburg" },
    },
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
    inLanguage: [lang, ...(["en", "de", "tr"] as const).filter((code) => code !== lang)],
    publisher: { "@id": PERSON_ID },
  };
}

/** The home page declares both the WebSite brand entity and Google's ProfilePage for one person. */
function homeGraphLd(lang: Lang, pageTitle: string, profileModified?: string) {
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
        dateModified: profileModified,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: personLd(lang),
      },
    ],
  };
}

function profilePageLd(lang: Lang, profileModified?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang,
    url: lang === "en" ? `${SITE_URL}/` : `${SITE_URL}/${lang}/`,
    dateModified: profileModified,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personLd(lang),
  };
}

function metaFor(route: Route, profileModified?: string): PageMeta {
  switch (route.page) {
    case "home":
    case "teams":
    case "cv": {
      const { lang, page } = route;
      const title = {
        home: {
          en: "Zuhal Karadavut | Scientific software and verification",
          de: "Zuhal Karadavut | Wissenschaftliche Software und Verifikation",
          tr: "Zuhal Karadavut | Bilimsel yazılım ve doğrulama",
        },
        teams: {
          en: "Research engineering and simulation | Zuhal Karadavut",
          de: "Research Engineering und Simulation | Zuhal Karadavut",
          tr: "Araştırma mühendisliği ve simülasyon | Zuhal Karadavut",
        },
        cv: {
          en: "Zuhal Karadavut | Software engineer CV | Python and SciPy",
          de: "Zuhal Karadavut | Lebenslauf | Softwareentwicklerin",
          tr: "Zuhal Karadavut | Özgeçmiş | Yazılım mühendisi",
        },
      }[page][lang];
      const description = {
        home: {
          en: "Zuhal Karadavut (Zuhal Sicim) is a software engineer in Germany. Explore her Python work, numerical fixes in SciPy and PhiFlow, and formal verification in Lean.",
          de: "Zuhal Karadavut (Zuhal Sicim) ist Softwareentwicklerin in Marburg. Python im Produktivbetrieb, Numerik in SciPy und PhiFlow und formale Verifikation mit Lean.",
          tr: "Almanya'da yazılım mühendisi Zuhal Karadavut (Zuhal Sicim). Python servisleri, SciPy ve PhiFlow katkıları, sayısal simülasyon ve Lean ile biçimsel doğrulama.",
        },
        teams: {
          en: "Hiring for scientific computing or verification? See how Zuhal Karadavut tests fluid solvers, scientific ML models and SQL queries. Based in Germany.",
          de: "Zuhal Karadavut zeigt, wie sie Strömungssimulationen, ML-Modelle und SQL-Abfragen prüft. Arbeitsproben, Kontakt und Verfügbarkeit für Teams in der Forschung.",
          tr: "Zuhal Karadavut'un akış simülasyonları, bilimsel makine öğrenmesi ve SQL doğrulama çalışmalarını inceleyin. Almanya'dan uzaktan çalışma ve iletişim bilgileri.",
        },
        cv: {
          en: "CV of Zuhal Karadavut, software engineer in Marburg, Germany. Python, FastAPI, PostgreSQL, scientific computing, open source and a B.Sc. in Computer Science.",
          de: "Lebenslauf von Zuhal Karadavut aus Marburg. Berufserfahrung mit Python, FastAPI und PostgreSQL, Open Source, wissenschaftliches Rechnen und B.Sc. Informatik.",
          tr: "Zuhal Karadavut'un özgeçmişi. Marburg'da Python, FastAPI ve PostgreSQL deneyimi, bilimsel hesaplama, açık kaynak katkıları ve bilgisayar bilimleri eğitimi.",
        },
      }[page][lang];
      if (page === "home")
        return {
          title,
          description,
          lang,
          index: true,
          jsonLd: homeGraphLd(lang, title, profileModified),
        };
      const url = `${SITE_URL}${pathOf(route)}`;
      return {
        title,
        description,
        lang,
        index: true,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: title,
          description,
          inLanguage: lang,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@type": "Person", "@id": PERSON_ID, name: PERSON.name, url: `${SITE_URL}/` },
          author: { "@id": PERSON_ID },
        },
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
      const name = PROJECT_TITLES[route.slug][route.lang];
      const description = PROJECT_DESCRIPTIONS[route.slug]?.[route.lang] ?? finding;
      return {
        title: `${name} | Zuhal Karadavut`,
        description,
        lang: route.lang,
        index: true,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          inLanguage: route.lang,
          name,
          description,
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
              "How I traced a memory leak in an OpenShift pod and checked data extracted from scanned tables against the original documents.",
          },
          de: {
            headline:
              "Zwei Produktions-Postmortems: ein OpenShift-Speicherleck und eine OCR-Prüfgrenze",
            title: "Produktions-Postmortems: OpenShift OOM & OCR-Grenze | Zuhal Karadavut",
            description:
              "Wie ich ein Speicherleck in einem OpenShift-Pod gefunden und die OCR-Ergebnisse gescannter Tabellen mit den Originalen abgeglichen habe.",
          },
          tr: {
            headline:
              "İki production incelemesi: bir OpenShift bellek sızıntısı ve bir OCR doğrulama sınırı",
            title: "Production incelemeleri: OpenShift OOM ve OCR sınırı | Zuhal Karadavut",
            description:
              "Bir OpenShift podundaki bellek sızıntısının nedenini nasıl buldum ve OCR ile okunan tabloları kaynak belgelerle nasıl karşılaştırdım?",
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
            headline: "How the working set changes GPU bandwidth on a Radeon RX 6950 XT",
            title: "RX 6950 XT Infinity Cache cliff & FMA roofline | Zuhal Karadavut",
            description:
              "I measured how working set size affects memory bandwidth on an AMD RX 6950 XT and compared FP32 and FP64 performance with a roofline model.",
          },
          de: {
            headline: "Wie die Datenmenge die Bandbreite einer Radeon RX 6950 XT verändert",
            title: "RX 6950 XT Infinity-Cache-Kante & FMA-Roofline | Zuhal Karadavut",
            description:
              "Wie beeinflusst die Datenmenge die Bandbreite der RX 6950 XT? Messungen zum Infinity Cache und ein Roofline-Vergleich von FP32 und FP64.",
          },
          tr: {
            headline: "Veri boyutu Radeon RX 6950 XT’nin bant genişliğini nasıl değiştiriyor?",
            title: "RX 6950 XT Infinity Cache sınırı ve FMA roofline | Zuhal Karadavut",
            description:
              "Veri boyutunun RX 6950 XT bellek bant genişliğini nasıl etkilediğini ölçtüm. FP32 ve FP64 performansını roofline modeliyle karşılaştırdım.",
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
              "How BF16 changed rankings and crystal neighbors despite a small average error",
            title: "BF16 rank collapse and RX 6950 XT OpenCL precision audit | Zuhal Karadavut",
            description:
              "Small mean squared errors can hide changes in rankings and nearest neighbors. I tested BF16 precision on an AMD Radeon RX 6950 XT using OpenCL.",
          },
          de: {
            headline:
              "Wie BF16 trotz kleiner mittlerer Fehler Rangfolgen und Kristallnachbarn verändert",
            title: "BF16-Rang-Kollaps und RX-6950-XT-Präzisionsprüfung | Zuhal Karadavut",
            description:
              "Kleine mittlere Fehler können die Rangfolge und nächste Nachbarn verändern. Ich habe BF16 auf einer AMD Radeon RX 6950 XT mit OpenCL geprüft.",
          },
          tr: {
            headline:
              "Küçük ortalama hataya rağmen BF16 sıralamayı ve kristal komşuluklarını nasıl değiştirdi?",
            title: "BF16 sıralama çöküşü ve RX 6950 XT OpenCL denetimi | Zuhal Karadavut",
            description:
              "Ortalama hata küçükken sıralama ve en yakın komşular değişebilir. AMD Radeon RX 6950 XT üzerinde OpenCL ile BF16 hassasiyetini sınadım.",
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
            title: "How four SQL engines sort NaN and NULL | Zuhal Karadavut",
            description:
              "I compared how SQL engines handle floating-point edge cases in sorting and aggregation, then checked rewrite rules for three-valued logic in Lean 4.",
          },
          de: {
            headline:
              "Eine ORDER-BY-DESC-Abfrage, drei verschiedene Antworten in SQLite, DuckDB, Polars und DataFusion",
            title: "Wie vier SQL-Engines NaN und NULL sortieren | Zuhal Karadavut",
            description:
              "Wie behandeln SQL-Engines Grenzfälle bei Sortierung und Aggregation? Dazu prüfe ich Regeln für dreiwertige Logik mit Lean 4.",
          },
          tr: {
            headline:
              "Tek bir ORDER BY DESC sorgusu, SQLite, DuckDB, Polars ve DataFusion genelinde üç farklı sonuç",
            title: "Dört SQL motorunda NaN ve NULL sıralaması | Zuhal Karadavut",
            description:
              "SQL motorlarında sıralama ve toplama işlemlerinin uç durumlarını karşılaştırdım. Üç değerli mantığın dönüşüm kurallarını Lean 4 ile doğruladım.",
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
          title: `${{ en: "Six subtle numerical bugs", de: "Sechs unauffällige numerische Fehler", tr: "Altı sessiz sayısal hata" }[route.lang]} | Zuhal Karadavut`,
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
        title: `${{ en: "Testing a fluid solver for reward hacking", de: "Reward Hacking im Strömungslöser testen", tr: "Akış çözücüsünde ödül istismarı testi" }[route.lang]} | Zuhal Karadavut`,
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
        jsonLd: profilePageLd("en", profileModified),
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

export function Head({
  route,
  profileModified,
}: {
  route: Route;
  profileModified?: string | undefined;
}) {
  const meta = metaFor(route, profileModified);
  const url = `${SITE_URL}${pathOf(route)}`;
  const canonical = meta.canonicalUrl ?? url;
  const isHome = route.page === "home";
  const isProject = route.page === "project";
  const alternates = alternatesFor(route);
  const alternateLocales = alternates.flatMap(({ code }) =>
    code === "x-default" || code === meta.lang ? [] : [OG_LOCALE[code]],
  );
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
      {alternates.map(({ code, path }) => (
        <link key={code} rel="alternate" hrefLang={code} href={`${SITE_URL}${path}`} />
      ))}
      {route.page === "cv" && (
        <link rel="alternate" type="text/plain" href={`${url}resume.txt`} title={meta.title} />
      )}
      <link
        rel="describedby"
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
