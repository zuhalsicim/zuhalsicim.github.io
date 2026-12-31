// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { SITE_URL } from "../config.ts";
import { plainText } from "../lib/claim.ts";
import { PERSON, PROFILES } from "./profile.ts";
import type { Lang, Localized } from "./types.ts";

interface Entry {
  readonly label?: string;
  readonly href?: string;
  readonly body: string;
}

interface Section {
  readonly title: string;
  readonly entries: readonly Entry[];
}

const PHIFLOW = "https://github.com/tum-pbs/PhiFlow/pull/219";
const SCIPY = "https://github.com/scipy/scipy/pull/26906";
const RAYTRAX = "https://github.com/proximafusion/raytrax/pull/110";
const THERMAL =
  "https://github.com/zuhalsicim/cooling-surrogate/blob/b345d258e6c71d80317ef280a71a3ebc0e884cf0/results/evaluation.json";
const PREPRINT = "https://arxiv.org/abs/2612.35076";
const SCORECARD = "https://github.com/zuhalsicim/sql-rewrite-scorecard";
const THESIS = "https://github.com/zuhalsicim/Text-2-SQL";

export const CV_LABEL: Localized<string> = { en: "CV", de: "Lebenslauf", tr: "Özgeçmiş" };
export const CV_TEXT_LABEL: Localized<string> = {
  en: "Plain text",
  de: "Textversion",
  tr: "Düz metin",
};

// Human-readable HTML, text downloads and the two public PDFs share this reading order.
// A measured result has a source on its own entry, next to the claim.
export function cvContent(lang: Lang) {
  function t(en: string, de: string, tr: string) {
    return { en, de, tr }[lang];
  }
  const title = t(
    "Software engineer | Scientific computing and formal verification",
    "Softwareentwicklerin | Wissenschaftliches Rechnen und formale Verifikation",
    "Yazılım mühendisi | Bilimsel hesaplama ve doğrulama",
  );
  const location = t("Marburg, Germany", "Marburg, Deutschland", "Marburg, Almanya");
  const links = PROFILES.filter(({ id }) => id === "github" || id === "linkedin").map(
    ({ label, href }) => ({ label, href }),
  );
  const sections: Section[] = [
    {
      title: t("Work experience", "Berufserfahrung", "İş deneyimi"),
      entries: [
        {
          label: t(
            "Software Developer | Inosoft AG, Marburg",
            "Softwareentwicklerin | Inosoft AG, Marburg",
            "Yazılım mühendisi | Inosoft AG, Marburg",
          ),
          body: t("November 2025 - present", "November 2025 - heute", "Kasım 2025 - devam ediyor"),
        },
        {
          body: t(
            "Build and operate asynchronous Python services with FastAPI, Pydantic, SQLAlchemy and PostgreSQL. Deploy with Docker and Helm on Kubernetes (Red Hat OpenShift).",
            "Ich entwickle und betreibe asynchrone Python-Dienste mit FastAPI, Pydantic, SQLAlchemy und PostgreSQL. Für das Deployment nutze ich Docker und Helm auf Kubernetes (Red Hat OpenShift).",
            "FastAPI, Pydantic, SQLAlchemy ve PostgreSQL ile asenkron Python servisleri geliştirip işletiyorum. Docker ve Helm ile Kubernetes (Red Hat OpenShift) üzerinde dağıtım yapıyorum.",
          ),
        },
        {
          body: t(
            "Built checks that compare OCR output with scanned tables to catch extraction errors. Developed a parser that keeps tables and lists intact during document retrieval.",
            "Meine Prüfungen gleichen OCR-Ergebnisse mit gescannten Tabellen ab und erkennen Übertragungsfehler. Mein Parser hält Tabellen und Listen bei der Dokumentensuche zusammen.",
            "OCR sonuçlarını taranmış tablolarla karşılaştıran kontroller geliştirdim. Belge arama sırasında tabloları ve listeleri bir arada tutan bir ayrıştırıcı yazdım.",
          ),
        },
        {
          body: t(
            "Built a CI regression suite for language model outputs. It combines deterministic tests with an evaluator calibrated against human judgments and runs on every pull request.",
            "Für Sprachmodelle habe ich Regressionstests entwickelt, die bei jedem Pull Request in der CI laufen. Sie kombinieren feste Prüfregeln mit einer an menschlichen Urteilen kalibrierten Modellbewertung.",
            "Dil modeli çıktıları için her değişiklikte CI içinde çalışan regresyon testleri geliştirdim. Sabit kuralları insan değerlendirmelerine göre kalibre edilmiş bir modelle birleştirdim.",
          ),
        },
        {
          body: t(
            "Traced a production memory failure under load using OpenShift logs and runtime metrics, then fixed the underlying cause.",
            "Mit OpenShift-Logs und Laufzeitmetriken habe ich die Ursache eines Speicherproblems unter Last im laufenden Betrieb gefunden und behoben.",
            "Yük altındaki bellek sorununun nedenini OpenShift günlükleri ve çalışma zamanı ölçümleriyle bulup düzelttim.",
          ),
        },
      ],
    },
    {
      title: t(
        "Selected open-source contributions",
        "Ausgewählte Open-Source-Beiträge",
        "Seçili açık kaynak katkıları",
      ),
      entries: [
        {
          label: "PhiFlow",
          href: PHIFLOW,
          body: t(
            "Corrected the final stage of a Runge-Kutta fluid solver. A regression test on a decaying shear wave measured the convergence order improving from {3.05 to 4.06|source}.",
            "Ich habe die letzte Stufe eines Runge-Kutta-Strömungslösers korrigiert. Mein Regressionstest mit einer abklingenden Scherwelle zeigte eine Verbesserung der Konvergenzordnung von {3,05 auf 4,06|source}.",
            "Runge-Kutta akış çözücüsünün son aşamasını düzelttim. Sönümlenen bir kayma dalgasıyla yazdığım testte yakınsama mertebesi {3,05’ten 4,06’ya|source} yükseldi.",
          ),
        },
        {
          label: "SciPy",
          href: SCIPY,
          body: t(
            "Fixed a crash in integrate.odeint when the time grid is empty and full_output is enabled. It now returns empty diagnostic arrays.",
            "Für ein leeres Zeitgitter liefert integrate.odeint mit full_output nach meiner Korrektur leere Diagnosearrays. Zuvor brach die Funktion wegen einer negativen Dimension ab.",
            "Boş zaman dizisi verildiğinde integrate.odeint işlevinin full_output ile negatif boyut hatası yerine boş tanı dizileri döndürmesini sağladım.",
          ),
        },
        {
          label: "Proxima Fusion / raytrax",
          href: RAYTRAX,
          body: t(
            "Stabilized Bessel function evaluation for large arguments in a plasma ray tracer written in JAX.",
            "In einem JAX-Programm zur Strahlverfolgung in Plasmen habe ich die Auswertung von Besselfunktionen für große Argumente stabilisiert.",
            "Plazmada ışın izleyen JAX kodunda büyük argümanlar için kararsız Bessel fonksiyonu hesabını düzelttim.",
          ),
        },
        {
          label: "Microsoft Z3",
          href: "https://github.com/Z3Prover/z3/pull/12293",
          body: t(
            "Fixed symbol quoting in the SMT-LIB printer so that Z3 can parse its own output when a name contains an apostrophe or starts with a digit.",
            "Ich habe die Ausgabe von Symbolnamen in SMT-LIB korrigiert. Z3 kann dadurch die eigenen Ausgaben auch bei Namen mit Apostroph oder führender Ziffer wieder einlesen.",
            "SMT-LIB çıktısında sembol adlarının yazımını düzelttim. Artık kesme işareti içeren veya rakamla başlayan adlarda Z3 kendi çıktısını yeniden okuyabiliyor.",
          ),
        },
      ],
    },
    {
      title: t(
        "Independent research and projects",
        "Eigene Forschung und Projekte",
        "Bağımsız araştırma ve projeler",
      ),
      entries: [
        {
          label: "Tunnel-Taught",
          href: PREPRINT,
          body: t(
            "First author, arXiv:2612.35076. Built a lattice Boltzmann wind tunnel with NVIDIA Warp and WebGPU. Detected overlap between training and test shapes and repeated the evaluation on unseen cargo.",
            "Erstautorin, arXiv:2612.35076. Ich habe einen Lattice-Boltzmann-Windkanal mit NVIDIA Warp und WebGPU entwickelt. Nach Überschneidungen in den Daten habe ich den Versuch mit unbekannten Formen wiederholt.",
            "İlk yazar, arXiv:2612.35076. NVIDIA Warp ve WebGPU ile bir kafes Boltzmann rüzgâr tüneli geliştirdim. Eğitim ve test şekillerinde örtüşme bulunca deneyi yeni yük şekilleriyle tekrarladım.",
          ),
        },
        {
          label: t(
            "Scientific machine learning",
            "Wissenschaftliches maschinelles Lernen",
            "Bilimsel makine öğrenmesi",
          ),
          href: THERMAL,
          body: t(
            "Tested an int8 neural model against a heat solver. It passed the error thresholds but failed a physical check in {749 of 1,000|source} test cases. My release check blocked it.",
            "Ein auf int8 quantisiertes Modell für Wärmeleitung hielt die Fehlergrenzen ein, verletzte aber in {749 von 1.000|source} Testfällen eine physikalische Bedingung. Meine Prüfung stoppte die Freigabe.",
            "Isı iletimi için int8’e nicemlenmiş bir model hata eşiklerini geçti ama {1.000 testin 749’unda|source} fiziksel bir koşulu ihlal etti. Yazdığım kontrol sürümün yayımlanmasını engelledi.",
          ),
        },
        {
          label: "SQL Rewrite Scorecard",
          href: SCORECARD,
          body: t(
            "Maintain a Python tool for testing SQL rewrites with NULL values. Combine Lean 4 proofs with comparisons across database engines to find queries that return different rows.",
            "Ich betreue ein Python-Werkzeug für SQL-Umformungen mit NULL. Beweise in Lean 4 und Vergleiche zwischen Datenbanksystemen zeigen, wann Abfragen unterschiedliche Zeilen liefern.",
            "NULL içeren SQL dönüşümlerini sınayan bir Python aracının bakımını yapıyorum. Lean 4 ispatlarını farklı veri tabanlarında yapılan karşılaştırmalarla birleştiriyorum.",
          ),
        },
        {
          label: t("Computational optics", "Numerische Optik", "Hesaplamalı optik"),
          href: "https://github.com/zuhalsicim/volumetric-dose-audit/tree/40d2c8087aacefc82aad3b238013a6bccc299748",
          body: t(
            "Built a forward model for volumetric light-sheet printing, verified its analytical adjoint and used it to optimize exposure in a simulated channel geometry.",
            "Ich habe ein Vorwärtsmodell für den volumetrischen Lichtblattdruck entwickelt, den adjungierten Operator geprüft und die Belichtung für eine simulierte Kanalgeometrie optimiert.",
            "Hacimsel ışık tabakası baskısı için ileri model geliştirdim. Analitik eşlenik operatörünü doğruladım ve bir kanal geometrisinin simülasyonunda pozlamayı optimize ettim.",
          ),
        },
      ],
    },
    {
      title: t("Education", "Ausbildung", "Eğitim"),
      entries: [
        {
          label: t(
            "B.Sc. Computer Science | Philipps-Universität Marburg",
            "B.Sc. Informatik | Philipps-Universität Marburg",
            "Bilgisayar Bilimleri Lisans | Philipps-Universität Marburg",
          ),
          body: t(
            "October 2022 - November 2025",
            "Oktober 2022 - November 2025",
            "Ekim 2022 - Kasım 2025",
          ),
        },
        {
          label: t("Bachelor’s thesis", "Bachelorarbeit", "Lisans tezi"),
          href: THESIS,
          body: t(
            "Evaluated text-to-SQL models by running generated queries on the MIMIC-IV clinical database and comparing the returned results with reference answers.",
            "Ich habe Text-to-SQL-Modelle evaluiert, indem ich erzeugte Abfragen auf der klinischen Datenbank MIMIC-IV ausgeführt und die Ergebnisse mit Referenzantworten verglichen habe.",
            "Metinden SQL üreten modelleri MIMIC-IV klinik veri tabanında sorguları çalıştırıp sonuçları referans yanıtlarla karşılaştırarak değerlendirdim.",
          ),
        },
        {
          label: "Hochschule Fulda",
          body: t(
            "Applied computer science coursework, October 2021 - February 2022",
            "Angewandte Informatik, Hochschulwechsel, Oktober 2021 - Februar 2022",
            "Uygulamalı bilgisayar bilimleri dersleri, Ekim 2021 - Şubat 2022",
          ),
        },
        {
          label: t(
            "Turkish-German University, Istanbul",
            "Türkisch-Deutsche Universität, Istanbul",
            "Türk-Alman Üniversitesi, İstanbul",
          ),
          body: t(
            "German preparatory year and electrical and electronics engineering coursework, September 2019 - June 2021",
            "Sprachvorbereitungsjahr und Studienabschnitt Elektrotechnik und Elektronik, September 2019 - Juni 2021",
            "Almanca hazırlık yılı ve elektrik-elektronik mühendisliği dersleri, Eylül 2019 - Haziran 2021",
          ),
        },
      ],
    },
    {
      title: t("Skills and languages", "Kenntnisse und Sprachen", "Beceriler ve diller"),
      entries: [
        {
          label: t("Production", "Berufspraxis", "İş deneyimi"),
          body: "Python, FastAPI, PostgreSQL, Linux, Docker, Kubernetes, OpenShift, Helm, Git, CI/CD",
        },
        {
          label: t(
            "Research and open source",
            "Forschung und Open Source",
            "Araştırma ve açık kaynak",
          ),
          body: "NumPy, SciPy, JAX, PyTorch, NVIDIA Warp, WebGPU, C++, Rust, Lean 4",
        },
        {
          label: t("Languages", "Sprachen", "Diller"),
          body: t(
            "German C2 (DSH-3), English C1, Turkish native",
            "Deutsch C2 (DSH-3), Englisch C1, Türkisch als Muttersprache",
            "Almanca C2 (DSH-3), İngilizce C1, Türkçe ana dil",
          ),
        },
      ],
    },
  ];
  return {
    name: PERSON.name,
    title,
    email: PERSON.email,
    site: SITE_URL,
    location,
    links,
    sections,
  };
}

export function cvText(lang: Lang): string {
  const cv = cvContent(lang);
  return [
    cv.name,
    cv.title,
    cv.location,
    cv.email,
    cv.site,
    ...cv.links.map(({ href }) => href),
    ...cv.sections.flatMap(({ title, entries }) => [
      "",
      title,
      ...entries.map(({ label, body, href }) =>
        [label, plainText(body), href].filter(Boolean).join(" | "),
      ),
    ]),
    "",
  ].join("\n");
}
