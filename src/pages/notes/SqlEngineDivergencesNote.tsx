// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function SqlEngineDivergencesNote({ lang }: { lang: Lang }) {
  const copy = {
    en: {
      kicker: "Engineering note · 27 December 2026",
      title:
        "One ORDER BY DESC query, three different answers across SQLite, DuckDB, Polars, and DataFusion",
      lede: "Executing the exact same floating-point and 3VL NULL queries across five analytical engines exposes live divergences in MAX(x), ORDER BY DESC LIMIT 4, and COUNT(DISTINCT x) even when all four engines agree bit-for-bit on clean 100k-row aggregations.",
      s1Title: "1. Five engines, one deterministic dataset",
      s1Body:
        "In sql-rewrite-scorecard, sqlite3 3.49.1, duckdb 2.0.1, polars 2.2.0, datafusion 56.0.0, and sqlglot 30.41.0 were evaluated on 10 Lean-4 verified three-valued logic (3VL) rewrite rules, IEEE-754 edge values (NaN, +Inf, -Inf, -0.0, +0.0, NULL), and a 100,000-row grouped Top-20 aggregation.",
      s2Title: "2. Live IEEE-754 and 3VL divergences measured",
      s3Title: "3. Implications for query optimizers and cross-engine migrations",
      s3Body:
        "Migrating analytics from SQLite or PostgreSQL to DuckDB, Polars, or DataFusion silently changes Top-K and MAX outputs whenever NaN or NULL values enter floating-point columns. Pinning explicit NULLS LAST/FIRST clauses, filtering non-finite inputs before aggregation, and guarding rewrites with 3VL nullability checks prevents silent production regressions.",
      linksLabel: "Reproducible benchmark and live JSON endpoint:",
    },
    de: {
      kicker: "Technischer Bericht · 27. Dezember 2026",
      title:
        "Eine ORDER-BY-DESC-Abfrage, drei verschiedene Antworten in SQLite, DuckDB, Polars und DataFusion",
      lede: "Dieselben Gleitkomma- und 3VL-NULL-Abfragen über fünf Analyse-Engines zeigen reale Abweichungen bei MAX(x), ORDER BY DESC LIMIT 4 und COUNT(DISTINCT x), obwohl alle vier Engines bei sauberen 100k-Zeilen-Aggregationen bit-identisch übereinstimmen.",
      s1Title: "1. Fünf Engines, ein deterministischer Datensatz",
      s1Body:
        "In sql-rewrite-scorecard wurden sqlite3 3.49.1, duckdb 2.0.1, polars 2.2.0, datafusion 56.0.0 und sqlglot 30.41.0 anhand von 10 Lean-4-geprüften 3VL-Rewrite-Regeln, IEEE-754-Grenzwerten (NaN, +Inf, -Inf, -0,0, +0,0, NULL) sowie einer 100.000-Zeilen-Top-20-Aggregation vermessen.",
      s2Title: "2. Gemessene IEEE-754- und 3VL-Abweichungen",
      s3Title: "3. Folgen für Query-Optimizer und Engine-Migrationen",
      s3Body:
        "Beim Wechsel von SQLite oder PostgreSQL auf DuckDB, Polars oder DataFusion ändern sich Top-K- und MAX-Ergebnisse stillschweigend, sobald NaN- oder NULL-Werte auftreten. Explizites NULLS LAST/FIRST, Filtern nicht-endlicher Werte und 3VL-geprüfte Rewrite-Regeln verhindern stille Produktionsfehler.",
      linksLabel: "Reproduzierbarer Benchmark und Live-JSON-Endpunkt:",
    },
    tr: {
      kicker: "Mühendislik notu · 27 Aralık 2026",
      title:
        "Tek bir ORDER BY DESC sorgusu, SQLite, DuckDB, Polars ve DataFusion genelinde üç farklı sonuç",
      lede: "Aynı kayan nokta ve 3VL NULL sorgularını beş analitik motorda çalıştırmak, temiz 100 bin satırlık toplamada dört motor bit düzeyinde anlaşsa bile MAX(x), ORDER BY DESC LIMIT 4 ve COUNT(DISTINCT x) çıktılarında gerçek sapmaları ortaya çıkarıyor.",
      s1Title: "1. Beş motor, tek deterministik veri kümesi",
      s1Body:
        "sql-rewrite-scorecard içinde sqlite3 3.49.1, duckdb 2.0.1, polars 2.2.0, datafusion 56.0.0 ve sqlglot 30.41.0, 10 Lean-4 doğrulamalı üç değerli mantık (3VL) kuralı, IEEE-754 uç değerleri (NaN, +Inf, -Inf, -0,0, +0,0, NULL) ve 100.000 satırlık Top-20 toplaması üzerinde ölçüldü.",
      s2Title: "2. Ölçülen IEEE-754 ve 3VL sapmaları",
      s3Title: "3. Sorgu eniyileyicileri ve motor geçişleri için çıkarımlar",
      s3Body:
        "SQLite veya PostgreSQL'den DuckDB, Polars ya da DataFusion'a geçerken NaN veya NULL değerleri içeren sütunlarda Top-K ve MAX sonuçları sessizce değişir. Açık NULLS LAST/FIRST kuralları, sonlu olmayan girdilerin filtrelenmesi ve 3VL null denetimli yeniden yazımlar sessiz üretim hatalarını engeller.",
      linksLabel: "Tekrarlanabilir benchmark ve canlı JSON uç noktası:",
    },
  }[lang];

  return (
    <Layout lang={lang} languages={noteLanguages("sql-engine-divergences")}>
      <NoteCrumbs lang={lang} slug="sql-engine-divergences" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.lede}</p>
        </header>

        <section aria-labelledby="sql-setup">
          <h2 id="sql-setup">{copy.s1Title}</h2>
          <p>{copy.s1Body}</p>
        </section>

        <section aria-labelledby="sql-results">
          <h2 id="sql-results">{copy.s2Title}</h2>
          <ul>
            <li>
              <strong>MAX(x) on IEEE-754 floats:</strong> sqlite3 and polars return +Inf, while
              duckdb and datafusion return NaN.
            </li>
            <li>
              <strong>ORDER BY x DESC LIMIT 4:</strong> three distinct orderings appear across four
              engines: sqlite3 converts NaN to NULL and sorts NULL last; duckdb sorts NaN above +Inf
              with NULL last; polars and datafusion place NULL first followed by NaN.
            </li>
            <li>
              <strong>COUNT(DISTINCT x):</strong> sqlite3 reports 5 distinct values (collapsing NaN
              into NULL), while duckdb, polars, and datafusion report 6.
            </li>
            <li>
              <strong>
                100,000-row grouped Top-20 throughput (identical SHA-256 1a7ab94cc544d07b):
              </strong>{" "}
              polars 3.170 ms p50 (31.54M rows/s), duckdb 3.351 ms p50 (29.85M rows/s), datafusion
              5.012 ms p50 (19.95M rows/s), and sqlite3 37.502 ms p50 (2.67M rows/s). All 10 Lean-4
              3VL rewrite rules (3 sound Kleene identities, 7 unsound NULL traps) verified 10/10.
            </li>
          </ul>
        </section>

        <section aria-labelledby="sql-takeaway">
          <h2 id="sql-takeaway">{copy.s3Title}</h2>
          <p>{copy.s3Body}</p>
          <p>
            {copy.linksLabel}{" "}
            <a href="https://github.com/zuhalsicim/sql-rewrite-scorecard">sql-rewrite-scorecard</a>
            {" · "}
            <a href="https://proof-api.sicimzuhal.workers.dev/api/sql/divergences">
              proof-api.sicimzuhal.workers.dev/api/sql/divergences
            </a>
          </p>
        </section>
      </article>
    </Layout>
  );
}
