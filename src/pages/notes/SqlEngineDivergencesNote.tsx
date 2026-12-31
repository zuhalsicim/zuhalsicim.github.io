// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

const RECORD =
  "https://github.com/zuhalsicim/sql-rewrite-scorecard/blob/d5218259917711496b5529195031128353993090/";
const DATA = RECORD + "benchmarks/results/cross_engine_3vl_ieee754.json";
const REPORT = RECORD + "docs/CROSS_ENGINE_3VL_IEEE754_BENCHMARK.md";

// DISTINCT counts the NULL row once. COUNT(DISTINCT x) excludes it.
// The floating-point query ran on four engines. SQLGlot checked rewrites separately.
const comparisons = [
  { name: "SQLite", rows: 5, count: 4, max: "+Inf", top: "+Inf, 1.5, +0.0, +0.0", ms: 37.502 },
  { name: "DuckDB", rows: 6, count: 5, max: "NaN", top: "NaN, NaN, +Inf, 1.5", ms: 3.351 },
  { name: "Polars", rows: 6, count: 5, max: "+Inf", top: "NULL, NaN, NaN, +Inf", ms: 3.17 },
  { name: "DataFusion", rows: 6, count: 5, max: "NaN", top: "NULL, NaN, NaN, +Inf", ms: 5.012 },
] as const;

export function SqlEngineDivergencesNote({ lang }: { lang: Lang }) {
  const copy = {
    en: {
      kicker: "Engineering note · 27 December 2026",
      title:
        "One ORDER BY DESC query, three different answers across SQLite, DuckDB, Polars, and DataFusion",
      lede: "All four engines returned the same top groups in my benchmark. When I tried just eight values, the first row depended on which engine ran the query.",
      method: "The eight values",
      setup:
        "I ran the same comparison with SQLite 3.49.1, DuckDB 2.0.1, Polars 2.2.0 and DataFusion 56.0.0. The input included both signs of zero, two NaNs, both infinities, a finite value and a missing value.",
      comparison: "What each engine returned",
      explanation:
        "In this test SQLite stored NaN as NULL. DuckDB put NaN ahead of positive infinity. Polars and DataFusion put NULL first, then NaN. Polars and DataFusion still disagreed on MAX(x).",
      counts:
        "The two counts answer different questions. SELECT DISTINCT x returns one row for NULL. COUNT(DISTINCT x) counts only distinct non-NULL values. This makes the second count one lower for every engine here.",
      follow: "What I check before switching engines",
      checks:
        "I decide what a missing or non-finite value should mean in the application, specify where NULLs belong and test the actual returned rows. Setting NULLS LAST alone leaves the treatment of NaN unresolved.",
      context:
        "In the separate grouped benchmark on 100,000 rows, the top 20 groups matched across all four engines. I also compared three-valued logic rewrites against Lean 4 proofs. SQLGlot was the optimizer in that test.",
      timing: "Median time on the grouped benchmark",
      data: "Recorded results",
      report: "Method and reproduction steps",
      more: "Try the SQL NULL examples",
      current: "Other findings from the project",
    },
    de: {
      kicker: "Technischer Bericht · 27. Dezember 2026",
      title:
        "Eine ORDER-BY-DESC-Abfrage, drei verschiedene Antworten in SQLite, DuckDB, Polars und DataFusion",
      lede: "Beim Gruppieren lieferten alle vier Systeme dieselben Spitzenergebnisse. Als ich nur acht Werte sortierte, hing schon die erste Zeile davon ab, welches System die Abfrage ausführte.",
      method: "Die acht Werte",
      setup:
        "Ich habe SQLite 3.49.1, DuckDB 2.0.1, Polars 2.2.0 und DataFusion 56.0.0 verglichen. Die Eingabe enthielt beide Vorzeichen der Null, zweimal NaN, beide Unendlichkeiten, eine endliche Zahl und einen fehlenden Wert.",
      comparison: "Ergebnisse der vier Systeme",
      explanation:
        "In diesem Test speicherte SQLite den Wert NaN als NULL. DuckDB sortierte NaN vor der positiven Unendlichkeit ein. Bei Polars und DataFusion stand NULL vor NaN. Trotzdem lieferten beide unterschiedliche Werte für MAX(x).",
      counts:
        "SELECT DISTINCT x liefert für NULL eine eigene Zeile. COUNT(DISTINCT x) zählt nur verschiedene Werte, die nicht NULL sind. Deshalb fällt der zweite Wert hier in jedem System um eins kleiner aus.",
      follow: "Was ich vor einem Wechsel prüfe",
      checks:
        "Zuerst kläre ich, wie die Anwendung fehlende und nicht endliche Werte behandeln soll. Dann lege ich die Sortierung von NULL fest und prüfe die zurückgegebenen Zeilen. NULLS LAST allein regelt den Umgang mit NaN noch nicht.",
      context:
        "Im separaten Test mit 100.000 Zeilen stimmten die ersten 20 Gruppen in allen vier Systemen überein. Außerdem habe ich Umformungen für dreiwertige Logik mit Lean-4-Beweisen abgeglichen. In diesem Test kam SQLGlot als Optimierer zum Einsatz.",
      timing: "Mediane Laufzeit bei der Gruppierung",
      data: "Messdaten",
      report: "Methode und Anleitung zum Nachrechnen",
      more: "SQL-Beispiele mit NULL ausprobieren",
      current: "Weitere Ergebnisse des Projekts",
    },
    tr: {
      kicker: "Mühendislik notu · 27 Aralık 2026",
      title:
        "Tek bir ORDER BY DESC sorgusu, SQLite, DuckDB, Polars ve DataFusion genelinde üç farklı sonuç",
      lede: "Gruplama testinde dört motor da aynı grupları verdi. Sadece sekiz değeri sıraladığımda ise daha ilk satır sorguyu çalıştıran motora göre değişti.",
      method: "Sekiz değer",
      setup:
        "SQLite 3.49.1, DuckDB 2.0.1, Polars 2.2.0 ve DataFusion 56.0.0 ile aynı karşılaştırmayı yaptım. Girdide sıfırın iki işaretli biçimi, iki NaN, artı ve eksi sonsuzluk, sonlu bir sayı ve bir eksik değer vardı.",
      comparison: "Her motorun döndürdüğü sonuçlar",
      explanation:
        "Bu testte SQLite, NaN değerini NULL olarak sakladı. DuckDB, NaN değerini artı sonsuzluğun önüne koydu. Polars ve DataFusion önce NULL, ardından NaN döndürdü. Ancak MAX(x) için bu ikisinin sonuçları farklıydı.",
      counts:
        "SELECT DISTINCT x sorgusu NULL için bir satır döndürür. COUNT(DISTINCT x) ise sadece NULL olmayan farklı değerleri sayar. Burada ikinci sonuç bu yüzden her motorda bir eksik.",
      follow: "Veri tabanı değiştirirken neyi kontrol ediyorum?",
      checks:
        "Önce uygulamanın eksik ve sonlu olmayan değerleri nasıl işlemesi gerektiğini belirliyorum. NULL değerlerinin sırasını açıkça yazıp dönen satırları denetliyorum. Tek başına NULLS LAST, NaN değerinin nasıl sıralanacağını belirlemiyor.",
      context:
        "100.000 satırlık ayrı gruplama testinde ilk 20 grup dört motorda da aynıydı. Üç değerli mantığa ait sorgu dönüşümlerini Lean 4 kanıtlarıyla da karşılaştırdım. O testte SQLGlot sorgu iyileştirici olarak yer aldı.",
      timing: "Gruplama testinde ortanca süre",
      data: "Ölçüm sonuçları",
      report: "Yöntem ve deneyi tekrarlama adımları",
      more: "NULL içeren SQL örneklerini dene",
      current: "Projenin diğer bulguları",
    },
  }[lang];
  const formatMs = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });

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
          <h2 id="sql-setup">{copy.method}</h2>
          <p>{copy.setup}</p>
          <p>
            <code>-0.0, +0.0, NaN, NaN, +Inf, -Inf, 1.5, NULL</code>
          </p>
        </section>
        <section aria-labelledby="sql-results">
          <h2 id="sql-results">{copy.comparison}</h2>
          <p>{copy.explanation}</p>
          <div className="measurement-grid">
            {comparisons.map(({ name, rows, count, max, top }) => (
              <div key={name}>
                <h3>{name}</h3>
                <code>ORDER BY x DESC LIMIT 4</code>
                <p>
                  <a href={DATA}>{top}</a>
                </p>
                <dl>
                  <dt>MAX(x)</dt>
                  <dd>
                    <a href={DATA}>{max}</a>
                  </dd>
                  <dt>SELECT DISTINCT x</dt>
                  <dd>
                    <a href={DATA}>{rows}</a>
                  </dd>
                  <dt>COUNT(DISTINCT x)</dt>
                  <dd>
                    <a href={DATA}>{count}</a>
                  </dd>
                </dl>
              </div>
            ))}
          </div>
          <p>{copy.counts}</p>
        </section>
        <section aria-labelledby="sql-takeaway">
          <h2 id="sql-takeaway">{copy.follow}</h2>
          <p>{copy.checks}</p>
          <p>{copy.context}</p>
          <details className="oss-more">
            <summary>{copy.timing}</summary>
            <ul className="plain">
              {comparisons.map((row) => (
                <li key={row.name}>
                  {row.name} · <a href={DATA}>{formatMs.format(row.ms)} ms</a>
                </li>
              ))}
            </ul>
          </details>
          <p className="study-links">
            <a href={REPORT}>{copy.report}</a>
            <a href={DATA}>{copy.data}</a>
            <a href="/sql-null/">{copy.more}</a>
            <a href="https://github.com/zuhalsicim/sql-rewrite-scorecard">SQL Rewrite Scorecard</a>
            <a href="https://proof-api.sicimzuhal.workers.dev/api/sql/divergences">
              {copy.current}
            </a>
          </p>
        </section>
      </article>
    </Layout>
  );
}
