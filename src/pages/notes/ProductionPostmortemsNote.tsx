// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function ProductionPostmortemsNote({ lang }: { lang: Lang }) {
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
