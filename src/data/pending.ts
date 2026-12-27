// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Localized, ProjectSlug } from "./types.ts";

/**
 * Content that is prepared but not public yet. Nothing here is rendered until `live` is true, so the
 * site never links to a Space or an article that does not exist. Turn an entry on after its upload;
 * the weekly CI run then checks that its link answers.
 */
export interface Demo {
  readonly space: string;
  readonly project?: ProjectSlug;
  readonly repo?: string;
  readonly siteUrl?: string;
  readonly live: boolean;
  readonly what: Localized<string>;
}

export const DEMOS: readonly Demo[] = [
  {
    space: "ZuhalSicim/vericore",
    repo: "vericore",
    siteUrl: "https://zuhalsicimkaradavut.com/vericore/",
    live: true,
    what: {
      en: "Test ten systems and cyber-physical domains against their safe Rust checks in WebAssembly and search all 861 constructive Lean 4.36.0 theorems.",
      de: "Zehn System- und cyber-physische Domänen im Browser gegen ihre geprüften Rust-Kerne in WebAssembly testen und alle 861 konstruktiven Lean-4.36.0-Sätze durchsuchen.",
      tr: "On sistem ve siber-fiziksel alanı tarayıcıda WebAssembly üzerindeki güvenli Rust kontrolleriyle karşılaştırın ve 861 yapıcı Lean 4.36.0 teoremini arayın.",
    },
  },
  {
    space: "ZuhalSicim/physdeck",
    repo: "physdeck",
    siteUrl: "https://zuhalsicimkaradavut.com/physdeck/",
    live: true,
    what: {
      en: "Seven real-time simulations in the browser: draw walls in a 2D wind tunnel, run a lattice gas backward to t = 0, pluck a 2000 Hz wheel suspension, inspect a 16 MB GPU page allocator, plus a universal PhysDeckTrace and BeamNG .jbeam failure-vs-repair inspector.",
      de: "Sieben Echtzeit-Simulationen im Browser: Wände im 2D-Windkanal zeichnen, ein Gittergas rückwärts bis t = 0 laufen lassen, eine 2000-Hz-Radaufhängung anregen, einen 16-MB-GPU-Seitenallokator prüfen sowie ein universeller PhysDeckTrace- und BeamNG-.jbeam-Inspektor.",
      tr: "Tarayıcıda yedi gerçek zamanlı simülasyon: 2D rüzgar tünelinde duvar çizin, örgü gazını t = 0 noktasına geri sarın, 2000 Hz süspansiyonu sarsın, 16 MB GPU sayfa ayırıcısını inceleyin; ayrıca evrensel bir PhysDeckTrace ve BeamNG .jbeam hata-onarım inceleyicisi.",
    },
  },
  {
    space: "ZuhalSicim/invaria",
    repo: "invaria",
    siteUrl: "https://zuhalsicimkaradavut.com/invaria/",
    live: true,
    what: {
      en: "Run twenty-two Python and NumPy checks across six domains in the browser via WebAssembly for silent failures that survive passing error metrics, from float32 rounding loss to underpowered evaluations.",
      de: "Zweiundzwanzig Python- und NumPy-Prüfungen über sechs Domänen per WebAssembly im Browser für stille Fehler trotz bestandener Standardmetriken, von float32-Rundungsverlust bis zu schwach gepowerten Evaluationen.",
      tr: "Standart metrikler geçse bile gizlenen float32 yuvarlama kaybı ve düşük güçlü değerlendirmeler için tarayıcıda WebAssembly ile çalışan altı alandaki yirmi iki Python ve NumPy kontrolü.",
    },
  },
  {
    space: "ZuhalSicim/tunnel-taught",
    project: "tunnel-taught",
    siteUrl: "https://zuhalsicimkaradavut.com/tunnel-taught/",
    live: true,
    what: {
      en: "Draw a custom aerodynamic fairing around a cargo block in a live 2D WebGPU and CPU lattice-Boltzmann wind tunnel and watch its drag coefficient update in real time.",
      de: "Eine eigene aerodynamische Verkleidung um einen Frachtblock im 2D-WebGPU- und CPU-Lattice-Boltzmann-Windkanal zeichnen und den Widerstandsbeiwert live messen.",
      tr: "Canlı 2D WebGPU ve CPU lattice-Boltzmann rüzgar tünelinde kargo bloğu etrafına kendi aerodinamik profilinizi çizin ve sürüklenme katsayısını gerçek zamanlı ölçün.",
    },
  },
  {
    space: "ZuhalSicim/when-tests-pass",
    repo: "when-tests-pass",
    siteUrl: "https://zuhalsicimkaradavut.com/when-tests-pass/",
    live: true,
    what: {
      en: "Probe eight green-CI numerical, SQL three-valued logic, and PostgreSQL row-level-security failure modes live in the browser through a safe Rust-to-WebAssembly kernel.",
      de: "Acht trotz grüner CI übersehene Fehler aus Numerik, dreiwertiger SQL-Logik und PostgreSQL-Row-Level-Security per sicherem Rust-zu-WebAssembly-Kern im Browser prüfen.",
      tr: "Yeşil CI altında gizlenen sekiz nümerik, üç değerli SQL mantığı ve PostgreSQL satır düzeyi güvenlik hatasını güvenli Rust-WebAssembly çekirdeğiyle tarayıcıda inceleyin.",
    },
  },
  {
    space: "ZuhalSicim/dynamics-release-gate",
    repo: "dynamics-release-gate",
    siteUrl: "https://zuhalsicimkaradavut.com/dynamics-release-gate/",
    live: true,
    what: {
      en: "Play the real-time 3-bus Grid Operator blackout game in 60 FPS RK4 without triggering rate-induced voltage collapse, inspect pre-collapse AR1 vs variance ROC bounds, and compare symplectic Verlet against RK4 orbital energy drift.",
      de: "Das 3-Bus-Stromnetz-Spiel in Echtzeit-RK4 ohne rateninduzierten Spannungskollaps steuern, AR1- und Varianz-Frühwarn-ROC-Grenzen vor dem Blackout prüfen und symplektische Verlet-Integration mit RK4-Energiedrift vergleichen.",
      tr: "Gerçek zamanlı RK4 ile 3 baralı şebeke operatörü oyununda hız kaynaklı gerilim çöküşünü önleyin, çöküş öncesi AR1 ve varyans ROC sınırlarını inceleyin ve simplektik Verlet ile RK4 enerji kaymasını karşılaştırın.",
    },
  },
  {
    space: "ZuhalSicim/sciml-precision-workbench",
    repo: "sciml-precision-audit",
    live: false,
    what: {
      en: "Interactive Gradio 5 workbench built on sciml-precision-audit 0.2.2 with five tabs: surrogate quantization and selective fp32 guards, climate stencil underflow, symplectic vs RK4 orbital drift, live ESM-2 8M audit, and a custom CSV/JSON release gate.",
      de: "Interaktive Gradio-5-Workbench auf Basis von sciml-precision-audit 0.2.2 mit fünf Reitern: Surrogat-Quantisierung und selektiver fp32-Guard, Klimastencil-Underflow, symplektische vs. RK4-Bahndrift, Live-Audit von ESM-2 8M und ein eigenes CSV/JSON-Release-Gate.",
      tr: "sciml-precision-audit 0.2.2 üzerine kurulu beş sekmeli etkileşimli Gradio 5 çalışma ortamı: vekil model quantization ve seçici fp32 koruması, iklim şablonu underflow analizi, simplektik ve RK4 yörünge kayması, canlı ESM-2 8M denetimi ve özel CSV/JSON sürüm kapısı.",
    },
  },
  {
    space: "ZuhalSicim/scientia-finita",
    project: "mixed-precision-stencils",
    live: true,
    what: {
      en: "Interactive WebGPU labs for finite-state computation (reversible HppGas, shifted float32, rational Buckingham-Pi, coronagraph & power) alongside 55 Lean 4 theorems and technical write-up.",
      de: "Interaktive WebGPU-Experimente zu endlichen Zuständen (reversibles HppGas, verschobenes float32, rationales Buckingham-Pi, Koronograf & Teststärke) samt 55 Lean-4-Sätzen und technischer Ausarbeitung.",
      tr: "Sonlu durumlu hesaplama için etkileşimli WebGPU laboratuvarları (tersinir HppGas, kaydırılmış float32, rasyonel Buckingham-Pi, koronagraf ve istatistiksel güç), 55 Lean 4 teoremi ve teknik yazı.",
    },
  },
  {
    space: "ZuhalSicim/tunnel-taught-designer-demo",
    project: "tunnel-taught",
    live: true,
    what: {
      en: "Live LFM3-1.7B fairing designer taught by the wind tunnel via LoRA SFT and GRPO: pick an aerodynamic cargo task and watch the model generate and score a body.",
      de: "Live-Verkleidungsdesigner auf Basis von LFM3-1.7B, trainiert durch den Windkanal per LoRA-SFT und GRPO: Aufgabe wählen, Form generieren und Widerstand messen.",
      tr: "LoRA SFT ve GRPO ile rüzgar tüneli tarafından eğitilen canlı LFM3-1.7B tasarım modeli: görev seçin, gövde üretin ve sürüklenmeyi ölçün.",
    },
  },
  {
    space: "ZuhalSicim/tunnel-taught-desk",
    project: "tunnel-taught",
    live: true,
    what: {
      en: "Interactive aerodynamic design desk backed by the 2D lattice-Boltzmann wind tunnel: test custom fairings and compare drag rankings live.",
      de: "Interaktiver Aerodynamik-Arbeitsplatz auf Basis des 2D-Lattice-Boltzmann-Windkanals: eigene Verkleidungen testen und Widerstandsrankings live vergleichen.",
      tr: "2D lattice-Boltzmann rüzgar tüneliyle çalışan etkileşimli aerodinamik tasarım masası: kendi profillerinizi test edin ve sürüklenme sıralamalarını canlı karşılaştırın.",
    },
  },
  {
    space: "ZuhalSicim/esm2-precision-explorer",
    repo: "invaria",
    live: true,
    what: {
      en: "Inspect layer-by-layer quantization sensitivity in Meta ESM-2 8M and 35M protein language models and compare perplexity drift against contact prediction collapse.",
      de: "Schichtweise Quantisierungsempfindlichkeit von Meta ESM-2 8M und 35M erkunden und Perplexity-Drift direkt mit dem Einbruch der Kontaktvorhersage vergleichen.",
      tr: "Meta ESM-2 8M ve 35M protein dil modellerinde katman bazlı quantization duyarlılığını inceleyin ve perplexity kaymasını kontakt tahmini çöküşüyle karşılaştırın.",
    },
  },
  {
    space: "ZuhalSicim/cooling-surrogate",
    project: "cooling-surrogate",
    live: true,
    what: {
      en: "Ask the surrogate and the solver the same question and see where the gate sends it.",
      de: "Surrogat und Solver dieselbe Frage stellen und sehen, wohin das Gate sie schickt.",
      tr: "Surrogate'e ve solvera aynı soruyu sorun ve kapının isteği nereye yönlendirdiğini görün.",
    },
  },
  {
    space: "ZuhalSicim/sql-under-compression-explorer",
    project: "sql-under-compression",
    live: false,
    what: {
      en: "Every answer of the four precisions, question by question, with the paired comparison.",
      de: "Jede Antwort der vier Präzisionen, Frage für Frage, mit dem gepaarten Vergleich.",
      tr: "Dört precision seviyesinin her bir yanıtı, soru soru ve eşleştirilmiş karşılaştırmayla.",
    },
  },
  {
    space: "ZuhalSicim/release-gate",
    project: "release-gate",
    live: false,
    what: {
      en: "The release gate on the real benchmark files: change the policy and watch the decision.",
      de: "Das Release-Gate auf den echten Benchmark-Dateien: die Policy ändern und die Entscheidung beobachten.",
      tr: "Gerçek benchmark dosyaları üzerinde release-gate: politikayı değiştirin ve kararın nasıl değiştiğini izleyin.",
    },
  },
  {
    space: "ZuhalSicim/gpu-fleet-scheduling",
    project: "gpu-fleet-scheduling",
    live: false,
    what: {
      en: "Replay two days of the trace under two schedulers side by side.",
      de: "Zwei Tage des Traces unter zwei Schedulern nebeneinander abspielen.",
      tr: "İki günlük trace kaydını iki farklı scheduler altında yan yana oynatın.",
    },
  },
  {
    space: "ZuhalSicim/gpu-inference-lab",
    project: "spec-decode-under-load",
    live: false,
    what: {
      en: "Interactive GPU Inference Lab: explore all 82 A100 vLLM speculative-decoding runs (crossover load, TPOT, cost) and Blackwell / T4 / RTX 3050 CUDA 4-bit GEMV rooflines.",
      de: "Interaktives GPU Inference Lab: alle 82 A100-vLLM-Läufe zu spekulativem Dekodieren (Umschlags-Last, TPOT, Kosten) sowie Blackwell-/T4-/RTX-3050-CUDA-4-Bit-GEMV-Rooflines.",
      tr: "Etkileşimli GPU Inference Lab: 82 A100 vLLM speculative decoding koşusunu (geçiş yükü, TPOT, maliyet) ve Blackwell / T4 / RTX 3050 CUDA 4-bit GEMV roofline ölçümlerini inceleyin.",
    },
  },
];

export interface Article {
  readonly url: string;
  /** Optional German edition URL for notes translated on this site. */
  readonly urlDe?: string;
  /** Optional Turkish edition URL for notes translated on this site. */
  readonly urlTr?: string;
  readonly title: Localized<string>;
  readonly published: string;
}

/** Set once articles are online. Copies on DEV name these URLs as their canonical ones. */
export const ARTICLES: readonly Article[] = [
  {
    url: "https://zuhalsicimkaradavut.com/blog/arrow-signed-zero-topk/",
    title: {
      en: "Why Apache Arrow TopK Dynamic Filters Drop Negative-Zero Float Rows",
      de: "Why Apache Arrow TopK Dynamic Filters Drop Negative-Zero Float Rows (auf Englisch)",
      tr: "Why Apache Arrow TopK Dynamic Filters Drop Negative-Zero Float Rows (İngilizce)",
    },
    published: "2026-12-20",
  },
  {
    url: "https://zuhalsicimkaradavut.com/blog/qiskit-inverse-cancellation-3q/",
    title: {
      en: "Cancelling 3-Qubit Self-Inverse Gates Before Unrolling in Qiskit's Rust Transpiler",
      de: "Cancelling 3-Qubit Self-Inverse Gates Before Unrolling in Qiskit's Rust Transpiler (auf Englisch)",
      tr: "Cancelling 3-Qubit Self-Inverse Gates Before Unrolling in Qiskit's Rust Transpiler (İngilizce)",
    },
    published: "2026-12-20",
  },
  {
    url: "https://dev.to/zuhalsicim/building-a-browser-webgpu-wind-tunnel-that-matches-nvidia-warp-to-00001-drag-p8k",
    title: {
      en: "Building a Browser WebGPU Wind Tunnel That Matches NVIDIA Warp to 0.0001 Drag",
      de: "Building a Browser WebGPU Wind Tunnel That Matches NVIDIA Warp to 0.0001 Drag (auf Englisch)",
      tr: "Building a Browser WebGPU Wind Tunnel That Matches NVIDIA Warp to 0.0001 Drag (İngilizce)",
    },
    published: "2026-12-11",
  },
  {
    url: "https://zuhalsicimkaradavut.com/five-judge-bugs/",
    title: {
      en: "Five Bugs 655 Ordinary LLM Answers Found in My Physics Reward",
      de: "Five Bugs 655 Ordinary LLM Answers Found in My Physics Reward (auf Englisch)",
      tr: "Five Bugs 655 Ordinary LLM Answers Found in My Physics Reward (İngilizce)",
    },
    published: "2026-12-10",
  },
  {
    url: "https://zuhalsicimkaradavut.com/sql-null/",
    title: {
      en: "SQL Three-Valued Logic and Lean 4 Rewrite Guard: Interactive Sandbox",
      de: "SQL Three-Valued Logic and Lean 4 Rewrite Guard: Interactive Sandbox (auf Englisch)",
      tr: "SQL Three-Valued Logic and Lean 4 Rewrite Guard: Interactive Sandbox (İngilizce)",
    },
    published: "2026-12-10",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/navi21-infinity-cache-roofline/",
    urlDe: "/de/notes/navi21-infinity-cache-roofline/",
    urlTr: "/tr/notes/navi21-infinity-cache-roofline/",
    title: {
      en: "Mapping the 128 MB Infinity Cache cliff, FMA roofline, and LDS bank conflicts on AMD Radeon RX 6950 XT",
      de: "Vermessung der 128-MB-Infinity-Cache-Kante, FMA-Roofline und LDS-Bankkonflikte auf AMD Radeon RX 6950 XT",
      tr: "AMD Radeon RX 6950 XT üzerinde 128 MB Infinity Cache sınırı, FMA roofline ve LDS banka çakışmalarının haritalanması",
    },
    published: "2026-12-27",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/bf16-rank-collapse/",
    urlDe: "/de/notes/bf16-rank-collapse/",
    urlTr: "/tr/notes/bf16-rank-collapse/",
    title: {
      en: "When MSE < 1e-5 hides rank collapse and neighbor flips: RX 6950 XT and BF16 precision audit",
      de: "Wenn MSE < 1e-5 Rang-Kollaps und Nachbar-Flips verbirgt: RX-6950-XT- und BF16-Präzisionsprüfung",
      tr: "MSE < 1e-5 sıralama çöküşünü ve komşu kaymalarını gizlediğinde: RX 6950 XT ve BF16 precision denetimi",
    },
    published: "2026-12-27",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/sql-engine-divergences/",
    urlDe: "/de/notes/sql-engine-divergences/",
    urlTr: "/tr/notes/sql-engine-divergences/",
    title: {
      en: "One ORDER BY DESC query, three different answers across SQLite, DuckDB, Polars, and DataFusion",
      de: "Eine ORDER-BY-DESC-Abfrage, drei verschiedene Antworten in SQLite, DuckDB, Polars und DataFusion",
      tr: "Tek bir ORDER BY DESC sorgusu, SQLite, DuckDB, Polars ve DataFusion genelinde üç farklı sonuç",
    },
    published: "2026-12-27",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/production-postmortems/",
    urlDe: "/de/notes/production-postmortems/",
    urlTr: "/tr/notes/production-postmortems/",
    title: {
      en: "Two production postmortems: an OpenShift memory leak and an OCR verification boundary",
      de: "Zwei Produktions-Postmortems: ein OpenShift-Speicherleck und eine OCR-Prüfgrenze",
      tr: "İki production incelemesi: bir OpenShift bellek sızıntısı ve bir OCR doğrulama sınırı",
    },
    published: "2026-12-10",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/dead-ends-and-rejected-fixes/",
    urlDe: "/de/notes/dead-ends-and-rejected-fixes/",
    urlTr: "/tr/notes/dead-ends-and-rejected-fixes/",
    title: {
      en: "Three dead ends and rejected fixes from solver and benchmark audits",
      de: "Drei Sackgassen und verworfene Fixes aus Solver- und Benchmark-Prüfungen",
      tr: "Solver ve benchmark denetimlerinden üç çıkmaz yol ve reddedilen düzeltmeler",
    },
    published: "2026-12-10",
  },
  {
    url: "https://doi.org/10.5281/zenodo.24952062",
    title: {
      en: "Self-archived technical note (Zenodo DOI 10.5281/zenodo.24952062): When Aggregate Metrics Pass and Physics Breaks: Silent Numerical and Invariant Failures Across Five Scientific ML Domains",
      de: "Selbst archivierte technische Notiz (Zenodo DOI 10.5281/zenodo.24952062): When Aggregate Metrics Pass and Physics Breaks: Silent Numerical and Invariant Failures Across Five Scientific ML Domains (auf Englisch)",
      tr: "Kendi arşivlediğim teknik not (Zenodo DOI 10.5281/zenodo.24952062): When Aggregate Metrics Pass and Physics Breaks: Silent Numerical and Invariant Failures Across Five Scientific ML Domains (İngilizce)",
    },
    published: "2026-12-07",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/ghg-precision-audit/",
    urlDe: "/de/notes/ghg-precision-audit/",
    urlTr: "/tr/notes/ghg-precision-audit/",
    title: {
      en: "Atmospheric greenhouse gas and pressure precision audit: float32 and CF int16 drift",
      de: "Präzisionsprüfung für atmosphärische Treibhausgase und Luftdruck: float32- und CF-int16-Drift",
      tr: "Atmosferik sera gazı ve basınç precision denetimi: float32 ve CF int16 kayması",
    },
    published: "2026-12-07",
  },
  {
    url: "https://zuhalsicimkaradavut.com/blog/aerotransformer-precision-audit/",
    title: {
      en: "Why 6 Linear Layers Break Quantized Aerodynamic Surrogates",
      de: "Why 6 Linear Layers Break Quantized Aerodynamic Surrogates (auf Englisch)",
      tr: "Why 6 Linear Layers Break Quantized Aerodynamic Surrogates (İngilizce)",
    },
    published: "2026-12-07",
  },
  {
    url: "https://zuhalsicimkaradavut.com/blog/esm2-precision-audit/",
    title: {
      en: "ESM-2 Precision Audit: When 2% Perplexity Drift Hides Contact Collapse",
      de: "ESM-2 Precision Audit: When 2% Perplexity Drift Hides Contact Collapse (auf Englisch)",
      tr: "ESM-2 Precision Audit: When 2% Perplexity Drift Hides Contact Collapse (İngilizce)",
    },
    published: "2026-12-07",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/silent-numerical-bugs/",
    urlDe: "/de/notes/silent-numerical-bugs/",
    urlTr: "/tr/notes/silent-numerical-bugs/",
    title: {
      en: "Six bugs where the code returned a plausible number",
      de: "Sechs Fehler, bei denen der Code eine plausible Zahl zurückgab",
      tr: "Kodun makul görünen bir sayı döndürdüğü altı hata",
    },
    published: "2026-12-07",
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/reward-hacking-negative-result/",
    urlDe: "/de/notes/reward-hacking-negative-result/",
    urlTr: "/tr/notes/reward-hacking-negative-result/",
    title: {
      en: "Testing for reward hacking on a coarse fluid grid (and finding none)",
      de: "Test auf Reward Hacking auf einem groben Strömungsgitter (ohne Befund)",
      tr: "Kaba bir akışkan ızgarasında reward hacking testi (ve bulunmaması)",
    },
    published: "2026-12-07",
  },
  {
    url: "https://huggingface.co/blog/ZuhalSicim/4-bit-loss-200-questions-could-not-see",
    // The article is in English, so the German and Turkish pages keep its title and say so.
    title: {
      en: "The 4-bit loss that 200 test questions could not see",
      de: "The 4-bit loss that 200 test questions could not see (auf Englisch)",
      tr: "The 4-bit loss that 200 test questions could not see (İngilizce)",
    },
    published: "2026-11-29",
  },
];
