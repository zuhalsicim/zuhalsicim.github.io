// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function Bf16RankCollapseNote({ lang }: { lang: Lang }) {
  const source =
    "https://github.com/zuhalsicim/sciml-precision-audit/blob/ce47ed0267768fc014720232b3cee1851ddb77eb/benchmarks/results/cross_domain_precision_drift.json";
  const copy = {
    en: {
      kicker: "Engineering note · 27 December 2026",
      title: "How BF16 changed rankings and crystal neighbors despite a small average error",
      lede: "The highest-ranked item stayed the same in every row. The ordering below it changed. If I had checked only the winner, I would have missed the error.",
      s1Title: "A small error with a visible consequence",
      s1Body:
        "I compared the output of layer normalization with a double-precision reference. I used the same inputs to check which items made the shortlist and how they were ordered. The ranking and crystal examples use reduced-precision arithmetic in the benchmark. The fluid solver ran directly on an AMD Radeon RX 6950 XT using OpenCL.",
      s2Title: "Three different checks",
      ranks:
        "On a batch of 256 rows with 4,096 entries each, BF16 gave a mean squared error of 1.131 × 10⁻⁵. The top item matched every time, but recall of the top 16 was 89.84% and the mean Kendall rank correlation was 0.3536.",
      neighbors:
        "I checked 4,096 pairs of atoms in a periodic cell. At a cutoff of 5 Å, the BF16 calculation changed 2,143 decisions about which pairs were neighbors. FP32 matched every reference decision.",
      fluid:
        "After 200 steps on a 512 × 512 lattice, FP32 reached 2,136.54 million lattice updates per second and FP64 reached 2,087.13. Relative mass drift was about 2.47 × 10⁻⁶ in FP32 and 1.84 × 10⁻¹⁴ in FP64.",
      s3Title: "What I test now",
      s3Body:
        "I start with the decision a calculation feeds. For a ranking, I compare the order as well as the winner. For a crystal, I check the neighbor list. For a fluid solver, I track conserved quantities over time. The best trade-off depends on that decision and on the hardware.",
      data: "Precision measurements",
      kernels: "GPU kernel timings",
      cache: "How cache size affects bandwidth",
    },
    de: {
      kicker: "Technischer Bericht · 27. Dezember 2026",
      title: "Wie BF16 trotz kleiner mittlerer Fehler Rangfolgen und Kristallnachbarn verändert",
      lede: "Das beste Ergebnis blieb in jeder Zeile gleich. Die Reihenfolge dahinter änderte sich. Hätte ich nur Platz eins geprüft, wäre der Fehler unentdeckt geblieben.",
      s1Title: "Ein kleiner Fehler mit sichtbaren Folgen",
      s1Body:
        "Ich habe die Ausgabe der Schichtnormalisierung mit einer Rechnung in doppelter Genauigkeit verglichen. Bei denselben Eingaben habe ich geprüft, welche Einträge in die engere Auswahl kamen und in welcher Reihenfolge. Die Rangfolge und die Kristallstruktur habe ich mit reduzierter Genauigkeit im Benchmark untersucht. Die Strömungssimulation lief mit OpenCL direkt auf einer AMD Radeon RX 6950 XT.",
      s2Title: "Drei verschiedene Prüfungen",
      ranks:
        "Bei 256 Zeilen mit je 4.096 Einträgen betrug der mittlere quadratische Fehler mit BF16 nur 1,131 × 10⁻⁵. Platz eins stimmte immer. Von den ersten 16 Einträgen fanden sich 89,84 % wieder. Die mittlere Rangkorrelation nach Kendall lag bei 0,3536.",
      neighbors:
        "Ich habe 4.096 Atompaare in einer periodischen Zelle untersucht. Bei einem Grenzabstand von 5 Å änderte sich mit BF16 für 2.143 Paare die Entscheidung, ob sie Nachbarn sind. Mit FP32 stimmten alle Entscheidungen mit der Referenz überein.",
      fluid:
        "Nach 200 Schritten auf einem Gitter mit 512 × 512 Zellen erreichte FP32 2.136,54 Millionen Gitteraktualisierungen pro Sekunde, FP64 kam auf 2.087,13. Die relative Massenabweichung betrug bei FP32 etwa 2,47 × 10⁻⁶ und bei FP64 1,84 × 10⁻¹⁴.",
      s3Title: "Was ich heute prüfe",
      s3Body:
        "Ich frage zuerst, welche Entscheidung vom Ergebnis abhängt. Bei einer Rangliste vergleiche ich auch die Reihenfolge hinter Platz eins. Beim Kristall prüfe ich die Nachbarliste, bei der Strömung die Erhaltungsgrößen im Zeitverlauf. Welche Genauigkeit sinnvoll ist, hängt von der Aufgabe und der Hardware ab.",
      data: "Messdaten zur Genauigkeit",
      kernels: "Laufzeiten der GPU-Kernel",
      cache: "Wie der Cache die Bandbreite beeinflusst",
    },
    tr: {
      kicker: "Mühendislik notu · 27 Aralık 2026",
      title:
        "Küçük ortalama hataya rağmen BF16 sıralamayı ve kristal komşuluklarını nasıl değiştirdi?",
      lede: "Her satırda ilk sıradaki öğe aynı kaldı. Sonraki öğelerin sırası değişti. Sadece birinciye baksaydım hatayı kaçıracaktım.",
      s1Title: "Küçük hatanın görünür sonucu",
      s1Body:
        "Katman normalleştirme sonuçlarını çift hassasiyetli bir hesapla karşılaştırdım. Aynı girdilerde hangi öğelerin kısa listeye girdiğine ve nasıl sıralandığına baktım. Sıralama ve kristal testlerinde azaltılmış hassasiyet kullandım. Akış çözücüsünü OpenCL ile doğrudan AMD Radeon RX 6950 XT üzerinde çalıştırdım.",
      s2Title: "Üç ayrı kontrol",
      ranks:
        "Her biri 4.096 öğeli 256 satırda BF16 ile ortalama kare hata 1,131 × 10⁻⁵ oldu. Birinci öğe her seferinde aynıydı. İlk 16 öğenin %89,84’ü listede kaldı. Ortalama Kendall sıra korelasyonu 0,3536 çıktı.",
      neighbors:
        "Periyodik bir hücrede 4.096 atom çiftini inceledim. 5 Å eşik uzaklığında BF16, 2.143 çiftin komşu sayılıp sayılmadığını değiştirdi. FP32 ile bütün kararlar referansla aynıydı.",
      fluid:
        "512 × 512 hücreli bir kafeste 200 adım sonunda FP32 saniyede 2.136,54 milyon, FP64 ise 2.087,13 milyon hücre güncellemesine ulaştı. Bağıl kütle sapması FP32 ile yaklaşık 2,47 × 10⁻⁶ ve FP64 ile 1,84 × 10⁻¹⁴ oldu.",
      s3Title: "Artık neyi kontrol ediyorum?",
      s3Body:
        "Önce sonucun hangi kararı etkilediğine bakıyorum. Sıralamada ilk öğenin yanı sıra diğer öğelerin sırasını, kristalde komşu listesini, akışta ise korunan niceliklerin zaman içindeki değişimini kontrol ediyorum. Gerekli hassasiyet hem probleme hem de donanıma bağlı.",
      data: "Hassasiyet ölçümleri",
      kernels: "GPU çekirdeklerinin süreleri",
      cache: "Önbelleğin bant genişliğine etkisi",
    },
  }[lang];

  return (
    <Layout lang={lang} languages={noteLanguages("bf16-rank-collapse")}>
      <NoteCrumbs lang={lang} slug="bf16-rank-collapse" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.lede}</p>
        </header>

        <section aria-labelledby="bf16-why">
          <h2 id="bf16-why">{copy.s1Title}</h2>
          <p>{copy.s1Body}</p>
        </section>

        <section aria-labelledby="bf16-numbers">
          <h2 id="bf16-numbers">{copy.s2Title}</h2>
          <ul className="plain">
            <li>
              <a href={source}>LayerNorm</a> · {copy.ranks}
            </li>
            <li>
              <a href={source}>PBC</a> · {copy.neighbors}
            </li>
            <li>
              <a href={source}>D2Q9</a> · {copy.fluid}
            </li>
          </ul>
        </section>

        <section aria-labelledby="bf16-guardrails">
          <h2 id="bf16-guardrails">{copy.s3Title}</h2>
          <p>{copy.s3Body}</p>
          <p className="study-links">
            <a href={source}>{copy.data}</a>
            <a href="https://github.com/zuhalsicim/rx6950xt-gpu-kernel-suite/blob/ca870b75d1683dee1ffe2f9e70a901c96a437441/results/rx6950xt_kernels.json">
              {copy.kernels}
            </a>
            <a href={noteLanguages("navi21-infinity-cache-roofline")[lang]}>{copy.cache}</a>
          </p>
        </section>
      </article>
    </Layout>
  );
}
