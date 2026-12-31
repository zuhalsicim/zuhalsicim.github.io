// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { ClaimText } from "../components/ClaimText.tsx";
import { Layout } from "../components/Layout.tsx";
import { SITE_URL } from "../config.ts";
import { CV_LABEL, CV_TEXT_LABEL, cvContent } from "../data/cv.ts";
import { HOURS, INTERESTS, PERSON, PLACE, WORK_INTRO, cvFor } from "../data/profile.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";
import { localPath } from "../routes.ts";

function Resume({ lang }: { lang: Lang }) {
  const cv = cvContent(lang);
  return (
    <article className="career resume">
      <header>
        <p className="career-kicker">{CV_LABEL[lang]}</p>
        <h1>{cv.name}</h1>
        <p className="career-title">{cv.title}</p>
        <p className="career-contact">
          <span>{cv.location}</span>
          <a href={cv.site + "/"}>{new URL(cv.site).hostname}</a>
          <a href={`mailto:${cv.email}`}>{cv.email}</a>
          {cv.links.map(({ label, href }) => (
            <a href={href} key={href} rel="me">
              {label}
            </a>
          ))}
        </p>
        <div className="career-actions">
          <a
            className="btn-primary"
            href={cvFor(lang)}
            hrefLang={lang === "de" ? "de" : "en"}
            download
          >
            {STRINGS[lang].downloadCv}
          </a>
          <a
            className="btn-secondary"
            href={localPath(lang, "/cv/resume.txt")}
            download={`Zuhal_Karadavut_${lang}.txt`}
          >
            {CV_TEXT_LABEL[lang]}
          </a>
          <a href={localPath(lang, "/for-teams/")}>{STRINGS[lang].forTeams}</a>
        </div>
      </header>
      {cv.sections.map(({ title, entries }) => (
        <section key={title}>
          <h2>{title}</h2>
          {entries.map(({ label, href, body }) => (
            <p key={body}>
              {label && (
                <>
                  <strong>{href ? <a href={href}>{label}</a> : label}</strong>
                  {" · "}
                </>
              )}
              <ClaimText
                claim={body}
                sources={href ? { source: { label: label ?? title, url: href } } : {}}
              />
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}

function Hiring({ lang }: { lang: Lang }) {
  function t(en: string, de: string, tr: string) {
    return { en, de, tr }[lang];
  }
  const home = localPath(lang, "/");
  return (
    <article className="career hiring">
      <header>
        <p className="career-kicker">
          {PERSON.name} · {STRINGS[lang].forTeams}
        </p>
        <h1>
          {t(
            "Scientific software and research engineering",
            "Wissenschaftliche Software und Research Engineering",
            "Bilimsel yazılım ve araştırma mühendisliği",
          )}
        </h1>
        <p className="career-title">{INTERESTS[lang]}</p>
        <p>{PLACE[lang]}.</p>
        <p>{HOURS[lang]}</p>
        <div className="career-actions">
          <a className="btn-primary" href={`mailto:${PERSON.email}`}>
            {PERSON.email}
          </a>
          <a className="btn-secondary" href={localPath(lang, "/cv/")}>
            {CV_LABEL[lang]}
          </a>
          <a href={PERSON.cv} hrefLang="en" lang="en">
            CV (PDF, English)
          </a>
          <a href={PERSON.cvDe} hrefLang="de" lang="de">
            Lebenslauf (PDF, Deutsch)
          </a>
        </div>
      </header>

      <section>
        <h2>{t("Production engineering", "Berufspraxis", "Üretim ortamında yazılım")}</h2>
        <p>{WORK_INTRO[lang]}</p>
        <p>
          {t(
            "A table can look fine after OCR even when a value has moved to the wrong column. I built checks against the source document to catch extraction errors. For language models I built a regression suite that combines deterministic tests with an evaluator calibrated against human judgments.",
            "Nach der Texterkennung kann eine Tabelle richtig aussehen, obwohl ein Wert in die falsche Spalte geraten ist. Deshalb habe ich Prüfungen gegen das Originaldokument eingebaut. Für Sprachmodelle habe ich Regressionstests entwickelt, die feste Regeln mit einer an menschlichen Urteilen kalibrierten Bewertung verbinden.",
            "OCR sonrasında bir değer yanlış sütuna geçmiş olsa bile tablo doğru görünebilir. Bu hataları yakalamak için kaynak belgeyle karşılaştıran kontroller geliştirdim. Dil modelleri için sabit kuralları insan değerlendirmelerine göre kalibre edilmiş bir modelle birleştiren regresyon testleri yazdım.",
          )}
        </p>
        <a href={home + "#work"}>
          {t(
            "More about my work at Inosoft",
            "Mehr zu meiner Arbeit bei Inosoft",
            "Inosoft'taki çalışmalarım",
          )}
        </a>
        {" · "}
        <a href={home + "projects/how-many-questions/"}>
          {t(
            "How many test cases are enough?",
            "Wie viele Testfälle reichen aus?",
            "Kaç test örneği yeterli?",
          )}
        </a>
      </section>

      <section>
        <h2>
          {t(
            "Open source and independent research",
            "Open Source und eigene Forschung",
            "Açık kaynak ve bağımsız araştırma",
          )}
        </h2>
        <h3>
          {t(
            "Simulation and numerical methods",
            "Simulation und numerische Methoden",
            "Simülasyon ve sayısal yöntemler",
          )}
        </h3>
        <p>
          {t(
            "In PhiFlow, a fluid solver used the wrong intermediate value in its last Runge-Kutta stage. I traced the loss of accuracy and tested the fix against the known decay of a shear wave. In Proxima Fusion’s raytrax, I worked on a different source of error, a Bessel function evaluation that became unstable for large arguments.",
            "Im Strömungslöser von PhiFlow wurde in der letzten Runge-Kutta-Stufe der falsche Zwischenwert verwendet. Ich habe die Ursache gefunden und die Korrektur anhand einer abklingenden Scherwelle geprüft. In raytrax von Proxima Fusion habe ich die Auswertung von Besselfunktionen für große Argumente stabilisiert.",
            "PhiFlow'un akış çözücüsü son Runge-Kutta aşamasında yanlış ara değeri kullanıyordu. Sorunu bulup düzeltmeyi sönümlenen bir kayma dalgasıyla sınadım. Proxima Fusion'ın raytrax projesinde ise büyük argümanlarda Bessel fonksiyonu hesabını kararlı hale getirdim.",
          )}
        </p>
        <p className="career-links">
          <a href="https://github.com/tum-pbs/PhiFlow/pull/219">PhiFlow #219</a>
          <a href="https://github.com/proximafusion/raytrax/pull/110">raytrax #110</a>
          <a href="https://github.com/scipy/scipy/pull/26906">SciPy #26906</a>
          <a href={home + "notes/silent-numerical-bugs/"}>
            {t("Six silent bugs", "Sechs unauffällige Fehler", "Altı sessiz hata")}
          </a>
          <a href={home + "projects/differentiable-optics/"}>
            {t("Laser beam design", "Laserstrahlformung", "Lazer ışını tasarımı")}
          </a>
        </p>
        <h3>
          {t(
            "Scientific machine learning",
            "Maschinelles Lernen in der Forschung",
            "Bilimsel makine öğrenmesi",
          )}
        </h3>
        <p>
          {t(
            "In Tunnel-Taught, I trained a model to design shapes in a GPU wind tunnel. A check of the training data showed that the model had already seen the test cargo. I repeated the experiment without overlap and reported both results in the preprint. The model lost its lead. You can try the same design problem in your browser.",
            "Für Tunnel-Taught habe ich ein Modell trainiert, das Formen im GPU-Windkanal entwirft. In den Trainingsdaten fand ich die Testladung wieder. Ich habe den Versuch ohne diese Überschneidung wiederholt und beide Ergebnisse im Preprint dokumentiert. Das Modell verlor seinen Vorsprung. Die Aufgabe lässt sich im Browser ausprobieren.",
            "Tunnel-Taught projesinde GPU rüzgâr tünelinde tasarım yapan bir model eğittim. Eğitim verilerini denetlerken modelin test yükünü daha önce gördüğünü fark ettim. Örtüşmeyi kaldırıp deneyi tekrarladım ve iki sonucu da ön baskıda paylaştım. Model liderliği kaybetti. Aynı problemi tarayıcınızda deneyebilirsiniz.",
          )}
        </p>
        <p className="career-links">
          <a href="https://arxiv.org/abs/2612.35076">Tunnel-Taught · arXiv</a>
          <a href={SITE_URL + "/tunnel-taught/"}>
            {t("Try the wind tunnel", "Windkanal ausprobieren", "Rüzgâr tünelini dene")}
          </a>
          <a href={home + "projects/cooling-surrogate/"}>
            {t("Thermal model audit", "Wärmemodell prüfen", "Isı modeli denetimi")}
          </a>
          <a href="/blackwell-atlas/">
            {t("GPU precision atlas", "GPU-Präzisionsatlas", "GPU hassasiyet atlası")}
          </a>
        </p>
        <h3>
          {t(
            "Formal verification and databases",
            "Formale Verifikation und Datenbanken",
            "Biçimsel doğrulama ve veri tabanları",
          )}
        </h3>
        <p>
          {t(
            "My thesis at Philipps-Universität Marburg evaluated text-to-SQL by running queries on MIMIC-IV. I now maintain SQL Rewrite Scorecard. One example of why it matters is a left join. Even if a column is declared NOT NULL, an unmatched row can still have NULL on the right. An optimizer that forgets this can silently drop rows.",
            "In meiner Bachelorarbeit an der Philipps-Universität Marburg habe ich von Sprachmodellen erzeugte SQL-Abfragen auf MIMIC-IV ausgeführt. Heute betreue ich SQL Rewrite Scorecard. Ein Beispiel ist der LEFT JOIN. Selbst eine mit NOT NULL deklarierte Spalte kann rechts NULL enthalten, wenn kein Datensatz passt. Übersieht der Optimierer das, können Zeilen verloren gehen.",
            "Philipps-Universität Marburg'daki lisans tezimde modellerin ürettiği SQL sorgularını MIMIC-IV üzerinde çalıştırdım. Şimdi SQL Rewrite Scorecard'ın bakımını yapıyorum. Örneğin LEFT JOIN işleminde sağdaki sütun NOT NULL olarak tanımlansa da eşleşmeyen satırda NULL bulunabilir. Bunu gözden kaçıran bir sorgu iyileştirici satır kaybedebilir.",
          )}
        </p>
        <p className="career-links">
          <a href={SITE_URL + "/sql-rewrite-scorecard/"}>SQL Rewrite Scorecard</a>
          <a href="https://github.com/tobymao/sqlglot/issues/9542">SQLGlot #9542</a>
          <a href="https://github.com/Z3Prover/z3/pull/12293">Z3 #12293</a>
          <a href="https://github.com/zuhalsicim/Text-2-SQL">
            {t("Thesis code", "Code zur Bachelorarbeit", "Tez kodu")}
          </a>
          <a href={home + "notes/sql-engine-divergences/"}>
            {t(
              "How SQL engines sort NaN",
              "Wie SQL-Engines NaN sortieren",
              "SQL motorlarında NaN sıralaması",
            )}
          </a>
        </p>
      </section>
      <section>
        <h2>{t("Working together", "Zusammenarbeit", "Birlikte çalışma")}</h2>
        <p>
          {t(
            "I’m particularly interested in energy, imaging and public-interest software. I work in German and English and speak Turkish as my first language. If your team has a result you need to trust, I’d like to hear how you check it today.",
            "Besonders interessieren mich Energie, Bildgebung und Software für das Gemeinwohl. Ich arbeite auf Deutsch und Englisch. Türkisch ist meine Muttersprache. Mich würde interessieren, auf welche Ergebnisse sich Ihr Team verlassen muss und wie Sie diese heute prüfen.",
            "Özellikle enerji, görüntüleme ve kamu yararına yazılım geliştirmeyle ilgileniyorum. Almanca ve İngilizce çalışıyorum, ana dilim Türkçe. Ekibinizin hangi sonuçlara güvenmesi gerektiğini ve bunları bugün nasıl doğruladığınızı duymak isterim.",
          )}
        </p>
        <p className="career-links">
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          <a href={home + "#open-source"}>{STRINGS[lang].openSource}</a>
          <a href={home + "skills/"}>{STRINGS[lang].skillsNav}</a>
        </p>
      </section>
    </article>
  );
}

export function CareerPage({ lang, page }: { lang: Lang; page: "cv" | "teams" }) {
  const path = page === "cv" ? "/cv/" : "/for-teams/";
  return (
    <Layout
      lang={lang}
      languages={{ en: path, de: localPath("de", path), tr: localPath("tr", path) }}
    >
      {page === "cv" ? <Resume lang={lang} /> : <Hiring lang={lang} />}
    </Layout>
  );
}
