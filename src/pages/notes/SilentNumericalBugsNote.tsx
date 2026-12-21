// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Island } from "../../components/Island.tsx";
import { Layout } from "../../components/Layout.tsx";
import { CASES_BY_LANG } from "../../data/silent-bugs-cases.ts";
import type { Lang } from "../../data/types.ts";
import { NOTE_CHROME, NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function SilentNumericalBugsNote({ lang }: { lang: Lang }) {
  const chrome = NOTE_CHROME[lang];
  const cases = CASES_BY_LANG[lang];
  const copy = {
    en: {
      title: "Six bugs where the code returned a plausible number",
      question:
        "Crashes are easy to notice. The harder bugs in scientific computing and ML pipelines finish with exit code zero, pass basic shape checks, and return numbers that look reasonable until you test a physical or numerical invariant.",
      tryHeading: "Spot the silent bug",
      tryLede:
        "Both snippets exit cleanly and pass shape checks. Click the line that breaks the invariant.",
      patternHeading: "The shared failure mode",
      patternBody:
        "Over the past few months I ran into the same pattern across six different codebases: a fluid solver, a diffusion stencil, a thermal surrogate, an ODE step-size controller, a mass-spectrometry data loader, and an audio request converter. None of them raised an exception on the failing input. Each one quietly degraded an order of accuracy, a conservation law, a data join, or bit depth while keeping its output syntactically valid.",
      takeawayHeading: "What I check first now",
      takeawayBody:
        "Whenever I inspect a numerical solver, data loader, or model pipeline, I look for the cheapest check tied directly to the domain: a convergence-order test for an integrator, a rounding-absorption counter for a stencil, a conservation balance for a surrogate, a physical key check on every join, and a bit-exact round trip across serialization boundaries. Most of these checks take twenty lines of code and catch the exact failures that standard smoke tests leave behind.",
    },
    de: {
      title: "Sechs Fehler, bei denen der Code eine plausible Zahl zurückgab",
      question:
        "Abstürze fallen sofort auf. Die schwierigeren Fehler im wissenschaftlichen Rechnen und in ML-Pipelines enden mit Exit-Code Null, bestehen einfache Formprüfungen und liefern vernünftig wirkende Zahlen, bis man eine physikalische oder numerische Invariante testet.",
      tryHeading: "Den stillen Fehler finden",
      tryLede:
        "Beide Codeabschnitte laufen fehlerfrei durch und bestehen Formprüfungen. Klicken Sie auf die Zeile, die die Invariante verletzt.",
      patternHeading: "Das gemeinsame Fehlermuster",
      patternBody:
        "In den letzten Monaten bin ich in sechs verschiedenen Codebasen auf dasselbe Muster gestoßen: in einem Strömungs-Solver, einem Diffusions-Stencil, einem thermischen Surrogat, einem ODE-Schrittweitenregler, einem Massenspektrometrie-Loader und einem Audio-Konverter. Keines der Programme warf bei der fehlerhaften Eingabe eine Ausnahme. Jedes hielt seine Ausgabe syntaktisch gültig und verschlechterte stillschweigend eine Genauigkeitsordnung, ein Erhaltungsgesetz, eine Datenzuordnung oder die Bittiefe.",
      takeawayHeading: "Was ich jetzt zuerst prüfe",
      takeawayBody:
        "Wenn ich einen numerischen Solver, einen Daten-Loader oder eine Modell-Pipeline prüfe, suche ich nach dem günstigsten Test, der direkt am Fachgebiet hängt: einem Konvergenzordnungstest für einen Integrator, einem Rundungs-Zähler für ein Stencil, einer Erhaltungsbilanz für ein Surrogat, einer physikalischen Schlüsselprüfung an jedem Join und einem bitgenauen Round-Trip über Serialisierungsgrenzen. Die meisten dieser Prüfungen brauchen zwanzig Zeilen Code und fangen genau die Fehler ab, die einfache Smoke-Tests durchlassen.",
    },
    tr: {
      title: "Kodun makul görünen bir sayı döndürdüğü altı hata",
      question:
        "Çökmeleri fark etmek kolaydır. Bilimsel hesaplama ve ML pipeline'larındaki daha zor hatalar sıfır çıkış koduyla biter, temel boyut kontrollerinden geçer ve siz fiziksel ya da nümerik bir değişmezi test edene kadar makul görünen sayılar döndürür.",
      tryHeading: "Sessiz hatayı bulun",
      tryLede:
        "Her iki kod parçası da hatasız tamamlanıyor ve boyut kontrollerinden geçiyor. Değişmezi bozan satıra tıklayın.",
      patternHeading: "Ortak hata mekanizması",
      patternBody:
        "Son birkaç ayda altı farklı kod tabanında aynı örüntüyle karşılaştım: bir akışkan solverı, bir difüzyon stencil'i, bir termal surrogate, bir ODE adım boyutu denetleyicisi, bir kütle spektrometresi veri yükleyicisi ve bir ses isteği dönüştürücüsü. Hiçbiri hatalı girdide istisna fırlatmadı. Her biri çıktısını sözdizimsel olarak geçerli tutarken bir doğruluk mertebesini, bir korunum yasasını, bir veri birleştirmesini ya da bit derinliğini sessizce bozdu.",
      takeawayHeading: "Artık ilk neyi kontrol ediyorum",
      takeawayBody:
        "Bir nümerik solverı, veri yükleyiciyi ya da model pipeline'ını incelediğimde doğrudan alana bağlı en ucuz kontrolü arıyorum: bir integratör için yakınsama mertebesi testi, bir stencil için yuvarlama yutma sayacı, bir surrogate için korunum dengesi, her birleştirmede fiziksel anahtar kontrolü ve serileştirme sınırlarında bit bazında gidiş-dönüş kontrolü. Bu kontrollerin çoğu yirmi satır kod tutuyor ve standart duman testlerinin kaçırdığı tam o hataları yakalıyor.",
    },
  }[lang];
  return (
    <Layout lang={lang} languages={noteLanguages("silent-numerical-bugs")}>
      <NoteCrumbs lang={lang} slug="silent-numerical-bugs" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{chrome.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.question}</p>
        </header>

        <section aria-labelledby="try-it">
          <h2 id="try-it">{copy.tryHeading}</h2>
          <p className="section-lede">{copy.tryLede}</p>
          <Island name="bugPuzzle" lang={lang} />
        </section>

        <section aria-labelledby="pattern">
          <h2 id="pattern">{copy.patternHeading}</h2>
          <p>{copy.patternBody}</p>
        </section>

        {cases.map((item) => (
          <section key={item.id} id={item.id} aria-labelledby={`${item.id}-title`}>
            <h2 id={`${item.id}-title`}>{item.heading}</h2>
            <p className="section-lede">
              <a href={item.href}>{item.where}</a> ({item.status})
            </p>
            <p>{item.mechanism}</p>
            <p>{item.lesson}</p>
          </section>
        ))}

        <section aria-labelledby="takeaway">
          <h2 id="takeaway">{copy.takeawayHeading}</h2>
          <p>{copy.takeawayBody}</p>
        </section>
      </article>
    </Layout>
  );
}
