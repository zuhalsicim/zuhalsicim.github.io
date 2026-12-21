// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "./types.ts";

interface TechChip {
  readonly id: string;
  readonly label: string;
  /** Query string applied to card search when clicked so every chip matches proven cards. */
  readonly query: string;
  readonly group: "languages" | "sciml" | "data" | "cloud" | "security";
  readonly badge?: "merged" | "work" | "scoped";
}

export const TECH_GROUPS: readonly {
  readonly id: TechChip["group"];
  readonly label: Readonly<Record<Lang, string>>;
}[] = [
  {
    id: "languages",
    label: { en: "Languages", de: "Sprachen", tr: "Diller" },
  },
  {
    id: "sciml",
    label: { en: "SciML, Physics & Bio", de: "SciML, Physik & Bio", tr: "SciML, Fizik & Biyo" },
  },
  {
    id: "data",
    label: { en: "Databases & Formal", de: "Datenbanken & Formal", tr: "Veritabanı & Formel" },
  },
  {
    id: "cloud",
    label: { en: "Backend, Cloud & CI", de: "Backend, Cloud & CI", tr: "Backend, Bulut & CI" },
  },
  {
    id: "security",
    label: { en: "Security & Web", de: "Sicherheit & Web", tr: "Güvenlik & Web" },
  },
];

export const TECH_CHIPS: readonly TechChip[] = [
  // Languages (12)
  { id: "python", label: "Python", query: "python", group: "languages", badge: "merged" },
  { id: "sql", label: "SQL", query: "sql", group: "languages", badge: "work" },
  { id: "typescript", label: "TypeScript", query: "typescript", group: "languages" },
  { id: "c", label: "C", query: "embedded", group: "languages" },
  { id: "cpp", label: "C++20 / CMake", query: "cmake", group: "languages", badge: "merged" },
  { id: "rust", label: "Rust / Kani", query: "rust", group: "languages", badge: "merged" },
  { id: "lean4", label: "Lean 4 / Z3", query: "z3", group: "languages" },
  { id: "cuda", label: "CUDA", query: "cuda", group: "languages" },
  { id: "java", label: "Java", query: "java", group: "languages" },
  { id: "go", label: "Go", query: "golang", group: "languages", badge: "merged" },
  { id: "linux", label: "Linux / Bash", query: "linux", group: "languages", badge: "work" },
  { id: "matlab", label: "MATLAB", query: "matlab", group: "languages" },

  // SciML, Physics & Bio (26)
  { id: "numpy", label: "NumPy", query: "numpy", group: "sciml" },
  { id: "scipy", label: "SciPy", query: "scipy", group: "sciml", badge: "merged" },
  { id: "pytorch", label: "PyTorch / PINN", query: "pinn", group: "sciml" },
  { id: "jax", label: "JAX", query: "jax", group: "sciml", badge: "merged" },
  { id: "sklearn", label: "scikit-learn / UQ", query: "conformal", group: "sciml" },
  { id: "onnx", label: "ONNX Runtime", query: "onnx", group: "sciml" },
  { id: "fem", label: "FEM / Zernike", query: "zernike", group: "sciml" },
  { id: "hpc", label: "OpenMP / Slurm", query: "slurm", group: "sciml" },
  { id: "warp", label: "NVIDIA Warp", query: "warp", group: "sciml" },
  { id: "webgpu", label: "WebGPU", query: "webgpu", group: "sciml" },
  { id: "opencl", label: "OpenCL", query: "opencl", group: "sciml", badge: "merged" },
  { id: "xarray", label: "xarray / NetCDF4", query: "netcdf", group: "sciml" },
  { id: "zarr", label: "Zarr / HDF5", query: "zarr", group: "sciml" },
  { id: "biopython", label: "Biopython / FASTA", query: "biopython", group: "sciml" },
  { id: "rdkit", label: "RDKit / EGNN", query: "rdkit", group: "sciml" },
  { id: "snakemake", label: "Snakemake / AnnData", query: "snakemake", group: "sciml" },
  { id: "dicom", label: "DICOM / NIfTI / ITK", query: "dicom", group: "sciml" },
  { id: "opencv", label: "OpenCV / 3D Vision", query: "opencv", group: "sciml", badge: "work" },
  { id: "dask", label: "Dask / DDP", query: "dask", group: "sciml" },
  { id: "pandas", label: "Pandas", query: "pandas", group: "sciml", badge: "work" },
  { id: "linalg", label: "Linear Algebra / FFT", query: "fft", group: "sciml" },
  { id: "rl", label: "RL / GRPO", query: "grpo", group: "sciml" },
  { id: "qiskit", label: "Qiskit", query: "qiskit", group: "sciml", badge: "merged" },
  { id: "pennylane", label: "PennyLane", query: "pennylane", group: "sciml" },
  { id: "mimic", label: "MIMIC-IV", query: "mimic-iv", group: "sciml" },
  { id: "latex", label: "LaTeX / DOI", query: "latex", group: "sciml" },

  // Databases & Formal (11)
  { id: "postgresql", label: "PostgreSQL", query: "postgresql", group: "data", badge: "work" },
  { id: "sqlite", label: "SQLite", query: "sqlite", group: "data" },
  { id: "duckdb", label: "DuckDB", query: "duckdb", group: "data" },
  { id: "parquet", label: "Parquet / Arrow", query: "parquet", group: "data" },
  {
    id: "clickhouse",
    label: "ClickHouse MCP",
    query: "clickhouse",
    group: "data",
    badge: "merged",
  },
  { id: "mongodb", label: "MongoDB", query: "mongodb", group: "data", badge: "work" },
  { id: "redis", label: "Redis", query: "redis", group: "data", badge: "work" },
  { id: "sqlalchemy", label: "SQLAlchemy", query: "sqlalchemy", group: "data", badge: "work" },
  { id: "alembic", label: "Alembic", query: "alembic", group: "data", badge: "work" },
  { id: "etl", label: "Data Pipelines / ETL", query: "etl", group: "data", badge: "work" },
  { id: "mcp", label: "MCP", query: "mcp", group: "data", badge: "merged" },

  // Backend, Cloud & CI (15)
  { id: "fastapi", label: "FastAPI / REST", query: "fastapi", group: "cloud", badge: "work" },
  { id: "grpc", label: "gRPC / Protobuf", query: "grpc", group: "cloud" },
  { id: "pydantic", label: "Pydantic", query: "pydantic", group: "cloud", badge: "work" },
  { id: "docker", label: "Docker", query: "docker", group: "cloud", badge: "work" },
  { id: "kubernetes", label: "Kubernetes", query: "kubernetes", group: "cloud", badge: "work" },
  { id: "openshift", label: "OpenShift", query: "openshift", group: "cloud", badge: "work" },
  { id: "helm", label: "Helm", query: "helm", group: "cloud", badge: "work" },
  { id: "aws", label: "AWS", query: "aws", group: "cloud", badge: "work" },
  { id: "temporal", label: "Temporal", query: "temporal", group: "cloud" },
  { id: "airflow", label: "Airflow", query: "airflow", group: "cloud", badge: "work" },
  { id: "mlflow", label: "MLflow", query: "mlflow", group: "cloud", badge: "work" },
  { id: "terraform", label: "Terraform", query: "terraform", group: "cloud", badge: "work" },
  { id: "otel", label: "OpenTelemetry / Prom", query: "prometheus", group: "cloud", badge: "work" },
  { id: "github", label: "CI/CD · GitHub Actions", query: "git", group: "cloud", badge: "work" },
  { id: "pytest", label: "pytest / GTest", query: "pytest", group: "cloud", badge: "work" },

  // Security & Web (7)
  { id: "keycloak", label: "Keycloak", query: "keycloak", group: "security", badge: "merged" },
  { id: "oidc", label: "OIDC / JWT", query: "oidc", group: "security" },
  { id: "rls", label: "PostgreSQL RLS", query: "rls", group: "security" },
  { id: "ast", label: "Static Analysis / AST", query: "ast", group: "security" },
  { id: "react", label: "React 19", query: "react", group: "security" },
  { id: "playwright", label: "Playwright", query: "playwright", group: "security" },
  { id: "angular", label: "Angular", query: "angular", group: "security", badge: "scoped" },
];
