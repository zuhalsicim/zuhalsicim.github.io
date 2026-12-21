// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function DeadEndsAndRejectedFixesNote({ lang }: { lang: Lang }) {
  const copy = {
    en: {
      kicker: "Engineering postmortem · 10 December 2026",
      title: "Three dead ends and rejected fixes from solver and benchmark audits",
      question:
        "Merged pull requests only show the path that worked. The decisions that matter just as much in engineering are the patches you hold back after testing counterexamples, the limits you refuse to hide, and the baseline checks that catch your own broken setup.",
      sec1Heading: "1. Why I held a PyPSA rolling-horizon patch instead of opening a PR",
      sec1Body:
        "In PyPSA/PyPSA #2073, optimize_with_rolling_horizon with overlap > 0 failed under e_sum_min energy constraints. I reproduced the failure locally with HiGHS and tested the fix proposed on the issue thread (constraining kept snapshots [start, end - overlap) while counting overlap inside the remaining capacity bound). Checking the math against #2073's own minimal reproducer showed a counterexample: later([4, 5]) = 2.0 still gave window [2, 5) a negative target (1.5 - 2.0 = -0.5), committed 0, and left window [4, 6) infeasible. Keeping the bound at end fixed that case but broke exact-capacity networks (p_nom = 0.5, e_sum_min = 3.0). Rather than submitting an incomplete diff, I posted both counterexamples on the issue so maintainers can pick the intended contract first.",
      sec2Heading:
        "2. Why I refused to hide benchmark ceilings in how-many-questions and resumable-eval",
      sec2Body:
        "Clean benchmark prose is tempting to oversell. In how-many-questions, treating 1,034 Spider questions as independent trials makes sign-test power formulas tidy, yet those questions share only 20 underlying SQLite schemas, so clustered correlation shrinks the effective sample size and post-hoc power is circular. In resumable-eval, putting each evaluated item into a single Temporal workflow history generates roughly 12 events per question (12,535 events for 1,034 items), hitting Temporal's 51,200-event ceiling around 4,200 questions without continue-as-new. Both repositories document those exact ceilings and note explicitly that resumable-eval replays local outputs with illustrative pricing rather than live billing.",
      sec3Heading: "3. Catching an empty SQLite database during clinical Text-to-SQL re-scoring",
      sec3Body:
        "While re-scoring 84 raw Bachelor's thesis prediction runs on EHRSQL (MIMIC-IV), the first recomputed baseline differed by 27 points from the thesis's published 31.14% on Arctic-7B f16. Inspecting the SQLite file revealed a schema-only copy with zero rows in all 17 tables (freelist = 8994), where every query silently returned an empty result set. Switching to the intact populated read-only database reproduced 31.14% to the second decimal place before running the extractor fix, which then showed abstention-aware strategies rising from 9.26%-15.28% up to 72.09%. Verifying that the old baseline reproduces first prevented measuring an empty database.",
      takeawayHeading: "What these dead ends share",
      takeawayBody:
        "Every one of these mistakes looked plausible on the first pass: a reasonable-sounding issue fix, a tidy independence assumption, and a valid SQLite file that executed queries without errors. Testing counterexamples and reproducing old baselines before trusting new numbers is what separates real verification from green-looking scripts.",
    },
    de: {
      kicker: "Engineering-Postmortem · 10. Dezember 2026",
      title: "Drei Sackgassen und verworfene Fixes aus Solver- und Benchmark-Prüfungen",
      question:
        "Gemergte Pull Requests zeigen nur den Weg, der am Ende funktionierte. Genauso wichtig im Engineering sind Patches, die man nach Gegenbeispielen zurückhält, Grenzen, die man offen benennt, und Baseline-Prüfungen, die eigene Messfehler abfangen.",
      sec1Heading: "1. Warum ich einen PyPSA-Patch nach zwei Gegenbeispielen zurückhielt",
      sec1Body:
        "In PyPSA/PyPSA #2073 scheiterte optimize_with_rolling_horizon bei overlap > 0 unter e_sum_min-Bedingungen. Ich habe den Fall lokal mit HiGHS reproduziert und den im Issue vorgeschlagenen Fix getestet. Die Rechnung auf dem eigenen Minimalbeispiel von #2073 zeigte ein Gegenbeispiel: later([4, 5]) = 2.0 ergab für Fenster [2, 5) ein negatives Ziel (1,5 - 2,0 = -0,5), setzte 0 und machte Fenster [4, 6) unlösbar. Die Grenze bei end zu belassen brach wiederum exakte Kapazitätsnetze (p_nom = 0,5, e_sum_min = 3,0). Statt einen unvollständigen PR zu öffnen, habe ich beide Gegenbeispiele im Issue dokumentiert, damit die Maintainer zuerst den gewünschten Vertrag festlegen können.",
      sec2Heading: "2. Warum ich Grenzen in how-many-questions und resumable-eval offen benenne",
      sec2Body:
        "In how-many-questions macht die Unabhängigkeitsannahme über 1.034 Spider-Fragen die Power-Rechnung einfach, aber die Fragen teilen sich nur 20 SQLite-Schemata, sodass Cluster-Korrelation die effektive Stichprobengröße verkleinert und Post-hoc-Power zirkulär ist. In resumable-eval erzeugt jede Frage rund 12 Events in einer Temporal-History (12.535 Events bei 1.034 Fragen) und stößt ohne continue-as-new bei rund 4.200 Fragen an Temporals Grenze von 51.200 Events. Beide Repositories nennen diese Grenzen offen und weisen ausdrücklich darauf hin, dass resumable-eval lokale Ausgaben mit Beispielpreisen ohne Live-Abrechnung wiedergibt.",
      sec3Heading:
        "3. Eine leere SQLite-Kopie bei der Nachauswertung der klinischen Text-to-SQL-Thesis",
      sec3Body:
        "Bei der Nachauswertung von 84 rohen Vorhersageläufen meiner Bachelorarbeit auf EHRSQL (MIMIC-IV) wich die erste neu berechnete Baseline um 27 Punkte vom berichteten Wert (31,14 Prozent auf Arctic-7B f16) ab. Ein Blick in die SQLite-Datei zeigte eine reine Schema-Kopie mit null Zeilen in allen 17 Tabellen (freelist = 8994), bei der jede Abfrage fehlerfrei eine leere Menge lieferte. Mit der vollständigen schreibgeschützten Datenbank stimmte die Baseline exakt auf 31,14 Prozent überein, bevor der korrigierte Extraktor zeigte, dass Strategien mit Enthaltung von 9,26 bis 15,28 Prozent auf bis zu 72,09 Prozent steigen.",
      takeawayHeading: "Was diese drei Fälle verbindet",
      takeawayBody:
        "Jeder dieser Irrwege wirkte im ersten Durchlauf plausibel: ein logisch klingender Fix, eine saubere Unabhängigkeitsannahme und eine gültige SQLite-Datei ohne Laufzeitfehler. Gegenbeispiele durchzurechnen und alte Baselines zuerst zu reproduzieren trennt echte Verifikation von Skripten, die nur grün aussehen.",
    },
    tr: {
      kicker: "Mühendislik incelemesi · 10 Aralık 2026",
      title: "Solver ve benchmark denetimlerinden üç çıkmaz yol ve reddedilen düzeltmeler",
      question:
        "Merge edilen pull requestler yalnızca sonunda çalışan yolu gösterir. Mühendislikte en az onun kadar önemli olanlar, karşı örnekleri görünce açmaktan vazgeçtiğiniz yamalar, gizlemeyi reddettiğiniz sınırlar ve kendi hatalı kurulumunuzu yakalayan taban çizgisi kontrolleridir.",
      sec1Heading: "1. İki karşı örnekten sonra PyPSA yamasını neden PR olarak açmadım",
      sec1Body:
        "PyPSA/PyPSA #2073 kaydında overlap > 0 ile çalışan optimize_with_rolling_horizon, e_sum_min enerji kısıtlarında çözümsüz kalıyordu. Hatayı HiGHS ile yerelde yeniden üretip issue içinde önerilen düzeltmeyi denedim. Ancak #2073'ün kendi küçük örneğinde bile later([4, 5]) = 2.0 değeri [2, 5) penceresine negatif hedef (1.5 - 2.0 = -0.5) verip 0 üretim seçiyor ve [4, 6) penceresini yine çözümsüz bırakıyordu. Sınırı end noktasında tutmak ise tam kapasiteli ağları (p_nom = 0.5, e_sum_min = 3.0) bozuyordu. Eksik bir yama göndermek yerine iki karşı örneği issue altına yazıp önce beklenen sözleşmenin netleşmesini bekledim.",
      sec2Heading: "2. how-many-questions ve resumable-eval sınırlarını neden açıkça yazdım",
      sec2Body:
        "how-many-questions içinde 1.034 Spider sorusunu bağımsız denemeler saymak güç hesabını sadeleştirir, fakat sorular yalnızca 20 SQLite şemasını paylaşır; küme korelasyonu etkin örneklem büyüklüğünü küçültür ve sonradan hesaplanan güç döngüseldir. resumable-eval tarafında ise her değerlendirilen soru tek bir Temporal iş akışı geçmişine yaklaşık 12 olay ekler (1.034 soruda 12.535 olay) ve continue-as-new olmadan yaklaşık 4.200 soruda Temporal'ın 51.200 olay sınırına dayanır. Her iki repo da bu sınırları açıkça belgeler ve resumable-eval'in canlı API faturalaması yerine örnek fiyatlarla yerel kayıtları yeniden oynattığını belirtir.",
      sec3Heading: "3. Klinik Text-to-SQL yeniden puanlamasında boş SQLite veritabanını yakalamak",
      sec3Body:
        "EHRSQL (MIMIC-IV) üzerindeki 84 ham lisans tezi tahmin dosyasını yeniden puanlarken ilk yerel çalıştırma, tezde raporlanan Arctic-7B f16 taban çizgisinden (yüzde 31,14) 27 puan saptı. SQLite dosyasını incelediğimde 17 tablonun tamamında sıfır satır bulunan bir şema kopyası (freelist = 8994) olduğunu gördüm; her sorgu hata vermeden boş liste döndürüyordu. Dolu salt-okunur veritabanına geçince taban çizgisi ikinci ondalığa kadar yüzde 31,14 olarak tuttu ve ardından yapılan çıkarıcı düzeltmesi, çekimserlik destekli stratejilerin yüzde 9,26-15,28 bandından yüzde 72,09'a yükseldiğini gösterdi.",
      takeawayHeading: "Bu üç çıkmazın ortak noktası",
      takeawayBody:
        "Üçü de ilk bakışta makul görünüyordu: mantıklı duran bir issue yaması, temiz bir bağımsızlık varsayımı ve hata vermeden çalışan geçerli bir SQLite dosyası. Yeni sayılara güvenmeden önce karşı örnekleri sınamak ve eski taban çizgisini birebir üretmek, gerçek doğrulamayı yalnızca yeşil görünen testlerden ayırır.",
    },
  }[lang];

  return (
    <Layout lang={lang} languages={noteLanguages("dead-ends-and-rejected-fixes")}>
      <NoteCrumbs lang={lang} slug="dead-ends-and-rejected-fixes" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.question}</p>
        </header>

        <section aria-labelledby="de-pypsa">
          <h2 id="de-pypsa">{copy.sec1Heading}</h2>
          <p>{copy.sec1Body}</p>
        </section>

        <section aria-labelledby="de-limits">
          <h2 id="de-limits">{copy.sec2Heading}</h2>
          <p>{copy.sec2Body}</p>
        </section>

        <section aria-labelledby="de-sqlite">
          <h2 id="de-sqlite">{copy.sec3Heading}</h2>
          <p>{copy.sec3Body}</p>
        </section>

        <section aria-labelledby="de-takeaway">
          <h2 id="de-takeaway">{copy.takeawayHeading}</h2>
          <p>{copy.takeawayBody}</p>
        </section>
      </article>
    </Layout>
  );
}
