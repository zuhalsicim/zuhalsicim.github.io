// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "./types.ts";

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
  {
    id: "volumetric-bf16-overcure",
    heading: "7. A 3D light-sheet optimizer clogging micro-channels at 99.0% voxel IoU",
    where: "zuhalsicim/volumetric-dose-audit",
    href: "https://github.com/zuhalsicim/volumetric-dose-audit",
    status: "Measured study",
    mechanism:
      "Running a 128x128x128 exact-adjoint volumetric photopolymerization optimizer in bfloat16 on an NVIDIA RTX PRO 6000 Blackwell GPU keeps a 99.0% overall voxel IoU while introducing a 6.16 projector error that pushes maximum void dose from 0.901 to 1.105, silently overcuring internal channels. IEEE float32 solves the same 2.1M-voxel volume in 73 ms with 0.00% overcure.",
    lesson:
      "High aggregate voxel overlap hides safety-margin breaches inside narrow voids. Checking worst-case void dose against the curing threshold catches low-precision defects before printing.",
  },
  {
    id: "ulp-causal-reversal",
    heading: "8. Absolute Kelvin bfloat16 storage fabricating a reverse causal arrow",
    where: "zuhalsicim/causal-tipping-audit",
    href: "https://github.com/zuhalsicim/causal-tipping-audit",
    status: "Measured study",
    mechanism:
      "In a strictly unidirectional physical pair X -> Y with zero feedback, storing the driver X in absolute Kelvin (288.15 K) in bfloat16 rounds X to 2 K ULP steps while the zero-centered response Y retains sub-ULP information about X. OLS Granger causality and lag-1 partial correlation then use Y to predict X, reporting F(Y -> X) = 353.3 (p < 1e-210). Centering dX = X - T0 before casting brings F(Y -> X) back to 1.41.",
    lesson:
      "Asymmetric floating-point precision between physical variables violates conditional independence. Centering large baseline offsets before quantization prevents spurious reverse causal edges.",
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
  {
    id: "volumetric-bf16-overcure",
    heading: "7. %99,0 voksel IoU altında mikro-kanalları tıkayan 3B ışık tabakası optimizatörü",
    where: "zuhalsicim/volumetric-dose-audit",
    href: "https://github.com/zuhalsicim/volumetric-dose-audit",
    status: "Ölçümlü çalışma",
    mechanism:
      "NVIDIA RTX PRO 6000 Blackwell GPU üzerinde 128x128x128 kesin eşlenik hacimsel kürleme optimizatörünü bfloat16 ile çalıştırmak %99,0 genel voksel IoU'sunu korurken 6,16 projektör hatası üretir ve en yüksek boşluk dozunu 0,901'den 1,105'e çıkararak iç kanalları sessizce aşırı kürler. IEEE float32 aynı 2,1M voksellik hacmi 73 ms'de %0,00 aşırı kürlemeyle çözer.",
    lesson:
      "Yüksek genel örtüşme dar boşluklardaki güvenlik payı ihlallerini gizler. En kötü durum boşluk dozunu kürleme eşiğine karşı denetlemek düşük hassasiyetli kusurları baskı öncesinde yakalar.",
  },
  {
    id: "ulp-causal-reversal",
    heading: "8. Mutlak Kelvin bfloat16 depolamasının ters nedensellik oku uydurması",
    where: "zuhalsicim/causal-tipping-audit",
    href: "https://github.com/zuhalsicim/causal-tipping-audit",
    status: "Ölçümlü çalışma",
    mechanism:
      "Geri beslemesi sıfır olan kesin tek yönlü X -> Y fiziksel çiftinde, sürücü X'i bfloat16 içinde mutlak Kelvin (288,15 K) olarak saklamak X'i 2 K ULP adımlarına yuvarlarken sıfır merkezli yanıt Y, X hakkında ULP-altı bilgiyi korur. Ardından OLS Granger nedenselliği ve gecikme-1 kısmi korelasyon Y'yi X'i tahmin etmekte kullanıp F(Y -> X) = 353,3 (p < 1e-210) raporlar. Tip dönüşümünden önce dX = X - T0 merkezlemesi F(Y -> X) değerini 1,41'e indirir.",
    lesson:
      "Fiziksel değişkenler arasındaki asimetrik kayan nokta hassasiyeti koşullu bağımsızlığı bozar. Quantization öncesi büyük taban çizgisi ofsetlerini merkezlemek sahte ters nedensellik kenarlarını önler.",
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
  {
    id: "volumetric-bf16-overcure",
    heading: "7. Ein 3D-Lichtblatt-Optimierer, der Mikrokanäle bei 99,0 % Voxel-IoU verstopft",
    where: "zuhalsicim/volumetric-dose-audit",
    href: "https://github.com/zuhalsicim/volumetric-dose-audit",
    status: "Gemessene Studie",
    mechanism:
      "Läuft ein exakter 128x128x128-Adjungierten-Optimierer für volumetrische Photopolymerisation in bfloat16 auf einer NVIDIA RTX PRO 6000 Blackwell GPU, bleibt die Gesamt-Voxel-IoU bei 99,0 %, während ein Projektorfehler von 6,16 die maximale Hohlräumedosis von 0,901 auf 1,105 treibt und interne Mikrokanäle stillschweigend überhärtet. IEEE float32 löst dasselbe 2,1M-Voxel-Volumen in 73 ms mit 0,00 % Überhärtung.",
    lesson:
      "Hohe Gesamtüberdeckung verbirgt Sicherheitsverletzungen in engen Hohlräumen. Die maximale Hohlraumdosis gegen die Aushärtungsschwelle zu prüfen erkennt Präzisionsfehler vor dem Druck.",
  },
  {
    id: "ulp-causal-reversal",
    heading: "8. Absolute Kelvin-bfloat16-Speicherung erfindet eine umgekehrte Kausalkante",
    where: "zuhalsicim/causal-tipping-audit",
    href: "https://github.com/zuhalsicim/causal-tipping-audit",
    status: "Gemessene Studie",
    mechanism:
      "In einem strikt unidirektionalen physikalischen Paar X -> Y ohne Rückkopplung rundet bfloat16 bei absoluter Kelvin-Speicherung (288,15 K) den Treiber X auf 2-K-ULP-Stufen, während die zentrierte Antwort Y Sub-ULP-Informationen über X behält. OLS-Granger-Kausalität und Lag-1-Partialkorrelation nutzen dann Y zur Vorhersage von X und melden F(Y -> X) = 353,3 (p < 1e-210). Zentriert man dX = X - T0 vor dem Cast, sinkt F(Y -> X) zurück auf 1,41.",
    lesson:
      "Asymmetrische Gleitkommapräzision zwischen physikalischen Größen verletzt bedingte Unabhängigkeit. Große Basis-Offsets vor der Quantisierung abzuziehen verhindert falsche Rückwärtskanten.",
  },
];

export const CASES_BY_LANG: Readonly<Record<Lang, readonly BugCase[]>> = {
  en: CASES_EN,
  de: CASES_DE,
  tr: CASES_TR,
};
