// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

const SOURCE =
  "https://github.com/zuhalsicim/rx6950xt-gpu-kernel-suite/blob/ca870b75d1683dee1ffe2f9e70a901c96a437441/results/rx6950xt_cache_roofline.json";

// Every point in the recorded float4 STREAM sweep, in MB and effective GB/s.
const sweep = [
  [2, 1844.92],
  [4, 1880.79],
  [8, 3022.07],
  [16, 1620.25],
  [32, 1824.23],
  [64, 1799.92],
  [96, 1783.21],
  [128, 1747.95],
  [160, 1654.56],
  [192, 1723.72],
  [256, 1706.72],
  [384, 1545.78],
  [512, 420.87],
] as const;
const peak = Math.max(...sweep.map(([, rate]) => rate));

export function Navi21CacheRooflineNote({ lang }: { lang: Lang }) {
  const copy = {
    en: {
      kicker: "Engineering note · 27 December 2026",
      title: "How the working set changes GPU bandwidth on a Radeon RX 6950 XT",
      lede: "How much bandwidth does a GPU have? On the same card, my fastest small copy ran more than seven times as fast as my largest one. A single number would have been misleading.",
      method: "What I measured",
      setup:
        "I ran an OpenCL float4 STREAM copy on an AMD Radeon RX 6950 XT (Navi 21). I filled the buffers with pseudorandom numbers to limit compression. The bars show the best effective bandwidth recorded at each size.",
      chart: "Copy bandwidth by working set",
      data: "All measurements and run settings",
      reading:
        "The peak at 8 MB measures a cache-friendly copy. Even at 256 MB I still saw high throughput. By 512 MB it had dropped sharply. The card has 128 MB of Infinity Cache, but the effective copy rate alone cannot tell me exactly which bytes came from which cache.",
      tests: "Two more tests on the same GPU",
      fma: "Sustained multiply-add throughput",
      lds: "Local memory access time",
      implications: "What this changes in my benchmarks",
      lesson:
        "I now report the working set and precision alongside the timing. I also check the access pattern. The stride-32 kernel took over ten times as long as stride 1. For this kernel, changing the layout can matter more than changing the arithmetic.",
      roofline:
        "Dividing the measured single-precision compute rate by the copy rate gives two very different roofline estimates. The larger working set needs about 57.41 floating-point operations per byte to reach the compute limit. The peak copy rate gives 8.00. These are estimates for these runs.",
      brief: "GPU engineering summary",
    },
    de: {
      kicker: "Technischer Bericht · 27. Dezember 2026",
      title: "Wie die Datenmenge die Bandbreite einer Radeon RX 6950 XT verändert",
      lede: "Wie viel Bandbreite hat eine GPU? Auf derselben Karte war mein schnellster kleiner Kopiervorgang mehr als siebenmal so schnell wie der größte. Ein einzelner Messwert hätte ein falsches Bild ergeben.",
      method: "Messaufbau",
      setup:
        "Auf einer AMD Radeon RX 6950 XT (Navi 21) habe ich mit OpenCL einen float4-STREAM-Kopiertest ausgeführt. Damit sich die Daten kaum komprimieren lassen, habe ich die Puffer mit Pseudozufallszahlen gefüllt. Die Balken zeigen die beste gemessene effektive Bandbreite für jede Datenmenge.",
      chart: "Kopierbandbreite nach Datenmenge",
      data: "Alle Messwerte und Einstellungen",
      reading:
        "Die Spitze bei 8 MB zeigt, wie schnell die GPU mit gut nutzbarem Cache kopiert. Auch bei 256 MB blieb der Durchsatz hoch. Bei 512 MB brach er ein. Die Karte hat 128 MB Infinity Cache. Allein aus der Kopierrate kann ich aber nicht ablesen, aus welchem Cache die einzelnen Bytes stammen.",
      tests: "Zwei weitere Tests auf derselben GPU",
      fma: "Rechenleistung bei kombinierter Multiplikation und Addition",
      lds: "Zugriffszeit im lokalen Speicher",
      implications: "Was ich bei der Auswertung beachte",
      lesson:
        "Ich gebe zur Laufzeit auch die Datenmenge und die Rechengenauigkeit an. Außerdem prüfe ich das Zugriffsmuster. Der Kernel mit Schrittweite 32 brauchte mehr als zehnmal so lange wie der mit Schrittweite 1. Hier kann das Speicherlayout wichtiger sein als die Wahl der Rechenoperationen.",
      roofline:
        "Teile ich die gemessene FP32-Rechenleistung durch die Kopierrate, erhalte ich zwei sehr unterschiedliche Schätzungen für den Übergang ins Rechenlimit. Bei der größten Datenmenge sind es etwa 57,41 Gleitkommaoperationen pro Byte, bei der höchsten Kopierrate 8,00. Beide Werte gelten für diese Messreihen.",
      brief: "Kurzbericht für GPU-Entwickler",
    },
    tr: {
      kicker: "Mühendislik notu · 27 Aralık 2026",
      title: "Veri boyutu Radeon RX 6950 XT’nin bant genişliğini nasıl değiştiriyor?",
      lede: "Bir GPU’nun bant genişliği ne kadar? Aynı kartta küçük bir veri kümesiyle elde ettiğim en yüksek kopyalama hızı, en büyük veri kümesindeki hızın yedi katından fazlaydı. Tek bir sayı yanıltıcı olurdu.",
      method: "Ölçüm düzeni",
      setup:
        "AMD Radeon RX 6950 XT (Navi 21) üzerinde OpenCL ile float4 STREAM kopyalama testi yaptım. Sıkıştırmanın etkisini azaltmak için tamponları sözde rastgele sayılarla doldurdum. Çubuklar her veri boyutunda ölçtüğüm en yüksek etkin bant genişliğini gösteriyor.",
      chart: "Veri boyutuna göre kopyalama bant genişliği",
      data: "Tüm ölçümler ve deney ayarları",
      reading:
        "8 MB’taki tepe, önbellekten iyi yararlanan bir kopyalamayı gösteriyor. 256 MB’ta bile hız yüksekti. 512 MB’ta belirgin biçimde düştü. Kartta 128 MB Infinity Cache var. Yalnızca kopyalama hızı, hangi baytın hangi önbellekten geldiğini söylemek için yeterli değil.",
      tests: "Aynı GPU üzerinde iki ek test",
      fma: "Birleşik çarpma ve toplama işlem hızı",
      lds: "Yerel belleğe erişim süresi",
      implications: "Test raporlarımda neye dikkat ediyorum?",
      lesson:
        "Ölçülen sürenin yanında veri boyutunu ve sayı hassasiyetini de belirtiyorum. Belleğe erişim düzenini de kontrol ediyorum. 32 adımlı erişim, birer adımlı erişimden on katı aşkın süre aldı. Bu çekirdekte bellek düzeni, aritmetik işlemlerin seçiminden daha önemli olabilir.",
      roofline:
        "Ölçtüğüm FP32 işlem hızını kopyalama hızına böldüğümde hesaplama sınırı için iki farklı tahmin elde ediyorum. En büyük veri kümesinde bu sınır bayt başına yaklaşık 57,41 işlem, en yüksek kopyalama hızında ise 8,00 işlem. İki tahmin de bu deneylere özgü.",
      brief: "GPU mühendisliği özeti",
    },
  }[lang];
  const format = (digits: number) =>
    new Intl.NumberFormat(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const bandwidth = format(2);
  const decimal = format(3);
  return (
    <Layout lang={lang} languages={noteLanguages("navi21-infinity-cache-roofline")}>
      <NoteCrumbs lang={lang} slug="navi21-infinity-cache-roofline" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.lede}</p>
        </header>
        <section aria-labelledby="navi21-method">
          <h2 id="navi21-method">{copy.method}</h2>
          <p>{copy.setup}</p>
          <figure className="sweep">
            <figcaption>{copy.chart}</figcaption>
            <ol>
              {sweep.map(([size, rate]) => (
                <li key={size}>
                  <span>{size} MB</span>
                  <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
                    <rect width={(100 * rate) / peak} height="8" fill="currentColor" />
                  </svg>
                  <span>{bandwidth.format(rate)} GB/s</span>
                </li>
              ))}
            </ol>
            <a href={SOURCE}>{copy.data}</a>
          </figure>
          <p>{copy.reading}</p>
        </section>
        <section aria-labelledby="navi21-results">
          <h2 id="navi21-results">{copy.tests}</h2>
          <div className="measurement-grid">
            <div>
              <h3>{copy.fma}</h3>
              <dl>
                <dt>FP32</dt>
                <dd>
                  <a href={SOURCE}>{decimal.format(24.164)} TFLOP/s</a>
                </dd>
                <dt>FP64</dt>
                <dd>
                  <a href={SOURCE}>{decimal.format(1.594)} TFLOP/s</a>
                </dd>
              </dl>
            </div>
            <div>
              <h3>{copy.lds}</h3>
              <dl>
                <dt>Stride 1</dt>
                <dd>
                  <a href={SOURCE}>{decimal.format(1.911)} ms</a>
                </dd>
                <dt>Stride 32</dt>
                <dd>
                  <a href={SOURCE}>{decimal.format(20.627)} ms</a>
                </dd>
              </dl>
            </div>
          </div>
        </section>
        <section aria-labelledby="navi21-takeaway">
          <h2 id="navi21-takeaway">{copy.implications}</h2>
          <p>{copy.roofline}</p>
          <p>{copy.lesson}</p>
          <p className="study-links">
            <a href="https://github.com/zuhalsicim/rx6950xt-gpu-kernel-suite/releases/tag/v0.2.0">
              rx6950xt-gpu-kernel-suite v0.2.0
            </a>
            <a href="https://proof-api.sicimzuhal.workers.dev/api/gpu/cache-cliff">JSON</a>
            <a href="https://proof-api.sicimzuhal.workers.dev/for/gpu-compilers">{copy.brief}</a>
          </p>
        </section>
      </article>
    </Layout>
  );
}
