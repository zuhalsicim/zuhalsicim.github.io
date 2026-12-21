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
  {
    id: "geo-med-vision-3d",
    name: {
      en: "3D Medical Imaging (DICOM, NIfTI, SimpleITK) & Geometric Vision (OpenCV, Bundle Adjustment, ICP)",
      de: "3D-Medizinbildgebung (DICOM, NIfTI, SimpleITK) & 3D-Vision (OpenCV, Bundle Adjustment, ICP)",
      tr: "3D Tıbbi Görüntüleme (DICOM, NIfTI, SimpleITK) ve Geometrik Görü (OpenCV, Bundle Adjustment, ICP)",
    },
    domain: "bio",
    icon: "optics",
    prov: ["repo", "open", "work"],
    summary: {
      en: "Bit-exact DICOM and NIfTI round-trip, SimpleITK rigid 3D registration (Dice 0.402 to 0.990), 3D U-Net anisotropic-spacing audit (0.926 vs 0.680 Dice), OpenCV Brown-Conrady calibration (0.34 px), PnP-RANSAC (70/70 inliers), sparse LM bundle adjustment (22.08 to 0.395 px), and SVD Kabsch/ICP.",
      de: "Bitgenauer DICOM-/NIfTI-Roundtrip, SimpleITK-3D-Registrierung (Dice 0,402 auf 0,990), 3D-U-Net-Audit zu anisotropen Voxeln (0,926 vs. 0,680 Dice), OpenCV-Kalibrierung (0,34 px), PnP-RANSAC (70/70 Inlier), Sparse-LM-Bundle-Adjustment (22,08 auf 0,395 px) und ICP.",
      tr: "Bit-kesin DICOM/NIfTI aktarımı, SimpleITK 3D hizalama (Dice 0,402'den 0,990'a), 3D U-Net anizotropik voksel denetimi, OpenCV kalibrasyonu (0,34 px), PnP-RANSAC, seyrek LM bundle adjustment (22,08'den 0,395 px'e) ve ICP.",
    },
    keywords:
      "dicom nifti nibabel pydicom simpleitk monai ismrmrd mri 3d medical imaging segmentation registration opencv computer vision stereo calibration pnp ransac bundle adjustment icp point cloud kabsch",
    proofs: [
      { label: "geo-med-vision", url: "https://github.com/zuhalsicim/geo-med-vision" },
      { label: "MONAI #9369", url: "https://github.com/Project-MONAI/MONAI/pull/9369" },
      { label: "ismrmrd-python #102", url: "https://github.com/ismrmrd/ismrmrd-python/pull/102" },
    ],
  },
  {
    id: "mol-equivariant-bio",
    name: {
      en: "RDKit 3D Conformers, E(3)-Equivariant GNNs, AnnData & Snakemake",
      de: "RDKit-3D-Konformere, E(3)-äquivariante GNNs, AnnData & Snakemake",
      tr: "RDKit 3D Konformerleri, E(3)-Eşdeğişir GNN, AnnData ve Snakemake",
    },
    domain: "bio",
    icon: "bio",
    prov: ["repo"],
    summary: {
      en: "72 RDKit MMFF-converged 3D conformers, E(3)-equivariant GNN verified to 2.98e-7 energy invariance and 2.62e-6 dipole equivariance (8.1x lower rotated MAE than raw-coordinate GNN), AnnData single-cell QC (15/15 perturbation markers, batch R2 0.983 to 0.0), orchestrated in Snakemake.",
      de: "72 RDKit-MMFF-3D-Konformere, E(3)-äquivariantes GNN mit 2,98e-7 Energie-Invarianz und 2,62e-6 Dipol-Äquivarianz (8,1x kleinerer Rotations-MAE), AnnData-Single-Cell-QC (15/15 Marker, Batch-R2 0,983 auf 0,0) in Snakemake.",
      tr: "72 RDKit MMFF 3D konformeri, 2,98e-7 enerji değişmezliği ve 2,62e-6 dipol eşdeğişirliği doğrulanan E(3)-GNN (8,1x düşük rotasyon hatası), AnnData tek hücre QC ve Snakemake iş akışı.",
    },
    keywords:
      "rdkit cheminformatics conformers egnn equivariant gnn graph neural network geometric deep learning anndata single-cell scrna h5ad snakemake bioinformatics workflow",
    proofs: [
      {
        label: "mol-equivariant-pipeline",
        url: "https://github.com/zuhalsicim/mol-equivariant-pipeline",
      },
    ],
  },
  {
    id: "dist-sciml-ddp-jax-go",
    name: {
      en: "Distributed Training (PyTorch DDP, JAX Sharding), Dask, MLflow, Go & Terraform",
      de: "Verteiltes Training (PyTorch DDP, JAX Sharding), Dask, MLflow, Go & Terraform",
      tr: "Dağıtık Eğitim (PyTorch DDP, JAX Sharding), Dask, MLflow, Go ve Terraform",
    },
    domain: "science",
    icon: "warp",
    prov: ["repo", "work"],
    summary: {
      en: "2-rank PyTorch DDP Burgers PDE surrogate (0.0 rank drift vs 4.86x misconfigured degradation), 4-device JAX SPMD Mesh sharding (0.0 forward/grad diff), Dask parallel sweep (1.39e-17 diff), MLflow tracking, race-checked Go worker pool, and validated Terraform AWS Batch/S3 IaC.",
      de: "2-Rank-PyTorch-DDP-Burgers-Surrogat (0,0 Rank-Drift vs. 4,86x Fehler bei Fehlkonfiguration), 4-Device-JAX-SPMD-Mesh (0,0 Diff), Dask-Sweep (1,39e-17 Diff), MLflow-Tracking, Race-geprüfter Go-Worker-Pool und validiertes Terraform-AWS-Batch-IaC.",
      tr: "2-rank PyTorch DDP Burgers PDE modeli (0,0 rank sapması), 4-cihaz JAX SPMD Mesh sharding (0,0 fark), Dask paralel tarama, MLflow takibi, yarış-testli Go işçi havuzu ve doğrulanmış Terraform IaC.",
    },
    keywords:
      "distributed training pytorch ddp gloo jax sharding spmd mesh dask ray mlflow experiment tracking airflow golang go concurrency worker pool terraform iac aws batch",
    proofs: [{ label: "dist-sciml-lab", url: "https://github.com/zuhalsicim/dist-sciml-lab" }],
  },
  {
    id: "fem-pinn-uq-bo",
    name: {
      en: "FEM Mesh Convergence, Zernike Optics, PINN/ONNX & Conformal UQ",
      de: "FEM-Gitterkonvergenz, Zernike-Optik, PINN/ONNX & Konforme UQ",
      tr: "FEM Ağ Yakınsaması, Zernike Optiği, PINN/ONNX ve Konformal UQ",
    },
    domain: "science",
    icon: "surrogate",
    prov: ["repo"],
    summary: {
      en: "C++20 + OpenMP + GoogleTest + nanobind 2D FEM solver (L2 order 1.999, H1 0.999), Noll Zernike Levenberg-Marquardt wavefront inversion, PINN/ONNX parity (2.98e-7), Split Conformal UQ recovering coverage from 8.3% to 96.7%, and GP Bayesian Optimization (3.2x tighter error).",
      de: "C++20-/OpenMP-/GoogleTest-/nanobind-2D-FEM-Solver (L2-Ordnung 1,999, H1 0,999), Zernike-Levenberg-Marquardt-Wellenfrontinversion, PINN/ONNX-Parität (2,98e-7), Split-Conformal-UQ (8,3 % auf 96,7 %) und GP-Bayes-Optimierung.",
      tr: "C++20 + OpenMP + GoogleTest + nanobind 2D FEM çözücü (L2 mertebe 1,999, H1 0,999), Zernike Levenberg-Marquardt dalga cephesi ters çözümü, PINN/ONNX uyumu (2,98e-7), Konformal UQ (%8,3'ten %96,7'ye) ve GP Bayes optimizasyonu.",
    },
    keywords:
      "fem finite element pinn onnx onnxruntime scikit-learn sklearn uq uncertainty quantification conformal gaussian process bayesian optimization zernike levenberg marquardt cmake nanobind openmp slurm hpc c++20",
    proofs: [{ label: "inverse-uq-bench", url: "https://github.com/zuhalsicim/inverse-uq-bench" }],
  },
  {
    id: "cf-scientific-data-formats",
    name: {
      en: "CF-1.8 Scientific Arrays & Bioinformatics Data Pipelines",
      de: "CF-1.8-Wissenschaftsformate & Bioinformatik-Datenpipelines",
      tr: "CF-1.8 Bilimsel Diziler ve Biyoinformatik Veri Boru Hatları",
    },
    domain: "bio",
    icon: "bio",
    prov: ["repo"],
    summary: {
      en: "Bit-exact float64 CF-1.8 archives across xarray, NetCDF4, Zarr, and HDF5 plus Biopython FASTA QC and PyArrow/Parquet row-group pruning verified against DuckDB SQL.",
      de: "Bitgenaue float64-CF-1.8-Archive mit xarray, NetCDF4, Zarr und HDF5 sowie Biopython-FASTA-QC und PyArrow/Parquet-Row-Group-Pruning gegen DuckDB-SQL geprüft.",
      tr: "xarray, NetCDF4, Zarr ve HDF5 üzerinde bit-kesin float64 CF-1.8 arşivleri ile DuckDB SQL'e karşı doğrulanan Biopython FASTA kalite kontrolü ve PyArrow/Parquet satır grubu budaması.",
    },
    keywords:
      "xarray netcdf netcdf4 zarr hdf5 parquet pyarrow duckdb biopython fasta etl data pipeline",
    proofs: [
      { label: "inverse-uq-bench", url: "https://github.com/zuhalsicim/inverse-uq-bench" },
      { label: "verified-bio-ledger", url: "https://github.com/zuhalsicim/verified-bio-ledger" },
    ],
  },
  {
    id: "kani-z3-grpc-observability",
    name: {
      en: "Kani Rust Proofs, Z3 SMT Verification & gRPC / Prometheus",
      de: "Kani-Rust-Beweise, Z3-SMT-Verifikation & gRPC / Prometheus",
      tr: "Kani Rust Kanıtları, Z3 SMT Doğrulaması ve gRPC / Prometheus",
    },
    domain: "formal",
    icon: "lean",
    prov: ["repo"],
    summary: {
      en: "Zero-unsafe Rust biological QC and columnar range filter verified with 4 Kani bounded model-checking proofs, 3 Z3 SMT soundness theorems plus counterexample refutation, and a gRPC/Protobuf service with OpenTelemetry and Prometheus metrics.",
      de: "Unsafe-freier Rust-Kern mit 4 Kani-Bounded-Model-Checking-Beweisen, 3 Z3-SMT-Korrektheitstheoremen samt Gegenbeispiel sowie gRPC/Protobuf-Dienst mit OpenTelemetry-Spans und Prometheus-Metriken.",
      tr: "4 Kani sınırlı model denetimi kanıtı, 3 Z3 SMT sağlamlık teoremi + karşıt örnek çürütmesi ve OpenTelemetry ile Prometheus metrikli gRPC/Protobuf servisiyle doğrulanan güvenli Rust çekirdeği.",
    },
    keywords:
      "kani rust formal verification z3 smt solver grpc protobuf prometheus opentelemetry observability parquet duckdb",
    proofs: [
      { label: "verified-bio-ledger", url: "https://github.com/zuhalsicim/verified-bio-ledger" },
    ],
  },
  // AI FOR SCIENCE & NUMERICS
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
      { label: "SciPy #26906", url: "https://github.com/scipy/scipy/pull/26906", merged: true },
      { label: "PhiFlow #219", url: "https://github.com/tum-pbs/PhiFlow/pull/219", merged: true },
      { label: "SciPy #27114", url: "https://github.com/scipy/scipy/pull/27114" },
      { label: "CPython #163371", url: "https://github.com/python/cpython/pull/163371" },
      { label: "PhiFlow #222", url: "https://github.com/tum-pbs/PhiFlow/pull/222" },
      { label: "PhiFlow #223", url: "https://github.com/tum-pbs/PhiFlow/pull/223" },
      { label: "diffrax #811", url: "https://github.com/patrick-kidger/diffrax/pull/811" },
      { label: "Live RK4 Gate", url: "https://zuhalsicimkaradavut.com/dynamics-release-gate/" },
      {
        label: "beamng-jbeam-stability-verifier",
        url: "https://github.com/zuhalsicim/beamng-jbeam-stability-verifier",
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
      {
        label: "mixed-precision-stencils",
        url: "https://github.com/zuhalsicim/mixed-precision-stencils",
      },
      { label: "sciml-precision-audit (DOI)", url: "https://doi.org/10.5281/zenodo.24952426" },
      {
        label: "SciML Precision Workbench",
        url: "https://huggingface.co/spaces/ZuhalSicim/sciml-precision-workbench",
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
      { label: "tunnel-taught (DOI)", url: "https://doi.org/10.5281/zenodo.24893080" },
      {
        label: "Liquid AI Cookbook #162",
        url: "https://github.com/Liquid4All/cookbook/pull/162",
      },
      {
        label: "Kaggle Notebook",
        url: "https://www.kaggle.com/code/zuhalsicim/tunnel-taught-42-ai-wind-tunnel-5-82-grpo",
      },
      { label: "NVIDIA/warp #2527", url: "https://github.com/NVIDIA/warp/pull/2527" },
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
      { label: "cooling-surrogate (DOI)", url: "https://doi.org/10.5281/zenodo.24948715" },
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
        label: "sparse-tomography-lab",
        url: "https://github.com/zuhalsicim/sparse-tomography-lab",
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
        label: "battery-fade-explorer",
        url: "https://github.com/zuhalsicim/battery-fade-explorer",
      },
      { label: "gpu-fleet-scheduling", url: "https://github.com/zuhalsicim/gpu-fleet-scheduling" },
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
    prov: ["merged", "repo", "open"],
    summary: {
      en: "Exact pre-synthesis inverse cancellation pass evaluated across 209 MQT Bench circuits and lowered conditionals, merged into Qiskit's Python and Rust transpiler init stages (#17753, ASV-verified), plus a paired negative-result quantum ML study.",
      de: "Exakter Pre-Synthesis-Inverse-Cancellation-Pass über 209 MQT-Bench-Schaltkreise und bedingte Operationen, gemergt in Qiskits Python- und Rust-Transpiler-Init-Stufen (#17753, ASV-geprüft), sowie gepaarte Nullergebnis-Studie zu Quantum ML.",
      tr: "209 MQT Bench devresinde ve koşullu bloklarda değerlendirilen, Qiskit'in Python ve Rust transpiler init aşamalarına merge edilen (#17753, ASV doğrulamalı) sentez öncesi ters-iptal geçişi ve eşleştirilmiş negatif sonuçlu kuantum ML çalışması.",
    },
    keywords: "qiskit pennylane quantum circuit transpiler optimization mqt bench",
    proofs: [
      { label: "Qiskit #17753", url: "https://github.com/Qiskit/qiskit/pull/17753", merged: true },
      {
        label: "cancel-before-synthesis",
        url: "https://github.com/zuhalsicim/cancel-before-synthesis",
      },
      { label: "Qiskit #17750", url: "https://github.com/Qiskit/qiskit/pull/17750" },
      { label: "quantum-vs-classical", url: "https://github.com/zuhalsicim/quantum-vs-classical" },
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
      en: "Isolated a 241-parameter contact_head bottleneck in Meta ESM-2 (8M & 35M) where 2% perplexity drift hid contact collapse with a v1.1.0 protein geometry audit gate; added precursor m/z validation in InstaDeep winnow.",
      de: "Isolierte einen 241-Parameter-contact_head-Engpass in Meta ESM-2 (8M & 35M), bei dem 2 % Perplexitätsdrift den Kontakt-Kollaps verbarg, samt v1.1.0-Proteingeometrie-Audit-Gate; Precursor-m/z-Prüfung in InstaDeep winnow.",
      tr: "Meta ESM-2 (8M ve 35M) içinde %2 perplexity sapmasının temas çöküşünü gizlediği 241 parametrelik contact_head darboğazını v1.1.0 protein geometrisi denetim kapısıyla izole etti; InstaDeep winnow için öncül m/z doğrulaması ekledi.",
    },
    keywords:
      "esm2 pytorch protein language model proteomics instadeep winnow mztab mgf contact head",
    proofs: [
      { label: "esm2-precision-audit (DOI)", url: "https://doi.org/10.5281/zenodo.24952003" },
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
        label: "boltz-invariants-gate",
        url: "https://github.com/zuhalsicim/boltz-invariants-gate",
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
      en: "Constructive Lean 4.36.0 proof suites with zero sorry and zero Classical.choice across cryptography (libcrux-lean4-verify: 75 theorems), GPU sub-allocation (gpu-suballoc-lean4: 57), VirtIO rings (l4virtio-ring-lean4: 32), probabilistic consistency (71), cellular automata (55), and SQL three-valued logic, plus upstream Mathlib and hax PRs.",
      de: "Konstruktive Lean-4.36.0-Beweissuiten ohne sorry und ohne Classical.choice für Kryptographie (libcrux-lean4-verify: 75 Theoreme), GPU-Suballokation (gpu-suballoc-lean4: 57), VirtIO-Ringe (l4virtio-ring-lean4: 32), probabilistische Konsistenz (71), zelluläre Automaten (55) und dreiwertige SQL-Logik sowie Upstream-PRs an Mathlib und hax.",
      tr: "Kriptografi (libcrux-lean4-verify: 75 teorem), GPU alt ayırma (gpu-suballoc-lean4: 57), VirtIO halkaları (l4virtio-ring-lean4: 32), olasılıksal tutarlılık (71), hücresel otomatlar (55) ve üç değerli SQL mantığı genelinde sıfır sorry ve sıfır Classical.choice ile yapıcı Lean 4.36.0 ispat paketleri, ayrıca upstream Mathlib ve hax PR'ları.",
    },
    keywords:
      "lean 4 mathlib hax libcrux virtio formal proof theorem verification static analysis ast sql 3vl kleene null sqlite duckdb sqlglot",
    proofs: [
      { label: "Scientia Finita (DOI)", url: "https://doi.org/10.5281/zenodo.24733979" },
      { label: "SQL Scorecard (DOI)", url: "https://doi.org/10.5281/zenodo.24952532" },
      { label: "lean4-sql-rewrite-guard", url: "https://doi.org/10.5281/zenodo.24948711" },
      {
        label: "SQL 3VL Rewrite Guard",
        url: "https://github.com/marketplace/actions/sql-3vl-rewrite-guard",
      },
      { label: "SQL 3VL Sandbox", url: "https://zuhalsicimkaradavut.com/sql-null/" },
      {
        label: "prob-consistency-guard",
        url: "https://github.com/zuhalsicim/prob-consistency-guard",
      },
      {
        label: "libcrux-lean4-verify",
        url: "https://github.com/zuhalsicim/libcrux-lean4-verify",
      },
      {
        label: "gpu-suballoc-lean4",
        url: "https://github.com/zuhalsicim/gpu-suballoc-lean4",
      },
      {
        label: "l4virtio-ring-lean4",
        url: "https://github.com/zuhalsicim/l4virtio-ring-lean4",
      },
      {
        label: "clawvm #1 (MPI-SWS)",
        url: "https://github.com/mpi-dsg/clawvm/pull/1",
      },
      {
        label: "hax #2425",
        url: "https://github.com/pereq-dev/hax/pull/2425",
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
      en: "Daily production PostgreSQL (alongside MongoDB and Redis); enforced database-layer RLS and a v1.1.0 Postgres RLS migration guard blocking 252 of 252 cross-tenant attacks (72 reads, 180 writes) vs 108 ORM-only leaks.",
      de: "Täglicher Produktiveinsatz von PostgreSQL (neben MongoDB und Redis); Datenbank-RLS samt v1.1.0-Postgres-RLS-Migrations-Guard blockiert 252 von 252 Cross-Tenant-Angriffen (72 Reads, 180 Writes) vs. 108 ORM-Lecks.",
      tr: "Günlük production PostgreSQL (MongoDB ve Redis ile); veritabanı katmanında RLS ve v1.1.0 Postgres RLS migrasyon korumasıyla 252/252 kiracılar arası saldırıyı engeller (yalnızca ORM filtresiyle 108 sızıntıya karşı).",
    },
    keywords: "postgresql postgres sql rls row level security mongodb redis multi tenant",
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
    prov: ["repo", "work", "academic"],
    summary: {
      en: "Three-state calibrated decisions (ship / hold / cannot tell) using exact paired sign tests, power curves (200 questions = 26.9% power vs 668 = 80%), and stratified bootstrap intervals.",
      de: "Dreiwertige kalibrierte Entscheidungen (ship / hold / cannot tell) mit exaktem gepaartem Vorzeichentest, Power-Kurven (200 Fragen = 26,9 % vs. 668 = 80 %) und Bootstrap-Intervallen.",
      tr: "Kesin eşleştirilmiş işaret testleri, güç eğrileri (200 soru = %26,9 güç, 668 soru = %80) ve katmanlı bootstrap aralıkları ile üç durumlu sürüm kararları.",
    },
    keywords: "statistics sign test mcnemar bootstrap power analysis release gate calibration ci",
    proofs: [
      { label: "release-gate (134 tests)", url: "https://github.com/zuhalsicim/release-gate" },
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
      { label: "masking-roundtrip", url: "https://github.com/zuhalsicim/masking-roundtrip" },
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
      en: "Python Production Backend (Async, FastAPI, SQLAlchemy, Alembic)",
      de: "Python-Produktiv-Backend (Async, FastAPI, SQLAlchemy, Alembic)",
      tr: "Python Production Backend (Async, FastAPI, SQLAlchemy, Alembic)",
    },
    domain: "engineering",
    icon: "python",
    prov: ["work", "own", "merged", "repo"],
    summary: {
      en: "Main language: daily production async FastAPI services, Pydantic, SQLAlchemy, Alembic migrations, Docling, Pandas, pytest suites, code reviews, and 10 merged Python upstream PRs.",
      de: "Hauptsprache: tägliche produktive Async-FastAPI-Dienste, Pydantic, SQLAlchemy, Alembic-Migrationen, Docling, Pandas, pytest-Suiten, Code-Reviews und 10 gemergte Python-Upstream-PRs.",
      tr: "Ana dil: günlük production async FastAPI servisleri, Pydantic, SQLAlchemy, Alembic geçişleri, Docling, Pandas, pytest test mimarisi, kod incelemeleri ve 10 merge edilen Python PR'ı.",
    },
    keywords:
      "python fastapi rest api microservices pydantic sqlalchemy alembic etl data pipelines pytest ci/cd docling pandas async pypi",
    proofs: [
      { label: "results-api (99.55% cov)", url: "https://github.com/zuhalsicim/results-api" },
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
      en: "Production AI and OCR middleware services, structured JSON logging, OpenTelemetry tracing, and upstream Langfuse span-exception fixes.",
      de: "Produktive KI- und OCR-Middleware-Dienste, strukturiertes JSON-Logging, OpenTelemetry-Tracing und Upstream-Fixes für Langfuse-Span-Ausnahmen.",
      tr: "Production AI ve OCR ara katman servisleri, yapılandırılmış JSON günlükleme, OpenTelemetry izleme ve upstream Langfuse span-istisna düzeltmeleri.",
    },
    keywords: "fastapi rest api ocr middleware opentelemetry tracing langfuse logging",
    proofs: [
      { label: "results-api", url: "https://github.com/zuhalsicim/results-api" },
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
      { label: "results-api (Helm in kind)", url: "https://github.com/zuhalsicim/results-api" },
      { label: "tenant-guard (Compose)", url: "https://github.com/zuhalsicim/tenant-guard" },
      { label: "release-gate (Compose CI)", url: "https://github.com/zuhalsicim/release-gate" },
    ],
  },
  {
    id: "aws-cloud",
    name: {
      en: "AWS Cloud Services (S3, Lambda, ECS, Batch, Bedrock/SageMaker)",
      de: "AWS-Cloud-Dienste (S3, Lambda, ECS, Batch, Bedrock/SageMaker)",
      tr: "AWS Bulut Servisleri (S3, Lambda, ECS, Batch, Bedrock/SageMaker)",
    },
    domain: "engineering",
    icon: "aws",
    prov: ["work"],
    summary: {
      en: "Hands-on production AWS infrastructure, storage, serverless functions, and batch compute workflows in a full-time software engineering role.",
      de: "Praktische Erfahrung mit produktiver AWS-Infrastruktur, Storage, Serverless-Funktionen und Batch-Compute-Workflows in Vollzeit-Softwareentwicklung.",
      tr: "Tam zamanlı yazılım mühendisliği rolünde uygulamalı production AWS altyapısı, depolama, sunucusuz işlevler ve toplu hesaplama akışları.",
    },
    keywords: "aws amazon s3 lambda ecs batch bedrock sagemaker cloud infrastructure",
    proofs: [{ label: "Production Work", url: "/#work" }],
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
    proofs: [{ label: "resumable-eval", url: "https://github.com/zuhalsicim/resumable-eval" }],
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
        label: "prob-consistency-guard",
        url: "https://github.com/zuhalsicim/prob-consistency-guard",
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
      { label: "dist-sciml-lab (Go)", url: "https://github.com/zuhalsicim/dist-sciml-lab" },
      {
        label: "battery-fade-explorer",
        url: "https://github.com/zuhalsicim/battery-fade-explorer",
      },
    ],
  },

  // FOUNDATIONS & SOLO BUILDS
  {
    id: "ee-tdu",
    name: {
      en: "Electrical Engineering Foundations (TDU Istanbul, 2019-2022)",
      de: "Grundlagen Elektrotechnik (TDU Istanbul, 2019-2022)",
      tr: "Elektrik-Elektronik Mühendisliği Temelleri (TAÜ İstanbul, 2019-2022)",
    },
    domain: "foundations",
    icon: "ee",
    prov: ["academic", "own"],
    summary: {
      en: "3 years German-taught Electrical Engineering: circuits, power systems, electronics labs, control theory, differential equations, linear algebra, electromagnetics, physics, optics, embedded C & MATLAB.",
      de: "3 Jahre deutschsprachige Elektrotechnik: Schaltungen, Energiesysteme, Elektroniklabore, Regelungstechnik, Differentialgleichungen, lineare Algebra, Elektromagnetik, Optik, Embedded C & MATLAB.",
      tr: "3 yıl Almanca Elektrik-Elektronik Mühendisliği: devreler, güç sistemleri, elektronik laboratuvarları, kontrol teorisi, diferansiyel denklemler, doğrusal cebir, elektromanyetik, optik, gömülü C ve MATLAB.",
    },
    keywords:
      "electrical engineering tdu circuits power systems control theory electromagnetics optics embedded c matlab simulink",
    proofs: [
      { label: "Education Profile", url: "/#education" },
      { label: "Power Grid (tipbox #26)", url: "https://github.com/juannat7/tipbox/pull/26" },
      {
        label: "differentiable-optics",
        url: "https://github.com/zuhalsicim/differentiable-optics",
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
      en: "Spinfood Java constraint-matching algorithm and Swing UI (237 registrations into 152 pairs and 144 groups) plus ChessMania Godot/GDScript 4-mode chess with minimax AI.",
      de: "Spinfood Java-Matching-Algorithmus und Swing-UI (237 Anmeldungen in 152 Paare und 144 Gruppen) sowie ChessMania in Godot/GDScript mit vier Schachmodi und Minimax-KI.",
      tr: "Spinfood Java kısıt eşleştirme algoritması ve Swing arayüzü (237 kayıttan 152 çift ve 144 grup) ile minimax yapay zekalı 4 modlu Godot/GDScript ChessMania.",
    },
    keywords: "java swing spinfood matching algorithm godot gdscript chessmania minimax ai",
    proofs: [
      { label: "Spinfood (Java)", url: "https://github.com/zuhalsicim/Spinfood" },
      { label: "ChessMania (Godot)", url: "https://github.com/zuhalsicim/ChessMania" },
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
      en: "C since 2019; C++20 2D P1 FEM solver with OpenMP, GoogleTest, and nanobind (inverse-uq-bench); Fortran/C integrator debugging in SciPy; LLVM 24 plugin-arg fix; ggml circular pad modulo fix. Earlier CUDA 4-bit GEMV benchmark kept as an archive reference.",
      de: "C seit 2019; C++20-2D-P1-FEM-Löser mit OpenMP, GoogleTest und nanobind (inverse-uq-bench); Fortran/C-Integrator-Debugging in SciPy; LLVM-24-Plugin-Fix; ggml-Circular-Pad-Fix. Früheres CUDA-4-Bit-GEMV-Benchmark bleibt als Archivreferenz.",
      tr: "2019'dan beri C; OpenMP, GoogleTest ve nanobind ile C++20 2B P1 FEM çözücü (inverse-uq-bench); SciPy içinde Fortran/C integratör hata ayıklama; LLVM 24 eklenti ve ggml düzeltmeleri. Önceki CUDA 4-bit GEMV ölçümü arşiv referansı olarak tutulur.",
    },
    keywords: "c c++ c++20 openmp nanobind fem llvm docc vulkan cuda gpu kernel ggml llama.cpp",
    proofs: [
      { label: "inverse-uq-bench", url: "https://github.com/zuhalsicim/inverse-uq-bench" },
      { label: "docc #1314 (LLVM 24)", url: "https://github.com/daisytuner/docc/pull/1314" },
      {
        label: "llama.cpp #33624",
        url: "https://github.com/ggml-org/llama.cpp/pull/33624",
        merged: true,
      },
      { label: "int4-gemv-cuda", url: "https://github.com/zuhalsicim/int4-gemv-cuda" },
    ],
  },
  {
    id: "earlier-llm-systems",
    name: {
      en: "Quantization, Retrieval & Serving Benchmarks (Earlier Studies)",
      de: "Quantisierung, Retrieval & Serving-Benchmarks (frühere Studien)",
      tr: "Kuantizasyon, Erişim ve Servis Kıstasları (Önceki Çalışmalar)",
    },
    domain: "secondary",
    icon: "gpu",
    prov: ["work", "repo", "open"],
    summary: {
      en: "Earlier measured systems studies: 82 A100 vLLM EAGLE-3 runs, Spider 1,034-question quantization sign test, FinQA table-aware chunking (+11.7 recall@5), and MXFP4 GGUF loader patch.",
      de: "Frühere Messstudien: 82 A100-vLLM-EAGLE-3-Läufe, Spider-Quantisierungs-Vorzeichentest über 1.034 Fragen, FinQA-Tabellen-Chunking (+11,7 Recall@5) und MXFP4-GGUF-Loader-Patch.",
      tr: "Önceki ölçümlü sistem çalışmaları: 82 A100 vLLM EAGLE-3 koşusu, 1.034 soruluk Spider kuantizasyon işaret testi, FinQA tablo duyarlı parçalama (+11,7 recall@5) ve MXFP4 GGUF yaması.",
    },
    keywords: "vllm eagle quantization spider finqa chunking transformers gguf serving pruna",
    proofs: [
      {
        label: "spec-decode-under-load",
        url: "https://github.com/zuhalsicim/spec-decode-under-load",
      },
      { label: "sql-under-compression (DOI)", url: "https://doi.org/10.5281/zenodo.24711638" },
      { label: "table-aware-chunking", url: "https://github.com/zuhalsicim/table-aware-chunking" },
      {
        label: "pruna #805 (approved)",
        url: "https://github.com/PrunaAI/pruna/pull/805",
      },
      {
        label: "pruna #807 (approved)",
        url: "https://github.com/PrunaAI/pruna/pull/807",
      },
      {
        label: "transformers #51462",
        url: "https://github.com/huggingface/transformers/pull/51462",
      },
    ],
  },
];
