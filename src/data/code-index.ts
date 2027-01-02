// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Localized } from "./types.ts";
export const REPO_LABELS: Readonly<Record<string, Localized<string>>> = {
  vericore: {
    en: "Repository and browser checks",
    de: "Code und Prüfungen im Browser",
    tr: "Kod ve tarayıcı kontrolleri",
  },
  physdeck: {
    en: "Repository and simulation gallery",
    de: "Code und Simulationen",
    tr: "Kod ve benzetimler",
  },
  invaria: {
    en: "Repository and interactive checks",
    de: "Code und interaktive Prüfungen",
    tr: "Kod ve etkileşimli kontroller",
  },
  "volumetric-dose-audit": {
    en: "Light exposure in volumetric curing",
    de: "Belichtung bei volumetrischer Aushärtung",
    tr: "Hacimsel kürlemede ışık dozu",
  },
  "causal-tipping-audit": {
    en: "Numerical precision in power grid models",
    de: "Präzision in Stromnetzmodellen",
    tr: "Şebeke modellerinde hassasiyet",
  },
  "qec-lindblad-audit": {
    en: "Quantum dynamics and error correction",
    de: "Quantendynamik und Fehlerkorrektur",
    tr: "Kuantum dinamiği ve hata düzeltme",
  },
  "federated-clinical-audit": {
    en: "Federated models across clinical sites",
    de: "Föderiertes Lernen über mehrere Kliniken",
    tr: "Hastaneler arası federe öğrenme",
  },
  "ecmwf-s2s-quest": {
    en: "Subseasonal weather forecasts",
    de: "Wettervorhersagen über mehrere Wochen",
    tr: "Birkaç haftalık hava tahminleri",
  },
  "when-tests-pass": {
    en: "Cases a passing test can miss",
    de: "Was Tests übersehen",
    tr: "Testlerin kaçırdığı hatalar",
  },
  "dynamics-release-gate": {
    en: "Power grid dynamics",
    de: "Stromnetzdynamik",
    tr: "Elektrik şebekesi dinamiği",
  },
  "sciml-precision-audit": {
    en: "Quantization in scientific machine learning",
    de: "Quantisierung im wissenschaftlichen ML",
    tr: "Bilimsel makine öğrenmesinde niceleme",
  },
  "sql-rewrite-scorecard": {
    en: "Checking SQL rewrites",
    de: "SQL-Umformungen prüfen",
    tr: "SQL sorgu dönüşümleri",
  },
  "sim-tools-mcp": {
    en: "Cooling simulations through MCP",
    de: "Kühlsimulationen mit MCP",
    tr: "MCP ile soğutma benzetimleri",
  },
  "Text-2-SQL": {
    en: "My thesis on clinical text-to-SQL",
    de: "Meine Abschlussarbeit zu klinischen SQL-Abfragen",
    tr: "Klinik SQL sorguları üzerine lisans tezim",
  },
  "lyapunov-lean4-certificate": {
    en: "Lyapunov certificates",
    de: "Ljapunow-Zertifikate",
    tr: "Lyapunov sertifikaları",
  },
  "compositional-grid-synth": {
    en: "Program synthesis for grids",
    de: "Programmsynthese für Raster",
    tr: "Izgaralar için program sentezi",
  },
  "delegated-mcp-ifc-lean4": {
    en: "Information flow between agents",
    de: "Informationsfluss zwischen Agenten",
    tr: "Ajanlar arası bilgi akışı",
  },
  "fusion-transport-tesseract": {
    en: "Heat transport in fusion plasmas",
    de: "Wärmetransport im Fusionsplasma",
    tr: "Füzyon plazmasında ısı taşınımı",
  },
  "multifidelity-fno-cfd": {
    en: "Fluid models at different resolutions",
    de: "Strömungsmodelle verschiedener Auflösung",
    tr: "Farklı çözünürlükte akış modelleri",
  },
  "cad-peg-residual-rl": {
    en: "Simulated peg insertion",
    de: "Simulation einer Stiftmontage",
    tr: "Pim yerleştirme benzetimi",
  },
  "prob-consistency-guard": {
    en: "Exact probability checks",
    de: "Exakte Wahrscheinlichkeitsrechnung",
    tr: "Kesin olasılık hesapları",
  },
  "libcrux-lean4-verify": {
    en: "Lean verification in libcrux",
    de: "Lean-Verifikation in libcrux",
    tr: "libcrux için Lean doğrulaması",
  },
  "gpu-suballoc-lean4": {
    en: "GPU memory allocation",
    de: "GPU-Speichervergabe",
    tr: "GPU bellek tahsisi",
  },
  "l4virtio-ring-lean4": {
    en: "VirtIO ring buffers",
    de: "VirtIO-Ringpuffer",
    tr: "VirtIO halka tamponları",
  },
  "beamng-jbeam-stability-verifier": {
    en: "JBeam stability checks",
    de: "JBeam-Stabilität",
    tr: "JBeam kararlılığı",
  },
  "monty-diff-fuzz": {
    en: "Comparing Monty and CPython",
    de: "Monty und CPython im Vergleich",
    tr: "Monty ve CPython karşılaştırması",
  },
  "qec-compiler-verifier": {
    en: "Quantum error correction",
    de: "Quantenfehlerkorrektur",
    tr: "Kuantum hata düzeltme",
  },
  "rt-lockfree-telemetry-bench": {
    en: "Real-time telemetry in Rust",
    de: "Echtzeittelemetrie in Rust",
    tr: "Rust ile gerçek zamanlı telemetri",
  },
  "rx6950xt-gpu-kernel-suite": {
    en: "OpenCL benchmarks on a Radeon GPU",
    de: "OpenCL-Benchmarks auf einer Radeon-GPU",
    tr: "Radeon üzerinde OpenCL testleri",
  },
  "boltz-invariants-gate": {
    en: "Checks for Boltz predictions",
    de: "Prüfungen für Boltz-Vorhersagen",
    tr: "Boltz tahminlerini kontrol etme",
  },
  "thermal-conservation-env": {
    en: "Energy conservation in reinforcement learning",
    de: "Energieerhaltung beim bestärkenden Lernen",
    tr: "Pekiştirmeli öğrenmede enerji korunumu",
  },
  "ringtest-eval-audit": {
    en: "Uncertainty in model evaluations",
    de: "Unsicherheit in Modellbewertungen",
    tr: "Model değerlendirmelerinde belirsizlik",
  },
  "inverse-uq-bench": {
    en: "Uncertainty in inverse problems",
    de: "Unsicherheit bei inversen Problemen",
    tr: "Ters problemlerde belirsizlik",
  },
  "verified-bio-ledger": {
    en: "Sequence data checks in Rust",
    de: "Sequenzdaten in Rust prüfen",
    tr: "Rust ile dizi verisi kontrolü",
  },
  "geo-med-vision": {
    en: "Medical image registration",
    de: "Medizinische Bildregistrierung",
    tr: "Tıbbi görüntü çakıştırma",
  },
  "mol-equivariant-pipeline": {
    en: "Equivariance in molecular models",
    de: "Äquivarianz in Molekülmodellen",
    tr: "Molekül modellerinde eşdeğişkenlik",
  },
  "dist-sciml-lab": {
    en: "Distributed training for a fluid model",
    de: "Verteiltes Training eines Strömungsmodells",
    tr: "Akış modeli için dağıtık eğitim",
  },
  "esm2-precision-audit": {
    en: "Precision in ESM-2",
    de: "Präzision in ESM-2",
    tr: "ESM-2 hassasiyeti",
  },
  "sparse-tomography-lab": {
    en: "Reconstruction from a few X-ray angles",
    de: "Rekonstruktion aus wenigen Winkeln",
    tr: "Az sayıda açıdan görüntü oluşturma",
  },
  "lean4-sql-rewrite-guard": {
    en: "SQL rewrites and NULL in Lean",
    de: "SQL und NULL in Lean",
    tr: "Lean ile SQL ve NULL",
  },
  "resumable-eval": {
    en: "Recovering interrupted model evaluations",
    de: "Unterbrochene Evaluationen fortsetzen",
    tr: "Yarıda kalan değerlendirmeleri sürdürme",
  },
  "masking-roundtrip": {
    en: "Personal data masking",
    de: "Personenbezogene Daten maskieren",
    tr: "Kişisel veri maskeleme",
  },
  "retrieval-model-choice": {
    en: "Retrieval on German questions",
    de: "Suche mit deutschen Fragen",
    tr: "Almanca sorularla arama",
  },
  "warp-mixed-precision": {
    en: "Heat diffusion at mixed precision",
    de: "Wärmediffusion mit gemischter Präzision",
    tr: "Karma hassasiyetle ısı yayılımı",
  },
  "mailbox-env": {
    en: "Testing agents on email tasks",
    de: "Agenten mit E-Mail-Aufgaben testen",
    tr: "E-posta görevleriyle ajanları test etme",
  },
  "quantum-vs-classical": {
    en: "Quantum and classical classifiers",
    de: "Quantenklassifikatoren im Vergleich",
    tr: "Kuantum ve klasik sınıflandırıcılar",
  },
  "battery-fade-explorer": {
    en: "Battery lifetime estimates",
    de: "Lebensdauer von Batterien",
    tr: "Pil ömrü tahminleri",
  },
  ChessMania: {
    en: "A chess game made with two teammates",
    de: "Schachspiel im Dreierteam",
    tr: "Üç kişilik ekiple yaptığımız satranç oyunu",
  },
  "results-api": {
    en: "Read-only results API",
    de: "Lesezugriff auf Ergebnisse per API",
    tr: "Sonuçları okumak için API",
  },
};
