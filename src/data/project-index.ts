// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/** Combined catalogue. Each case study and each live demo has a single home. */
export const CATALOG = [
  {
    id: "tunnel-taught",
    topics: "ml science",
    title: {
      en: "Tunnel-Taught",
      de: "Tunnel-Taught",
      tr: "Tunnel-Taught",
    },
    blurb: {
      en: "I trained a language model to design a shell around a cargo block. After I removed the test shape from the training data and retrained the model, its design reduced drag by {26%|board}.",
      de: "Ich trainierte ein Sprachmodell für den Entwurf einer Verkleidung. Nach erneutem Training ohne die Testladung senkte der Entwurf den Luftwiderstand um {26 %|board}.",
      tr: "Kargo için kaplama tasarlayan bir dil modeli eğittim. Test yükünü eğitimden çıkarıp yeniden eğittiğimde tasarımı sürüklemeyi {%26|board} azalttı.",
    },
    action: {
      en: "Try the wind tunnel",
      de: "Windkanal testen",
      tr: "Rüzgâr tünelini dene",
    },
  },
  {
    id: "cooling-surrogate",
    topics: "ml science",
    title: {
      en: "Cooling surrogate",
      de: "Neuronales Kühlmodell",
      tr: "Soğutma modeli",
    },
    blurb: {
      en: "I tested a neural network against a heat solver. The eight-bit version passed both accuracy tests, but it broke a physical constraint in {749|evaluation} of {1,000|evaluation} cases.",
      de: "Ich verglich ein neuronales Netz mit einem Kühlmodell. Die Acht-Bit-Version bestand beide Genauigkeitstests, verletzte aber in {749|evaluation} von {1.000|evaluation} Fällen eine physikalische Bedingung.",
      tr: "Bir sinir ağını soğutma çözücüsüyle karşılaştırdım. Sekiz bitlik model iki doğruluk testini de geçti, ancak {1.000|evaluation} örneğin {749|evaluation} tanesinde fizik kurallarını ihlal etti.",
    },
    action: {
      en: "Compare models",
      de: "Modelle vergleichen",
      tr: "Modelleri karşılaştır",
    },
  },
  {
    id: "vericore",
    topics: "formal-data",
    title: {
      en: "VeriCore",
      de: "VeriCore",
      tr: "VeriCore",
    },
    blurb: {
      en: "I paired proofs in Lean 4 with checks written in Rust. You can try the checks in the browser and look up the corresponding theorems.",
      de: "Ich habe Lean-4-Beweise mit Prüfungen in Rust verknüpft. Im Browser lassen sich die Prüfungen ausführen und die zugehörigen Sätze nachschlagen.",
      tr: "Lean 4 ispatlarını Rust ile yazdığım kontrollerle eşleştirdim. Kontrolleri tarayıcıda çalıştırıp ilgili teoremleri inceleyebilirsiniz.",
    },
    action: {
      en: "Try the checks",
      de: "Prüfungen testen",
      tr: "Kontrolleri dene",
    },
  },
  {
    id: "physdeck",
    topics: "science",
    title: {
      en: "PhysDeck",
      de: "PhysDeck",
      tr: "PhysDeck",
    },
    blurb: {
      en: "Seven physics simulations run in the browser. Draw a wall in a wind tunnel, reverse a lattice gas or watch a wheel suspension respond to a bump.",
      de: "Sieben Simulationen im Browser. Zeichnen Sie eine Wand im Windkanal, kehren Sie die Zeit im Gittergas um oder testen Sie eine Radaufhängung.",
      tr: "Tarayıcıda çalışan yedi fizik benzetimi. Rüzgâr tünelinde duvar çizin, kafes gazında zamanı tersine çevirin veya süspansiyonun tepkisine bakın.",
    },
    action: {
      en: "Open PhysDeck",
      de: "PhysDeck öffnen",
      tr: "PhysDeck’i aç",
    },
  },
  {
    id: "mixed-precision-stencils",
    topics: "science",
    title: {
      en: "Heat diffusion in float32",
      de: "Wärmediffusion in float32",
      tr: "float32 ile ısı yayılımı",
    },
    blurb: {
      en: "A {0.01 K|diffusion} bump diffuses at one background temperature and appears to freeze at another. Change the temperature to see where rounding takes over.",
      de: "Eine Erhöhung um {0,01 K|diffusion} breitet sich bei einer Temperatur aus und scheint bei einer anderen einzufrieren. Verändern Sie die Ausgangstemperatur.",
      tr: "{0,01 K|diffusion} sıcaklık artışı bir sıcaklıkta yayılırken diğerinde donmuş gibi görünüyor. Başlangıç sıcaklığını değiştirerek yuvarlamanın etkisini gözlemleyin.",
    },
    action: {
      en: "Run the experiment",
      de: "Experiment starten",
      tr: "Deneyi başlat",
    },
  },
  {
    id: "differentiable-optics",
    topics: "science",
    title: {
      en: "Differentiable optics",
      de: "Differenzierbare Optik",
      tr: "Türevlenebilir optik",
    },
    blurb: {
      en: "I used JAX to shape a laser beam. Change the propagation distance to see when the numerical solution starts to diverge from the analytical one.",
      de: "Ich habe mit JAX einen Laserstrahl geformt. Variieren Sie die Entfernung und vergleichen Sie die Simulation mit der analytischen Lösung.",
      tr: "JAX ile bir lazer ışınını şekillendirdim. Mesafeyi değiştirip sayısal çözümün analitik çözümden nerede ayrıldığına bakın.",
    },
    action: {
      en: "Explore the beam",
      de: "Strahl untersuchen",
      tr: "Işını incele",
    },
  },
  {
    id: "esm2-precision-explorer",
    topics: "ml",
    title: {
      en: "ESM-2 precision explorer",
      de: "ESM-2 und Präzision",
      tr: "ESM-2 hassasiyeti",
    },
    blurb: {
      en: "How does reducing precision affect a protein language model? Compare the change in perplexity with the change in predicted contacts between amino acids.",
      de: "Wie verändert die Rechengenauigkeit das Proteinsprachmodell? Vergleichen Sie die Perplexität mit den vorhergesagten Kontakten zwischen Aminosäuren.",
      tr: "Hassasiyeti düşürmek protein dil modelini nasıl etkiliyor? Perpleksitedeki değişimi, amino asitler arasında tahmin edilen temaslarla karşılaştırın.",
    },
    action: {
      en: "Explore ESM-2",
      de: "ESM-2 testen",
      tr: "ESM-2’yi dene",
    },
  },
  {
    id: "invaria",
    topics: "formal-data ml",
    title: {
      en: "Invaria",
      de: "Invaria",
      tr: "Invaria",
    },
    blurb: {
      en: "Test numerical calculations and model evaluations in the browser. The examples include rounding errors and benchmarks too small to detect a drop in accuracy.",
      de: "Prüfen Sie numerische Rechnungen und Modellbewertungen auf Rundungsfehler und zu kleine Stichproben.",
      tr: "Sayısal hesapları ve model değerlendirmelerini test edin. Örnekler arasında yuvarlama hataları ve doğruluk kaybını saptayamayacak kadar küçük testler var.",
    },
    action: {
      en: "Run the checks",
      de: "Prüfungen starten",
      tr: "Kontrolleri çalıştır",
    },
  },
  {
    id: "when-tests-pass",
    topics: "formal-data systems",
    title: {
      en: "When Tests Pass",
      de: "When Tests Pass",
      tr: "When Tests Pass",
    },
    blurb: {
      en: "Eight examples where a test suite can pass despite a problem. Try changing a SQL query or a numerical update and inspect the result.",
      de: "Acht Beispiele, in denen Tests trotz eines Fehlers bestehen. Ändern Sie eine SQL-Abfrage oder einen Rechenschritt und vergleichen Sie die Ergebnisse.",
      tr: "Hataya rağmen testlerin geçtiği sekiz örnek. Bir SQL sorgusunu veya hesaplama adımını değiştirip sonucu inceleyin.",
    },
    action: {
      en: "Investigate a failure",
      de: "Fehler untersuchen",
      tr: "Hatayı incele",
    },
  },
  {
    id: "dynamics-release-gate",
    topics: "science",
    title: {
      en: "Power grid dynamics",
      de: "Dynamik im Stromnetz",
      tr: "Elektrik şebekesi dinamiği",
    },
    blurb: {
      en: "How quickly can you increase the load on a power grid before voltage collapses? I built a three-bus simulation to explore it.",
      de: "Wie schnell kann man die Last erhöhen, bevor die Spannung zusammenbricht? Dafür habe ich ein Netz mit drei Knoten simuliert.",
      tr: "Gerilim çökmeden yükü ne kadar hızlı artırabilirsiniz? Bunu incelemek için üç düğümlü bir şebeke modelledim.",
    },
    action: {
      en: "Operate the grid",
      de: "Netz steuern",
      tr: "Şebekeyi yönet",
    },
  },
  {
    id: "scientia-finita",
    topics: "formal-data science",
    title: {
      en: "Scientia Finita",
      de: "Scientia Finita",
      tr: "Scientia Finita",
    },
    blurb: {
      en: "I paired Lean proofs with browser experiments in finite computation. Reverse a lattice gas or change how a small temperature difference is stored.",
      de: "Ich habe Beweise in Lean mit Experimenten zur endlichen Berechnung verbunden. Kehren Sie ein Gittergas um oder ändern Sie die Darstellung einer Temperaturdifferenz.",
      tr: "Sonlu hesaplama üzerine Lean ispatlarını tarayıcı deneyleriyle eşleştirdim. Kafes gazında zamanı tersine çevirin veya küçük bir sıcaklık farkının nasıl saklandığını değiştirin.",
    },
    action: {
      en: "Explore the labs",
      de: "Experimente öffnen",
      tr: "Deneyleri aç",
    },
  },
  {
    id: "tenant-guard",
    topics: "systems formal-data",
    title: {
      en: "Tenant isolation",
      de: "Mandantentrennung",
      tr: "Kiracı yalıtımı",
    },
    blurb: {
      en: "I left a tenant filter out of a FastAPI endpoint. With PostgreSQL row-level security, {0 of 252|isolation} test requests exposed another tenant’s data.",
      de: "Ich ließ einen Mandantenfilter in FastAPI weg. Mit Row-Level Security in PostgreSQL hatten {0 von 252|isolation} Anfragen Zugriff auf fremde Daten.",
      tr: "FastAPI tarafında kiracı filtresini kaldırdım. PostgreSQL satır güvenliğiyle {252|isolation} isteğin {0|isolation} tanesi başka bir kiracının verilerine erişti.",
    },
    action: null,
  },
  {
    id: "cancel-before-synthesis",
    topics: "science formal-data",
    title: {
      en: "Cancelling quantum gates",
      de: "Quantengatter vereinfachen",
      tr: "Kuantum kapılarını sadeleştirme",
    },
    blurb: {
      en: "I changed when Qiskit looks for gates that cancel each other. The difference was small on a general benchmark and much larger for some conditional circuits.",
      de: "Ich habe in Qiskit geändert, wann sich aufhebende Gatter entfernt werden. Bei bedingten Schaltungen war der Effekt stärker als im allgemeinen Benchmark.",
      tr: "Qiskit’in birbirini götüren kapıları aradığı aşamayı değiştirdim. Etki bazı koşullu devrelerde genel teste göre daha büyüktü.",
    },
    action: null,
  },
  {
    id: "release-gate",
    topics: "ml systems",
    title: {
      en: "Model release decisions",
      de: "Modellfreigabe",
      tr: "Model sürüm kararı",
    },
    blurb: {
      en: "I built an evaluation tool that distinguishes an improvement, a regression and a result with too little evidence to decide.",
      de: "Mein Werkzeug unterscheidet Verbesserungen, Rückschritte und Fälle mit zu wenig Daten für eine Entscheidung.",
      tr: "Değerlendirme aracım iyileşmeleri, gerilemeleri ve karar vermek için verinin yetersiz kaldığı durumları ayırt ediyor.",
    },
    action: null,
  },
  {
    id: "table-aware-chunking",
    topics: "ml",
    title: {
      en: "Retrieving tables",
      de: "Tabellensuche",
      tr: "Tablolarda bilgi arama",
    },
    blurb: {
      en: "Keeping headers with their rows improved retrieval by {11.7|cmp} recall@5 points over fixed windows of {128|cmp} tokens on FinQA.",
      de: "Zusammen mit ihren Überschriften ließen sich Tabellenzeilen auf FinQA um {11,7|cmp} Recall@5-Punkte besser finden als in festen Abschnitten von {128|cmp} Tokens.",
      tr: "FinQA üzerinde satırları başlıklarıyla saklayınca {128|cmp} tokenlık sabit parçalara kıyasla recall@5 değeri {11,7|cmp} puan arttı.",
    },
    action: null,
  },
  {
    id: "how-many-questions",
    topics: "ml",
    title: {
      en: "How many questions are enough?",
      de: "Wie viele Fragen reichen aus?",
      tr: "Kaç soru yeterli?",
    },
    blurb: {
      en: "A {200|readme}-question evaluation had a {26.9|readme}% chance of detecting the accuracy loss I measured. It took {668|readme} questions to reach {80|readme}%.",
      de: "Bei {200|readme} Fragen betrug die Chance, den gemessenen Genauigkeitsverlust zu erkennen, {26,9|readme} %. Für {80|readme} % waren {668|readme} Fragen nötig.",
      tr: "{200|readme} soruluk bir değerlendirmede ölçtüğüm doğruluk kaybını fark etme olasılığı %{26,9|readme} idi. %{80|readme} için {668|readme} soru gerekti.",
    },
    action: null,
  },
  {
    id: "sql-under-compression",
    topics: "ml",
    title: {
      en: "Text-to-SQL under compression",
      de: "Text-zu-SQL unter Kompression",
      tr: "Sıkıştırma ve SQL üretimi",
    },
    blurb: {
      en: "I tested four levels of precision on {1,034|full} questions. The four-bit model lost {3.2 points|accuracyRun} in accuracy and used more memory than the five-bit version.",
      de: "Ich verglich vier Präzisionsstufen mit {1.034|full} Fragen. Das Vier-Bit-Modell verlor {3,2 Punkte|accuracyRun} und brauchte mehr Speicher als das Fünf-Bit-Modell.",
      tr: "{1.034|full} soruda dört hassasiyet düzeyi denedim. Dört bitlik model {3,2 puan|accuracyRun} kaybetti ve beş bitlik modelden daha fazla bellek kullandı.",
    },
    action: null,
  },
  {
    id: "spec-decode-under-load",
    topics: "systems ml",
    title: {
      en: "Speculative decoding under load",
      de: "Spekulatives Dekodieren unter Last",
      tr: "Yük altında spekülatif üretim",
    },
    blurb: {
      en: "Three draft tokens doubled single-stream speed in my vLLM test. At higher concurrency, a single draft token worked better.",
      de: "In meinem vLLM-Test verdoppelten drei vorgeschlagene Tokens die Geschwindigkeit eines einzelnen Datenstroms. Bei hoher Last schnitt ein Token besser ab.",
      tr: "vLLM testimde üç taslak token tek akışta hızı iki katına çıkardı. Eşzamanlı istekler artınca tek token daha iyi sonuç verdi.",
    },
    action: null,
  },
  {
    id: "int4-gemv-cuda",
    topics: "systems ml",
    title: {
      en: "Four-bit inference in CUDA",
      de: "Vier-Bit-Inferenz in CUDA",
      tr: "CUDA ile dört bitlik çıkarım",
    },
    blurb: {
      en: "I wrote a CUDA kernel that unpacks weights in GPU registers and compared its speed and numerical error with existing kernels.",
      de: "Mein CUDA-Kernel entpackt Gewichte in GPU-Registern. Ich verglich Laufzeit und numerischen Fehler mit bestehenden Implementierungen.",
      tr: "Ağırlıkları GPU yazmaçlarında açan bir CUDA çekirdeği yazdım. Hızı ve sayısal hatayı mevcut çekirdeklerle karşılaştırdım.",
    },
    action: null,
  },
  {
    id: "gpu-fleet-scheduling",
    topics: "systems",
    title: {
      en: "GPU scheduling",
      de: "GPU-Planung",
      tr: "GPU zamanlama",
    },
    blurb: {
      en: "I replayed a cluster trace to study how much a scheduler gains from knowing the GPU type. The result depended on the speed differences I assumed.",
      de: "Mit einem aufgezeichneten Clusterlauf untersuchte ich, wann es sich lohnt, den GPU-Typ bei der Planung zu berücksichtigen. Das Ergebnis hing von den angenommenen Geschwindigkeiten ab.",
      tr: "Küme kayıtlarını yeniden oynatarak GPU tipini bilmenin zamanlamaya etkisini araştırdım. Sonuç, varsaydığım hız farklarına bağlıydı.",
    },
    action: null,
  },
];
