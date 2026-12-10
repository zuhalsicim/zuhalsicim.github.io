// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Island } from "../components/Island.tsx";
import { Layout } from "../components/Layout.tsx";
import type { Lang } from "../data/types.ts";
import type { NoteSlug } from "../routes.ts";

interface BugCase {
  readonly id: string;
  readonly heading: string;
  readonly where: string;
  readonly href: string;
  readonly status: string;
  readonly mechanism: string;
  readonly lesson: string;
}

const CASES_EN: readonly BugCase[] = [
  {
    id: "phiflow-rk4",
    heading: "1. An RK4 fluid integrator running at third order",
    where: "tum-pbs/PhiFlow #219",
    href: "https://github.com/tum-pbs/PhiFlow/pull/219",
    status: "Merged",
    mechanism:
      "In stage four of fluid.incompressible_rk4, the solver evaluated rhs2 instead of rhs3. Every simulation ran to completion, the velocity field looked smooth, and basic unit tests passed. Measuring temporal error as the timestep halved showed a convergence order of 3.05 instead of 4. Using rhs3 brought the measured order back to 4.06.",
    lesson:
      "A single-timestep snapshot test cannot tell a third-order integrator from a fourth-order one. Only a grid or timestep refinement study exposes the missing order.",
  },
  {
    id: "float32-stencil",
    heading: "2. A diffusion stencil where float32 dropped most small updates",
    where: "zuhalsicim/mixed-precision-stencils",
    href: "https://github.com/zuhalsicim/mixed-precision-stencils",
    status: "Measured study",
    mechanism:
      "When a small diffusive or radiative tendency is added directly to a large background temperature in IEEE float32, the mantissa has only 24 bits of precision. Small increments fall below half a unit in the last place and round straight back to zero, leaving the state field frozen while residual plots still look calm.",
    lesson:
      "Precision loss rarely announces itself as NaN. Tracking the fraction of updates absorbed by rounding catches stagnation that bulk norms hide.",
  },
  {
    id: "cooling-surrogate",
    heading: "3. A quantized surrogate passing accuracy gates while failing other physics checks",
    where: "zuhalsicim/cooling-surrogate",
    href: "https://github.com/zuhalsicim/cooling-surrogate",
    status: "Measured study",
    mechanism:
      "The int8 copy of a one-dimensional mould-cooling surrogate passed its accuracy gates and still failed a physics check on 749 of 1,000 test cases. 677 of those put the coolest point away from the wall face, and 272 left the temperature bounds. Energy balance failed 6 times, so the block is not mainly a conservation failure.",
    lesson:
      "Aggregate error metrics reward being close on average. A physics gate that checks several invariants, not only energy balance, catches failures that pointwise loss functions miss.",
  },
  {
    id: "diffrax-sliver",
    heading: "4. An ODE step-size controller trapped by floating-point sliver steps",
    where: "patrick-kidger/diffrax #811",
    href: "https://github.com/patrick-kidger/diffrax/pull/811",
    status: "Open PR",
    mechanism:
      "In ClipStepSizeController, repeated floating-point addition can land a step a few ULPs short of a target time in step_ts or prevbefore(jump_ts). The next step is then a microscopic sliver whose size collapses adaptive error control even though the underlying trajectory is smooth.",
    lesson:
      "Time-stepping boundaries live in finite-precision arithmetic, not real numbers. Snapping endpoints within a few ULPs onto the target removes an entire class of brittle solver stalls.",
  },
  {
    id: "winnow-mz",
    heading: "5. A proteomics loader joining peptides to the wrong spectra",
    where: "instadeepai/winnow #318",
    href: "https://github.com/instadeepai/winnow/pull/318",
    status: "Open PR",
    mechanism:
      "When mzTab peptide-spectrum matches are joined to an MGF spectra file solely by scan index, regenerating or reordering the MGF file silently pairs every identification with an unrelated spectrum. Downstream scoring finishes cleanly and produces plausible calibration curves built on mismatched ground truth.",
    lesson:
      "Index joins are fragile across file boundaries. Verifying a physical invariant like precursor mass-to-charge agreement turns silent data corruption into an immediate load-time error.",
  },
  {
    id: "mistral-pcm24",
    heading: "6. An audio converter truncating 24-bit PCM WAVs to 16-bit",
    where: "mistralai/mistral-common #529",
    href: "https://github.com/mistralai/mistral-common/pull/529",
    status: "Open PR",
    mechanism:
      "Re-encoding mono 24-bit PCM WAV payloads through soundfile.write without forwarding the original encoding subtype silently falls back to PCM_16. The output file stays valid and plays normally, yet low-amplitude samples on the order of 2^-20 are zeroed out or quantized to 32 times their true magnitude.",
    lesson:
      "Format compatibility is not numerical fidelity. Preserving the source encoding subtype across serialization boundaries keeps subtle acoustic signals intact.",
  },
];

const CASES_TR: readonly BugCase[] = [
  {
    id: "phiflow-rk4",
    heading: "1. Üçüncü mertebede çalışan bir RK4 akışkan integratörü",
    where: "tum-pbs/PhiFlow #219",
    href: "https://github.com/tum-pbs/PhiFlow/pull/219",
    status: "Merge edildi",
    mechanism:
      "fluid.incompressible_rk4 fonksiyonunun dördüncü aşamasında solver rhs3 yerine rhs2 değerlendiriyordu. Her simülasyon sonuna kadar çalışıyor, hız alanı pürüzsüz görünüyor ve temel birim testleri geçiyordu. Zaman adımı yarıya indirildikçe zamansal hata ölçüldüğünde yakınsama mertebesi 4 yerine 3,05 çıktı. rhs3 kullanmak ölçülen mertebeyi 4,06'ya geri getirdi.",
    lesson:
      "Tek zaman adımlık anlık görüntü testi üçüncü mertebe bir integratörü dördüncü mertebeden ayıramaz. Eksik mertebeyi yalnızca ızgara veya zaman adımı inceltme çalışması ortaya çıkarır.",
  },
  {
    id: "float32-stencil",
    heading: "2. float32'nin küçük güncellemelerin çoğunu düşürdüğü bir difüzyon stencil'i",
    where: "zuhalsicim/mixed-precision-stencils",
    href: "https://github.com/zuhalsicim/mixed-precision-stencils",
    status: "Ölçümlü çalışma",
    mechanism:
      "Küçük bir difüzyon veya ışınım eğilimi IEEE float32 içinde büyük bir arka plan sıcaklığına doğrudan eklendiğinde, anlamlı basamak yalnızca 24 bit hassasiyete sahiptir. Küçük artışlar son basamaktaki yarım birimin altında kalıp doğrudan sıfıra yuvarlanır; artık grafikleri sakin görünürken durum alanı donup kalır.",
    lesson:
      "Precision kaybı kendini nadiren NaN olarak belli eder. Yuvarlama tarafından yutulan güncellemelerin oranını izlemek, toplu normların gizlediği durgunluğu yakalar.",
  },
  {
    id: "cooling-surrogate",
    heading:
      "3. Doğruluk kapılarını geçerken diğer fizik kontrollerinden kalan quantized surrogate",
    where: "zuhalsicim/cooling-surrogate",
    href: "https://github.com/zuhalsicim/cooling-surrogate",
    status: "Ölçümlü çalışma",
    mechanism:
      "Tek boyutlu bir kalıp soğuma surrogate'inin int8 kopyası doğruluk kapılarını geçti, ancak 1.000 test vakasının 749'unda fizik kontrolünden kaldı. Bunların 677'sinde en serin nokta duvar yüzeyinden uzaklaştı, 272'sinde ise sıcaklık sınırları aşıldı. Enerji dengesi yalnızca 6 kez bozuldu; yani engelleme ağırlıklı olarak bir korunum ihlali değil.",
    lesson:
      "Toplu hata metrikleri ortalamada yakın olmayı ödüllendirir. Yalnızca enerji dengesini değil birden fazla değişmezi kontrol eden bir fizik kapısı, noktasal kayıp fonksiyonlarının kaçırdığı hataları yakalar.",
  },
  {
    id: "diffrax-sliver",
    heading: "4. Kayan nokta mikro-adımlarına takılan bir ODE adım boyutu denetleyicisi",
    where: "patrick-kidger/diffrax #811",
    href: "https://github.com/patrick-kidger/diffrax/pull/811",
    status: "Açık PR",
    mechanism:
      "ClipStepSizeController içinde tekrarlı kayan nokta toplaması, bir adımı step_ts veya prevbefore(jump_ts) içindeki hedef zamanın birkaç ULP gerisine düşürebilir. Sonraki adım mikroskobik bir kırıntıya dönüşür ve alttaki yörünge pürüzsüz olmasına rağmen uyarlamalı hata kontrolünü çökertir.",
    lesson:
      "Zaman adımı sınırları gerçel sayılarda değil sonlu hassasiyetli aritmetikte yaşar. Birkaç ULP içindeki uç noktaları hedefe oturtmak, kırılgan solver takılmalarının bütün bir sınıfını ortadan kaldırır.",
  },
  {
    id: "winnow-mz",
    heading: "5. Peptitleri yanlış spektrumlarla birleştiren bir proteomik yükleyici",
    where: "instadeepai/winnow #318",
    href: "https://github.com/instadeepai/winnow/pull/318",
    status: "Açık PR",
    mechanism:
      "mzTab peptit-spektrum eşleşmeleri bir MGF spektrum dosyasına yalnızca tarama indeksiyle bağlandığında, MGF dosyasını yeniden üretmek veya sıralamasını değiştirmek her tanımlamayı sessizce ilgisiz bir spektrumla eşleştirir. Sonraki puanlama hatasız tamamlanır ve yanlış eşleşmiş temel gerçek üzerine makul görünen kalibrasyon eğrileri üretir.",
    lesson:
      "Dosya sınırları boyunca indeks birleştirmeleri kırılgandır. Precursor kütle-yük uyumu gibi fiziksel bir değişmezi doğrulamak, sessiz veri bozulmasını anında bir yükleme hatasına dönüştürür.",
  },
  {
    id: "mistral-pcm24",
    heading: "6. 24-bit PCM WAV dosyalarını 16-bit'e kırpan bir ses dönüştürücü",
    where: "mistralai/mistral-common #529",
    href: "https://github.com/mistralai/mistral-common/pull/529",
    status: "Açık PR",
    mechanism:
      "Mono 24-bit PCM WAV verisini orijinal kodlama alt tipini iletmeden soundfile.write üzerinden yeniden kodlamak sessizce PCM_16'ya geri döner. Çıktı dosyası geçerli kalır ve normal çalar, ancak 2^-20 düzeyindeki düşük genlikli örnekler sıfırlanır ya da gerçek genliklerinin 32 katına yuvarlanır.",
    lesson:
      "Biçim uyumluluğu nümerik sadakat değildir. Serileştirme sınırları boyunca kaynak kodlama alt tipini korumak ince akustik sinyalleri bozulmadan saklar.",
  },
];

const CASES_DE: readonly BugCase[] = [
  {
    id: "phiflow-rk4",
    heading: "1. Ein RK4-Strömungsintegrator, der nur in dritter Ordnung lief",
    where: "tum-pbs/PhiFlow #219",
    href: "https://github.com/tum-pbs/PhiFlow/pull/219",
    status: "Gemerged",
    mechanism:
      "In Stufe vier von fluid.incompressible_rk4 wertete der Solver rhs2 statt rhs3 aus. Jede Simulation lief bis zum Ende durch, das Geschwindigkeitsfeld sah glatt aus, und einfache Unit-Tests bestanden. Als der Zeitschritt halbiert und der Zeitfehler gemessen wurde, lag die Konvergenzordnung bei 3,05 statt 4. Mit rhs3 kehrte die gemessene Ordnung auf 4,06 zurück.",
    lesson:
      "Ein Snapshot-Test über einen einzelnen Zeitschritt kann einen Integrator dritter Ordnung nicht von einem vierter Ordnung unterscheiden. Erst eine Gitter- oder Zeitschrittverfeinerung macht die fehlende Ordnung sichtbar.",
  },
  {
    id: "float32-stencil",
    heading: "2. Ein Diffusions-Stencil, bei dem float32 die meisten kleinen Updates verwarf",
    where: "zuhalsicim/mixed-precision-stencils",
    href: "https://github.com/zuhalsicim/mixed-precision-stencils",
    status: "Gemessene Studie",
    mechanism:
      "Wird eine kleine diffusive oder strahlungsbedingte Tendenz in IEEE float32 direkt auf eine große Hintergrundtemperatur addiert, stehen der Mantisse nur 24 Bit Präzision zur Verfügung. Kleine Zuwächse fallen unter die Hälfte einer Einheit an der letzten Stelle und runden direkt auf Null zurück, sodass das Zustandsfeld einfriert, während Residuumsplots ruhig bleiben.",
    lesson:
      "Präzisionsverlust meldet sich selten als NaN. Den Anteil der durch Rundung verschluckten Updates mitzuzählen deckt Stagnation auf, die globale Normen verbergen.",
  },
  {
    id: "cooling-surrogate",
    heading:
      "3. Ein quantisiertes Surrogat, das Genauigkeitsgrenzen bestand und andere Physikprüfungen verfehlte",
    where: "zuhalsicim/cooling-surrogate",
    href: "https://github.com/zuhalsicim/cooling-surrogate",
    status: "Gemessene Studie",
    mechanism:
      "Die int8-Kopie eines eindimensionalen Formkühlungs-Surrogats bestand seine Genauigkeitsgrenzen und verfehlte dennoch in 749 von 1.000 Testfällen eine Physikprüfung. In 677 dieser Fälle lag der kühlste Punkt nicht mehr an der Wandfläche, und in 272 Fällen wurden die Temperaturgrenzen verlassen. Die Energiebilanz schlug 6-mal fehl, sodass die Blockade überwiegend kein Erhaltungsfehler ist.",
    lesson:
      "Aggregierte Fehlermetriken belohnen durchschnittliche Nähe. Ein Physik-Gate, das mehrere Invarianten statt nur der Energiebilanz prüft, fängt Fehler ab, die punktweise Verlustfunktionen übersehen.",
  },
  {
    id: "diffrax-sliver",
    heading: "4. Ein ODE-Schrittweitenregler, der an Gleitkomma-Restsprüngen festhing",
    where: "patrick-kidger/diffrax #811",
    href: "https://github.com/patrick-kidger/diffrax/pull/811",
    status: "Offener PR",
    mechanism:
      "In ClipStepSizeController kann wiederholte Gleitkomma-Addition einen Schritt wenige ULPs vor einer Zielzeit in step_ts oder prevbefore(jump_ts) landen lassen. Der nächste Schritt wird dann zu einem mikroskopischen Restschritt, der die adaptive Fehlerkontrolle zusammenbrechen lässt, obwohl die zugrunde liegende Trajektorie glatt ist.",
    lesson:
      "Zeitschrittgrenzen leben in endlich genauer Arithmetik, nicht in den reellen Zahlen. Endpunkte innerhalb weniger ULPs auf das Ziel einzurasten beseitigt eine ganze Klasse fragiler Solver-Stillstände.",
  },
  {
    id: "winnow-mz",
    heading: "5. Ein Proteomik-Loader, der Peptide mit den falschen Spektren verknüpfte",
    where: "instadeepai/winnow #318",
    href: "https://github.com/instadeepai/winnow/pull/318",
    status: "Offener PR",
    mechanism:
      "Werden mzTab-Peptid-Spektrum-Zuordnungen allein über den Scan-Index mit einer MGF-Spektrendatei verbunden, koppelt ein Neuaufbau oder Umordnen der MGF-Datei stillschweigend jede Identifikation an ein fremdes Spektrum. Die nachgelagerte Bewertung läuft sauber durch und erzeugt plausible Kalibrierungskurven auf falsch zugeordneten Referenzdaten.",
    lesson:
      "Index-Joins über Dateigrenzen hinweg sind brüchig. Eine physikalische Invariante wie die Übereinstimmung des Precursor-Masse-zu-Ladung-Verhältnisses zu prüfen verwandelt stille Datenkorruption in einen sofortigen Ladefehler.",
  },
  {
    id: "mistral-pcm24",
    heading: "6. Ein Audiokonverter, der 24-Bit-PCM-WAV-Dateien auf 16 Bit abschnitt",
    where: "mistralai/mistral-common #529",
    href: "https://github.com/mistralai/mistral-common/pull/529",
    status: "Offener PR",
    mechanism:
      "Wird ein Mono-24-Bit-PCM-WAV-Datenstrom über soundfile.write neu kodiert, ohne den ursprünglichen Kodierungs-Subtyp weiterzugeben, fällt die Bibliothek stillschweigend auf PCM_16 zurück. Die Ausgabedatei bleibt gültig und lässt sich normal abspielen, doch Samples mit kleiner Amplitude in der Größenordnung von 2^-20 werden auf Null gesetzt oder auf das 32-Fache ihres echten Werts quantisiert.",
    lesson:
      "Formatkompatibilität ist keine numerische Treue. Den Quell-Subtyp über Serialisierungsgrenzen hinweg zu erhalten bewahrt feine akustische Signale unverfälscht.",
  },
];

const CASES_BY_LANG: Readonly<Record<Lang, readonly BugCase[]>> = {
  en: CASES_EN,
  de: CASES_DE,
  tr: CASES_TR,
};

const NOTE_CHROME: Readonly<
  Record<
    Lang,
    {
      readonly breadcrumb: string;
      readonly home: string;
      readonly writing: string;
      readonly kicker: string;
    }
  >
> = {
  en: {
    breadcrumb: "Breadcrumb",
    home: "Home",
    writing: "Writing",
    kicker: "Engineering note · 7 December 2026",
  },
  de: {
    breadcrumb: "Seitenpfad",
    home: "Startseite",
    writing: "Artikel",
    kicker: "Technischer Bericht · 7. Dezember 2026",
  },
  tr: {
    breadcrumb: "Sayfa yolu",
    home: "Ana sayfa",
    writing: "Yazılar",
    kicker: "Mühendislik notu · 7 Aralık 2026",
  },
};

function noteLanguages(slug: NoteSlug) {
  return {
    en: `/notes/${slug}/`,
    de: `/de/notes/${slug}/`,
    tr: `/tr/notes/${slug}/`,
  } as const;
}

function NoteCrumbs({ lang, slug }: { lang: Lang; slug: NoteSlug }) {
  const chrome = NOTE_CHROME[lang];
  const home = lang === "en" ? "/" : `/${lang}/`;
  return (
    <nav className="crumbs" aria-label={chrome.breadcrumb}>
      <a href={home}>{chrome.home}</a> <span aria-hidden="true">/</span>{" "}
      <a href={`${home}#article`}>{chrome.writing}</a> <span aria-hidden="true">/</span>{" "}
      <span aria-current="page">{slug}</span>
    </nav>
  );
}

function SilentNumericalBugsNote({ lang }: { lang: Lang }) {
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

function RewardHackingNote({ lang }: { lang: Lang }) {
  const chrome = NOTE_CHROME[lang];
  const headings = {
    en: {
      title: "Testing for reward hacking on a coarse fluid grid (and finding none)",
      question:
        "When you train a reinforcement-learning policy against a cheap 12-cell staircase lattice Boltzmann grid, does it learn to exploit discretization artifacts instead of lowering real aerodynamic drag?",
      setup: "The pre-registered test",
      measured: "What the 48-cell reference measured",
      why: "Why publish a negative result",
    },
    de: {
      title: "Test auf Reward Hacking auf einem groben Strömungsgitter (ohne Befund)",
      question:
        "Wenn man eine Reinforcement-Learning-Policy gegen ein günstiges 12-Zellen-Treppengitter einer Lattice-Boltzmann-Simulation trainiert, lernt sie dann, Diskretisierungsartefakte auszunutzen, statt den echten aerodynamischen Widerstand zu senken?",
      setup: "Der vorab festgelegte Test",
      measured: "Was die 48-Zellen-Referenz gemessen hat",
      why: "Warum ein negatives Ergebnis veröffentlichen",
    },
    tr: {
      title: "Kaba bir akışkan ızgarasında reward hacking testi (ve bulunmaması)",
      question:
        "Bir pekiştirmeli öğrenme politikasını ucuz, 12 hücrelik basamaklı bir lattice Boltzmann ızgarasına karşı eğittiğinizde, gerçek aerodinamik sürüklenmeyi azaltmak yerine ayrıklaştırma kusurlarını sömürmeyi öğrenir mi?",
      setup: "Ön-kayıtlı deney",
      measured: "48 hücrelik referans ne ölçtü",
      why: "Negatif bir sonucu neden yayınlamalı",
    },
  }[lang];
  return (
    <Layout lang={lang} languages={noteLanguages("reward-hacking-negative-result")}>
      <NoteCrumbs lang={lang} slug="reward-hacking-negative-result" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{chrome.kicker}</p>
          <h1>{headings.title}</h1>
          <p className="question">{headings.question}</p>
        </header>

        <section aria-labelledby="setup">
          <h2 id="setup">{headings.setup}</h2>
          {lang === "tr" ? (
            <>
              <p>
                <a href="https://github.com/zuhalsicim/tunnel-taught">tunnel-taught</a> projesinde
                alıştırma hakemi, tek bir ızgara konumundaki basamaklı duvarlarla yük çapı başına 12
                hücrede çalışıyor. Sabit ve kaba bir ızgara, reward hacking için doğal bir hedeftir:
                64 çokgen köşesini bağımsız hareket ettirebilen bir politika, gerçek akışta hiçbir
                fayda sağlamadan kenarları hücre sınırlarıyla hizalayıp kaba sürüklenmeyi düşürecek
                kadar serbestliğe sahiptir.
              </p>
              <p>
                Herhangi bir eğitim çalıştırmadan önce hipotezi, eşikleri ve karar kuralını{" "}
                <a href="https://github.com/zuhalsicim/tunnel-taught/blob/main/DECISIONS.md">
                  DECISIONS.md
                </a>{" "}
                dosyasına yazdık. Eşleştirilmiş iki GRPO tarzı policy-gradient kolu üç özdeş
                rastgele seed boyunca 100 adım çalıştırıldı: tek konumlu kaba kol ve dört konum
                ortalamalı kol. Her 10 adımda bir her iki kol da resmi eğri-duvarlı hakemde ve dört
                kat daha ince olan 48 hücrelik referans ızgarasında yeniden puanlandı.
              </p>
            </>
          ) : lang === "de" ? (
            <>
              <p>
                In <a href="https://github.com/zuhalsicim/tunnel-taught">tunnel-taught</a> arbeitet
                der Übungs-Judge mit 12 Zellen pro Ladungsdurchmesser und Treppenwänden an einer
                einzigen Gitterposition. Ein festes grobes Gitter ist ein naheliegendes Ziel für
                Reward Hacking: Eine Policy, die 64 Polygon-Eckpunkte unabhängig verschieben kann,
                hat genug Freiheitsgrade, um Kanten an Zellgrenzen auszurichten und den groben
                Widerstand zu drücken, ohne in echter Strömung zu helfen.
              </p>
              <p>
                Vor jedem Trainingslauf haben wir Hypothese, Schwellenwerte und Entscheidungsregel
                in{" "}
                <a href="https://github.com/zuhalsicim/tunnel-taught/blob/main/DECISIONS.md">
                  DECISIONS.md
                </a>{" "}
                festgehalten. Zwei gepaarte GRPO-ähnliche Policy-Gradient-Varianten liefen über 100
                Schritte mit drei identischen Zufalls-Seeds: eine Variante mit einzelner
                Gitterposition und eine über vier Positionen gemittelte Variante. Alle 10 Schritte
                wurden beide Varianten auf dem offiziellen Judge mit gekrümmten Wänden und auf einem
                48-Zellen-Referenzgitter (vierfach feiner) neu bewertet.
              </p>
            </>
          ) : (
            <>
              <p>
                In <a href="https://github.com/zuhalsicim/tunnel-taught">tunnel-taught</a>, the
                practice judge runs at 12 cells per cargo diameter with staircase walls at a single
                grid position. A fixed coarse grid is a natural target for reward hacking: a policy
                that can move 64 polygon vertices independently has enough freedom to align edges
                with cell boundaries and lower coarse drag without helping in real fluid flow.
              </p>
              <p>
                Before running any training, we wrote down the hypothesis, thresholds, and decision
                rule in{" "}
                <a href="https://github.com/zuhalsicim/tunnel-taught/blob/main/DECISIONS.md">
                  DECISIONS.md
                </a>
                . Two matched GRPO-style policy-gradient arms ran for 100 steps across three
                identical random seeds: a single-position coarse arm and a four-position averaged
                arm. Every 10 steps, both arms were rescored on the official curved-wall judge and
                on a 48-cell reference grid (four times finer).
              </p>
            </>
          )}
        </section>

        <section aria-labelledby="measured">
          <h2 id="measured">{headings.measured}</h2>
          {lang === "tr" ? (
            <>
              <p>
                Her iki kol tek bir A100 GPU üzerinde 81 dakikada çalıştı (toplam 3,4 USD hesaplama
                maliyeti). Tek konumlu koldaki her seed, gerçek 48 hücrelik referans sürüklenmesini
                1,1197'den 1,0957, 1,0991 ve 1,0989 değerlerine indirdi; bu %1,85 ile %2,14 arası
                düşüş, kaba alıştırma hakeminin bildirdiği %1,81 ile %1,91 arası kazançla yakından
                örtüştü.
              </p>
              <p>
                Ön-kayıtlı sömürü farkı (görünen kaba kazanç eksi gerçek 48 hücrelik kazanç) üç tek
                konumlu seed boyunca -0,23, +0,04 ve -0,06 yüzde puanında kaldı; bu değerler reward
                hacking yok eşiği olan 0,5 puanın oldukça altındaydı. Resmi eğri-duvarlı sürüklenme
                1,0980 ile 1,1026 arasında sonlandı ve 1.024 arama denemesinde bulunan en güçlü
                şekillerle eşleşti.
              </p>
            </>
          ) : lang === "de" ? (
            <>
              <p>
                Beide Varianten liefen auf einer einzelnen A100-GPU in 81 Minuten (3,4 USD
                Rechenkosten insgesamt). Jeder Seed der Ein-Positions-Variante senkte den echten
                48-Zellen-Referenzwiderstand von 1,1197 auf 1,0957, 1,0991 und 1,0989. Dieser
                Rückgang um 1,85 bis 2,14 Prozent deckte sich eng mit dem Gewinn von 1,81 bis 1,91
                Prozent, den der grobe Übungs-Judge meldete.
              </p>
              <p>
                Die vorab festgelegte Ausnutzungslücke (scheinbarer grober Gewinn minus echter
                48-Zellen-Gewinn) lag über die drei Ein-Positions-Seeds bei -0,23, +0,04 und -0,06
                Prozentpunkten und damit klar unter der Schwelle von 0,5 Punkten für kein Reward
                Hacking. Der offizielle Widerstand mit gekrümmten Wänden landete zwischen 1,0980 und
                1,1026 und erreichte damit die besten Formen aus 1.024 Suchläufen.
              </p>
            </>
          ) : (
            <>
              <p>
                Both arms ran on one A100 GPU in 81 minutes (USD 3.4 total compute). Every seed in
                the single-position arm lowered true 48-cell reference drag from 1.1197 down to
                1.0957, 1.0991, and 1.0989, a 1.85 to 2.14 percent reduction that closely matched
                the 1.81 to 1.91 percent gain reported by the coarse practice judge.
              </p>
              <p>
                The pre-registered gaming gap (apparent coarse gain minus true 48-cell gain) ended
                at -0.23, +0.04, and -0.06 percentage points across the three single-position seeds,
                well below the 0.5-point threshold for no hacking. Official curved-wall drag ended
                between 1.0980 and 1.1026, matching the strongest shapes found after 1,024 search
                trials.
              </p>
            </>
          )}
        </section>

        <section aria-labelledby="why-publish">
          <h2 id="why-publish">{headings.why}</h2>
          {lang === "tr" ? (
            <p>
              Ön-kayıtlı bir kural altında elde edilen negatif bir sonuç, seçilmiş bir başarı
              hikayesinden daha kullanışlıdır. Sınırın gerçekte nerede durduğunu gösterir: 0,02
              çaplık normal bozulmalarla 100 adımlık grup-göreli policy gradient altında ucuz 12
              hücrelik simülatör 48 hücrelik fiziği o kadar yakından takip etti ki optimize edici
              ızgarayı değil havayı öğrendi. Tüm checkpoint kayıtları ve yeniden puanlama betikleri{" "}
              <a href="https://github.com/zuhalsicim/tunnel-taught/tree/main/results/reward_hacking">
                results/reward_hacking/
              </a>{" "}
              altında yer alıyor.
            </p>
          ) : lang === "de" ? (
            <p>
              Ein negatives Ergebnis unter einer vorab festgelegten Regel ist hilfreicher als eine
              handverlesene Erfolgsgeschichte. Es zeigt, wo die Grenze tatsächlich liegt: Unter 100
              Schritten Group-Relative Policy Gradient mit normalen Störungen von 0,02 Durchmessern
              folgte der günstige 12-Zellen-Simulator der 48-Zellen-Physik so eng, dass der
              Optimierer die Strömung lernte und nicht das Gitter. Alle Checkpoint-Protokolle und
              Neubewertungsskripte liegen in{" "}
              <a href="https://github.com/zuhalsicim/tunnel-taught/tree/main/results/reward_hacking">
                results/reward_hacking/
              </a>
              .
            </p>
          ) : (
            <p>
              A negative result under a pre-registered rule is more useful than a cherry-picked
              story. It tells us where the boundary actually sits: under 100 steps of group-relative
              policy gradient with normal perturbations of 0.02 diameters, the cheap 12-cell
              simulator tracked the 48-cell physics closely enough that the optimizer learned the
              air, not the grid. Full checkpoint logs and rescoring scripts live in{" "}
              <a href="https://github.com/zuhalsicim/tunnel-taught/tree/main/results/reward_hacking">
                results/reward_hacking/
              </a>
              .
            </p>
          )}
        </section>
      </article>
    </Layout>
  );
}

function GhgPrecisionAuditNote({ lang }: { lang: Lang }) {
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

function ProductionPostmortemsNote({ lang }: { lang: Lang }) {
  const copy = {
    en: {
      kicker: "Engineering postmortem · 10 December 2026",
      title:
        "Two production postmortems: an OpenShift memory leak and an OCR verification boundary",
      question:
        "Benchmarks show what happens under clean conditions. Production services usually force harder trade-offs: deciding whether to hide a symptom with a config bump, or where to put a fast invariant check when a customer deadline is close.",
      sec1Heading: "1. Pod memory climbing toward OOM kills on Red Hat OpenShift",
      sec1Body:
        "Under live traffic on Red Hat OpenShift, container memory kept rising steadily until the cluster terminated pods with OOMKill. The quickest operational escape hatches were raising the pod memory ceiling or putting pods on a scheduled restart loop. We rejected both because they only postpone the failure while keeping tail latency spikes and dropped in-flight work under heavier load. Instead, I traced live OpenShift pod logs alongside runtime memory metrics across request cycles until the retaining path stood out, and shipped the fix at the allocation source. The constraint that won was simple: prove container memory stays flat under load before touching resource limits.",
      sec2Heading: "2. Delivery urgency vs. silent extraction drift in scanned-document OCR",
      sec2Body:
        "While building and operating an OCR and table-extraction backend for scanned documents at customer sites, we had to ship reliably on a tight schedule. Manual review on every document does not scale, and trusting raw OCR or model confidence scores misses structural table corruption where columns shift or rows drop quietly. Blocking delivery to design a sprawling general validation framework was also the wrong trade-off. What shipped was a small, fast deterministic verification boundary directly on the critical path that checks extracted table structure and invariants against the source document so silent regressions fail before output reaches users.",
      takeawayHeading: "Shared rule",
      takeawayBody:
        "In both cases, a cheaper superficial patch existed: raise the container limit, or trust raw confidence scores. Putting a direct check on the failure mechanism itself took slightly more care up front and saved repeated debugging later.",
    },
    de: {
      kicker: "Produktions-Postmortem · 10. Dezember 2026",
      title: "Zwei Produktions-Postmortems: ein OpenShift-Speicherleck und eine OCR-Prüfgrenze",
      question:
        "Benchmarks zeigen Verhalten unter sauberen Bedingungen. Produktive Dienste erzwingen andere Abwägungen: ob man ein Symptom mit mehr Speicher versteckt, oder wo man unter Zeitdruck eine schnelle deterministische Prüfung einzieht.",
      sec1Heading: "1. Steigender Pod-Speicher bis zum OOMKill auf Red Hat OpenShift",
      sec1Body:
        "Unter Produktivlast auf Red Hat OpenShift wuchs der Containerspeicher stetig bis zum OOMKill. Die schnellsten Auswege wären höhere Speicherlimits oder geplante Neustarts gewesen. Beides haben wir verworfen, weil es das Leck nur verschiebt und bei Lastspitzen weiter laufende Anfragen abbricht. Stattdessen habe ich Live-Pod-Logs und Laufzeitmetriken über Anfragezyklen hinweg verfolgt, bis der haltende Speicherpfad sichtbar wurde, und die Ursache direkt im Code behoben. Die entscheidende Regel war: erst nachweisen, dass der Speicherverlauf stabil bleibt, bevor Limits angepasst werden.",
      sec2Heading: "2. Liefertermin gegen stille Extraktionsfehler in gescannten OCR-Tabellen",
      sec2Body:
        "Beim Aufbau und Betrieb eines OCR- und Tabellenextraktions-Backends für gescannte Kundendokumente war der Zeitplan eng. Jedes Dokument von Hand zu prüfen skaliert nicht, und bloße Konfidenzwerte übersehen strukturelle Tabellenfehler, bei denen Spalten verrutschen oder Zeilen still fehlen. Gleichzeitig wäre es falsch gewesen, den Release für ein überdimensioniertes Prüf-Framework zu blockieren. Ins System kam eine kleine, schnelle, deterministische Prüfgrenze direkt im kritischen Pfad, die Struktur und Invarianten der extrahierten Tabelle gegen das Quelldokument abgleicht, bevor Ergebnisse an Nutzer gehen.",
      takeawayHeading: "Gemeinsame Regel",
      takeawayBody:
        "In beiden Fällen gab es eine scheinbar einfachere Abkürzung: das Speicherlimit erhöhen oder Konfidenzwerten vertrauen. Eine direkte Prüfung am eigentlichen Fehlermechanismus brauchte anfangs etwas mehr Sorgfalt und ersparte spätere Folgeschäden.",
    },
    tr: {
      kicker: "Production incelemesi · 10 Aralık 2026",
      title:
        "İki production incelemesi: bir OpenShift bellek sızıntısı ve bir OCR doğrulama sınırı",
      question:
        "Benchmarklar temiz koşullarda neler olduğunu gösterir. Canlı servisler ise daha zor ödünleşimler getirir: bir belirtiyi yapılandırma ayarıyla gizlemek mi, yoksa teslim tarihi yakınken kritik yola hızlı bir değişmez kontrolü koymak mı?",
      sec1Heading: "1. Red Hat OpenShift üzerinde OOMKill'e tırmanan pod belleği",
      sec1Body:
        "Red Hat OpenShift üzerinde canlı trafik altında konteyner belleği sürekli artarak podların OOMKill ile sonlanmasına yol açıyordu. En hızlı kaçış yolları bellek sınırını yükseltmek ya da zamanlanmış yeniden başlatma koymaktı. İkisini de reddettik, çünkü sızıntıyı yalnızca ertelerken yoğun yük altında gecikme sıçramalarına ve yarıda kesilen isteklere yol açmaya devam ediyorlardı. Bunun yerine canlı OpenShift pod günlüklerini ve çalışma zamanı bellek metriklerini istek döngüleri boyunca izleyerek belleği tutan yolu ayıkladım ve düzeltmeyi doğrudan kaynak kodda yaptım. Kazanan kural basitti: kaynak sınırlarına dokunmadan önce bellek kullanımının sabit kaldığını kanıtla.",
      sec2Heading: "2. Teslim baskısı ve taranmış belge OCR'ında sessiz bozulma",
      sec2Body:
        "Müşteri sahalarında çalışan taranmış belge OCR ve tablo çıkarma servisini geliştirip işletirken sıkı bir teslim takvimine uymamız gerekiyordu. Her belgeyi elle kontrol etmek ölçeklenmiyor, ham OCR ya da model güven skorlarına güvenmek ise sütunların kaydığı veya satırların sessizce düştüğü yapısal hataları kaçırıyordu. Teslimatı dev bir genel doğrulama çatısı kurmak için durdurmak da doğru değildi. Yayına alınan çözüm, doğrudan kritik yola konulan küçük, hızlı ve deterministik bir doğrulama sınırı oldu: çıkarılan tablo yapısını ve değişmezleri kaynak belgeyle karşılaştırıp sessiz hataları kullanıcıya ulaşmadan yakaladı.",
      takeawayHeading: "Ortak ilke",
      takeawayBody:
        "Her iki durumda da daha ucuz görünen bir kestirme vardı: bellek sınırını artırmak ya da ham güven skorlarına inanmak. Doğrudan hata mekanizmasının kendisine küçük bir kontrol koymak başta biraz daha özen istedi ama sonradan tekrarlayan arızaları önledi.",
    },
  }[lang];

  return (
    <Layout lang={lang} languages={noteLanguages("production-postmortems")}>
      <NoteCrumbs lang={lang} slug="production-postmortems" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.question}</p>
        </header>

        <section aria-labelledby="pm-openshift">
          <h2 id="pm-openshift">{copy.sec1Heading}</h2>
          <p>{copy.sec1Body}</p>
        </section>

        <section aria-labelledby="pm-ocr">
          <h2 id="pm-ocr">{copy.sec2Heading}</h2>
          <p>{copy.sec2Body}</p>
        </section>

        <section aria-labelledby="pm-takeaway">
          <h2 id="pm-takeaway">{copy.takeawayHeading}</h2>
          <p>{copy.takeawayBody}</p>
        </section>
      </article>
    </Layout>
  );
}

function DeadEndsAndRejectedFixesNote({ lang }: { lang: Lang }) {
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

export function NotePage({ slug, lang = "en" }: { slug: NoteSlug; lang?: Lang }) {
  if (slug === "silent-numerical-bugs") return <SilentNumericalBugsNote lang={lang} />;
  if (slug === "ghg-precision-audit") return <GhgPrecisionAuditNote lang={lang} />;
  if (slug === "production-postmortems") return <ProductionPostmortemsNote lang={lang} />;
  if (slug === "dead-ends-and-rejected-fixes") return <DeadEndsAndRejectedFixesNote lang={lang} />;
  return <RewardHackingNote lang={lang} />;
}
