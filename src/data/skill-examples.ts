// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

export const SKILL_EXAMPLES = [
  {
    heading: {
      en: "Scientific computing",
      de: "Wissenschaftliches Rechnen",
      tr: "Bilimsel hesaplama",
    },
    tools: {
      en: "Python, NumPy, SciPy, JAX, NVIDIA Warp, WebGPU",
      de: "Python, NumPy, SciPy, JAX, NVIDIA Warp, WebGPU",
      tr: "Python, NumPy, SciPy, JAX, NVIDIA Warp, WebGPU",
    },
    examples: [
      {
        heading: {
          en: "SciPy",
          de: "SciPy",
          tr: "SciPy",
        },
        label: {
          en: "Contribution #26906",
          de: "Beitrag #26906",
          tr: "Katkı #26906",
        },
        text: {
          en: "When I asked odeint for diagnostics with an empty list of time points, it raised a “negative dimensions” error. I fixed the C wrapper so it returns empty diagnostic arrays in that case.",
          de: "Mit einer leeren Liste von Zeitpunkten meldete odeint beim Abruf der Diagnosedaten negative Dimensionen. Ich habe den C-Wrapper so geändert, dass er leere Diagnosearrays zurückgibt.",
          tr: "Zaman listesi boşken odeint tanı verilerini istediğimde negatif boyut hatası veriyordu. C sarmalayıcısını bu durumda boş diziler döndürecek şekilde düzelttim.",
        },
        href: "https://github.com/scipy/scipy/pull/26906",
        proof: "",
      },
      {
        heading: {
          en: "Differentiable optics",
          de: "Differenzierbare Optik",
          tr: "Türevlenebilir optik",
        },
        label: {
          en: "Independent project",
          de: "Eigenes Projekt",
          tr: "Bağımsız proje",
        },
        text: {
          en: "I checked my JAX simulation of a Gaussian beam against the analytical solution. Then I used gradients to design a phase mask. It produced a more uniform pattern than the Gerchberg–Saxton method, though slightly less light reached the target.",
          de: "Ich verglich die JAX-Simulation eines Gaußstrahls mit der analytischen Lösung. Meine mit Gradienten optimierte Phasenmaske lieferte ein gleichmäßigeres Muster als das Gerchberg-Saxton-Verfahren, allerdings mit etwas weniger Licht am Ziel.",
          tr: "JAX ile benzettiğim Gauss ışınını analitik çözümle karşılaştırdım. Gradyanlarla tasarladığım faz maskesi Gerchberg-Saxton yönteminden daha düzgün bir desen üretti. Hedefe biraz daha az ışık ulaştı.",
        },
        href: "/projects/differentiable-optics/",
        proof: "",
      },
      {
        heading: {
          en: "PhiFlow",
          de: "PhiFlow",
          tr: "PhiFlow",
        },
        label: {
          en: "Contribution #219",
          de: "Beitrag #219",
          tr: "Katkı #219",
        },
        text: {
          en: "The last stage of a Runge–Kutta solver reused the wrong intermediate value. I corrected it and added a test that measures how fast the error falls as the time step shrinks. The measured order went from {3.05|proof} to {4.06|proof}.",
          de: "In der letzten Runge-Kutta-Stufe wurde ein falscher Zwischenwert verwendet. Ich habe den Fehler behoben und einen Konvergenztest ergänzt. Die gemessene Ordnung stieg von {3,05|proof} auf {4,06|proof}.",
          tr: "Runge-Kutta yönteminin son aşamasında yanlış ara değer kullanılıyordu. Hatayı düzelttim ve yakınsama testi ekledim. Ölçülen mertebe {3,05|proof}’ten {4,06|proof}’ya çıktı.",
        },
        href: "https://github.com/tum-pbs/PhiFlow/pull/219",
        proof: "https://github.com/tum-pbs/PhiFlow/pull/219",
      },
      {
        heading: {
          en: "Heat diffusion in float32",
          de: "Wärmediffusion in float32",
          tr: "float32 ile ısı yayılımı",
        },
        label: {
          en: "Independent study",
          de: "Eigene Studie",
          tr: "Bağımsız çalışma",
        },
        text: {
          en: "I added a {0.01|proof} K temperature bump to a {288|proof} K background. Rounding erased {84.5|proof}% of the updates in my diffusion test. I kept the background separate and stored just the temperature difference in float32.",
          de: "Bei {288|proof} K und einer Erhöhung um {0,01|proof} K gingen {84,5|proof} % der Aktualisierungen durch Rundung verloren. Ich speicherte den Hintergrund getrennt und nur die Differenz in float32.",
          tr: "{288|proof} K üzerine {0,01|proof} K eklediğimde yuvarlama yüzünden güncellemelerin %{84,5|proof}’i kayboldu. Taban sıcaklığını ayrı, yalnızca farkı float32 olarak sakladım.",
        },
        href: "/projects/mixed-precision-stencils/",
        proof:
          "https://github.com/zuhalsicim/mixed-precision-stencils/blob/66bf35b17b04ec55768904b55617fd1b894c3219/results/diffusion.json",
      },
      {
        heading: {
          en: "GPU wind tunnel",
          de: "GPU-Windkanal",
          tr: "GPU rüzgâr tüneli",
        },
        label: {
          en: "Independent project",
          de: "Eigenes Projekt",
          tr: "Bağımsız proje",
        },
        text: {
          en: "I built a wind tunnel in NVIDIA Warp and ported it to WebGPU. On the Schäfer–Turek cylinder benchmark, lift fell within the reference range. Steady drag came out slightly high at {5.594|proof}, against a range of {5.57|proof} to {5.59|proof}.",
          de: "Ich habe einen Windkanal mit NVIDIA Warp gebaut und auf WebGPU portiert. Beim Zylindertest von Schäfer und Turek lag der Auftrieb im Referenzbereich. Der stationäre Widerstand lag mit {5,594|proof} knapp über dem Bereich von {5,57|proof} bis {5,59|proof}.",
          tr: "NVIDIA Warp ile bir rüzgâr tüneli geliştirip WebGPU’ya taşıdım. Schäfer–Turek silindir testinde kaldırma kuvveti referans aralığındaydı. Kararlı sürükleme katsayısı {5,594|proof} ile {5,57|proof} ve {5,59|proof} arasındaki aralığın biraz üzerindeydi.",
        },
        href: "/projects/tunnel-taught/",
        proof:
          "https://github.com/zuhalsicim/tunnel-taught/blob/3b61128ff51fdf78783f1d08e61e213d3247d5ee/results/benchmark_channel.jsonl",
      },
      {
        heading: {
          en: "raytrax",
          de: "raytrax",
          tr: "raytrax",
        },
        label: {
          en: "Contribution #110",
          de: "Beitrag #110",
          tr: "Katkı #110",
        },
        text: {
          en: "Proxima Fusion’s ray tracer uses Bessel functions to model wave propagation in plasma. I fixed a case where the power series used in the JAX implementation became unstable for large arguments.",
          de: "Proxima Fusion nutzt Besselfunktionen zur Wellenausbreitung im Plasma. Ich habe die instabile Auswertung einer Potenzreihe für große Argumente in JAX korrigiert.",
          tr: "Proxima Fusion plazma içindeki dalgaları modellemek için Bessel fonksiyonlarını kullanıyor. JAX uygulamasında büyük girdilerde kararsızlaşan kuvvet serisini düzelttim.",
        },
        href: "https://github.com/proximafusion/raytrax/pull/110",
        proof: "",
      },
    ],
  },
  {
    heading: {
      en: "Machine learning",
      de: "Maschinelles Lernen",
      tr: "Makine öğrenmesi",
    },
    tools: {
      en: "PyTorch, vLLM, retrieval and language model evaluation",
      de: "PyTorch, vLLM, Suche und Evaluation von Sprachmodellen",
      tr: "PyTorch, vLLM, bilgi erişimi ve dil modeli değerlendirme",
    },
    examples: [
      {
        heading: {
          en: "Evaluating AI agents",
          de: "KI-Agenten evaluieren",
          tr: "Yapay zekâ ajanlarının değerlendirilmesi",
        },
        label: {
          en: "Inosoft",
          de: "Inosoft",
          tr: "Inosoft",
        },
        text: {
          en: "I built a regression suite that ran in CI when an agent or its tools changed. I compared the language model’s scores with human ratings of the same answers and revised the criteria where they disagreed.",
          de: "Ich habe Regressionstests für Änderungen an Agenten und ihren Werkzeugen in die CI integriert. Ich verglich Modellbewertungen mit menschlichen Urteilen und präzisierte die Kriterien bei Abweichungen.",
          tr: "Yapay zekâ ajanı veya araçları değiştiğinde CI içinde çalışan regresyon testleri yazdım. Model puanlarını insanların değerlendirmeleriyle karşılaştırıp farklılık gördüğüm ölçütleri netleştirdim.",
        },
        href: "",
        proof: "",
      },
      {
        heading: {
          en: "Protein language models",
          de: "Proteinsprachmodelle",
          tr: "Protein dil modelleri",
        },
        label: {
          en: "Independent study",
          de: "Eigene Studie",
          tr: "Bağımsız çalışma",
        },
        text: {
          en: "I tested how reducing the precision of ESM-2 affected two tasks. One was predicting missing amino acids in a sequence. The other was predicting which amino acids end up close together in the folded protein.",
          de: "Ich untersuchte, wie sich geringere Rechengenauigkeit bei ESM-2 auf die Vorhersage fehlender Aminosäuren und räumlicher Kontakte im gefalteten Protein auswirkt.",
          tr: "ESM-2’de hassasiyeti düşürmenin eksik amino asitleri ve katlanmış proteindeki yakınlıkları tahmin etmeyi nasıl etkilediğini inceledim.",
        },
        href: "https://doi.org/10.5281/zenodo.24952003",
        proof: "",
      },
      {
        heading: {
          en: "Tunnel-Taught",
          de: "Tunnel-Taught",
          tr: "Tunnel-Taught",
        },
        label: {
          en: "Independent research",
          de: "Eigene Forschung",
          tr: "Bağımsız araştırma",
        },
        text: {
          en: "I trained a language model to design shapes using drag from my wind tunnel as its reward. It came first, but I found the test cargo in the training data. After retraining without it, the model placed sixth out of {38|proof}.",
          de: "Ich trainierte ein Sprachmodell mit dem Luftwiderstand aus meinem Windkanal als Belohnung. Es wurde Erster. Nach dem Fund der Testladung in den Trainingsdaten trainierte ich erneut und erreichte Platz sechs von {38|proof}.",
          tr: "Bir dil modelini tünelimdeki sürükleme kuvvetini ödül olarak kullanarak eğittim. İlk denemede birinci oldu. Test yükünü eğitim verisinde bulup çıkardım. Yeniden eğitimden sonra {38|proof} sonuç arasında altıncı oldu.",
        },
        href: "/projects/tunnel-taught/",
        proof:
          "https://github.com/zuhalsicim/tunnel-taught/blob/3b61128ff51fdf78783f1d08e61e213d3247d5ee/results/exam_board.json",
      },
      {
        heading: {
          en: "How many questions are enough?",
          de: "Wie viele Fragen reichen aus?",
          tr: "Kaç soru yeterli?",
        },
        label: {
          en: "Independent study",
          de: "Eigene Studie",
          tr: "Bağımsız çalışma",
        },
        text: {
          en: "I measured a drop in text-to-SQL accuracy after quantizing a model to four bits. For that particular drop, a {200|proof}-question test had a {26.9|proof}% chance of detecting it. It took {668|proof} questions to reach {80|proof}%.",
          de: "Bei der gemessenen Genauigkeitseinbuße nach der Vier-Bit-Quantisierung lag die Chance, sie mit {200|proof} Fragen zu erkennen, bei {26,9|proof} %. Für {80|proof} % waren {668|proof} Fragen nötig.",
          tr: "Dört bitlik nicelemenin yol açtığı doğruluk kaybını {200|proof} soruyla saptama olasılığı %{26,9|proof} idi. %{80|proof} için {668|proof} soru gerekti.",
        },
        href: "/projects/how-many-questions/",
        proof:
          "https://github.com/zuhalsicim/how-many-questions/blob/bed5017c929189a2264a329f20e1d7f5d530ce98/README.md",
      },
      {
        heading: {
          en: "Clinical text-to-SQL",
          de: "Klinische Fragen in SQL",
          tr: "Klinik sorulardan SQL üretimi",
        },
        label: {
          en: "Bachelor’s thesis · Marburg",
          de: "Bachelorarbeit · Marburg",
          tr: "Lisans tezi · Marburg",
        },
        text: {
          en: "I evaluated how well language models translated clinical questions into SQL. I ran the generated queries on MIMIC-IV and compared the results with the reference answers.",
          de: "Ich ließ Sprachmodelle klinische Fragen in SQL übersetzen und verglich die Ergebnisse der Abfragen auf MIMIC-IV mit Referenzantworten.",
          tr: "Modellerin klinik sorulardan ürettiği SQL sorgularını MIMIC-IV üzerinde çalıştırıp sonuçları referans yanıtlarla karşılaştırdım.",
        },
        href: "https://github.com/zuhalsicim/Text-2-SQL",
        proof: "",
      },
      {
        heading: {
          en: "A neural model for cooling",
          de: "Neuronales Kühlmodell",
          tr: "Soğutma için sinir ağı",
        },
        label: {
          en: "Independent project",
          de: "Eigenes Projekt",
          tr: "Bağımsız proje",
        },
        text: {
          en: "I trained a neural network to approximate a cooling solver. The eight-bit version passed both accuracy tests but failed physical checks in {749|proof} of {1,000|proof} cases. Most often, it put the coldest point away from the wall.",
          de: "Ich trainierte ein neuronales Netz für ein Kühlmodell. Die Acht-Bit-Version bestand beide Genauigkeitstests, verletzte aber in {749|proof} von {1.000|proof} Fällen physikalische Bedingungen. Meist lag der kälteste Punkt abseits der Wand.",
          tr: "Bir soğutma çözücüsünü yaklaşık hesaplayan sinir ağı eğittim. Sekiz bitlik model iki doğruluk testini de geçti, ancak {1.000|proof} örneğin {749|proof} tanesinde fizik kurallarını ihlal etti. Genelde en soğuk nokta duvardan uzaktaydı.",
        },
        href: "/projects/cooling-surrogate/",
        proof:
          "https://github.com/zuhalsicim/cooling-surrogate/blob/b345d258e6c71d80317ef280a71a3ebc0e884cf0/results/evaluation.json",
      },
    ],
  },
  {
    heading: {
      en: "Formal verification",
      de: "Formale Verifikation",
      tr: "Biçimsel doğrulama",
    },
    tools: {
      en: "Lean 4, Z3, Kani, Rust, SQL",
      de: "Lean 4, Z3, Kani, Rust, SQL",
      tr: "Lean 4, Z3, Kani, Rust, SQL",
    },
    examples: [
      {
        heading: {
          en: "SQL Rewrite Scorecard",
          de: "SQL Rewrite Scorecard",
          tr: "SQL Rewrite Scorecard",
        },
        label: {
          en: "Open-source maintainer",
          de: "Maintainerin",
          tr: "Proje sorumlusu",
        },
        text: {
          en: "When can you replace NOT IN with NOT EXISTS? A single NULL can change which rows come back. I pair Lean proofs of the conditions for a valid rewrite with counterexamples people can run.",
          de: "Wann kann man NOT IN durch NOT EXISTS ersetzen? Ein einziges NULL kann das Ergebnis ändern. Ich verbinde Beweise der Bedingungen in Lean mit ausführbaren Gegenbeispielen.",
          tr: "NOT IN yerine ne zaman NOT EXISTS kullanılabilir? Tek bir NULL sonucu değiştirebilir. Lean ispatlarını çalıştırılabilir karşı örneklerle eşleştiriyorum.",
        },
        href: "https://github.com/zuhalsicim/sql-rewrite-scorecard",
        proof: "",
      },
      {
        heading: {
          en: "ClawVM",
          de: "ClawVM",
          tr: "ClawVM",
        },
        label: {
          en: "Independent audit",
          de: "Eigene Prüfung",
          tr: "Bağımsız inceleme",
        },
        text: {
          en: "In Lean 4, I modelled how ClawVM selects work and writes changes back. I compared that model with the Python runtime and found that a rejected write could clear the flag marking unsaved data.",
          de: "Ich modellierte die Auswahl von Aufgaben und das Zurückschreiben in Lean 4. Beim Vergleich mit Python fiel auf, dass ein abgelehnter Schreibzugriff die Markierung für ungespeicherte Daten löschen konnte.",
          tr: "ClawVM’in iş seçimini ve değişiklikleri kaydetmesini Lean 4 ile modelledim. Python ile karşılaştırırken reddedilen bir yazma işleminin kaydedilmemiş verileri gösteren bayrağı silebildiğini buldum.",
        },
        href: "https://github.com/zuhalsicim/vericore",
        proof: "",
      },
      {
        heading: {
          en: "Microsoft Z3",
          de: "Microsoft Z3",
          tr: "Microsoft Z3",
        },
        label: {
          en: "Contribution #12293",
          de: "Beitrag #12293",
          tr: "Katkı #12293",
        },
        text: {
          en: "Z3 could print a benchmark that it couldn’t read back. I fixed the way it quotes symbol names in SMT-LIB so names containing characters such as spaces survive the round trip.",
          de: "Z3 konnte manche eigenen Benchmarks nicht einlesen. Ich korrigierte die Maskierung von SMT-LIB-Symbolen, etwa Namen mit Leerzeichen.",
          tr: "Z3 kendi yazdığı bazı testleri okuyamıyordu. Boşluk içeren SMT-LIB simge adlarının yazılışını düzelttim.",
        },
        href: "https://github.com/Z3Prover/z3/pull/12293",
        proof: "",
      },
      {
        heading: {
          en: "VeriCore",
          de: "VeriCore",
          tr: "VeriCore",
        },
        label: {
          en: "Independent project",
          de: "Eigenes Projekt",
          tr: "Bağımsız proje",
        },
        text: {
          en: "Can a range filter discard a value that should pass? I used Kani to check the Rust implementation within explicit bounds and Z3 to check the logic behind the filter.",
          de: "Ich habe mit Kani die Rust-Implementierung eines Bereichsfilters innerhalb festgelegter Grenzen geprüft und mit Z3 die Logik dahinter.",
          tr: "Aralık filtresinin Rust uygulamasını belirli sınırlar içinde Kani ile, mantığını ise Z3 ile kontrol ettim.",
        },
        href: "https://github.com/zuhalsicim/vericore",
        proof: "",
      },
      {
        heading: {
          en: "Scientia Finita",
          de: "Scientia Finita",
          tr: "Scientia Finita",
        },
        label: {
          en: "Independent research",
          de: "Eigene Forschung",
          tr: "Bağımsız araştırma",
        },
        text: {
          en: "I studied cellular automata such as Rule 30. I wrote proofs in Lean 4, implemented the updates in Rust using bit operations, and rendered the patterns in the browser with WebGPU.",
          de: "Für zelluläre Automaten wie Regel 30 schrieb ich Beweise in Lean 4, implementierte die Schritte mit Bitoperationen in Rust und visualisierte die Muster per WebGPU.",
          tr: "Kural 30 gibi hücresel otomatlar için Lean 4 ile ispatlar yazdım. Güncellemeleri Rust ile bit düzeyinde uyguladım ve desenleri tarayıcıda WebGPU ile çizdim.",
        },
        href: "https://huggingface.co/spaces/ZuhalSicim/scientia-finita",
        proof: "",
      },
    ],
  },
  {
    heading: {
      en: "Backend and infrastructure",
      de: "Backend und Infrastruktur",
      tr: "Sunucu yazılımı ve altyapı",
    },
    tools: {
      en: "FastAPI, PostgreSQL, Docker, Kubernetes, OpenShift, Temporal",
      de: "FastAPI, PostgreSQL, Docker, Kubernetes, OpenShift, Temporal",
      tr: "FastAPI, PostgreSQL, Docker, Kubernetes, OpenShift, Temporal",
    },
    examples: [
      {
        heading: {
          en: "Document retrieval",
          de: "Dokumentensuche",
          tr: "Belge arama",
        },
        label: {
          en: "Inosoft",
          de: "Inosoft",
          tr: "Inosoft",
        },
        text: {
          en: "I designed a parser that split documents along structural boundaries and kept tables and lists together. This let a search result include a row of numbers along with the headings that explain them.",
          de: "Mein Parser segmentiert Dokumente nach ihrer Struktur und hält Tabellen und Listen zusammen. So bleibt eine Zahlenzeile mit den passenden Spaltenüberschriften verbunden.",
          tr: "Belgeleri yapısına göre ayıran, tabloları ve listeleri bütün tutan bir ayrıştırıcı tasarladım. Böylece arama sonuçlarında sayılar ait oldukları sütun başlıklarıyla birlikte görünüyor.",
        },
        href: "",
        proof: "",
      },
      {
        heading: {
          en: "Tenant isolation",
          de: "Mandantentrennung",
          tr: "Kiracı yalıtımı",
        },
        label: {
          en: "Independent project",
          de: "Eigenes Projekt",
          tr: "Bağımsız proje",
        },
        text: {
          en: "I tested what happened when a FastAPI endpoint left out a tenant filter. With application checks alone, {108|proof} of {252|proof} test requests exposed another tenant’s data. With PostgreSQL row-level security, none did.",
          de: "Ohne Mandantenfilter in FastAPI legten {108|proof} von {252|proof} Testanfragen fremde Daten offen. Mit Row-Level Security in PostgreSQL war es keine.",
          tr: "FastAPI tarafında kiracı filtresini kaldırınca {252|proof} test isteğinin {108|proof} tanesinde başka bir kiracının verileri döndü. PostgreSQL satır düzeyi güvenliğiyle bu sayı sıfıra indi.",
        },
        href: "/projects/tenant-guard/",
        proof:
          "https://github.com/zuhalsicim/tenant-guard/blob/8c9376b409071586599c1e4a0e743c86285977cb/results/isolation_matrix.json",
      },
      {
        heading: {
          en: "Model deployment",
          de: "Modellbetrieb",
          tr: "Model dağıtımı",
        },
        label: {
          en: "Inosoft",
          de: "Inosoft",
          tr: "Inosoft",
        },
        text: {
          en: "I deployed language models with vLLM on OpenShift and maintained the inference services. I investigated how input length and model precision affected memory use.",
          de: "Ich betrieb Sprachmodelle mit vLLM auf OpenShift und untersuchte, wie Eingabelänge und Rechengenauigkeit den Speicherbedarf beeinflussen.",
          tr: "OpenShift üzerinde vLLM ile dil modelleri çalıştırdım. Girdi uzunluğu ve hassasiyetin bellek kullanımını nasıl etkilediğini araştırdım.",
        },
        href: "",
        proof: "",
      },
      {
        heading: {
          en: "ClickHouse MCP",
          de: "ClickHouse MCP",
          tr: "ClickHouse MCP",
        },
        label: {
          en: "Contribution #275",
          de: "Beitrag #275",
          tr: "Katkı #275",
        },
        text: {
          en: "The server could fail at startup when configured to use Keycloak. I added support for loading the authentication settings from environment variables and made the error identify any missing setting.",
          de: "Ich ergänzte die Konfiguration für Keycloak über Umgebungsvariablen und sorgte dafür, dass die Fehlermeldung die fehlende Einstellung nennt.",
          tr: "Keycloak ayarlarının ortam değişkenlerinden yüklenmesini sağladım ve hata mesajına eksik ayarın adını ekledim.",
        },
        href: "https://github.com/ClickHouse/mcp-clickhouse/pull/275",
        proof: "",
      },
      {
        heading: {
          en: "Resumable evaluations",
          de: "Fortsetzbare Evaluationen",
          tr: "Kesintiye dayanıklı değerlendirme",
        },
        label: {
          en: "Independent project",
          de: "Eigenes Projekt",
          tr: "Bağımsız proje",
        },
        text: {
          en: "I built a benchmark runner with Temporal. In one test I stopped the worker after {400|proof} of {1,034|proof} questions, restarted it and checked that the final results matched an uninterrupted run exactly.",
          de: "Ich stoppte den Worker meines Temporal-Benchmarks nach {400|proof} von {1.034|proof} Fragen. Nach dem Neustart stimmten die Ergebnisse exakt mit dem durchgehenden Lauf überein.",
          tr: "Temporal ile geliştirdiğim testte {1.034|proof} sorunun {400|proof} tanesinden sonra işçiyi durdurup yeniden başlattım. Sonuçlar kesintisiz çalışmayla birebir aynıydı.",
        },
        href: "https://github.com/zuhalsicim/invaria",
        proof: "https://github.com/zuhalsicim/resumable-eval/actions/runs/45837678497",
      },
    ],
  },
];
