// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "./types.ts";

export type SkillDomainId =
  "science" | "bio" | "formal" | "security" | "engineering" | "foundations" | "secondary";

export type ProvenanceId = "merged" | "work" | "own" | "open" | "repo" | "academic";

export type SkillIconId =
  | "scipy"
  | "float"
  | "jax"
  | "grid"
  | "warp"
  | "surrogate"
  | "optics"
  | "stats"
  | "quantum"
  | "clinical"
  | "bio"
  | "lean"
  | "postgres"
  | "mcp"
  | "security"
  | "python"
  | "fastapi"
  | "k8s"
  | "aws"
  | "temporal"
  | "ts"
  | "rust"
  | "linux"
  | "go"
  | "ee"
  | "cs"
  | "network"
  | "java"
  | "cpp"
  | "gpu";

interface SkillProofLink {
  readonly label: string;
  readonly url: string;
  readonly merged?: boolean;
}

interface SkillItem {
  readonly id: string;
  readonly name: Readonly<Record<Lang, string>>;
  readonly domain: SkillDomainId;
  readonly icon: SkillIconId;
  readonly prov: readonly ProvenanceId[];
  readonly summary: Readonly<Record<Lang, string>>;
  readonly keywords: string;
  readonly proofs: readonly SkillProofLink[];
}

interface SkillDomainMeta {
  readonly id: SkillDomainId;
  readonly label: Readonly<Record<Lang, string>>;
  readonly shortLabel: Readonly<Record<Lang, string>>;
}

export const SKILL_DOMAINS: readonly SkillDomainMeta[] = [
  {
    id: "science",
    label: {
      en: "AI for Science & Numerics",
      de: "AI for Science & Numerik",
      tr: "AI for Science & Nümerik",
    },
    shortLabel: { en: "Science & Numerics", de: "Wissenschaft & Numerik", tr: "Bilim & Nümerik" },
  },
  {
    id: "bio",
    label: {
      en: "Computational Bio & Clinical",
      de: "Computational Bio & Klinik",
      tr: "Hesaplamalı Biyo & Klinik",
    },
    shortLabel: { en: "CompBio & Clinical", de: "CompBio & Klinik", tr: "CompBio & Klinik" },
  },
  {
    id: "formal",
    label: {
      en: "Formal Methods & Databases",
      de: "Formale Methoden & Datenbanken",
      tr: "Formel Yöntemler & Veritabanı",
    },
    shortLabel: { en: "Formal & Data", de: "Formal & Daten", tr: "Formel & Veri" },
  },
  {
    id: "security",
    label: {
      en: "Security & Privacy",
      de: "Sicherheit & Datenschutz",
      tr: "Güvenlik & Gizlilik",
    },
    shortLabel: { en: "Security", de: "Sicherheit", tr: "Güvenlik" },
  },
  {
    id: "engineering",
    label: {
      en: "Backend, Cloud & Web",
      de: "Backend, Cloud & Web",
      tr: "Backend, Bulut & Web",
    },
    shortLabel: { en: "Backend & Cloud", de: "Backend & Cloud", tr: "Backend & Bulut" },
  },
  {
    id: "foundations",
    label: {
      en: "EE / CS & Solo Builds",
      de: "ET / Informatik & Eigenprojekte",
      tr: "EE / CS & Bireysel Projeler",
    },
    shortLabel: { en: "EE / CS & Builds", de: "ET / CS & Projekte", tr: "EE / CS & Projeler" },
  },
  {
    id: "secondary",
    label: {
      en: "Low-Level GPU & Earlier Systems",
      de: "Low-Level GPU & frühere Systeme",
      tr: "Düşük Seviye GPU & Önceki Sistemler",
    },
    shortLabel: { en: "GPU & Earlier", de: "GPU & Früheres", tr: "GPU & Öncekiler" },
  },
];

export const PROVENANCE_LABELS: Readonly<Record<ProvenanceId, Readonly<Record<Lang, string>>>> = {
  merged: { en: "Merged PR", de: "Gemergter PR", tr: "Merge PR" },
  work: { en: "Production", de: "Produktivbetrieb", tr: "Production" },
  own: { en: "Solo / Thesis", de: "Eigenarbeit / Thesis", tr: "Bireysel / Tez" },
  open: { en: "Open PR", de: "Offener PR", tr: "Açık PR" },
  repo: { en: "Repo / DOI", de: "Repo / DOI", tr: "Repo / DOI" },
  academic: { en: "Academic", de: "Studium", tr: "Akademik" },
};

export const PROVENANCE_ORDER: readonly ProvenanceId[] = [
  "merged",
  "work",
  "own",
  "open",
  "repo",
  "academic",
];

export const SKILLS: readonly SkillItem[] = [
  // AI FOR SCIENCE & NUMERICS (Flagship merged upstream PRs & core mechanisms first)
  {
    id: "ode-pde-solvers",
    name: {
      en: "ODE / PDE Solvers & Convergence Analysis",
      de: "ODE-/PDE-Solver & Konvergenzanalyse",
      tr: "ODE / PDE Çözücüler ve Yakınsama Analizi",
    },
    domain: "science",
    icon: "scipy",
    prov: ["merged", "open", "repo", "academic"],
    summary: {
      en: "Diagnoses convergence-order and boundary bugs in mature integrators (RK4, Crank-Nicolson, leapfrog, adaptive step-size controllers).",
      de: "Diagnose von Konvergenzordnungs- und Randfehlern in etablierten Integratoren (RK4, Crank-Nicolson, Leapfrog, adaptive Schrittweitensteuerung).",
      tr: "Yerleşik integratörlerde (RK4, Crank-Nicolson, leapfrog, uyarlamalı adım denetleyicileri) yakınsama mertebesi ve sınır hatalarını tespit eder ve düzeltir.",
    },
    keywords:
      "scipy numpy pytorch odeint optimize trust-constr phiflow rk4 diffrax pde ode convergence integrator solver numerical",
    proofs: [
      { label: "PhiFlow · Diffrax", url: "/notes/silent-numerical-bugs/" },
      { label: "SciPy #26906", url: "https://github.com/scipy/scipy/pull/26906", merged: true },
      { label: "PhiFlow #219", url: "https://github.com/tum-pbs/PhiFlow/pull/219", merged: true },
      { label: "SciPy #27114", url: "https://github.com/scipy/scipy/pull/27114" },
      { label: "CPython #163371", url: "https://github.com/python/cpython/pull/163371" },
      {
        label: "PhiFlow #222",
        url: "https://github.com/tum-pbs/PhiFlow/pull/222",
        merged: true,
      },
      {
        label: "PhiFlow #223",
        url: "https://github.com/tum-pbs/PhiFlow/pull/223",
        merged: true,
      },
      { label: "diffrax #811", url: "https://github.com/patrick-kidger/diffrax/pull/811" },
      { label: "Live RK4 Gate", url: "https://zuhalsicimkaradavut.com/dynamics-release-gate/" },
      {
        label: "PhysDeck JBeam Verifier",
        url: "https://github.com/zuhalsicim/physdeck",
      },
    ],
  },
  {
    id: "floating-point-precision",
    name: {
      en: "Floating-Point & Mixed-Precision Auditing",
      de: "Gleitkomma- & Mixed-Precision-Audits",
      tr: "Kayan Nokta ve Karma Duyarlılık Denetimi",
    },
    domain: "science",
    icon: "float",
    prov: ["repo", "open", "academic"],
    summary: {
      en: "Isolates IEEE-754 rounding stalls on large backgrounds (84.5% of 0.01 K updates lost on 288 K in float32) and restores float64 reference accuracy via perturbation storage.",
      de: "Isoliert IEEE-754-Rundungsverluste auf großem Hintergrund (84,5 % der 0,01-K-Updates gehen bei 288 K in float32 verloren) und stellt float64-Referenzgenauigkeit per Störungsspeicherung wieder her.",
      tr: "Büyük arka plan değerlerinde IEEE-754 yuvarlama kayıplarını izole eder (288 K üzerinde 0,01 K güncellemelerinin %84,5'i float32'de kaybolur) ve pertürbasyon saklama ile float64 doğruluğunu geri kazandırır.",
    },
    keywords: "ieee 754 float32 float64 ulp mixed precision stencil rounding warp ghg co2 climate",
    proofs: [
      { label: "BF16 · Top-16", url: "/notes/bf16-rank-collapse/" },
      { label: "Float32 · 288 K", url: "/projects/mixed-precision-stencils/" },
      {
        label: "mixed-precision-stencils",
        url: "https://github.com/zuhalsicim/mixed-precision-stencils",
      },
      { label: "sciml-precision-audit (DOI)", url: "https://doi.org/10.5281/zenodo.24952426" },
      {
        label: "Invaria Quantization Check",
        url: "https://zuhalsicimkaradavut.com/invaria/#gate=precision.quantization_collapse",
      },
      {
        label: "SciML Precision Audit Gate",
        url: "https://github.com/marketplace/actions/sciml-precision-audit-gate",
      },
      {
        label: "Float Underflow Audit Gate",
        url: "https://github.com/marketplace/actions/float-underflow-audit-gate",
      },
      { label: "5-Domain Preprint (DOI)", url: "https://doi.org/10.5281/zenodo.24952062" },
      { label: "NVIDIA/warp #2485", url: "https://github.com/NVIDIA/warp/pull/2485" },
      { label: "GHG Audit Note", url: "/notes/ghg-precision-audit/" },
      { label: "Float32 Explorable", url: "https://zuhalsicimkaradavut.com/float32/" },
    ],
  },
  {
    id: "jax-differentiable-optics",
    name: {
      en: "JAX & Differentiable Physics / Optics",
      de: "JAX & differenzierbare Physik / Optik",
      tr: "JAX ve Türevlenebilir Fizik / Optik",
    },
    domain: "science",
    icon: "jax",
    prov: ["merged", "open", "repo", "academic"],
    summary: {
      en: "Wave-optics propagation accurate to 8.43e-16 in float64, gradient phase-mask optimization, fusion ray-tracing Bessel stability, and special-function pole gradients.",
      de: "Wellenoptik-Propagation auf 8,43e-16 in float64, Gradienten-Phasenmasken-Design, Bessel-Stabilität im Fusions-Raytracing und Polstellen-Gradienten.",
      tr: "float64'te 8,43e-16 hassasiyetli dalga optiği yayılımı, gradyan faz maskesi tasarımı, füzyon ışın izlemede Bessel kararlılığı ve özel fonksiyon kutup gradyanları.",
    },
    keywords:
      "jax autodiff differentiable optics wave physics fft signal processing linear algebra raytrax proxima fusion bessel vmecpp simsopt stellarator mhd",
    proofs: [
      { label: "JAX · Optics", url: "/projects/differentiable-optics/" },
      {
        label: "raytrax #110",
        url: "https://github.com/proximafusion/raytrax/pull/110",
        merged: true,
      },
      {
        label: "e3j #14",
        url: "https://github.com/instadeepai/e3j/pull/14",
        merged: true,
      },
      {
        label: "vmecpp #1116",
        url: "https://github.com/proximafusion/vmecpp/pull/1116",
        merged: true,
      },
      { label: "raytrax #118", url: "https://github.com/proximafusion/raytrax/pull/118" },
      { label: "differentiable-optics (DOI)", url: "https://doi.org/10.5281/zenodo.24948713" },
      { label: "jax #43265", url: "https://github.com/jax-ml/jax/pull/43265" },
      { label: "tipbox #26", url: "https://github.com/juannat7/tipbox/pull/26" },
    ],
  },
  {
    id: "dynamical-systems-tipping",
    name: {
      en: "Dynamical Systems, Tipping Points & Causal Discovery",
      de: "Dynamische Systeme, Kipppunkte & Kausale Entdeckung",
      tr: "Dinamik Sistemler, Devrilme Noktaları ve Nedensel Keşif",
    },
    domain: "science",
    icon: "grid",
    prov: ["open", "repo", "academic"],
    summary: {
      en: "Ritchie et al. (2023) 3-bus power-grid R-tipping in JAX and browser TypeScript RK4, 250-trajectory early-warning ROC gate, symplectic vs RK4 energy-drift diagnostic (v1.1.0), and CausalDynamics confounder audits (0.548 vs 0.701 AUROC).",
      de: "Ritchie et al. (2023) 3-Bus-Stromnetz-R-Tipping in JAX und Browser-TypeScript-RK4, 250-Trajektorien-ROC-Gate, Symplektisch-gegen-RK4-Energiedrift-Diagnose (v1.1.0) und CausalDynamics-Confounder-Audits (0,548 vs. 0,701 AUROC).",
      tr: "JAX ve tarayıcı TypeScript RK4 üzerinde Ritchie et al. (2023) 3-bara güç şebekesi R-devrilme modeli, 250 yörüngeli ROC kapısı, simplektik-RK4 enerji sapması tanısı (v1.1.0) ve CausalDynamics karıştırıcı denetimleri (0,548 vs 0,701 AUROC).",
    },
    keywords: "kausable causaldynamics tipbox power grid ritchie tipping rk4 auroc scm",
    proofs: [
      {
        label: "Grid Operator Game & RK4",
        url: "https://zuhalsicimkaradavut.com/dynamics-release-gate/",
      },
      {
        label: "dynamics-release-gate",
        url: "https://github.com/zuhalsicim/dynamics-release-gate",
      },
      { label: "CausalDynamics #7", url: "https://github.com/kausable/CausalDynamics/pull/7" },
      { label: "CausalDynamics #10", url: "https://github.com/kausable/CausalDynamics/pull/10" },
      { label: "CausalDynamics #11", url: "https://github.com/kausable/CausalDynamics/pull/11" },
      { label: "tipbox #26", url: "https://github.com/juannat7/tipbox/pull/26" },
    ],
  },
  {
    id: "gpu-cfd-warp-webgpu",
    name: {
      en: "GPU CFD & Physics Simulation (Warp, WebGPU, OpenCL)",
      de: "GPU-CFD & Physiksimulation (Warp, WebGPU, OpenCL)",
      tr: "GPU CFD ve Fizik Simülasyonu (Warp, WebGPU, OpenCL)",
    },
    domain: "science",
    icon: "warp",
    prov: ["merged", "open", "repo"],
    summary: {
      en: "2D lattice-Boltzmann wind tunnel on NVIDIA Warp and browser WebGPU validated against Schaefer & Turek bands; exact OpenCL extension matching; CUDA-graph mesh fixes.",
      de: "2D-Lattice-Boltzmann-Windkanal auf NVIDIA Warp und Browser-WebGPU, validiert gegen Schaefer-und-Turek-Bänder; exaktes OpenCL-Extension-Matching; CUDA-Graph-Mesh-Fixes.",
      tr: "Schaefer & Turek kıstaslarına göre doğrulanan NVIDIA Warp ve tarayıcı WebGPU 2D lattice-Boltzmann rüzgar tüneli; kesin OpenCL uzantı eşleme; CUDA-graph mesh düzeltmeleri.",
    },
    keywords:
      "nvidia warp webgpu opencl pyopencl lbm cfd fluid wind tunnel reinforcement learning grpo sft policy gradient scientific visualization aerotransformer",
    proofs: [
      { label: "pyopencl #947", url: "https://github.com/inducer/pyopencl/pull/947", merged: true },
      { label: "Live Wind Tunnel", url: "https://zuhalsicimkaradavut.com/tunnel-taught/" },
      { label: "PhysDeck v1.2.0 (7 Sims)", url: "https://zuhalsicimkaradavut.com/physdeck/" },
      { label: "Paper (arXiv:2612.35076)", url: "https://arxiv.org/abs/2612.35076" },
      { label: "tunnel-taught (DOI)", url: "https://doi.org/10.5281/zenodo.24893080" },
      {
        label: "Liquid AI Cookbook #162",
        url: "https://github.com/Liquid4All/cookbook/pull/162",
      },
      {
        label: "Kaggle Notebook",
        url: "https://www.kaggle.com/code/zuhalsicim/tunnel-taught-42-ai-wind-tunnel-5-82-grpo",
      },
      { label: "NVIDIA/warp #2504", url: "https://github.com/NVIDIA/warp/pull/2504" },
      { label: "AeroTransformer #1", url: "https://github.com/tum-pbs/AeroTransformer/pull/1" },
    ],
  },
  {
    id: "physics-surrogates",
    name: {
      en: "Physics Surrogates & Conservation-Law Gates",
      de: "Physik-Surrogate & Erhaltungssatz-Gates",
      tr: "Fizik Vekil Modelleri ve Korunum Yasası Kapıları",
    },
    domain: "science",
    icon: "surrogate",
    prov: ["repo"],
    summary: {
      en: "Neural thermal surrogate (0.055% error, 0.2705 ms vs 0.3424 s = 1,266x speedup) behind a physics gate that blocked an int8 model failing physical checks on 749 of 1,000 cases.",
      de: "Neuronales thermisches Surrogat (0,055 % Fehler, 0,2705 ms vs. 0,3424 s = 1.266x) hinter einem Physik-Gate, das ein int8-Modell blockierte (749 von 1.000 Physikchecks verfehlt).",
      tr: "Doğruluk testini geçip 1.000 vakanın 749'unda fizik kontrollerinden kalan int8 kopyasını engelleyen fizik kapısı arkasında yapay sinir ağı termal vekil modeli (%0,055 hata, 1.266x hız).",
    },
    keywords:
      "pytorch deep learning neural network surrogate cooling conservation gate int8 quantization mcp sim-tools",
    proofs: [
      { label: "INT8 · Cooling", url: "/projects/cooling-surrogate/" },
      { label: "cooling-surrogate (DOI)", url: "https://doi.org/10.5281/zenodo.24948715" },
      { label: "Invaria v1.2.0", url: "https://zuhalsicimkaradavut.com/invaria/" },
      { label: "cooling-surrogate", url: "https://github.com/zuhalsicim/cooling-surrogate" },
      { label: "Live HF Space", url: "https://huggingface.co/spaces/ZuhalSicim/cooling-surrogate" },
      {
        label: "Physics Conservation Audit Gate",
        url: "https://github.com/marketplace/actions/physics-conservation-audit-gate",
      },
      { label: "sim-tools-mcp", url: "https://github.com/zuhalsicim/sim-tools-mcp" },
    ],
  },
  {
    id: "inverse-problems-tomography",
    name: {
      en: "Inverse Problems, Tomography & Climate Geodata",
      de: "Inverse Probleme, Tomographie & Klimadaten",
      tr: "Ters Problemler, Tomografi ve İklim Verisi",
    },
    domain: "science",
    icon: "optics",
    prov: ["merged", "open", "repo"],
    summary: {
      en: "Sparse-angle 2D Radon reconstruction (v1.1.0: FBP, SIRT, Chambolle-Pock TV with forward-model sinogram residual gate and thin-SVD null-space audit), merged ECMWF Mercator projection fix, and ExtremeWeatherBench dewpoint physics fix.",
      de: "Winkelarme 2D-Radon-Rekonstruktion (v1.1.0: FBP, SIRT, Chambolle-Pock-TV mit Vorwärtsmodell-Sinogramm-Residuum-Gate und Thin-SVD-Nullraum-Audit), gemergter ECMWF-Mercator-Projektionsfix und ExtremeWeatherBench-Taupunktfix.",
      tr: "Seyrek açılı 2D Radon geri çatımı (v1.1.0: ileri model sinogram kalıntı kapısı ve thin-SVD sıfır uzayı denetimli FBP, SIRT, Chambolle-Pock TV), merge edilen ECMWF Mercator projeksiyon düzeltmesi ve ExtremeWeatherBench çiy noktası fizik düzeltmesi.",
    },
    keywords:
      "inverse problem medical imaging tomography radon fbp fft signal processing sirt chambolle pock ecmwf earthkit climate extremeweatherbench weather dewpoint bolton",
    proofs: [
      {
        label: "earthkit-data #1247",
        url: "https://github.com/ecmwf/earthkit-data/pull/1247",
        merged: true,
      },
      {
        label: "ExtremeWeatherBench #448",
        url: "https://github.com/brightbandtech/ExtremeWeatherBench/pull/448",
      },
      { label: "sparse-tomography-lab (DOI)", url: "https://doi.org/10.5281/zenodo.24948707" },
      {
        label: "PhysDeck Radon Tomography",
        url: "https://github.com/zuhalsicim/physdeck",
      },
    ],
  },
  {
    id: "energy-queueing-benchmarks",
    name: {
      en: "Energy Benchmarks, Battery Fade & Queueing Theory",
      de: "Energie-Benchmarks, Batteriealterung & Warteschlangentheorie",
      tr: "Enerji Kıstasları, Batarya Bozunumu ve Kuyruk Teorisi",
    },
    domain: "science",
    icon: "stats",
    prov: ["merged", "repo", "academic"],
    summary: {
      en: "Open-energy solver benchmark fix, NASA battery end-of-life fade estimation, and 6,742-GPU Alibaba trace simulator validated against M/M/1, M/M/c, and M/D/1 queues.",
      de: "Korrektur im Open-Energy-Solver-Benchmark, NASA-Batterie-Lebensdauerschätzung und 6.742-GPU-Trace-Simulator gegen M/M/1-, M/M/c- und M/D/1-Warteschlangen validiert.",
      tr: "Açık enerji çözücü kıstası düzeltmesi, NASA batarya ömür sonu tahmini ve M/M/1, M/M/c, M/D/1 kuyruklarına göre doğrulanan 6.742 GPU'lu Alibaba iz simülatörü.",
    },
    keywords: "energy solver benchmark nasa battery fade queueing erlang gpu scheduling",
    proofs: [
      {
        label: "solver-benchmark #691",
        url: "https://github.com/open-energy-transition/solver-benchmark/pull/691",
        merged: true,
      },
      {
        label: "Invaria Battery Degradation",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/physics_sim",
      },
      {
        label: "PhysDeck 8-GPU Backfill Queue",
        url: "https://github.com/zuhalsicim/physdeck/tree/main/src/solvers",
      },
    ],
  },
  {
    id: "quantum-circuits",
    name: {
      en: "Quantum Circuit Optimization (Qiskit, PennyLane)",
      de: "Quantenkreis-Optimierung (Qiskit, PennyLane)",
      tr: "Kuantum Devre Optimizasyonu (Qiskit, PennyLane)",
    },
    domain: "science",
    icon: "quantum",
    prov: ["merged", "repo"],
    summary: {
      en: "Exact pre-synthesis inverse cancellation pass evaluated across 209 MQT Bench circuits and lowered conditionals, merged into Qiskit's Python and Rust transpiler init stages (#17753, ASV-verified), plus a paired negative-result quantum ML study.",
      de: "Exakter Pre-Synthesis-Inverse-Cancellation-Pass über 209 MQT-Bench-Schaltkreise und bedingte Operationen, gemergt in Qiskits Python- und Rust-Transpiler-Init-Stufen (#17753, ASV-geprüft), sowie gepaarte Nullergebnis-Studie zu Quantum ML.",
      tr: "209 MQT Bench devresinde ve koşullu bloklarda değerlendirilen, Qiskit'in Python ve Rust transpiler init aşamalarına merge edilen (#17753, ASV doğrulamalı) sentez öncesi ters-iptal geçişi ve eşleştirilmiş negatif sonuçlu kuantum ML çalışması.",
    },
    keywords: "qiskit pennylane quantum circuit transpiler optimization mqt bench",
    proofs: [
      { label: "Qiskit #17753", url: "https://github.com/Qiskit/qiskit/pull/17753", merged: true },
      {
        label: "vericore-circuit (Lean 4 & Rust)",
        url: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-circuit",
      },
      {
        label: "Invaria Quantum Gate",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/geometry_quantum",
      },
    ],
  },

  // COMPBIO & CLINICAL
  {
    id: "clinical-mimic-iv",
    name: {
      en: "Clinical Databases & Biomedical Governance (MIMIC-IV)",
      de: "Klinische Datenbanken & Biomedizinische Daten (MIMIC-IV)",
      tr: "Klinik Veritabanları ve Biyomedikal Veri Yönetişimi (MIMIC-IV)",
    },
    domain: "bio",
    icon: "clinical",
    prov: ["own", "academic"],
    summary: {
      en: "PhysioNet credentialed researcher; B.Sc. thesis on 1,163 clinical Text-to-SQL EHRSQL questions over MIMIC-IV with schema grounding and leakage control.",
      de: "PhysioNet-akkreditierte Forscherin; Bachelorarbeit zu 1.163 klinischen Text-to-SQL-EHRSQL-Fragen auf MIMIC-IV mit Schema-Grounding und Leakage-Kontrolle.",
      tr: "PhysioNet yetkili araştırmacı; şema temellendirme ve veri sızıntısı kontrolü ile MIMIC-IV üzerinde 1.163 klinik Text-to-SQL EHRSQL sorusunu kapsayan lisans tezi.",
    },
    keywords: "mimic-iv physionet ehrsql clinical biomedical hospital sql thesis",
    proofs: [
      { label: "Text-2-SQL Thesis", url: "https://github.com/zuhalsicim/Text-2-SQL" },
      { label: "Education Profile", url: "/#education" },
    ],
  },
  {
    id: "protein-lm-proteomics",
    name: {
      en: "Protein Language Models & Proteomics Integrity",
      de: "Protein-Sprachmodelle & Proteomik-Datenintegrität",
      tr: "Protein Dil Modelleri ve Proteomik Veri Bütünlüğü",
    },
    domain: "bio",
    icon: "bio",
    prov: ["repo", "open"],
    summary: {
      en: "Audited Meta ESM-2 from 8M to 15B (single-card Blackwell) and 3D ESMFold, isolating a 241-parameter contact_head bottleneck, 171.2x FFN outliers at 15B, and overconfident W8A8 pLDDT drift (+0.095 at 1.94 A RMSD); added precursor m/z validation in InstaDeep winnow.",
      de: "Präzisions-Audit von Meta ESM-2 von 8M bis 15B (Single-Card Blackwell) und 3D-ESMFold: 241-Parameter-contact_head-Engpass, 171,2x-FFN-Ausreißer bei 15B und +0,095 W8A8-pLDDT-Drift bei 1,94 A RMSD; Precursor-m/z-Prüfung in InstaDeep winnow.",
      tr: "Meta ESM-2 (tek Blackwell kartında 8M'den 15B'ye) ve 3D ESMFold precision denetimi: 241 parametrelik contact_head darboğazı, 15B'de 171,2x FFN sivriliği ve 1,94 A RMSD'de +0,095 W8A8 pLDDT sapması; InstaDeep winnow için öncül m/z doğrulaması.",
    },
    keywords:
      "esm2 esmfold blackwell fp8 pytorch protein language model proteomics instadeep winnow mztab mgf contact head",
    proofs: [
      { label: "esm2-precision-audit (DOI)", url: "https://doi.org/10.5281/zenodo.24952003" },
      {
        label: "Blackwell 15B & ESMFold Study",
        url: "https://github.com/zuhalsicim/sciml-precision-audit/blob/main/docs/blackwell-esm2-15b-and-esmfold3d.md",
      },
      {
        label: "ESM-2 Live Space",
        url: "https://huggingface.co/spaces/ZuhalSicim/esm2-precision-explorer",
      },
      {
        label: "ESM-2 Audit Post",
        url: "https://zuhalsicimkaradavut.com/blog/esm2-precision-audit/",
      },
      {
        label: "Protein Geometry Audit Gate",
        url: "https://github.com/marketplace/actions/protein-geometry-audit-gate",
      },
      { label: "winnow #318", url: "https://github.com/instadeepai/winnow/pull/318" },
      { label: "boltz #758", url: "https://github.com/jwohlwend/boltz/pull/758" },
      {
        label: "Invaria Stereochemistry Gate",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/bio_imaging",
      },
    ],
  },

  // FORMAL & DATABASES
  {
    id: "lean4-formal-verification",
    name: {
      en: "Lean 4 Formal Verification & Mathlib",
      de: "Formale Verifikation in Lean 4 & Mathlib",
      tr: "Lean 4 Formel Doğrulama ve Mathlib",
    },
    domain: "formal",
    icon: "lean",
    prov: ["repo", "open", "academic"],
    summary: {
      en: "861 exported constructive Lean 4.36.0 theorems across 13 libraries in VeriCore v1.2.0 (zero sorry, zero Classical.choice) paired with 13 zero-unsafe, zero-dependency Rust crates and a C11/C++20 header across cryptography, GPU sub-allocation, VirtIO rings, exact rational probability, CPS Lyapunov certificates, and SQL three-valued logic, plus upstream Mathlib and hax PRs.",
      de: "861 konstruktive Lean-4.36.0-Theoreme über 13 Bibliotheken in VeriCore v1.2.0 (ohne sorry, ohne Classical.choice) samt 13 unsafe- und abhängigkeitsfreien Rust-Crates und C11/C++20-Header für Kryptographie, GPU-Suballokation, VirtIO-Ringe, exakte Wahrscheinlichkeit, CPS-Lyapunov-Zertifikate und dreiwertige SQL-Logik sowie Upstream-PRs an Mathlib und hax.",
      tr: "VeriCore v1.2.0 içinde 13 kütüphanede 861 yapıcı Lean 4.36.0 teoremi (sıfır sorry, sıfır Classical.choice), 13 bağımlılıksız güvenli Rust paketi ve kriptografi, GPU alt ayırma, VirtIO halkaları, kesin olasılık, CPS Lyapunov sertifikaları ve üç değerli SQL mantığı için C11/C++20 başlığı; ayrıca upstream Mathlib ve hax PR'ları.",
    },
    keywords:
      "lean 4 mathlib hax libcrux virtio formal proof theorem verification static analysis ast sql 3vl kleene null sqlite duckdb sqlglot vericore",
    proofs: [
      { label: "SQL · NaN / NULL", url: "/notes/sql-engine-divergences/" },
      { label: "VeriCore v1.2.0 (WASM)", url: "https://zuhalsicimkaradavut.com/vericore/" },
      { label: "vericore (GitHub)", url: "https://github.com/zuhalsicim/vericore" },
      { label: "Scientia Finita (DOI)", url: "https://doi.org/10.5281/zenodo.24733979" },
      {
        label: "sql-rewrite-scorecard",
        url: "https://github.com/zuhalsicim/sql-rewrite-scorecard",
      },
      { label: "SQL Scorecard (DOI)", url: "https://doi.org/10.5281/zenodo.24952532" },
      {
        label: "vericore-sql",
        url: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-sql",
      },
      {
        label: "SQL 3VL Rewrite Guard",
        url: "https://github.com/marketplace/actions/sql-3vl-rewrite-guard",
      },
      { label: "SQL 3VL Sandbox", url: "https://zuhalsicimkaradavut.com/sql-null/" },
      {
        label: "vericore-prob",
        url: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-prob",
      },
      {
        label: "vericore-crypto",
        url: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-crypto",
      },
      {
        label: "vericore-gpu-alloc",
        url: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-gpu-alloc",
      },
      {
        label: "vericore-virtio",
        url: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-virtio",
      },
      {
        label: "clawvm #1 (MPI-SWS)",
        url: "https://github.com/mpi-dsg/clawvm/pull/1",
      },
      {
        label: "hax #2425",
        url: "https://github.com/pereq-dev/hax/pull/2425",
        merged: true,
      },
      {
        label: "cvc5 #13471",
        url: "https://github.com/cvc5/cvc5/pull/13471",
        merged: true,
      },
      {
        label: "mathlib4 #47065",
        url: "https://github.com/leanprover-community/mathlib4/pull/47065",
      },
      { label: "sqlglot #9542 (fixed)", url: "https://github.com/tobymao/sqlglot/issues/9542" },
    ],
  },
  {
    id: "postgresql-rls",
    name: {
      en: "PostgreSQL, SQL & Row-Level Security Isolation",
      de: "PostgreSQL, SQL & Row-Level-Security-Isolation",
      tr: "PostgreSQL, SQL ve Satır Düzeyinde Güvenlik (RLS)",
    },
    domain: "formal",
    icon: "postgres",
    prov: ["work", "own", "repo", "academic"],
    summary: {
      en: "I work with PostgreSQL and Redis at Inosoft. In my own project tenant-guard, I tested how row-level security keeps each customer’s data separate, even when an application filter is missing.",
      de: "Bei Inosoft arbeite ich mit PostgreSQL und Redis. In meinem Projekt tenant-guard habe ich geprüft, wie Row-Level Security die Daten verschiedener Kunden trennt, selbst wenn in der Anwendung ein Filter fehlt.",
      tr: "Inosoft’ta PostgreSQL ve Redis kullanıyorum. Kendi projem tenant-guard’da uygulamada bir filtre eksik olsa bile satır düzeyinde güvenliğin müşteri verilerini nasıl ayrı tuttuğunu sınadım.",
    },
    keywords: "postgresql postgres sql rls row level security redis multi tenant",
    proofs: [
      { label: "tenant-guard", url: "https://github.com/zuhalsicim/tenant-guard" },
      {
        label: "Postgres RLS Migration Guard",
        url: "https://github.com/marketplace/actions/postgres-rls-migration-guard",
      },
      { label: "Case Study", url: "/projects/tenant-guard/" },
      { label: "Text-2-SQL Thesis", url: "https://github.com/zuhalsicim/Text-2-SQL" },
    ],
  },
  {
    id: "mcp-tool-grounding",
    name: {
      en: "Model Context Protocol (MCP) & Schema Grounding",
      de: "Model Context Protocol (MCP) & Schema-Grounding",
      tr: "Model Context Protocol (MCP) ve Şema Temellendirme",
    },
    domain: "formal",
    icon: "mcp",
    prov: ["work", "merged", "repo"],
    summary: {
      en: "Production citation-grounded MCP tools; merged Keycloak auth into ClickHouse mcp-clickhouse; physics-guarded MCP surrogate server answering 0 of 694 calls outside its domain.",
      de: "Produktive quellenfundierte MCP-Tools; gemergte Keycloak-Auth in ClickHouse mcp-clickhouse; physikgeprüfter MCP-Surrogat-Server ohne einzige unsichere Antwort in 694 Aufrufen.",
      tr: "Kaynak doğrulamalı production MCP araçları; ClickHouse mcp-clickhouse'a merge edilen Keycloak kimlik doğrulaması; 694 çağrıda 0 kapsam dışı yanıt veren fizik kapılı MCP sunucusu.",
    },
    keywords: "mcp model context protocol clickhouse keycloak grounding tool",
    proofs: [
      {
        label: "mcp-clickhouse #275",
        url: "https://github.com/ClickHouse/mcp-clickhouse/pull/275",
        merged: true,
      },
      { label: "sim-tools-mcp", url: "https://github.com/zuhalsicim/sim-tools-mcp" },
      {
        label: "MCP Registry",
        url: "https://registry.modelcontextprotocol.io/v0.1/servers?search=sim-tools-mcp",
      },
    ],
  },
  {
    id: "paired-statistics-gates",
    name: {
      en: "Paired Statistics, Power Analysis & Release Gates",
      de: "Gepaarte Statistik, Power-Analyse & Release-Gates",
      tr: "Eşleştirilmiş İstatistik, Güç Analizi ve Sürüm Kapıları",
    },
    domain: "formal",
    icon: "stats",
    prov: ["repo", "academic"],
    summary: {
      en: "Three-state calibrated decisions (ship / hold / cannot tell) using exact paired sign tests, power curves (200 questions = 26.9% power vs 668 = 80%), and stratified bootstrap intervals.",
      de: "Dreiwertige kalibrierte Entscheidungen (ship / hold / cannot tell) mit exaktem gepaartem Vorzeichentest, Power-Kurven (200 Fragen = 26,9 % vs. 668 = 80 %) und Bootstrap-Intervallen.",
      tr: "Kesin eşleştirilmiş işaret testleri, güç eğrileri (200 soru = %26,9 güç, 668 soru = %80) ve katmanlı bootstrap aralıkları ile üç durumlu sürüm kararları.",
    },
    keywords: "statistics sign test mcnemar bootstrap power analysis release gate calibration ci",
    proofs: [
      { label: "Statistical power", url: "/projects/how-many-questions/" },
      {
        label: "Invaria Paired Release Gate",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/stats_eval",
      },
      { label: "how-many-questions", url: "https://github.com/zuhalsicim/how-many-questions" },
      { label: "how-many-questions (DOI)", url: "https://doi.org/10.5281/zenodo.24711637" },
      {
        label: "Release Gate for Model Evals",
        url: "https://github.com/marketplace/actions/release-gate-for-model-evals",
      },
      {
        label: "dynamics-release-gate",
        url: "https://zuhalsicimkaradavut.com/dynamics-release-gate/",
      },
    ],
  },

  // SECURITY & PRIVACY
  {
    id: "security-oidc-hardening",
    name: {
      en: "OIDC / Keycloak Auth, Privacy & Supply-Chain Hardening",
      de: "OIDC / Keycloak-Auth, Datenschutz & Supply-Chain-Härtung",
      tr: "OIDC / Keycloak, Gizlilik ve Tedarik Zinciri Güvenliği",
    },
    domain: "security",
    icon: "security",
    prov: ["merged", "open", "repo", "work"],
    summary: {
      en: "13 of 13 invalid/tampered JWTs rejected against live Keycloak (including key rotation and alg=none); approved Rust symlink hardening; multilingual GDPR PII masking; SHA-256 CSP + Trusted Types.",
      de: "13 von 13 ungültigen JWTs gegen Live-Keycloak abgewiesen (inkl. Schlüsselrotation und alg=none); freigegebene Rust-Symlink-Härtung; mehrsprachige DSGVO-Maskierung; SHA-256-CSP.",
      tr: "Canlı Keycloak karşısında 13/13 geçersiz/oynanmış JWT reddi (anahtar döndürme ve alg=none dahil); onaylı Rust sembolik bağ sertleştirmesi; çok dilli GDPR PII maskeleme; SHA-256 CSP.",
    },
    keywords:
      "oidc keycloak jwt rbac security static analysis ast gdpr pii masking sonarsource csp trusted types",
    proofs: [
      { label: "tenant-guard", url: "https://github.com/zuhalsicim/tenant-guard" },
      {
        label: "mcp-clickhouse #275",
        url: "https://github.com/ClickHouse/mcp-clickhouse/pull/275",
        merged: true,
      },
      {
        label: "sonar-scanner-cargo #83 (approved)",
        url: "https://github.com/SonarSource/sonar-scanner-cargo/pull/83",
      },
      {
        label: "Invaria PII Masking Gate",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/agent_data_safety",
      },
      {
        label: "restatedev/sdk-python #327",
        url: "https://github.com/restatedev/sdk-python/pull/327",
      },
    ],
  },

  // BACKEND, CLOUD & WEB
  {
    id: "python-production",
    name: {
      en: "Python backend services",
      de: "Backend-Dienste mit Python",
      tr: "Python arka uç servisleri",
    },
    domain: "engineering",
    icon: "python",
    prov: ["work", "own", "merged", "repo"],
    summary: {
      en: "I build and operate Python services with FastAPI, Pydantic and SQLAlchemy at Inosoft. My open-source work includes fixes to SciPy and PhiFlow.",
      de: "Bei Inosoft entwickle und betreibe ich Python-Dienste mit FastAPI, Pydantic und SQLAlchemy. In meiner Freizeit habe ich Fehler in SciPy und PhiFlow behoben.",
      tr: "Inosoft'ta FastAPI, Pydantic ve SQLAlchemy ile Python servisleri geliştirip işletiyorum. Açık kaynak çalışmalarım arasında SciPy ve PhiFlow’a yaptığım düzeltmeler var.",
    },
    keywords:
      "python fastapi rest api microservices pydantic sqlalchemy etl data pipelines pytest ci/cd pandas async pypi",
    proofs: [
      {
        label: "Invaria FastAPI Service",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/api",
      },
      { label: "PyPI Packages", url: "https://pypi.org/user/zuhalsicim/" },
      { label: "SciPy #26906", url: "https://github.com/scipy/scipy/pull/26906", merged: true },
      { label: "Qiskit #17753", url: "https://github.com/Qiskit/qiskit/pull/17753", merged: true },
      { label: "PhiFlow #219", url: "https://github.com/tum-pbs/PhiFlow/pull/219", merged: true },
      {
        label: "vmecpp #1116",
        url: "https://github.com/proximafusion/vmecpp/pull/1116",
        merged: true,
      },
      {
        label: "earthkit-data #1247",
        url: "https://github.com/ecmwf/earthkit-data/pull/1247",
        merged: true,
      },
      {
        label: "e3j #14",
        url: "https://github.com/instadeepai/e3j/pull/14",
        merged: true,
      },
      { label: "SciPy #27114", url: "https://github.com/scipy/scipy/pull/27114" },
      { label: "CPython #163371", url: "https://github.com/python/cpython/pull/163371" },
    ],
  },
  {
    id: "fastapi-observability",
    name: {
      en: "REST APIs, OCR Middleware & Observability (OpenTelemetry)",
      de: "REST-APIs, OCR-Middleware & Observability (OpenTelemetry)",
      tr: "REST API, OCR Ara Katmanı ve Gözlemlenebilirlik (OpenTelemetry)",
    },
    domain: "engineering",
    icon: "fastapi",
    prov: ["work", "repo", "open"],
    summary: {
      en: "I built OCR services and checks against source documents at Inosoft. In my own project tenant-guard I use OpenTelemetry to trace requests and Prometheus to track service metrics.",
      de: "Bei Inosoft habe ich OCR-Dienste entwickelt und die Ergebnisse mit den Originaldokumenten abgeglichen. In meinem Projekt tenant-guard verfolge ich Anfragen mit OpenTelemetry und erfasse Messwerte mit Prometheus.",
      tr: "Inosoft’ta OCR servisleri geliştirdim ve sonuçları kaynak belgelerle karşılaştıran kontroller yazdım. Kendi projem tenant-guard’da istekleri OpenTelemetry ile izliyor, servis ölçümlerini Prometheus ile topluyorum.",
    },
    keywords: "fastapi rest api ocr middleware opentelemetry prometheus tracing langfuse logging",
    proofs: [
      {
        label: "Invaria FastAPI Dashboard",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/api",
      },
      { label: "tenant-guard", url: "https://github.com/zuhalsicim/tenant-guard" },
      {
        label: "langfuse-python #2175",
        url: "https://github.com/langfuse/langfuse-python/pull/2175",
      },
      {
        label: "langfuse-python #2176",
        url: "https://github.com/langfuse/langfuse-python/pull/2176",
      },
    ],
  },
  {
    id: "kubernetes-openshift-docker",
    name: {
      en: "Kubernetes / OpenShift, Helm & Docker Containers",
      de: "Kubernetes / OpenShift, Helm & Docker-Container",
      tr: "Kubernetes / OpenShift, Helm ve Docker Konteynerleri",
    },
    domain: "engineering",
    icon: "k8s",
    prov: ["work", "repo"],
    summary: {
      en: "Operates OpenShift workloads, debugs pod and GPU OOM failures via cluster logs, writes multi-stage Dockerfiles, Helm charts verified in kind CI, and Compose integration stacks.",
      de: "Betrieb auf OpenShift, Debugging von Pod- und GPU-OOM-Fehlern in Cluster-Logs, Multi-Stage-Dockerfiles, in kind-CI getestete Helm-Charts und Docker-Compose-Stacks.",
      tr: "OpenShift iş yükü işletimi, küme günlüklerinde pod/GPU OOM hata ayıklama, çok aşamalı Dockerfile, kind CI'da test edilen Helm şablonları ve Compose yığınları.",
    },
    keywords: "kubernetes k8s openshift oc kubectl helm docker compose kind oom containers",
    proofs: [
      { label: "tenant-guard (Compose)", url: "https://github.com/zuhalsicim/tenant-guard" },
      { label: "Invaria Container & Ledger", url: "https://github.com/zuhalsicim/invaria" },
      {
        label: "dynamics-release-gate",
        url: "https://github.com/zuhalsicim/dynamics-release-gate",
      },
    ],
  },
  {
    id: "aws-cloud",
    name: {
      en: "AWS storage and containers",
      de: "AWS-Speicher und Container",
      tr: "AWS depolama ve konteynerler",
    },
    domain: "engineering",
    icon: "aws",
    prov: ["work", "repo"],
    summary: {
      en: "I use Amazon S3 and containers at work. In a separate open-source project I validated Terraform configurations for AWS Batch and S3.",
      de: "Im Beruf nutze ich Amazon S3 und Container. In einem eigenen Open-Source-Projekt habe ich Terraform-Konfigurationen für AWS Batch und S3 geprüft.",
      tr: "İşimde Amazon S3 ve konteynerler kullanıyorum. Ayrı bir açık kaynak projesinde AWS Batch ve S3 için Terraform yapılandırmalarını doğruladım.",
    },
    keywords: "aws amazon s3 containers batch terraform",
    proofs: [
      { label: "Production work", url: "/#work" },
      {
        label: "dist-sciml-lab",
        url: "https://github.com/zuhalsicim/dist-sciml-lab/blob/main/infra/main.tf",
      },
    ],
  },
  {
    id: "temporal-workflows",
    name: {
      en: "Durable Workflows (Temporal)",
      de: "Ausfallsichere Workflows (Temporal)",
      tr: "Dayanıklı İş Akışları (Temporal)",
    },
    domain: "engineering",
    icon: "temporal",
    prov: ["repo"],
    summary: {
      en: "Crash-resilient evaluation workflow with retries, fallback models, and budget caps: worker killed after 400 of 1,034 questions in CI finishes bit-identical.",
      de: "Absturzsicherer Evaluations-Workflow mit Retries, Fallback und Budgetgrenze: ein nach 400 von 1.034 Fragen beendeter Worker liefert in CI ein bit-identisches Ergebnis.",
      tr: "Yeniden deneme, yedek model ve bütçe sınırıyla kesintiye dayanıklı iş akışı: CI'da 1.034 sorunun 400'ünden sonra sonlandırılan worker bit düzeyinde özdeş tamamlar.",
    },
    keywords: "temporal durable workflow retry crash recovery resumable eval",
    proofs: [
      {
        label: "Invaria Eval Suite",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/stats_eval",
      },
    ],
  },
  {
    id: "typescript-react-a11y",
    name: {
      en: "TypeScript, React 19, Accessibility & CI Verification",
      de: "TypeScript, React 19, Barrierefreiheit & CI-Verifikation",
      tr: "TypeScript, React 19, Erişilebilirlik ve CI Doğrulaması",
    },
    domain: "engineering",
    icon: "ts",
    prov: ["repo", "open"],
    summary: {
      en: "Strict TypeScript, React 19 SSR/prerendered trilingual site (1,485 Vitest tests including 1,328 automated claim checks, Playwright a11y, Lighthouse, strict CSP), browser RK4 simulator, and Outlook .msg parser fixes.",
      de: "Striktes TypeScript, dreisprachige React-19-SSR-Site (1.485 Vitest-Tests inkl. 1.328 Claim-Checks, Playwright-A11y, Lighthouse, strikte CSP), Browser-RK4-Simulator und Outlook-.msg-Fixes.",
      tr: "Katı TypeScript, üç dilli React 19 SSR sitesi (1.328 otomatik iddia testi dahil 1.485 Vitest testi, Playwright erişilebilirlik, Lighthouse, katı CSP), tarayıcı RK4 simülatörü ve Outlook .msg düzeltmeleri.",
    },
    keywords: "typescript react 19 vite vitest playwright axe accessibility lighthouse oxmsg",
    proofs: [
      { label: "zuhalsicim.github.io", url: "https://github.com/zuhalsicim/zuhalsicim.github.io" },
      {
        label: "dynamics-release-gate",
        url: "https://github.com/zuhalsicim/dynamics-release-gate",
      },
      { label: "tutao/oxmsg #11", url: "https://github.com/tutao/oxmsg/pull/11" },
    ],
  },
  {
    id: "rust-swar-security",
    name: {
      en: "Rust (Bit-Parallel Simulation & Archive Security)",
      de: "Rust (Bitparallele Simulation & Archiv-Sicherheit)",
      tr: "Rust (Bit-Paralel Simülasyon ve Arşiv Güvenliği)",
    },
    domain: "engineering",
    icon: "rust",
    prov: ["merged", "repo", "open"],
    summary: {
      en: "Merged Qiskit Rust transpiler init_stage inverse-cancellation pass and Slint LLR compiler embedded-resource dead-code pruning, safe bit-parallel SWAR reversible cellular automaton running at 182.11 Gcells/s with 0.0 bits loss, and approved Cargo archive-extraction symlink hardening.",
      de: "Gemergter Inverse-Cancellation-Pass in Qiskits Rust-Transpiler (init_stage) und Ressourcen-Pruning im Slint-LLR-Compiler, sicherer bitparalleler SWAR-Zellularautomat mit 182,11 Gcells/s ohne Informationsverlust sowie freigegebene Cargo-Symlink-Härtung beim Entpacken.",
      tr: "Qiskit Rust transpiler init_stage içinde merge edilen ters-kapı sadeleştirme geçişi ve Slint LLR derleyicisinde gömülü kaynak temizliği, 0,0 bit kayıpla 182,11 Gcells/s hızında çalışan güvenli bit-paralel SWAR tersinir hücresel otomat ve onaylı Cargo arşiv çıkarma sertleştirmesi.",
    },
    keywords:
      "rust swar bit parallel cellular automata scientia finita cargo sonarsource restate datafusion slint llr compiler qiskit transpiler prob-consistency-guard",
    proofs: [
      {
        label: "Qiskit #17753 (Rust)",
        url: "https://github.com/Qiskit/qiskit/pull/17753",
        merged: true,
      },
      {
        label: "Slint #15457",
        url: "https://github.com/slint-ui/slint/pull/15457",
        merged: true,
      },
      { label: "Scientia-finita/automata", url: "https://github.com/Scientia-finita/automata" },
      {
        label: "vericore-prob (Rust & Lean 4)",
        url: "https://github.com/zuhalsicim/vericore/tree/main/crates/vericore-prob",
      },
      {
        label: "DataFusion #28195",
        url: "https://github.com/apache/datafusion/pull/28195",
      },
      {
        label: "sonar-scanner-cargo #83 (approved)",
        url: "https://github.com/SonarSource/sonar-scanner-cargo/pull/83",
      },
      {
        label: "restatedev/sdk-python #327",
        url: "https://github.com/restatedev/sdk-python/pull/327",
      },
    ],
  },
  {
    id: "linux-git-publishing",
    name: {
      en: "Linux, Git, Format Parsers & Reproducible Publishing",
      de: "Linux, Git, Format-Parser & Reproduzierbares Publizieren",
      tr: "Linux, Git, Format Ayrıştırıcıları ve Tekrarlanabilir Yayın",
    },
    domain: "engineering",
    icon: "linux",
    prov: ["merged", "work", "repo", "open"],
    summary: {
      en: "Daily Linux/Bash diagnostics, Git rebase/bisect and upstream maintenance, LaTeX & self-archived Zenodo code snapshots, GitHub Actions verification checks, binary/audio/scientific format parsers, and Python packaging.",
      de: "Tägliche Linux-/Bash-Diagnose, Git-Rebase/-Bisect und Upstream-Pflege, LaTeX- & selbst archivierte Zenodo-Code-Snapshots, GitHub-Actions-Prüfungen, Binär-/Audio-Parser und Python-Packaging.",
      tr: "Günlük Linux/Bash tanı, Git rebase/bisect ve upstream bakımı, LaTeX & kendi arşivlediğim Zenodo kod anlık görüntüleri, GitHub Actions doğrulama kontrolleri, ikili/ses formatı ayrıştırıcıları ve Python paketleme.",
    },
    keywords:
      "linux bash git github actions marketplace latex zenodo doi orcid wav pcm24 parselmouth trlc bmw packaging",
    proofs: [
      {
        label: "mistral-common #529",
        url: "https://github.com/mistralai/mistral-common/pull/529",
      },
      {
        label: "parselmouth #105",
        url: "https://github.com/prefix-dev/parselmouth/pull/105",
        merged: true,
      },
      {
        label: "trlc #322 (BMW)",
        url: "https://github.com/bmw-software-engineering/trlc/pull/322",
      },
      { label: "ORCID Record", url: "https://orcid.org/0009-0008-0228-3282" },
    ],
  },
  {
    id: "go-angular-scoped",
    name: {
      en: "Go Concurrency & Angular Visualization",
      de: "Go-Nebenläufigkeit & Angular-Visualisierung",
      tr: "Go Eşzamanlılık ve Angular Görselleştirme",
    },
    domain: "engineering",
    icon: "go",
    prov: ["merged", "repo"],
    summary: {
      en: "Merged Unikraft kraftkit Go kconfig plain-number formatting fix for float32 and float64 Kraftfile values, a compiled Go concurrent worker pool with context timeouts and `go test -race` in dist-sciml-lab, and an Angular + ECharts battery-fade app.",
      de: "Gemergter Go-Fix in Unikraft kraftkit zur kconfig-Zahlenformatierung für float32- und float64-Werte, kompilierter Go-Worker-Pool mit Kontext-Timeouts und `go test -race` in dist-sciml-lab sowie eine Angular-und-ECharts-App zur Batteriealterung.",
      tr: "Unikraft kraftkit içinde float32 ve float64 değerleri için merge edilen Go kconfig düz sayı biçimlendirme düzeltmesi, dist-sciml-lab içinde context zaman aşımlı ve `go test -race` doğrulamalı Go işçi havuzu ve Angular + ECharts batarya bozunumu uygulaması.",
    },
    keywords:
      "go golang goroutines concurrency worker pool unikraft kraftkit kconfig angular echarts battery",
    proofs: [
      {
        label: "kraftkit #2993 (Go)",
        url: "https://github.com/unikraft/kraftkit/pull/2993",
        merged: true,
      },
      {
        label: "Invaria Degradation & Parity",
        url: "https://github.com/zuhalsicim/invaria",
      },
      {
        label: "PhysDeck Interactive Studio",
        url: "https://github.com/zuhalsicim/physdeck",
      },
    ],
  },

  // FOUNDATIONS & SOLO BUILDS
  {
    id: "ee-tdu",
    name: {
      en: "Electrical engineering coursework (Istanbul)",
      de: "Studienabschnitt Elektrotechnik (Istanbul)",
      tr: "Elektrik-elektronik mühendisliği dersleri (İstanbul)",
    },
    domain: "foundations",
    icon: "ee",
    prov: ["academic", "own"],
    summary: {
      en: "After a German preparatory year, I studied electrical and electronics engineering in German at the Turkish-German University from 2020 to 2021. I then transferred to computer science in Germany.",
      de: "Nach dem deutschen Sprachvorbereitungsjahr studierte ich 2020 bis 2021 Elektrotechnik und Elektronik auf Deutsch an der Türkisch-Deutschen Universität. Danach wechselte ich zur Informatik in Deutschland.",
      tr: "Almanca hazırlık yılından sonra 2020 ile 2021 arasında Türk-Alman Üniversitesi'nde Almanca elektrik-elektronik mühendisliği dersleri aldım. Ardından Almanya'da bilgisayar bilimlerine geçtim.",
    },
    keywords: "electrical electronics engineering tdu istanbul elektrotechnik",
    proofs: [
      { label: "Education Profile", url: "/#education" },
      { label: "Power Grid (tipbox #26)", url: "https://github.com/juannat7/tipbox/pull/26" },
      {
        label: "differentiable-optics (DOI)",
        url: "https://doi.org/10.5281/zenodo.24948713",
      },
    ],
  },
  {
    id: "cs-marburg",
    name: {
      en: "Computer Science & Math Foundations (Marburg, 2022-2025)",
      de: "Informatik- & Mathematik-Grundlagen (Marburg, 2022-2025)",
      tr: "Bilgisayar Bilimleri ve Matematik Temelleri (Marburg, 2022-2025)",
    },
    domain: "foundations",
    icon: "cs",
    prov: ["academic", "own"],
    summary: {
      en: "B.Sc. Computer Science (taught in German): formal languages & automata, computability & logic, algorithms & graph theory, OS & concurrency, TCP/IP networks, relational DBs & ACID, numerical analysis, probability. YKS 2019 top 0.5%.",
      de: "B.Sc. Informatik (deutschsprachig): formale Sprachen & Automaten, Berechenbarkeit & Logik, Algorithmen & Graphentheorie, Betriebssysteme & Nebenläufigkeit, TCP/IP-Netze, relationale DBs & ACID, Numerik, Stochastik. YKS 2019 Top 0,5 %.",
      tr: "Bilgisayar Bilimleri Lisansı (Almanca): biçimsel diller ve otomatlar, hesaplanabilirlik ve mantık, algoritmalar ve çizge teorisi, işletim sistemleri, TCP/IP ağları, ilişkisel veritabanları ve ACID, nümerik analiz, olasılık. YKS 2019 ilk %0,5.",
    },
    keywords:
      "marburg computer science formal languages automata algorithms graph theory os concurrency networks acid numerical analysis yks",
    proofs: [
      { label: "Education Profile", url: "/#education" },
      { label: "Text-2-SQL Thesis", url: "https://github.com/zuhalsicim/Text-2-SQL" },
    ],
  },
  {
    id: "solo-networking-cv-pm",
    name: {
      en: "TCP/IP Networking, Process Mining & Computer Vision Builds",
      de: "TCP/IP-Netzwerke, Process Mining & Computer-Vision-Projekte",
      tr: "TCP/IP Ağ Programlama, Süreç Madenciliği ve Bilgisayarlı Görü",
    },
    domain: "foundations",
    icon: "network",
    prov: ["own"],
    summary: {
      en: "Hands-on engineering builds: flight-simulator TCP/IP client/server socket protocol, Arqestra process-mining project (event-log analysis & process-graph discovery), and Kaggle CNN image model.",
      de: "Eigene Praxisprojekte: Flugsimulator-TCP/IP-Client/Server-Socket-Protokoll, Arqestra-Process-Mining-Projekt (Event-Log-Analyse & Prozessgraphen) sowie Kaggle-CNN-Bildmodell.",
      tr: "Uygulamalı projeler: uçuş simülatörü TCP/IP istemci/sunucu soket protokolü, Arqestra süreç madenciliği projesi (olay günlüğü analizi ve süreç çizgesi keşfi) ve Kaggle CNN görüntü modeli.",
    },
    keywords: "tcp ip socket networking flight simulator arqestra process mining kaggle cnn vision",
    proofs: [
      { label: "Kaggle Profile", url: "https://www.kaggle.com/zuhalsicim" },
      { label: "GitHub Profile", url: "https://github.com/zuhalsicim" },
    ],
  },
  {
    id: "java-godot-algorithms",
    name: {
      en: "Java & Godot / Game AI (Algorithms & Matching)",
      de: "Java & Godot / Spiel-KI (Algorithmen & Matching)",
      tr: "Java ve Godot / Oyun Yapay Zekası (Algoritmalar ve Eşleştirme)",
    },
    domain: "foundations",
    icon: "java",
    prov: ["own"],
    summary: {
      en: "Java constraint-matching algorithm and Swing UI (237 registrations into 152 pairs and 144 groups) plus ChessMania Godot/GDScript 4-mode chess with minimax AI.",
      de: "Java-Matching-Algorithmus und Swing-UI (237 Anmeldungen in 152 Paare und 144 Gruppen) sowie ChessMania in Godot/GDScript mit vier Schachmodi und Minimax-KI.",
      tr: "Java kısıt eşleştirme algoritması ve Swing arayüzü (237 kayıttan 152 çift ve 144 grup) ile minimax yapay zekalı 4 modlu Godot/GDScript ChessMania.",
    },
    keywords: "java swing spinfood matching algorithm godot gdscript chessmania minimax ai",
    proofs: [
      { label: "PhysDeck Real-Time Physics", url: "https://github.com/zuhalsicim/physdeck" },
      { label: "For Game Studios", url: "https://zuhalsicimkaradavut.com/for-games/" },
    ],
  },
  {
    id: "geo-med-vision-3d",
    name: {
      en: "3D Medical Imaging & Vision",
      de: "3D-Medizinbildgebung & 3D-Vision",
      tr: "3D Tıbbi Görüntüleme ve Geometrik Görü",
    },
    domain: "bio",
    icon: "optics",
    prov: ["open", "repo"],
    summary: {
      en: "ISMRMRD raw-data header and streaming checks, bit-exact DICOM/NIfTI round-trip, SimpleITK 3D registration, OpenCV calibration, PnP-RANSAC, and sparse LM bundle adjustment.",
      de: "ISMRMRD-Header- und Streaming-Checks, bitgenauer DICOM-/NIfTI-Roundtrip, SimpleITK-3D-Registrierung, OpenCV-Kalibrierung, PnP-RANSAC und Sparse-LM-Bundle-Adjustment.",
      tr: "ISMRMRD ham veri başlık ve akış kontrolleri, bit-kesin DICOM/NIfTI aktarımı, SimpleITK 3D hizalama, OpenCV kalibrasyonu ve seyrek LM bundle adjustment.",
    },
    keywords:
      "dicom nifti nibabel pydicom simpleitk ismrmrd mri 3d medical imaging segmentation registration opencv computer vision stereo calibration pnp ransac bundle adjustment icp point cloud kabsch",
    proofs: [
      { label: "ismrmrd-python #102", url: "https://github.com/ismrmrd/ismrmrd-python/pull/102" },
      {
        label: "Invaria 3D Bio & Imaging",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/bio_imaging",
      },
    ],
  },
  {
    id: "mol-equivariant-bio",
    name: {
      en: "Equivariant Molecules & Single-Cell QC",
      de: "Äquivariante Moleküle & Single-Cell-QC",
      tr: "Eşdeğişir Moleküller ve Tek Hücre QC",
    },
    domain: "bio",
    icon: "bio",
    prov: ["repo"],
    summary: {
      en: "RDKit MMFF 3D conformers, E(3)-equivariant GNN rotation and translation invariance checks (consolidated into Invaria v1.2.0), and AnnData single-cell perturbation QC workflows in Snakemake.",
      de: "RDKit-MMFF-3D-Konformere, E(3)-Invarianz- und Äquivarianzprüfungen (konsolidiert in Invaria v1.2.0) sowie AnnData-Single-Cell-QC-Workflows in Snakemake.",
      tr: "RDKit MMFF 3D konformerleri, E(3)-GNN rotasyon değişmezliği denetimleri (Invaria v1.2.0 içinde birleştirildi) ve Snakemake ile AnnData tek hücre QC iş akışı.",
    },
    keywords:
      "rdkit cheminformatics conformers egnn equivariant gnn graph neural network geometric deep learning anndata single-cell scrna h5ad snakemake bioinformatics workflow",
    proofs: [
      {
        label: "Invaria v1.2.0 (bio_imaging)",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/bio_imaging",
      },
    ],
  },
  {
    id: "fem-pinn-uq-bo",
    name: {
      en: "Finite Elements & Wavefront Inversion",
      de: "Finite Elemente & Wellenfrontinversion",
      tr: "Sonlu Elemanlar ve Dalga Cephesi Ters Çözümü",
    },
    domain: "science",
    icon: "surrogate",
    prov: ["repo"],
    summary: {
      en: "C++20, OpenMP, GoogleTest, and nanobind 2D P1 FEM solver (L2 order 1.999), Noll Zernike Levenberg-Marquardt wavefront inversion, PINN/ONNX parity checks, Split Conformal UQ, and GP Bayesian optimization.",
      de: "C++20-/OpenMP-/GoogleTest-/nanobind-2D-FEM-Solver (L2-Ordnung 1,999), Zernike-Levenberg-Marquardt-Wellenfrontinversion, PINN/ONNX-Paritätsprüfung, Split-Conformal-UQ und GP-Bayes-Optimierung.",
      tr: "C++20 + OpenMP + GoogleTest + nanobind 2D FEM çözücü (L2 mertebe 1,999), Zernike Levenberg-Marquardt dalga cephesi ters çözümü, PINN/ONNX uyumu, Konformal UQ ve GP Bayes optimizasyonu.",
    },
    keywords:
      "fem finite element pinn onnx onnxruntime scikit-learn sklearn uq uncertainty quantification conformal gaussian process bayesian optimization zernike levenberg marquardt cmake nanobind openmp slurm hpc c++20",
    proofs: [
      {
        label: "Invaria Wavefront & UQ",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/packs/geometry_quantum",
      },
      {
        label: "PhysDeck Wave Optics",
        url: "https://zuhalsicimkaradavut.com/physdeck/#deck=wave-tomography&seed=42",
      },
    ],
  },
  {
    id: "cf-scientific-data-formats",
    name: {
      en: "Scientific Array & Sequence Formats",
      de: "Wissenschaftliche Array- & Sequenzformate",
      tr: "Bilimsel Dizi ve Sekans Formatları",
    },
    domain: "bio",
    icon: "bio",
    prov: ["repo"],
    summary: {
      en: "Zero-copy Python Array API, DLPack, and Apache Arrow PyCapsule ingestion in Invaria v1.2.0 alongside float64 CF-1.8 xarray, NetCDF4, Zarr, HDF5, Biopython FASTA, and Parquet/DuckDB pipelines.",
      de: "Zero-Copy-Ingestion über Python Array API, DLPack und Apache Arrow PyCapsule in Invaria v1.2.0 neben float64-CF-1.8-Archiven in xarray, NetCDF4, Zarr, HDF5, Biopython-FASTA und Parquet/DuckDB.",
      tr: "Invaria v1.2.0 içinde sıfır kopyalı Python Array API, DLPack ve Apache Arrow PyCapsule desteği ile xarray, NetCDF4, Zarr, HDF5, Biopython FASTA ve Parquet/DuckDB boru hatları.",
    },
    keywords:
      "xarray netcdf netcdf4 zarr hdf5 parquet pyarrow duckdb biopython fasta etl data pipeline",
    proofs: [
      { label: "Invaria v1.2.0", url: "https://github.com/zuhalsicim/invaria" },
      {
        label: "sciml-precision-audit",
        url: "https://github.com/zuhalsicim/sciml-precision-audit",
      },
      { label: "VeriCore v1.2.0", url: "https://github.com/zuhalsicim/vericore" },
    ],
  },
  {
    id: "kani-z3-grpc-observability",
    name: {
      en: "Kani, Z3 & Service Telemetry",
      de: "Kani, Z3 & Service-Telemetrie",
      tr: "Kani, Z3 ve Servis Telemetrisi",
    },
    domain: "formal",
    icon: "lean",
    prov: ["repo"],
    summary: {
      en: "Safe Rust range filter verified with Kani bounded model-checking proofs and Z3 SMT soundness theorems plus counterexample refutation, paired with Protobuf/gRPC, OpenTelemetry spans, and Prometheus metrics.",
      de: "Unsafe-freier Rust-Filter mit Kani-Bounded-Model-Checking-Beweisen und Z3-SMT-Theoremen samt Gegenbeispiel, angebunden über Protobuf/gRPC mit OpenTelemetry-Spans und Prometheus-Metriken.",
      tr: "Kani sınırlı model denetimi ve Z3 SMT sağlamlık teoremleriyle doğrulanan güvenli Rust filtresi ile OpenTelemetry ve Prometheus metrikli gRPC/Protobuf servisi.",
    },
    keywords:
      "kani rust formal verification z3 smt solver grpc protobuf prometheus opentelemetry observability parquet duckdb",
    proofs: [
      { label: "VeriCore v1.2.0", url: "https://github.com/zuhalsicim/vericore" },
      {
        label: "Invaria Ledger & Telemetry",
        url: "https://github.com/zuhalsicim/invaria/tree/main/src/invaria/storage",
      },
    ],
  },
  {
    id: "dist-sciml-ddp-jax-go",
    name: {
      en: "Distributed Training & Cloud Compute",
      de: "Verteiltes Training & Cloud-Compute",
      tr: "Dağıtık Eğitim ve Bulut Hesaplama",
    },
    domain: "engineering",
    icon: "warp",
    prov: ["repo"],
    summary: {
      en: "PyTorch DDP and JAX SPMD Mesh sharding parity checks, Dask parallel parameter sweeps, MLflow experiment tracking, a race-checked Go worker pool, and validated Terraform AWS Batch/S3 configurations.",
      de: "Paritätsprüfungen für PyTorch DDP und JAX-SPMD-Mesh-Sharding, Dask-Parameter-Sweeps, MLflow-Tracking, Race-geprüfter Go-Worker-Pool und validierte Terraform-AWS-Batch-IaC.",
      tr: "PyTorch DDP ve JAX SPMD Mesh sharding eşlik denetimleri, Dask paralel taramalar, MLflow takibi, yarış-testli Go işçi havuzu ve doğrulanmış Terraform AWS Batch altyapısı.",
    },
    keywords:
      "distributed training pytorch ddp gloo jax sharding spmd mesh dask ray mlflow experiment tracking golang go concurrency worker pool terraform iac aws batch",
    proofs: [
      { label: "dist-sciml-lab", url: "https://github.com/zuhalsicim/dist-sciml-lab" },
      {
        label: "AWS Batch / S3",
        url: "https://github.com/zuhalsicim/dist-sciml-lab/blob/main/infra/main.tf",
      },
    ],
  },

  // LOW-LEVEL GPU & EARLIER SYSTEMS
  {
    id: "cpp-llvm-cuda",
    name: {
      en: "C / C++20, Numerical Code & Compilers",
      de: "C / C++20, Numerischer Code & Compiler",
      tr: "C / C++20, Nümerik Kod ve Derleyiciler",
    },
    domain: "secondary",
    icon: "cpp",
    prov: ["own", "merged", "open", "repo"],
    summary: {
      en: "C since 2019; C11/C++20 FFI header in VeriCore v1.2.0; C++20 2D P1 FEM solver with OpenMP, GoogleTest, and nanobind; Fortran/C integrator debugging in SciPy; LLVM 24 plugin-arg fix; ggml circular pad modulo fix; finite-precision GPU stencil profiling.",
      de: "C seit 2019; C11/C++20-FFI-Header in VeriCore v1.2.0; C++20-2D-P1-FEM-Löser mit OpenMP, GoogleTest und nanobind; Fortran/C-Integrator-Debugging in SciPy; LLVM-24-Plugin-Fix; ggml-Circular-Pad-Fix; GPU-Stencil-Profiling endlicher Präzision.",
      tr: "2019'dan beri C; VeriCore v1.2.0 içinde C11/C++20 FFI başlığı; OpenMP, GoogleTest ve nanobind ile C++20 2B P1 FEM çözücü; SciPy içinde Fortran/C integratör hata ayıklama; LLVM 24 eklenti ve ggml düzeltmeleri; sonlu duyarlılıklı GPU şablon ölçümü.",
    },
    keywords: "c c11 c++ c++20 openmp nanobind fem llvm docc vulkan cuda gpu kernel ggml llama.cpp",
    proofs: [
      { label: "AMD RX 6950 XT · OpenCL", url: "/notes/navi21-infinity-cache-roofline/" },
      { label: "VeriCore C11/C++20 FFI", url: "https://github.com/zuhalsicim/vericore" },
      { label: "docc #1314 (LLVM 24)", url: "https://github.com/daisytuner/docc/pull/1314" },
      {
        label: "llama.cpp #33624",
        url: "https://github.com/ggml-org/llama.cpp/pull/33624",
        merged: true,
      },
      { label: "Scientia-finita/physics", url: "https://github.com/Scientia-finita/physics" },
      {
        label: "mixed-precision-stencils",
        url: "https://github.com/zuhalsicim/mixed-precision-stencils",
      },
    ],
  },
  {
    id: "earlier-llm-systems",
    name: {
      en: "Quantization, Retrieval & Evaluation Benchmarks (Earlier Studies)",
      de: "Quantisierung, Retrieval & Evaluations-Benchmarks (frühere Studien)",
      tr: "Kuantizasyon, Erişim ve Değerlendirme Kıstasları (Önceki Çalışmalar)",
    },
    domain: "secondary",
    icon: "gpu",
    prov: ["merged", "repo", "open"],
    summary: {
      en: "Earlier measured systems studies: Spider 1,034-question quantization sign test, FinQA table-aware chunking (+11.7 recall@5), deterministic diffuser RNG evaluation reset, and MXFP4 GGUF loader patch.",
      de: "Frühere Messstudien: Spider-Quantisierungs-Vorzeichentest über 1.034 Fragen, FinQA-Tabellen-Chunking (+11,7 Recall@5), deterministischer Diffuser-RNG-Reset und MXFP4-GGUF-Loader-Patch.",
      tr: "Önceki ölçümlü sistem çalışmaları: 1.034 soruluk Spider kuantizasyon işaret testi, FinQA tablo duyarlı parçalama (+11,7 recall@5), deterministik diffuser RNG sıfırlaması ve MXFP4 GGUF yaması.",
    },
    keywords: "vllm eagle quantization spider finqa chunking transformers gguf serving pruna",
    proofs: [
      { label: "Invaria v1.2.0 (stats & RAG)", url: "https://github.com/zuhalsicim/invaria" },
      { label: "sql-under-compression (DOI)", url: "https://doi.org/10.5281/zenodo.24711638" },
      { label: "how-many-questions", url: "https://github.com/zuhalsicim/how-many-questions" },
      {
        label: "pruna #805 (approved)",
        url: "https://github.com/PrunaAI/pruna/pull/805",
      },
      {
        label: "pruna #807 (merged)",
        url: "https://github.com/PrunaAI/pruna/pull/807",
      },
      {
        label: "transformers #51462",
        url: "https://github.com/huggingface/transformers/pull/51462",
      },
    ],
  },
];

/** A single project can demonstrate several skills. Count each linked source only once. */
export function skillProofUrls(skills: readonly SkillItem[] = SKILLS): ReadonlySet<string> {
  return new Set(skills.flatMap((skill) => skill.proofs.map((proof) => proof.url)));
}
