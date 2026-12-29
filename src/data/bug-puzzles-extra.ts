// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Localized } from "./types.ts";

export interface BugCodeLine {
  readonly text: string;
  readonly bug?: boolean;
  readonly hint: Localized<string>;
}

export interface BugPuzzleItem {
  readonly id: string;
  readonly title: Localized<string>;
  readonly prompt: Localized<string>;
  readonly lines: readonly BugCodeLine[];
  readonly explanation: Localized<string>;
  readonly counterexample?: Localized<string>;
  readonly sourceUrl?: string;
}

/**
 * Four additional real silent failures loaded on demand so the initial bundle stays small.
 * Every line, input, and outcome matches the linked upstream pull request or verified repo.
 */
export const EXTRA_PUZZLES: readonly BugPuzzleItem[] = [
  {
    id: "qiskit-init",
    title: {
      en: "Puzzle 3: Rust transpiler init stage (Qiskit #17753, merged)",
      de: "Rätsel 3: Rust-Transpiler Init-Stufe (Qiskit #17753, gemerged)",
      tr: "Bulmaca 3: Rust transpiler init aşaması (Qiskit #17753, merge edildi)",
    },
    prompt: {
      en: "Every circuit simulates identically. Click the line that throws away cheap direct cancellation of adjacent Toffoli (CCX) pairs.",
      de: "Jede Schaltung simuliert identisch. Klicken Sie auf die Zeile, die das direkte Kürzen benachbarter Toffoli-Paare (CCX) verhindert.",
      tr: "Her devre aynı sonucu üretiyor. Yan yana duran Toffoli (CCX) çiftlerinin doğrudan sadeleşmesini bozan satıra tıklayın.",
    },
    lines: [
      {
        text: "fn init_stage(dag: &mut DAGCircuit, target: &Target, opt: OptLevel) {",
        hint: {
          en: "The function signature passes the DAG, target, and optimization level cleanly.",
          de: "Die Signatur übergibt DAG, Zielhardware und Optimierungsstufe sauber.",
          tr: "Fonksiyon imzası DAG, hedef ve optimizasyon seviyesini doğru alıyor.",
        },
      },
      {
        text: "    if opt == OptLevel::Level0 { return; }",
        hint: {
          en: "Level 0 intentionally skips optimization passes.",
          de: "Stufe 0 überspringt Optimierungen absichtlich.",
          tr: "Seviye 0 optimizasyon geçişlerini bilerek atlar.",
        },
      },
      {
        text: "    unroll_3q_or_more(dag, target, synthesis_state)?;",
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
      {
        text: "    run_inverse_cancellation_standard_gates(dag);",
        hint: {
          en: "This pass cancels adjacent self-inverse pairs, but check what happened to 3-qubit gates one line above.",
          de: "Dieser Pass kürzt benachbarte selbstinverse Paare; prüfen Sie eine Zeile darüber, was mit 3-Qubit-Gattern passiert.",
          tr: "Bu geçiş yan yana kendini sıfırlayan çiftleri siler; bir satır üstte 3 kübitlik kapılara ne olduğuna bakın.",
        },
      },
      {
        text: "}",
        hint: {
          en: "Closing brace; the pass order bug sits inside the body.",
          de: "Schließende Klammer; der Reihenfolgefehler liegt im Funktionsrumpf.",
          tr: "Kapanış parantezi; sıra hatası gövde içinde.",
        },
      },
    ],
    explanation: {
      en: "Line 3 decomposes adjacent CCX, CCZ, RCCX, CSwap, and C3X pairs into longer 1-qubit and 2-qubit sequences before inverse cancellation runs. Moving cancellation ahead of unroll_3q_or_more cancels them directly to the identity (merged in Qiskit/qiskit#17753).",
      de: "Zeile 3 zerlegt benachbarte CCX-, CCZ-, RCCX-, CSwap- und C3X-Paare in längere 1- und 2-Qubit-Folgen, bevor InverseCancellation läuft. Die Kürzung vor unroll_3q_or_more zu ziehen, hebt sie direkt zur Identität auf (gemerged in Qiskit/qiskit#17753).",
      tr: "3. satır, ters sadeleştirme çalışmadan önce komşu CCX, CCZ, RCCX, CSwap ve C3X çiftlerini daha uzun 1 ve 2 kübitlik dizilere açıyor. Sadeleştirmeyi unroll_3q_or_more önüne almak bu çiftleri doğrudan birim operatöre indirgiyor (Qiskit/qiskit#17753 içinde merge edildi).",
    },
    counterexample: {
      en: "Circuit [CCX(0,1,2), CCX(0,1,2)] at opt_level 1..3: old order leaves decomposed 1q/2q gates; new order outputs an empty DAG (0 gates).",
      de: "Schaltung [CCX(0,1,2), CCX(0,1,2)] bei Stufe 1..3: alte Reihenfolge hinterlässt zerlegte 1q/2q-Gatter; neue Reihenfolge liefert ein leeres DAG (0 Gatter).",
      tr: "opt_level 1..3 üzerinde [CCX(0,1,2), CCX(0,1,2)]: eski sıra ayrıştırılmış 1q/2q kapılar bırakır; yeni sıra boş DAG (0 kapı) döndürür.",
    },
    sourceUrl: "https://github.com/Qiskit/qiskit/pull/17753",
  },
  {
    id: "arrow-neg-zero",
    title: {
      en: "Puzzle 4: TopK signed-zero filter (apache/datafusion #28195)",
      de: "Rätsel 4: TopK-Filter für -0.0 (apache/datafusion #28195)",
      tr: "Bulmaca 4: TopK işaretli sıfır filtresi (apache/datafusion #28195)",
    },
    prompt: {
      en: "Single-batch ORDER BY x ASC, y ASC LIMIT 2 passes every test. Click the line that silently drops (-0.0, 5) from batch 2.",
      de: "ORDER BY x ASC, y ASC LIMIT 2 über ein Batch besteht jeden Test. Klicken Sie auf die Zeile, die (-0.0, 5) in Batch 2 stillschweigend verwirft.",
      tr: "Tek batch ORDER BY x ASC, y ASC LIMIT 2 tüm testleri geçiyor. 2. batch içindeki (-0.0, 5) satırını sessizce düşüren satıra tıklayın.",
    },
    lines: [
      {
        text: "// Heap boundary after batch [(0.0, 1), (-0.0, 7)]:",
        hint: {
          en: "RowConverter uses IEEE 754 totalOrder, so (-0.0, 7) beats (0.0, 1) and the boundary is (0.0, 1).",
          de: "RowConverter nutzt IEEE-754 totalOrder, daher liegt (-0.0, 7) vor (0.0, 1) und die Grenze ist (0.0, 1).",
          tr: "RowConverter IEEE 754 totalOrder kullandığı için (-0.0, 7), (0.0, 1) önüne geçer ve sınır (0.0, 1) olur.",
        },
      },
      {
        text: "let bound_x = ScalarValue::Float64(Some(0.0));",
        hint: {
          en: "The heap boundary value itself really is +0.0.",
          de: "Der Grenzwert im Heap ist tatsächlich +0.0.",
          tr: "Heap sınır değeri gerçekten +0.0.",
        },
      },
      {
        text: 'let pred = col("x").lt(lit(bound_x.clone()))',
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
      {
        text: '    .or(col("x").eq(lit(bound_x)).and(col("y").lt(lit(1))));',
        hint: {
          en: "The tie-breaker y < 1 is exact for equal (x, y); the problem is the strict comparison on x one line above.",
          de: "Der Tie-Breaker y < 1 passt für gleiche x; das Problem ist der strikte Vergleich auf x eine Zeile darüber.",
          tr: "Eşit x için y < 1 doğru; sorun bir satır üstteki katı x karşılaştırmasında.",
        },
      },
    ],
    explanation: {
      en: "Arrow's RowConverter orders -0.0 strictly before +0.0 under IEEE 754 totalOrder, while SQL evaluates (-0.0 < 0.0) as false and (-0.0 = 0.0 AND 5 < 1) as false. Switching the float +0.0 bound in ASC (or -0.0 in DESC) to <= / >= lets every signed-zero row reach the heap (apache/datafusion#28195).",
      de: "Arrows RowConverter sortiert -0.0 per IEEE-754 totalOrder vor +0.0, während SQL (-0.0 < 0.0) als false und (-0.0 = 0.0 AND 5 < 1) als false auswertet. Ein inklusives <= für +0.0 (ASC) bzw. >= für -0.0 (DESC) lässt alle Zeilen in den Heap (apache/datafusion#28195).",
      tr: "Arrow RowConverter IEEE 754 totalOrder altında -0.0 değerini +0.0 önüne koyarken SQL (-0.0 < 0.0) ve (-0.0 = 0.0 AND 5 < 1) ifadelerini false döndürür. ASC içinde +0.0 (DESC içinde -0.0) sınırını <= / >= yapmak tüm satırların heap'e ulaşmasını sağlar (apache/datafusion#28195).",
    },
    counterexample: {
      en: "Batch 1: [(0.0, 1), (-0.0, 7)], Batch 2: [(-0.0, 5)]. Output was y = [7, 1] instead of [7, 5].",
      de: "Batch 1: [(0.0, 1), (-0.0, 7)], Batch 2: [(-0.0, 5)]. Ergebnis war y = [7, 1] statt [7, 5].",
      tr: "Batch 1: [(0.0, 1), (-0.0, 7)], Batch 2: [(-0.0, 5)]. Çıktı [7, 5] yerine [7, 1] döndü.",
    },
    sourceUrl: "https://github.com/apache/datafusion/pull/28195",
  },
  {
    id: "raytrax-bessel",
    title: {
      en: "Puzzle 5: Bessel series blowup (proximafusion/raytrax #110, merged)",
      de: "Rätsel 5: Bessel-Reihen-Überlauf (proximafusion/raytrax #110, gemerged)",
      tr: "Bulmaca 5: Bessel serisi taşması (proximafusion/raytrax #110, merge edildi)",
    },
    prompt: {
      en: "Small arguments match SciPy to machine precision. Click the line that turns a -0.02 plasma integral into -5.73e8.",
      de: "Kleine Argumente treffen SciPy auf Maschinengenauigkeit. Klicken Sie auf die Zeile, die ein Plasma-Integral von -0,02 zu -5,73e8 aufbläht.",
      tr: "Küçük argümanlar SciPy ile makine hassasiyetinde eşleşiyor. -0,02 olan plazma integralini -5,73e8 değerine patlatan satıra tıklayın.",
    },
    lines: [
      {
        text: "def jv_series_q(v, q):",
        hint: {
          en: "q = (z / 2)^2 keeps the power series even and smooth near z = 0.",
          de: "q = (z / 2)^2 hält die Potenzreihe bei z = 0 gerade und glatt.",
          tr: "q = (z / 2)^2 kuvvet serisini z = 0 civarında düzgün ve türevlenebilir tutar.",
        },
      },
      {
        text: "    k = jnp.arange(30, dtype=q.dtype)",
        hint: {
          en: "Thirty ascending terms are plenty when |z| <= 6, though not for all z.",
          de: "Dreißig aufsteigende Terme reichen für |z| <= 6 aus, aber nicht für jedes z.",
          tr: "Otuz artan terim |z| <= 6 için fazlasıyla yeterlidir, ancak tüm z değerleri için değil.",
        },
      },
      {
        text: "    terms = ((-q) ** k) / (gammaln(k + 1) + gammaln(k + v + 1))  # exp form",
        hint: {
          en: "Computing log-gamma avoids factorial overflow, yet alternating signs still cancel catastrophically at large q.",
          de: "Log-Gamma verhindert Fakultätsüberlauf, aber die wechselnden Vorzeichen löschen sich bei großem q aus.",
          tr: "Log-gamma faktöriyel taşmasını önler, ancak büyük q değerlerinde zıt işaretler birbirini götürür.",
        },
      },
      {
        text: "    return jnp.sum(terms, axis=-1)",
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
    ],
    explanation: {
      en: "Returning the fixed 30-term ascending series for every argument blows up past z ~ 20: at z = 25 the error in J_0 reaches 7.97, and at z = 40 it exceeds 1e12. Dispatching via jnp.where to the Bessel integral (6 < |z| < max(20, |v| + 4)) and Hankel asymptotic expansion beyond that keeps both values and jax.grad finite (merged in proximafusion/raytrax#110).",
      de: "Die feste 30-Term-Reihe für alle Argumente schaukelt sich ab z ~ 20 auf: bei z = 25 erreicht der Fehler in J_0 schon 7,97, bei z = 40 über 1e12. Ein jnp.where-Wechsel auf das Bessel-Integral und Hankels Asymptotik hält Werte und jax.grad stabil (gemerged in proximafusion/raytrax#110).",
      tr: "Sabit 30 terimli seriyi her argüman için döndürmek z ~ 20 üzerinde patlar: z = 25 için J_0 hatası 7,97, z = 40 için 1e12 üstüne çıkar. jnp.where ile Bessel integraline ve Hankel asimptotik açılımına geçmek hem değerleri hem jax.grad türevlerini kararlı tutar (proximafusion/raytrax#110).",
    },
    counterexample: {
      en: "At harmonic 3, N_par = 0.9, N_perp = 9.5, T_e = 15 keV: fixed series returned -5.73e8 instead of -2.00e-2.",
      de: "Bei Harmonischer 3, N_par = 0,9, N_perp = 9,5, T_e = 15 keV: feste Reihe lieferte -5,73e8 statt -2,00e-2.",
      tr: "Harmonik 3, N_par = 0,9, N_perp = 9,5, T_e = 15 keV: sabit seri -2,00e-2 yerine -5,73e8 döndürdü.",
    },
    sourceUrl: "https://github.com/proximafusion/raytrax/pull/110",
  },
  {
    id: "sql-3vl-null",
    title: {
      en: "Puzzle 6: SQL three-valued NULL rewrite (sql-rewrite-scorecard)",
      de: "Rätsel 6: Dreiwertiges SQL-NULL-Rewrite (sql-rewrite-scorecard)",
      tr: "Bulmaca 6: Üç değerli SQL NULL dönüşümü (sql-rewrite-scorecard)",
    },
    prompt: {
      en: "On every non-null test fixture both queries match identically. Click the line that is unsound without a NOT NULL constraint on blocked.y.",
      de: "Auf allen Testdaten ohne NULL liefern beide Abfragen dasselbe Ergebnis. Klicken Sie auf die Zeile, die ohne NOT NULL auf blocked.y fehlerhaft ist.",
      tr: "NULL içermeyen her test tablosunda iki sorgu aynı sonucu verir. blocked.y üzerinde NOT NULL kısıtı olmadan geçersiz olan satıra tıklayın.",
    },
    lines: [
      {
        text: "-- Table schema: blocked(y INTEGER)  -- nullable",
        hint: {
          en: "Notice that blocked.y allows NULL values; the rewrite rule has to respect that.",
          de: "Beachten Sie, dass blocked.y NULL erlaubt; die Umschreiberegel muss das berücksichtigen.",
          tr: "blocked.y sütununun NULL alabildiğine dikkat edin; dönüşüm kuralı bunu hesaba katmalı.",
        },
      },
      {
        text: "SELECT x FROM candidates",
        hint: {
          en: "Selecting x from candidates is unchanged by the rewrite.",
          de: "SELECT x FROM candidates bleibt unverändert.",
          tr: "candidates tablosundan x seçimi değişmiyor.",
        },
      },
      {
        text: "-- Original: WHERE x NOT IN (SELECT y FROM blocked)",
        hint: {
          en: "If blocked.y contains NULL, every comparison x <> NULL returns UNKNOWN, so NOT IN drops all rows.",
          de: "Enthält blocked.y ein NULL, liefert jedes x <> NULL UNKNOWN, sodass NOT IN alle Zeilen verwirft.",
          tr: "blocked.y içinde NULL varsa her x <> NULL karşılaştırması UNKNOWN döner ve NOT IN tüm satırları siler.",
        },
      },
      {
        text: "WHERE NOT EXISTS (SELECT 1 FROM blocked b WHERE b.y = x);",
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
    ],
    explanation: {
      en: "In Kleene three-valued logic, a single NULL in blocked.y turns NOT IN into UNKNOWN and returns 0 rows, whereas NOT EXISTS ignores NULL comparisons and still returns non-matching rows. Our Lean 4 schema gate blocks this rewrite unless blocked.y is guaranteed NOT NULL (sql-rewrite-scorecard; DOI 10.5281/zenodo.24952532).",
      de: "In dreiwertiger Kleene-Logik macht ein einzelnes NULL in blocked.y NOT IN zu UNKNOWN (0 Zeilen), während NOT EXISTS NULL-Vergleiche ignoriert und Zeilen zurückgibt. Das Lean-4-Schema-Gate blockiert diese Umschreibung ohne NOT NULL (sql-rewrite-scorecard; DOI 10.5281/zenodo.24952532).",
      tr: "Üç değerli Kleene mantığında blocked.y içindeki tek bir NULL, NOT IN ifadesini UNKNOWN yapar ve 0 satır döndürür; NOT EXISTS ise NULL karşılaştırmalarını yok sayıp satırları döndürür. Lean 4 şema kapısı, NOT NULL garantisi yoksa bu dönüşümü engeller (DOI 10.5281/zenodo.24952532).",
    },
    counterexample: {
      en: "candidates=[1, 2, 3], blocked=[2, NULL]: NOT IN returns []; NOT EXISTS returns [1, 3].",
      de: "candidates=[1, 2, 3], blocked=[2, NULL]: NOT IN liefert []; NOT EXISTS liefert [1, 3].",
      tr: "candidates=[1, 2, 3], blocked=[2, NULL]: NOT IN [] döndürür; NOT EXISTS [1, 3] döndürür.",
    },
    sourceUrl: "https://zuhalsicimkaradavut.com/sql-null/",
  },
  {
    id: "z3-smtlib-quote",
    title: {
      en: "Puzzle 7: SMT-LIB 2 symbol printer (Microsoft Z3 #12293, merged)",
      de: "Rätsel 7: SMT-LIB-2-Symbolausgabe (Microsoft Z3 #12293, gemerged)",
      tr: "Bulmaca 7: SMT-LIB 2 sembol yazıcı (Microsoft Z3 #12293, merge edildi)",
    },
    prompt: {
      en: "Simple identifiers round-trip cleanly. Click the line that prints non-simple SMT-LIB 2 symbols unquoted and breaks benchmark reparsing.",
      de: "Einfache Bezeichner werden sauber geparst. Klicken Sie auf die Zeile, die nicht-einfache SMT-LIB-2-Symbole ohne Pipe-Quotes druckt und das Einlesen bricht.",
      tr: "Basit tanımlayıcılar sorunsuz okunuyor. Basit olmayan SMT-LIB 2 sembollerini tırnaksız basıp benchmark ayrıştırmasını bozan satıra tıklayın.",
    },
    lines: [
      {
        text: "static void display_symbol(std::ostream& out, symbol const& s) {",
        hint: {
          en: "The helper writes a Z3 symbol into an SMT-LIB 2 benchmark stream.",
          de: "Die Funktion schreibt ein Z3-Symbol in einen SMT-LIB-2-Ausgabestrom.",
          tr: "Yardımcı fonksiyon bir Z3 sembolünü SMT-LIB 2 akışına yazıyor.",
        },
      },
      {
        text: "    if (s.is_numerical()) { out << s; return; }",
        hint: {
          en: "Numerical internal symbols are handled on their own path.",
          de: "Numerische interne Symbole haben ihren eigenen Pfad.",
          tr: "Sayısal dahili semboller kendi yolunda işleniyor.",
        },
      },
      {
        text: "    char const* str = s.bare_str();",
        hint: {
          en: "Reading the raw C string is fine before checking its characters.",
          de: "Das Lesen des rohen C-Strings vor der Zeichenprüfung ist in Ordnung.",
          tr: "Karakter kontrolünden önce ham C dizisini okumak doğru.",
        },
      },
      {
        text: "    if (strchr(str, ' ') == nullptr) { out << str; return; }",
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
      {
        text: "    out << '|' << str << '|';",
        hint: {
          en: "Pipe quoting works when reached, so check the guard condition one line above.",
          de: "Pipe-Quoting funktioniert, sobald es erreicht wird; prüfen Sie die Bedingung eine Zeile darüber.",
          tr: "Pipe ile tırnaklama çalışıyor; bir satır üstteki koşulu kontrol edin.",
        },
      },
    ],
    explanation: {
      en: "Checking only for spaces misses symbols starting with a digit or containing SMT-LIB 2 delimiters such as parentheses, colons, semicolons, quotes, or brackets. Checking every character against the SMT-LIB 2 simple-symbol grammar quotes all non-simple names so exported benchmarks reparse cleanly (merged in Z3Prover/z3#12293).",
      de: "Die Prüfung nur auf Leerzeichen übersieht Symbole mit führender Ziffer oder SMT-LIB-2-Trennzeichen wie Klammern, Doppelpunkten, Semikolons oder Anführungszeichen. Eine vollständige Simple-Symbol-Prüfung setzt alle nicht-einfachen Namen in Pipe-Quotes (gemerged in Z3Prover/z3#12293).",
      tr: "Yalnızca boşluk kontrolü yapmak, rakamla başlayan veya parantez, iki nokta, noktalı virgül, tırnak gibi SMT-LIB 2 ayırıcıları içeren sembolleri kaçırır. SMT-LIB 2 basit sembol dilbilgisine göre tüm karakterleri kontrol etmek dışa aktarılan dosyaların hatasız okunmasını sağlar (Z3Prover/z3#12293).",
    },
    counterexample: {
      en: "Symbol '0x' or 'a;b' printed unquoted as a syntax error / comment instead of |0x| and |a;b|.",
      de: "Symbol '0x' oder 'a;b' wurde ungequotet als Syntaxfehler bzw. Kommentar statt |0x| und |a;b| gedruckt.",
      tr: "'0x' veya 'a;b' sembolü |0x| ve |a;b| yerine tırnaksız basılıp sözdizimi hatasına / yoruma dönüştü.",
    },
    sourceUrl: "https://github.com/Z3Prover/z3/pull/12293",
  },
  {
    id: "sqlglot-outer-nonnull",
    title: {
      en: "Puzzle 8: Outer-join NOT NULL propagation (sqlglot #9542, fixed upstream)",
      de: "Rätsel 8: Outer-Join-NOT-NULL-Weitergabe (sqlglot #9542, upstream behoben)",
      tr: "Bulmaca 8: Outer-join NOT NULL aktarımı (sqlglot #9542, upstream düzeltildi)",
    },
    prompt: {
      en: "Inner joins behave identically. Click the line that keeps a right-side column marked NOT NULL after a LEFT JOIN and flips query results.",
      de: "Inner Joins verhalten sich identisch. Klicken Sie auf die Zeile, die eine rechte Spalte nach einem LEFT JOIN weiter als NOT NULL markiert und Ergebnisse verfälscht.",
      tr: "Inner join sorguları doğru çalışıyor. LEFT JOIN sonrasında sağ tablo sütununu hala NOT NULL sayarak sonuçları değiştiren satıra tıklayın.",
    },
    lines: [
      {
        text: "def annotate_join_columns(scope, schema):",
        hint: {
          en: "Type annotation walks table columns from the schema.",
          de: "Die Typ-Annotation liest Tabellenspalten aus dem Schema.",
          tr: "Tip etiketleme şemadan tablo sütunlarını okuyor.",
        },
      },
      {
        text: "    for col in scope.columns:",
        hint: {
          en: "Iterating over columns in the SELECT / WHERE scope is fine.",
          de: "Die Iteration über Spalten im Scope ist korrekt.",
          tr: "Kapsamdaki sütunları dolaşmak doğru.",
        },
      },
      {
        text: '        col.meta["nonnull"] = schema.is_nonnull(col.table, col.name)',
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
      {
        text: "    return scope",
        hint: {
          en: "Returning the scope happens after the wrong metadata was attached.",
          de: "Der Scope wird erst zurückgegeben, nachdem die falschen Metadaten gesetzt wurden.",
          tr: "Scope, yanlış üst veri eklendikten sonra döndürülüyor.",
        },
      },
    ],
    explanation: {
      en: "A base-table NOT NULL constraint does not survive the nullable side of a LEFT, RIGHT, or FULL OUTER JOIN. Clearing meta['nonnull'] on null-extended join sources stopped downstream rewrites from folding r.y IS NULL to FALSE on 8 of 8 outer-join tests (reported in tobymao/sqlglot#9542 and fixed upstream).",
      de: "Eine NOT-NULL-Zusicherung der Basistabelle gilt auf der nullable-Seite eines LEFT-, RIGHT- oder FULL-OUTER-JOIN nicht mehr. Das Zurücksetzen von meta['nonnull'] auf null-erweiterten Join-Quellen verhinderte falsches Falten von r.y IS NULL zu FALSE in 8 von 8 Tests (gemeldet in tobymao/sqlglot#9542, upstream behoben).",
      tr: "Taban tablodaki NOT NULL kısıtı LEFT, RIGHT veya FULL OUTER JOIN'in boş bırakılabilen tarafında geçerli değildir. Null ile genişleyebilen join kaynaklarında meta['nonnull'] işaretini temizlemek 8/8 outer-join testinde r.y IS NULL ifadesinin yanlışlıkla FALSE'a indirgenmesini önledi (tobymao/sqlglot#9542, upstream düzeltildi).",
    },
    counterexample: {
      en: "SELECT l.id FROM l LEFT JOIN r ON l.id = r.id WHERE r.y IS NULL: optimizer folded WHERE to FALSE and dropped unmatched rows.",
      de: "SELECT l.id FROM l LEFT JOIN r ON l.id = r.id WHERE r.y IS NULL: Optimizer faltete WHERE zu FALSE und verwarf alle ungepaarten Zeilen.",
      tr: "SELECT l.id FROM l LEFT JOIN r ON l.id = r.id WHERE r.y IS NULL: eniyileyici WHERE koşulunu FALSE yapıp eşleşmeyen satırları sildi.",
    },
    sourceUrl: "https://github.com/tobymao/sqlglot/issues/9542",
  },
];
