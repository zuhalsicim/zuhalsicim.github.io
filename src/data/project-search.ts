// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Localized, ProjectSlug } from "./types.ts";

// Keep page titles independent of the longer opening sentence on each case study.
export const PROJECT_TITLES: Readonly<Record<ProjectSlug, Localized<string>>> = {
  "tunnel-taught": {
    en: "Tunnel-Taught | GPU wind tunnel for design",
    de: "Tunnel-Taught | Formoptimierung im GPU-Windkanal",
    tr: "Tunnel-Taught | GPU rüzgâr tünelinde tasarım",
  },
  "mixed-precision-stencils": {
    en: "When float32 hides heat diffusion",
    de: "Wenn float32 die Wärmediffusion verdeckt",
    tr: "float32 ısı yayılımını nasıl gizliyor?",
  },
  "cooling-surrogate": {
    en: "Physics checks for a thermal surrogate model",
    de: "Physikalische Tests für ein thermisches Ersatzmodell",
    tr: "Isıl bir vekil model için fiziksel testler",
  },
  "differentiable-optics": {
    en: "Laser beam shaping with differentiable optics",
    de: "Laserstrahlformung mit differenzierbarer Optik",
    tr: "Türevlenebilir optik ile lazer ışını şekillendirme",
  },
  "cancel-before-synthesis": {
    en: "Qiskit gate cancellation before synthesis",
    de: "Qiskit | Gatter vor der Synthese kürzen",
    tr: "Qiskit ile sentez öncesi kapı sadeleştirme",
  },
  "tenant-guard": {
    en: "Testing PostgreSQL row-level security",
    de: "Mandantentrennung mit PostgreSQL testen",
    tr: "PostgreSQL satır güvenliğini sınamak",
  },
  "release-gate": {
    en: "When a model evaluation is inconclusive",
    de: "Wenn ein Modellvergleich keine Entscheidung erlaubt",
    tr: "Bir model karşılaştırması ne zaman yetersiz?",
  },
  "table-aware-chunking": {
    en: "Table retrieval with intact headers",
    de: "Tabellensuche mit erhaltenen Kopfzeilen",
    tr: "Sütun başlıklarını koruyarak tablo arama",
  },
  "how-many-questions": {
    en: "Statistical power in LLM evaluations",
    de: "Statistische Teststärke bei LLM-Vergleichen",
    tr: "Dil modeli testlerinde istatistiksel güç",
  },
  "sql-under-compression": {
    en: "Text-to-SQL accuracy after quantization",
    de: "Text-to-SQL nach der Quantisierung",
    tr: "Nicemleme sonrası metinden SQL üretimi",
  },
  "spec-decode-under-load": {
    en: "EAGLE-3 speculative decoding under load",
    de: "Spekulatives Dekodieren mit EAGLE-3 unter Last",
    tr: "Yük altında EAGLE-3 ile spekülatif kod çözme",
  },
  "int4-gemv-cuda": {
    en: "CUDA matrix-vector multiplication with INT4",
    de: "Matrix-Vektor-Produkt mit INT4 und CUDA",
    tr: "CUDA ve INT4 ile matris-vektör çarpımı",
  },
  "gpu-fleet-scheduling": {
    en: "Scheduling workloads across a GPU fleet",
    de: "Aufträge auf einem GPU-Cluster verteilen",
    tr: "GPU kümesinde iş yükü planlama",
  },
};

// These opening sentences refer back to a graph, use numbers without their
// context or need a shorter description for a standalone search result.
export const PROJECT_DESCRIPTIONS: Readonly<Partial<Record<ProjectSlug, Localized<string>>>> = {
  "tunnel-taught": {
    en: "I trained a model to design shapes in a GPU wind tunnel and tested what happens to its ranking when training and test cargo no longer overlap.",
    de: "Ich habe ein Modell im GPU-Windkanal trainiert und geprüft, wie sich sein Rang ändert, wenn die Testladung in den Trainingsdaten fehlt.",
    tr: "GPU rüzgâr tünelinde tasarım yapan bir model eğittim. Test yükünü eğitim verisinden çıkardığımda sıralamanın nasıl değiştiğini ölçtüm.",
  },
  "cooling-surrogate": {
    en: "A quantized cooling model passed its accuracy tests. Checking the physics of each prediction caught failures that the averages missed.",
    de: "Ein quantisiertes Kühlmodell bestand den Genauigkeitstest. Erst eine physikalische Prüfung einzelner Vorhersagen zeigte die Fehler.",
    tr: "Nicemlenmiş bir soğutma modeli doğruluk testlerini geçti. Her tahmini fiziksel açıdan sınayınca ortalamaların gizlediği hatalar ortaya çıktı.",
  },
  "mixed-precision-stencils": {
    en: "I tested why a small temperature change disappeared during a float32 diffusion calculation and compared ways to preserve it.",
    de: "Ich habe untersucht, warum bei einer Diffusionsrechnung mit float32 kleine Temperaturänderungen verschwinden und wie sie erhalten bleiben.",
    tr: "Bir difüzyon hesabında küçük sıcaklık değişimlerinin float32 ile neden kaybolduğunu ve hangi yöntemlerle korunabildiğini inceledim.",
  },
  "tenant-guard": {
    en: "I tested how PostgreSQL row-level security and application filters handle the same cross-tenant requests in a FastAPI service.",
    de: "Ich habe in einem FastAPI-Dienst getestet, wie PostgreSQL und Filter in der Anwendung dieselben mandantenübergreifenden Anfragen behandeln.",
    tr: "FastAPI servisinde PostgreSQL satır güvenliğini ve uygulama filtrelerini aynı müşteri verisi ayrımı testleriyle karşılaştırdım.",
  },
  "how-many-questions": {
    en: "How many questions does it take to detect a drop in accuracy after quantization? I measured the power of a paired test on text-to-SQL predictions.",
    de: "Wie viele Fragen braucht ein Test, um den Genauigkeitsverlust nach der Quantisierung zu erkennen? Eine Poweranalyse für Text-to-SQL.",
    tr: "Nicemleme sonrası doğruluk kaybını saptamak için kaç soru gerekir? Metinden SQL üreten modellerde eşleştirilmiş bir testin gücünü ölçtüm.",
  },
  "release-gate": {
    en: "A model comparison can be too small to support a release decision. This tool reports when the evidence is inconclusive and shows the uncertainty.",
    de: "Ein Modellvergleich kann für eine Freigabe zu klein sein. Dieses Werkzeug zeigt, wann die Daten keine Entscheidung erlauben und wie groß die Unsicherheit ist.",
    tr: "Bir model karşılaştırmasında örnek sayısı karar vermek için yetersiz olabilir. Bu araç belirsizliği ve verilerin hangi durumda yetersiz kaldığını gösterir.",
  },
};
