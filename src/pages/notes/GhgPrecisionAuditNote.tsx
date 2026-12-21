// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NOTE_CHROME, NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function GhgPrecisionAuditNote({ lang }: { lang: Lang }) {
  const chrome = NOTE_CHROME[lang];
  const copy = {
    en: {
      title:
        "Atmospheric greenhouse gas and pressure precision audit: where float32 and CF int16 packing erase background drift",
      setupHeading: "Experimental setup",
      setupBody:
        "Over 8,760 hourly steps on a 256-cell domain (70 percent weak ocean or background cells and 30 percent active land or plume cells), we compare five reduced-precision pipelines against an exact float64 accumulation: raw float32 state, float64 tendencies stored back into float32 state, daily CF-1.8 int16 scale-offset checkpoint packing, float32 anomaly storage (x minus reference background), and float32 Kahan compensated summation.",
      figAlt:
        "Bar charts comparing hourly updates silently rounded to zero and background-cell annual drift relative error across column CO2, column CH4, and surface pressure.",
      figCaption:
        "Left: fraction of hourly updates silently rounded to zero. Right: relative annual drift error over the 70 percent low-flux ocean and background cells (log scale).",
      resultsHeading: "Verified measurements",
      takeawayHeading: "Why bulk global checks miss this",
      takeawayBody:
        "A global domain average is dominated by high-flux land and plume cells, so a 0.086 percent global CO2 bias looks harmless on a summary dashboard. Inside the 70 percent background cells that anchor inverse flux inversions, however, float32 rounding and repeated 16-bit scale-offset checkpointing quietly wipe out slow secular trends. Storing the anomaly relative to a fixed reference background keeps the same 32-bit memory footprint while recovering near-float64 fidelity.",
    },
    de: {
      title:
        "Präzisionsprüfung für atmosphärische Treibhausgase und Luftdruck: wo float32 und CF-int16-Packing Hintergrunddrift auslöschen",
      setupHeading: "Versuchsaufbau",
      setupBody:
        "Über 8.760 stündliche Schritte auf einem Gebiet aus 256 Zellen (70 Prozent schwache Ozean- oder Hintergrundzellen und 30 Prozent aktive Land- oder Fahnenzellen) vergleichen wir fünf Pipelines mit reduzierter Präzision gegen eine exakte float64-Akkumulation: rohen float32-Zustand, float64-Tendenzen zurückgeschrieben in einen float32-Zustand, tägliches CF-1.8-int16-Scale-Offset-Checkpoint-Packing, float32-Anomaliespeicherung (x minus Referenzhintergrund) sowie kompensierte Kahan-Summation in float32.",
      figAlt:
        "Balkendiagramme zum Vergleich der stillschweigend auf Null gerundeten stündlichen Updates und des relativen jährlichen Driftfehlers in Hintergrundzellen für Säulen-CO2, Säulen-CH4 und Bodendruck.",
      figCaption:
        "Links: Anteil der stillschweigend auf Null gerundeten stündlichen Updates. Rechts: relativer jährlicher Driftfehler über den 70 Prozent schwach angetriebenen Ozean- und Hintergrundzellen (logarithmische Skala).",
      resultsHeading: "Geprüfte Messwerte",
      takeawayHeading: "Warum globale Sammelprüfungen das übersehen",
      takeawayBody:
        "Ein globales Gebietsmittel wird von stark angetriebenen Land- und Fahnenzellen dominiert, sodass eine globale CO2-Abweichung von 0,086 Prozent auf einem Übersichts-Dashboard harmlos wirkt. In den 70 Prozent Hintergrundzellen, die inverse Flussabschätzungen verankern, löschen float32-Rundung und wiederholte 16-Bit-Scale-Offset-Checkpoints jedoch stillschweigend langsame langfristige Trends aus. Die Anomalie relativ zu einem festen Referenzhintergrund zu speichern hält denselben 32-Bit-Speicherbedarf ein und stellt nahezu float64-Treue wieder her.",
    },
    tr: {
      title:
        "Atmosferik sera gazı ve basınç precision denetimi: float32 ve CF int16 paketlemesinin arka plan kaymasını sildiği yerler",
      setupHeading: "Deney kurulumu",
      setupBody:
        "256 hücrelik bir alanda (%70 zayıf okyanus veya arka plan hücresi, %30 aktif kara veya duman hücresi) 8.760 saatlik adım boyunca beş düşük hassasiyetli pipeline'ı kesin bir float64 birikimiyle karşılaştırıyoruz: ham float32 durumu, float32 durumuna geri yazılan float64 eğilimleri, günlük CF-1.8 int16 ölçek-kaydırma checkpoint paketlemesi, float32 anomali saklama (x eksi referans arka plan) ve float32 Kahan telafili toplama.",
      figAlt:
        "Sütun CO2, sütun CH4 ve yüzey basıncı genelinde sessizce sıfıra yuvarlanan saatlik güncellemeleri ve arka plan hücrelerindeki yıllık göreli kayma hatasını karşılaştıran çubuk grafikler.",
      figCaption:
        "Sol: sessizce sıfıra yuvarlanan saatlik güncellemelerin oranı. Sağ: %70 oranındaki düşük akılı okyanus ve arka plan hücreleri üzerindeki yıllık göreli kayma hatası (log ölçek).",
      resultsHeading: "Doğrulanmış ölçümler",
      takeawayHeading: "Toplu küresel kontroller bunu neden kaçırıyor",
      takeawayBody:
        "Küresel alan ortalamasına yüksek akılı kara ve duman hücreleri baskın çıkar; bu yüzden %0,086'lık bir küresel CO2 sapması özet panosunda zararsız görünür. Oysa ters akı kestirimlerini sabitleyen %70'lik arka plan hücrelerinde float32 yuvarlaması ve tekrarlı 16-bit ölçek-kaydırma checkpoint'leri yavaş uzun vadeli trendleri sessizce siler. Sabit bir referans arka plana göre anomaliyi saklamak aynı 32-bit bellek ayak izini korurken float64'e yakın sadakati geri kazandırır.",
    },
  }[lang];
  return (
    <Layout lang={lang} languages={noteLanguages("ghg-precision-audit")}>
      <NoteCrumbs lang={lang} slug="ghg-precision-audit" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{chrome.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">
            {lang === "tr" ? (
              <>
                <a href="https://doi.org/10.5281/zenodo.24948705">
                  mixed-precision-stencils (DOI 10.5281/zenodo.24948705)
                </a>{" "}
                çalışmasını sütun CO2 (420 ppm), CH4 (1.920 ppb) ve yüzey basıncının (101.325 Pa)
                bir yıllık saatlik birikimine genişletiyoruz. Küresel ortalamalar neredeyse sağlam
                görünse bile düşük akılı arka plan hücreleri saatlik güncellemelerin %38 ile %54'ünü
                sessizce düşürüyor.
              </>
            ) : lang === "de" ? (
              <>
                Erweiterung von{" "}
                <a href="https://doi.org/10.5281/zenodo.24948705">
                  mixed-precision-stencils (DOI 10.5281/zenodo.24948705)
                </a>{" "}
                auf die einjährige stündliche Akkumulation von Säulen-CO2 (420 ppm), CH4 (1.920 ppb)
                und Bodendruck (101.325 Pa). Selbst wenn globale Mittelwerte fast intakt wirken,
                verwerfen schwach angetriebene Hintergrundzellen stillschweigend 38 bis 54 Prozent
                der stündlichen Updates.
              </>
            ) : (
              <>
                Extending{" "}
                <a href="https://doi.org/10.5281/zenodo.24948705">
                  mixed-precision-stencils (DOI 10.5281/zenodo.24948705)
                </a>{" "}
                to one-year hourly accumulation of column CO2 (420 ppm), CH4 (1,920 ppb), and
                surface pressure (101,325 Pa). Even when global means look almost intact, low-flux
                background cells silently drop 38 to 54 percent of hourly updates.
              </>
            )}
          </p>
        </header>

        <section aria-labelledby="ghg-setup">
          <h2 id="ghg-setup">{copy.setupHeading}</h2>
          <p>{copy.setupBody}</p>
          <figure>
            <img
              src="/ghg-precision-audit.png"
              alt={copy.figAlt}
              width={2070}
              height={828}
              loading="lazy"
            />
            <figcaption>{copy.figCaption}</figcaption>
          </figure>
        </section>

        <section aria-labelledby="ghg-results">
          <h2 id="ghg-results">{copy.resultsHeading}</h2>
          {lang === "tr" ? (
            <ul>
              <li>
                <strong>Sütun CO2 (420 ppm, 1 ULP = 3,05e-5 ppm):</strong> Hem float32 hem karma
                f32-durum/f64-adım saatlik güncellemelerin %43,76'sını düşürüyor (%0,086 küresel
                kayma hatası, %3,03 arka plan hücresi kayma hatası, RMSE 2,58e-3 ppm). Günlük CF
                int16 paketlemesi arka plan hücresi kaymasının %93,60'ını kaybediyor. Anomaliyi (x
                eksi 420 ppm) float32 içinde saklamak RMSE'yi 467 kat düşürerek 5,54e-6 ppm'e
                indiriyor ve %0,000 kayma hatası veriyor.
              </li>
              <li>
                <strong>Sütun CH4 (1.920 ppb, 1 ULP = 1,22e-4 ppb):</strong> Hem float32 hem karma
                f32-durum/f64-adım güncellemelerin %37,75'ini düşürüyor (RMSE 4,46e-3 ppb). Günlük
                CF int16 paketlemesi arka plan hücresi kaymasının %99,98'ini kaybediyor. Anomaliyi
                float32 içinde saklamak RMSE'yi 148 kat düşürerek 3,01e-5 ppb'ye indiriyor ve %0,000
                kayma hatası veriyor.
              </li>
              <li>
                <strong>Yüzey basıncı (101.325 Pa, 1 ULP = 7,81e-3 Pa):</strong> Hem float32 hem
                karma f32-durum/f64-adım güncellemelerin %54,45'ini düşürüyor (%3,22 arka plan
                hücresi kayma hatası, RMSE 0,226 Pa). Günlük CF int16 paketlemesi arka plan hücresi
                kaymasının %100,00'ünü kaybediyor (%11,35 küresel hata, RMSE 4,68 Pa). Anomaliyi
                float32 içinde saklamak RMSE'yi 5.313 kat düşürerek 4,25e-5 Pa'ya indiriyor ve
                %0,000 kayma hatası veriyor.
              </li>
            </ul>
          ) : lang === "de" ? (
            <ul>
              <li>
                <strong>Säulen-CO2 (420 ppm, 1 ULP = 3,05e-5 ppm):</strong> Sowohl float32 als auch
                gemischtes f32-Zustand/f64-Schritt verwerfen 43,76 Prozent der stündlichen Updates
                (0,086 Prozent globaler Driftfehler, 3,03 Prozent Hintergrundzellen-Driftfehler,
                RMSE 2,58e-3 ppm). Tägliches CF-int16-Packing verliert 93,60 Prozent der
                Hintergrundzellen-Drift. Die Anomalie (x minus 420 ppm) in float32 zu speichern
                senkt den RMSE um den Faktor 467 auf 5,54e-6 ppm bei 0,000 Prozent Driftfehler.
              </li>
              <li>
                <strong>Säulen-CH4 (1.920 ppb, 1 ULP = 1,22e-4 ppb):</strong> Sowohl float32 als
                auch gemischtes f32-Zustand/f64-Schritt verwerfen 37,75 Prozent der Updates (RMSE
                4,46e-3 ppb). Tägliches CF-int16-Packing verliert 99,98 Prozent der
                Hintergrundzellen-Drift. Die Anomalie in float32 zu speichern senkt den RMSE um den
                Faktor 148 auf 3,01e-5 ppb bei 0,000 Prozent Driftfehler.
              </li>
              <li>
                <strong>Bodendruck (101.325 Pa, 1 ULP = 7,81e-3 Pa):</strong> Sowohl float32 als
                auch gemischtes f32-Zustand/f64-Schritt verwerfen 54,45 Prozent der Updates (3,22
                Prozent Hintergrundzellen-Driftfehler, RMSE 0,226 Pa). Tägliches CF-int16-Packing
                verliert 100,00 Prozent der Hintergrundzellen-Drift (11,35 Prozent globaler Fehler,
                RMSE 4,68 Pa). Die Anomalie in float32 zu speichern senkt den RMSE um den Faktor
                5.313 auf 4,25e-5 Pa bei 0,000 Prozent Driftfehler.
              </li>
            </ul>
          ) : (
            <ul>
              <li>
                <strong>Column CO2 (420 ppm, 1 ULP = 3.05e-5 ppm):</strong> Both float32 and mixed
                f32-state/f64-step drop 43.76 percent of hourly updates (0.086 percent global drift
                error, 3.03 percent background-cell drift error, RMSE 2.58e-3 ppm). Daily CF int16
                packing loses 93.60 percent of background-cell drift. Storing the anomaly (x minus
                420 ppm) in float32 cuts RMSE 467x to 5.54e-6 ppm with 0.000 percent drift error.
              </li>
              <li>
                <strong>Column CH4 (1,920 ppb, 1 ULP = 1.22e-4 ppb):</strong> Both float32 and mixed
                f32-state/f64-step drop 37.75 percent of updates (RMSE 4.46e-3 ppb). Daily CF int16
                packing loses 99.98 percent of background-cell drift. Storing the anomaly in float32
                cuts RMSE 148x to 3.01e-5 ppb with 0.000 percent drift error.
              </li>
              <li>
                <strong>Surface pressure (101,325 Pa, 1 ULP = 7.81e-3 Pa):</strong> Both float32 and
                mixed f32-state/f64-step drop 54.45 percent of updates (3.22 percent background-cell
                drift error, RMSE 0.226 Pa). Daily CF int16 packing loses 100.00 percent of
                background-cell drift (11.35 percent global error, RMSE 4.68 Pa). Storing the
                anomaly in float32 cuts RMSE 5,313x to 4.25e-5 Pa with 0.000 percent drift error.
              </li>
            </ul>
          )}
        </section>

        <section aria-labelledby="ghg-takeaway">
          <h2 id="ghg-takeaway">{copy.takeawayHeading}</h2>
          <p>{copy.takeawayBody}</p>
        </section>
      </article>
    </Layout>
  );
}
