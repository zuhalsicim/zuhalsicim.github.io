// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "./types.ts";

export interface PlaygroundLabCopy {
  readonly wind: {
    readonly intro: string;
    readonly canvasLabel: string;
    readonly flowDirection: string;
    readonly dragLabel: string;
    readonly vsBare: string;
    readonly bareLabel: string;
    readonly milestoneBare: string;
    readonly milestoneStreamliner: string;
    readonly milestoneAi: string;
    readonly paint: string;
    readonly erase: string;
    readonly presetBare: string;
    readonly presetWedge: string;
    readonly presetTeardrop: string;
    readonly reset: string;
    readonly noseLength: string;
    readonly tailTaper: string;
    readonly pause: string;
    readonly play: string;
    readonly fullTunnel: string;
    readonly legendCargo: string;
    readonly legendFairing: string;
    readonly legendVortex: string;
    readonly settling: string;
    readonly settledLabel: string;
    readonly personalBest: string;
    readonly copyChallenge: string;
    readonly copiedChallenge: string;
    readonly challengeTarget: string;
    readonly loadChallenge: string;
    readonly channelLabel: string;
    readonly channelFinal: string;
    readonly channelVelocity: string;
    readonly channelVorticity: string;
    readonly channelMask: string;
  };
  readonly float32: {
    readonly intro: string;
    readonly canvasLabel: string;
    readonly bgTempLabel: string;
    readonly presetZero: string;
    readonly presetEarth: string;
    readonly presetHot: string;
    readonly droppedLabel: string;
    readonly stepsLabel: string;
    readonly ulpLabel: string;
    readonly stepBtn: string;
    readonly pause: string;
    readonly play: string;
    readonly reset: string;
    readonly legendInitial: string;
    readonly legendF64: string;
    readonly legendF32: string;
    readonly caseStudy: string;
    readonly predictPrompt: string;
    readonly predictSmooth: string;
    readonly predictDrift: string;
    readonly predictFreeze: string;
    readonly predictRight: string;
    readonly predictWrong: string;
  };
  readonly optics: {
    readonly intro: string;
    readonly canvasLabel: string;
    readonly distanceLabel: string;
    readonly thresholdNote: string;
    readonly presetClean: string;
    readonly presetCritical: string;
    readonly presetAliased: string;
    readonly windowLabel: string;
    readonly windowWide: string;
    readonly windowNarrow: string;
    readonly l2Label: string;
    readonly zCritLabel: string;
    readonly legendExact: string;
    readonly legendFft: string;
    readonly caseStudy: string;
    readonly predictPrompt: string;
    readonly predictStayClean: string;
    readonly predictBlur: string;
    readonly predictWrap: string;
    readonly predictRight: string;
    readonly predictWrong: string;
  };
}

const en: PlaygroundLabCopy = {
  wind: {
    intro:
      "Draw directly on the tunnel or adjust the sliders to streamline the fixed red cargo block. The D2Q9 lattice-Boltzmann fluid solver computes real aerodynamic drag live.",
    canvasLabel:
      "Interactive 2D wind tunnel simulation showing fluid flow and vortices around a red cargo block",
    flowDirection: "Inlet flow left to right (Re 220)",
    dragLabel: "Live drag vs bare cargo",
    vsBare: "bare cargo",
    bareLabel: "Bare cargo baseline",
    milestoneBare: "Bare Cargo (0%)",
    milestoneStreamliner: "Streamliner (-15%)",
    milestoneAi: "Beat AI Fairing (-27%)",
    paint: "Paint fairing",
    erase: "Erase",
    presetBare: "Bare Cargo",
    presetWedge: "Wedge Nose",
    presetTeardrop: "Teardrop Fairing",
    reset: "Reset",
    noseLength: "Nose length",
    tailTaper: "Tail taper",
    pause: "Pause",
    play: "Play",
    fullTunnel: "Open full WebGPU Wind Tunnel",
    legendCargo: "Fixed cargo",
    legendFairing: "Your fairing",
    legendVortex: "Vortex wake",
    settling: "Flow settling {pct}%",
    settledLabel: "Measured",
    personalBest: "Best: {best}",
    copyChallenge: "Copy challenge link",
    copiedChallenge: "Link copied",
    challengeTarget: "Friend ghost: beat -{drag}%",
    loadChallenge: "Load friend shape",
    channelLabel: "Buffer view",
    channelFinal: "1 Final",
    channelVelocity: "2 Velocity",
    channelVorticity: "3 Vorticity",
    channelMask: "4 Mask",
  },
  float32: {
    intro:
      "Diffuse a 0.01 K temperature bump in IEEE float32 against float64. Raise the background temperature to 288 K and watch float32 freeze as small tendencies round straight to zero.",
    canvasLabel:
      "1D heat diffusion chart comparing smooth float64 diffusion against frozen float32 updates",
    bgTempLabel: "Background temperature",
    presetZero: "0 K (Works)",
    presetEarth: "288 K (Earth, Freezes)",
    presetHot: "500 K",
    droppedLabel: "Float32 updates silently dropped to 0",
    stepsLabel: "Diffusion steps",
    ulpLabel: "Float32 spacing (ULP)",
    stepBtn: "Step +40",
    pause: "Pause",
    play: "Run",
    reset: "Reset",
    legendInitial: "Initial 10 mK bump",
    legendF64: "Float64 (smooth)",
    legendF32: "Float32 (state)",
    caseStudy: "Read mixed-precision-stencils case study",
    predictPrompt:
      "Before pressing run: at 288 K, what happens to a tiny 0.01 K bump updated in float32?",
    predictSmooth: "Smooths out normally",
    predictDrift: "Drifts slightly off",
    predictFreeze: "Freezes dead in place",
    predictRight:
      "Spot on. Small updates fall below half a float32 ULP at 288 K and round straight to 0.",
    predictWrong:
      "Watch the red line at 288 K: most small updates round straight to 0, so the bump freezes.",
  },
  optics: {
    intro:
      "Propagate a modulated Gaussian beam with a 256-point Discrete Angular Spectrum FFT against the exact analytical solution. Cross z_c = 40.4 mm to trigger periodic wrap-around aliasing.",
    canvasLabel:
      "Optical beam intensity chart comparing the exact analytical Gaussian beam against FFT wrap-around aliasing",
    distanceLabel: "Propagation distance z",
    thresholdNote: "Critical transfer-function boundary z_c = 40.4 mm (wide window)",
    presetClean: "10 mm (Clean)",
    presetCritical: "40.4 mm (Critical z_c)",
    presetAliased: "70 mm (Aliased)",
    windowLabel: "Window width",
    windowWide: "Wide",
    windowNarrow: "Narrow",
    l2Label: "Relative L2 field error",
    zCritLabel: "Critical distance z_c",
    legendExact: "Exact analytical beam",
    legendFft: "FFT propagator",
    caseStudy: "Read differentiable-optics case study",
    predictPrompt: "Quick guess: what happens to the FFT beam once you push z past 40.4 mm?",
    predictStayClean: "Stays exact",
    predictBlur: "Gently blurs out",
    predictWrap: "Wraps around and spikes",
    predictRight:
      "Exact match. Past z_c = 40.4 mm, high spatial frequencies alias and fold back across the window.",
    predictWrong:
      "Click 70 mm (Aliased): the beam folds back through the periodic boundary and spikes.",
  },
};

const de: PlaygroundLabCopy = {
  wind: {
    intro:
      "Zeichnen Sie direkt im Kanal oder bewegen Sie die Regler, um die feste rote Fracht stromlinienförmig zu verkleiden. Der D2Q9-Lattice-Boltzmann-Solver berechnet den echten Widerstand live.",
    canvasLabel:
      "Interaktive 2D-Windkanalsimulation mit Strömung und Wirbeln um einen roten Frachtblock",
    flowDirection: "Anströmung von links nach rechts (Re 220)",
    dragLabel: "Live-Widerstand vs. nackte Fracht",
    vsBare: "nackte Fracht",
    bareLabel: "Referenz ohne Verkleidung",
    milestoneBare: "Nackte Fracht (0%)",
    milestoneStreamliner: "Stromlinie (-15%)",
    milestoneAi: "KI-Form schlagen (-27%)",
    paint: "Verkleidung zeichnen",
    erase: "Radieren",
    presetBare: "Nackte Fracht",
    presetWedge: "Keilnase",
    presetTeardrop: "Tropfenform",
    reset: "Zurücksetzen",
    noseLength: "Nasenlänge",
    tailTaper: "Heckverjüngung",
    pause: "Pausieren",
    play: "Starten",
    fullTunnel: "Vollständigen WebGPU-Windkanal öffnen",
    legendCargo: "Feste Fracht",
    legendFairing: "Ihre Verkleidung",
    legendVortex: "Wirbelschleppe",
    settling: "Strömung beruhigt sich {pct}%",
    settledLabel: "Gemessen",
    personalBest: "Bestwert: {best}",
    copyChallenge: "Challenge-Link kopieren",
    copiedChallenge: "Link kopiert",
    challengeTarget: "Geist-Form: -{drag}% schlagen",
    loadChallenge: "Freundes-Form laden",
    channelLabel: "Puffer-Ansicht",
    channelFinal: "1 Final",
    channelVelocity: "2 Tempo",
    channelVorticity: "3 Wirbel",
    channelMask: "4 Maske",
  },
  float32: {
    intro:
      "Diffundieren Sie einen 0,01-K-Temperaturpuls in IEEE float32 gegen float64. Erhöhen Sie die Hintergrundtemperatur auf 288 K und sehen Sie, wie float32 einfriert, weil kleine Updates auf Null runden.",
    canvasLabel:
      "1D-Wärmediffusionsdiagramm im Vergleich zwischen glattem float64 und eingefrorenem float32",
    bgTempLabel: "Hintergrundtemperatur",
    presetZero: "0 K (Sauber)",
    presetEarth: "288 K (Erde, friert ein)",
    presetHot: "500 K",
    droppedLabel: "Stillschweigend auf 0 gerundete float32-Updates",
    stepsLabel: "Diffusionsschritte",
    ulpLabel: "Float32-Abstand (ULP)",
    stepBtn: "Schritt +40",
    pause: "Pausieren",
    play: "Starten",
    reset: "Zurücksetzen",
    legendInitial: "Startpuls 10 mK",
    legendF64: "Float64 (glatt)",
    legendF32: "Float32 (Zustand)",
    caseStudy: "Fallstudie zu mixed-precision-stencils lesen",
    predictPrompt: "Kurze Schätzung: Was passiert bei 288 K mit einem 0,01-K-Puls in float32?",
    predictSmooth: "Glättet sich normal",
    predictDrift: "Weicht leicht ab",
    predictFreeze: "Friert komplett ein",
    predictRight:
      "Genau. Kleine Updates liegen bei 288 K unterhalb der halben float32-ULP und runden auf 0.",
    predictWrong:
      "Sehen Sie auf die rote Kurve bei 288 K: Fast alle kleinen Updates runden auf 0 und der Puls friert ein.",
  },
  optics: {
    intro:
      "Berechnen Sie einen modulierten Gauß-Strahl mit einer 256-Punkt-FFT gegen die exakte analytische Lösung. Ab z_c = 40,4 mm entstehen periodische Wrap-around-Aliasing-Spitzen.",
    canvasLabel:
      "Intensitätsprofil im Vergleich zwischen exaktem analytischem Gauß-Strahl und FFT-Aliasing",
    distanceLabel: "Ausbreitungsdistanz z",
    thresholdNote: "Kritische Grenze der Übertragungsfunktion z_c = 40,4 mm (breites Fenster)",
    presetClean: "10 mm (Sauber)",
    presetCritical: "40,4 mm (Kritisch z_c)",
    presetAliased: "70 mm (Aliasing)",
    windowLabel: "Fensterbreite",
    windowWide: "Breit",
    windowNarrow: "Schmal",
    l2Label: "Relativer L2-Feldfehler",
    zCritLabel: "Kritische Distanz z_c",
    legendExact: "Exakter analytischer Strahl",
    legendFft: "FFT-Propagator",
    caseStudy: "Fallstudie zu differentiable-optics lesen",
    predictPrompt: "Kurze Schätzung: Was passiert mit dem FFT-Strahl jenseits von 40,4 mm?",
    predictStayClean: "Bleibt exakt",
    predictBlur: "Wird leicht unscharf",
    predictWrap: "Klappt um und erzeugt Spitzen",
    predictRight:
      "Richtig. Ab z_c = 40,4 mm falten hohe Raumfrequenzen periodisch über den Rand zurück.",
    predictWrong:
      "Klicken Sie 70 mm (Aliasing): Der Strahl klappt über den periodischen Rand zurück.",
  },
};

const tr: PlaygroundLabCopy = {
  wind: {
    intro:
      "Doğrudan tünelin içine çizin veya kaydırıcıları ayarlayarak sabit kırmızı yük bloğunu aerodinamik biçimde kaplayın. D2Q9 lattice-Boltzmann akışkan çözücüsü gerçek sürüklenmeyi canlı hesaplar.",
    canvasLabel:
      "Kırmızı yük bloğu etrafındaki akışı ve girdapları gösteren etkileşimli 2D rüzgar tüneli simülasyonu",
    flowDirection: "Soldan sağa giriş akışı (Re 220)",
    dragLabel: "Çıplak yüke göre canlı sürüklenme",
    vsBare: "çıplak yük",
    bareLabel: "Çıplak yük tabanı",
    milestoneBare: "Çıplak Yük (%0)",
    milestoneStreamliner: "Akış Ustası (-%15)",
    milestoneAi: "AI Kaportasını Geç (-%27)",
    paint: "Kaporta çiz",
    erase: "Sil",
    presetBare: "Çıplak Yük",
    presetWedge: "Kama Burun",
    presetTeardrop: "Damla Kaporta",
    reset: "Sıfırla",
    noseLength: "Burun uzunluğu",
    tailTaper: "Kuyruk incelmesi",
    pause: "Duraklat",
    play: "Başlat",
    fullTunnel: "Tam WebGPU Rüzgar Tünelini aç",
    legendCargo: "Sabit yük",
    legendFairing: "Kaportanız",
    legendVortex: "Girdap izi",
    settling: "Akış oturuyor {pct}%",
    settledLabel: "Ölçüldü",
    personalBest: "En iyi: {best}",
    copyChallenge: "Meydan okuma bağlantısı",
    copiedChallenge: "Bağlantı kopyalandı",
    challengeTarget: "Arkadaş şekli: -%{drag} geç",
    loadChallenge: "Arkadaş şeklini yükle",
    channelLabel: "Tampon görünümü",
    channelFinal: "1 Sonuç",
    channelVelocity: "2 Hız",
    channelVorticity: "3 Girdap",
    channelMask: "4 Maske",
  },
  float32: {
    intro:
      "0,01 K'lik bir sıcaklık artışını IEEE float32 ve float64 ile yayındırın. Arka plan sıcaklığını 288 K'ye çıkarın ve küçük eğilimler sıfıra yuvarlandıkça float32'nin donmasını izleyin.",
    canvasLabel:
      "Düzgün float64 difüzyonu ile donan float32 güncellemelerini karşılaştıran 1D ısı yayılımı grafiği",
    bgTempLabel: "Arka plan sıcaklığı",
    presetZero: "0 K (Çalışır)",
    presetEarth: "288 K (Dünya, Donar)",
    presetHot: "500 K",
    droppedLabel: "Sessizce 0'a yuvarlanan float32 güncellemeleri",
    stepsLabel: "Difüzyon adımı",
    ulpLabel: "Float32 aralığı (ULP)",
    stepBtn: "+40 Adım",
    pause: "Duraklat",
    play: "Çalıştır",
    reset: "Sıfırla",
    legendInitial: "Başlangıç 10 mK tepe",
    legendF64: "Float64 (düzgün)",
    legendF32: "Float32 (durum)",
    caseStudy: "mixed-precision-stencils vaka analizini oku",
    predictPrompt: "Kısa tahmin: 288 K üzerinde float32 ile güncellenen 0,01 K artışa ne olur?",
    predictSmooth: "Normal şekilde yayılır",
    predictDrift: "Biraz kayar",
    predictFreeze: "Olduğu yerde donar",
    predictRight:
      "Doğru. 288 K değerinde küçük güncellemeler yarım float32 ULP altında kalıp 0'a yuvarlanır.",
    predictWrong:
      "288 K üzerindeki kırmızı çizgiye bakın: küçük güncellemeler 0'a yuvarlanır ve şekil donar.",
  },
  optics: {
    intro:
      "Modüle edilmiş bir Gauss ışınını 256 noktalı Ayrık Açısal Spektrum FFT ile kesin analitik çözüme karşı ilerletin. Periyodik örtüşme (aliasing) sınırını görmek için z_c = 40,4 mm eşiğini geçin.",
    canvasLabel:
      "Kesin analitik Gauss ışını ile FFT örtüşme hatalarını karşılaştıran optik ışın yoğunluğu grafiği",
    distanceLabel: "Yayılım mesafesi z",
    thresholdNote: "Kritik transfer fonksiyonu sınırı z_c = 40,4 mm (geniş pencere)",
    presetClean: "10 mm (Temiz)",
    presetCritical: "40,4 mm (Kritik z_c)",
    presetAliased: "70 mm (Örtüşmeli)",
    windowLabel: "Pencere genişliği",
    windowWide: "Geniş",
    windowNarrow: "Dar",
    l2Label: "Göreli L2 alan hatası",
    zCritLabel: "Kritik mesafe z_c",
    legendExact: "Kesin analitik ışın",
    legendFft: "FFT yayıcı",
    caseStudy: "differentiable-optics vaka analizini oku",
    predictPrompt: "Kısa tahmin: z değeri 40,4 mm üstüne çıkınca FFT ışınına ne olur?",
    predictStayClean: "Kesin kalır",
    predictBlur: "Hafifçe bulanıklaşır",
    predictWrap: "Kenardan katlanıp sıçrar",
    predictRight:
      "Tam isabet. z_c = 40,4 mm üstünde yüksek frekanslar periyodik sınırdan geri katlanır.",
    predictWrong:
      "70 mm (Örtüşmeli) düğmesine basın: ışın periyodik kenardan geri katlanıp sıçrar.",
  },
};

export const LAB_COPY: Readonly<Record<Lang, PlaygroundLabCopy>> = { en, de, tr };
