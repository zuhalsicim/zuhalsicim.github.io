// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "../data/types.ts";

interface TechChip {
  readonly id: string;
  readonly label: string;
  /** Query string applied to card search when clicked so every chip matches proven cards. */
  readonly query: string;
  readonly group: "languages" | "sciml" | "data" | "cloud" | "security";
  readonly badge?: "merged" | "work" | "scoped";
}

const TECH_GROUPS: readonly {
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
  // Languages (13)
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

  // SciML, Physics & Bio (21)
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

  // Databases & Formal (12)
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
  { id: "opensearch", label: "OpenSearch", query: "opensearch", group: "data", badge: "work" },
  { id: "sqlalchemy", label: "SQLAlchemy", query: "sqlalchemy", group: "data", badge: "work" },
  { id: "alembic", label: "Alembic", query: "alembic", group: "data", badge: "work" },
  { id: "etl", label: "Data Pipelines / ETL", query: "etl", group: "data", badge: "work" },
  { id: "mcp", label: "MCP", query: "mcp", group: "data", badge: "merged" },

  // Backend, Cloud & CI (13)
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

function TechLogo({ id }: { readonly id: string }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M10 2C7.4 2 7.5 3.1 7.5 3.1V5h5v.8H6.2S3.5 5.5 3.5 8.7s2 3 2 3h1.2V9.9s-.1-2 2-2h3.4s2 0 2-1.9V3.8S14.4 2 10 2Zm-1.2 1.4a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="#3776AB"
          />
          <path
            d="M10 18c2.6 0 2.5-1.1 2.5-1.1V15h-5v-.8h6.3s2.7.3 2.7-2.9-2-3-2-3h-1.2v1.8s.1 2-2 2H7.9s-2 0-2 1.9v2.2S5.6 18 10 18Zm1.2-1.4a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
            fill="#E0A800"
          />
        </svg>
      );
    case "sql":
    case "postgresql":
    case "sqlite":
    case "sqlalchemy":
    case "alembic":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <ellipse
            cx="10"
            cy="5.2"
            rx="6.2"
            ry="2.4"
            stroke="#336791"
            strokeWidth="1.5"
            fill="#336791"
            fillOpacity="0.16"
          />
          <path
            d="M3.8 5.2v9.6c0 1.3 2.8 2.4 6.2 2.4s6.2-1.1 6.2-2.4V5.2"
            stroke="#336791"
            strokeWidth="1.5"
          />
          <path
            d="M3.8 10c0 1.3 2.8 2.4 6.2 2.4s6.2-1.1 6.2-2.4"
            stroke="#336791"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "duckdb":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="8" fill="#FFF000" stroke="#CA8A04" strokeWidth="1.3" />
          <circle cx="8" cy="10" r="3" fill="#18181B" />
          <rect x="11.5" y="8.6" width="4" height="2.8" rx="1.4" fill="#18181B" />
        </svg>
      );
    case "clickhouse":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="2.5" y="3.5" width="2.2" height="13" rx="0.6" fill="#EAB308" />
          <rect x="2.5" y="13.5" width="2.2" height="3" rx="0.6" fill="#DC2626" />
          <rect x="6.2" y="3.5" width="2.2" height="13" rx="0.6" fill="#EAB308" />
          <rect x="9.9" y="3.5" width="2.2" height="13" rx="0.6" fill="#EAB308" />
          <rect x="13.6" y="3.5" width="2.2" height="13" rx="0.6" fill="#EAB308" />
          <rect x="17" y="8" width="1.8" height="4" rx="0.5" fill="#EAB308" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M10 2.5C7 6 6.2 9.5 6.8 12.8c.4 2 1.8 3.2 3.2 4.2 1.4-1 2.8-2.2 3.2-4.2.6-3.3-.2-6.8-3.2-10.3Z"
            fill="#16A34A"
            fillOpacity="0.2"
            stroke="#16A34A"
            strokeWidth="1.5"
          />
          <path d="M10 6v11.5" stroke="#16A34A" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,3 17.5,6.8 10,10.6 2.5,6.8"
            fill="#DC2626"
            fillOpacity="0.2"
            stroke="#DC2626"
            strokeWidth="1.4"
          />
          <path
            d="M2.5 10.2L10 14l7.5-3.8M2.5 13.4L10 17.2l7.5-3.8"
            stroke="#DC2626"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "opensearch":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="5.5" stroke="#005EB8" strokeWidth="1.7" />
          <path d="M13.2 13.2L17 17" stroke="#005EB8" strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M6.8 8.8a2.3 2.3 0 0 1 3.6-1.9"
            stroke="#00A4E4"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="16" height="16" rx="2.5" fill="#3178C6" />
          <text
            x="10.4"
            y="14"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      );
    case "c":
    case "cpp":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,2 17,6 17,14 10,18 3,14 3,6"
            fill="#00599C"
            fillOpacity="0.16"
            stroke="#00599C"
            strokeWidth="1.5"
          />
          <text
            x="10"
            y="12.6"
            textAnchor="middle"
            fontSize="6.8"
            fontWeight="700"
            fontFamily="monospace"
            fill="#00599C"
          >
            {id === "c" ? "C" : "C++"}
          </text>
        </svg>
      );
    case "rust":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="5.5" stroke="#CE422B" strokeWidth="1.7" />
          <path
            d="M10 2v2.4M10 15.6V18M2 10h2.4M15.6 10H18"
            stroke="#CE422B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text
            x="10"
            y="12.5"
            textAnchor="middle"
            fontSize="7.2"
            fontWeight="700"
            fontFamily="monospace"
            fill="#CE422B"
          >
            R
          </text>
        </svg>
      );
    case "lean4":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect
            x="2.2"
            y="2.2"
            width="15.6"
            height="15.6"
            rx="3.2"
            fill="#4F46E5"
            fillOpacity="0.15"
            stroke="#4F46E5"
            strokeWidth="1.5"
          />
          <text
            x="10"
            y="13.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="serif"
            fill="#4F46E5"
          >
            ∀
          </text>
        </svg>
      );
    case "cuda":
    case "warp":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect
            x="2.2"
            y="3.5"
            width="15.6"
            height="13"
            rx="2.5"
            fill="#76B900"
            fillOpacity="0.15"
            stroke="#5D9A00"
            strokeWidth="1.5"
          />
          <path
            d="M5.2 12.6C7 7.5 9 7.5 10 10s3 2.5 4.8-2.6"
            stroke="#5D9A00"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M4.5 9h8.5v4a3.8 3.8 0 0 1-3.8 3.8h-.9A3.8 3.8 0 0 1 4.5 13V9Z"
            stroke="#EA580C"
            strokeWidth="1.4"
          />
          <path
            d="M13 10h1.6a1.7 1.7 0 0 1 0 3.4H13M7.5 3.5c.8 1.2-.8 2 0 3.2M10.5 3c.8 1.2-.8 2 0 3.2"
            stroke="#EA580C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "go":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect
            x="2"
            y="4"
            width="16"
            height="12"
            rx="3.2"
            fill="#00ADD8"
            fillOpacity="0.15"
            stroke="#00ADD8"
            strokeWidth="1.5"
          />
          <text
            x="10"
            y="12.8"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="#008BB3"
          >
            Go
          </text>
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect
            x="2.5"
            y="3.5"
            width="15"
            height="13"
            rx="2"
            stroke="#475569"
            strokeWidth="1.5"
            fill="#475569"
            fillOpacity="0.1"
          />
          <path
            d="M6 8.2l2.5 2L6 12.2M10.2 12.2h4"
            stroke="#475569"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "matlab":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M2.5 14l4.5-3.5 3.2-6 3.5 5 3.8 4.5-6-1.6-3.8 2.6-5.2-1Z"
            fill="#D97706"
            fillOpacity="0.22"
            stroke="#D97706"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "numpy":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,2.2 17,6 17,14 10,17.8 3,14 3,6"
            stroke="#4DABCF"
            strokeWidth="1.5"
            fill="#4DABCF"
            fillOpacity="0.15"
          />
          <path d="M10 10v7.8M17 6l-7 4-7-4" stroke="#4DABCF" strokeWidth="1.3" />
        </svg>
      );
    case "scipy":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7.8" stroke="#0C55A5" strokeWidth="1.5" />
          <path
            d="M4.6 13c1.8-4.5 4-6.2 5.4-3.7s3.5.8 5.4-2.8"
            stroke="#0C55A5"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "pytorch":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M13.2 5.2a5.8 5.8 0 1 1-6.4 0l1.2 1.2a4.1 4.1 0 1 0 4 0L10 4.4V2l3.2 3.2Z"
            fill="#EE4C2C"
          />
          <circle cx="12.7" cy="4" r="1" fill="#EE4C2C" />
        </svg>
      );
    case "jax":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon points="3,14.5 7.5,5.5 12,14.5" fill="#5E97F6" />
          <polygon points="8,14.5 12.5,5.5 17,14.5" fill="#9C27B0" opacity="0.85" />
          <polygon points="5.5,10.5 10,3.5 14.5,10.5" fill="#26A69A" opacity="0.88" />
        </svg>
      );
    case "webgpu":
    case "opencl":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,2.5 17.5,6.5 17.5,13.5 10,17.5 2.5,13.5 2.5,6.5"
            stroke="#005A9C"
            strokeWidth="1.5"
            fill="#005A9C"
            fillOpacity="0.14"
          />
          <polygon points="10,6 14,8.5 10,11 6,8.5" fill="#005A9C" />
        </svg>
      );
    case "pandas":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="5" y="2.5" width="2.4" height="6" rx="0.5" fill="#150458" />
          <rect x="5" y="10" width="2.4" height="2" rx="0.5" fill="#E70488" />
          <rect x="5" y="13.2" width="2.4" height="4.3" rx="0.5" fill="#150458" />
          <rect x="12.4" y="2.5" width="2.4" height="4.3" rx="0.5" fill="#150458" />
          <rect x="12.4" y="8" width="2.4" height="2" rx="0.5" fill="#FFCA00" />
          <rect x="12.4" y="11.5" width="2.4" height="6" rx="0.5" fill="#150458" />
        </svg>
      );
    case "qiskit":
    case "pennylane":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="#6929C4" strokeWidth="1.5" />
          <ellipse
            cx="10"
            cy="10"
            rx="7"
            ry="2.6"
            stroke="#6929C4"
            strokeWidth="1.2"
            strokeDasharray="2 1.8"
          />
          <path d="M10 10l3.6-4.4" stroke="#6929C4" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "mimic":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="2.5" y="3.5" width="15" height="13" rx="2" stroke="#0891B2" strokeWidth="1.5" />
          <path
            d="M5 10.5h2l1.4-3 2 5.4 1.5-2.4H15"
            stroke="#0891B2"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "latex":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect
            x="2"
            y="4"
            width="16"
            height="12"
            rx="2"
            stroke="#0F766E"
            strokeWidth="1.4"
            fill="#0F766E"
            fillOpacity="0.1"
          />
          <text
            x="10"
            y="12.5"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fontFamily="serif"
            fill="#0F766E"
          >
            TeX
          </text>
        </svg>
      );
    case "mcp":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="5" cy="10" r="2.1" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="15" cy="5.5" r="2.1" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="15" cy="14.5" r="2.1" stroke="#0F766E" strokeWidth="1.5" />
          <path d="M7 9.2l6-2.9M7 10.8l6 2.9" stroke="#0F766E" strokeWidth="1.4" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle
            cx="10"
            cy="10"
            r="7.8"
            fill="#009688"
            fillOpacity="0.14"
            stroke="#009688"
            strokeWidth="1.5"
          />
          <path d="M10.7 4.5L6.2 10.8h3.5l-.6 4.7 4.7-6.3h-3.5l.4-4.7Z" fill="#009688" />
        </svg>
      );
    case "pydantic":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,2.2 17,6.2 17,13.8 10,17.8 3,13.8 3,6.2"
            fill="#E92063"
            fillOpacity="0.14"
            stroke="#E92063"
            strokeWidth="1.5"
          />
          <path
            d="M7.2 10.2l2 2 3.8-4"
            stroke="#E92063"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="3.5" y="8" width="2.8" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="6.9" y="8" width="2.8" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="10.3" y="8" width="2.8" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="6.9" y="5" width="2.8" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="10.3" y="5" width="2.8" height="2.4" rx="0.4" fill="#2496ED" />
          <path
            d="M2 11.6h13.6c.7 0 1.6-.4 2.3-1.2-.3 3.2-2.3 5.6-6.8 5.6-5 0-8.6-2-9.1-4.4Z"
            fill="#2496ED"
            fillOpacity="0.22"
            stroke="#2496ED"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "kubernetes":
    case "helm":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,2 16.8,6 16.8,14 10,18 3.2,14 3.2,6"
            stroke="#326CE5"
            strokeWidth="1.5"
            fill="#326CE5"
            fillOpacity="0.13"
          />
          <circle cx="10" cy="10" r="2.4" stroke="#326CE5" strokeWidth="1.4" />
          <path
            d="M10 4.2v3.4M10 12.4v3.4M5 7l2.9 1.7M12.1 11.3L15 13M15 7l-2.9 1.7M7.9 11.3L5 13"
            stroke="#326CE5"
            strokeWidth="1.2"
          />
        </svg>
      );
    case "openshift":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="6.8" stroke="#EE0000" strokeWidth="2" strokeDasharray="11 4" />
          <circle
            cx="10"
            cy="10"
            r="2.8"
            fill="#EE0000"
            fillOpacity="0.22"
            stroke="#EE0000"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M5.4 12h9.2a2.9 2.9 0 0 0 .5-5.75A4.6 4.6 0 0 0 6.2 5.4 3.3 3.3 0 0 0 5.4 12Z"
            stroke="#D97706"
            strokeWidth="1.5"
            fill="#D97706"
            fillOpacity="0.14"
          />
          <path
            d="M5 15.2c3 1.7 7 1.7 10 0"
            stroke="#D97706"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "temporal":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="#6366F1" strokeWidth="1.5" />
          <path d="M10 6.2V10l2.7 1.6" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "otel":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="6.2" cy="13.8" r="2.8" stroke="#425CC7" strokeWidth="1.5" />
          <path
            d="M8.5 11.5l5.5-5.5M11.5 5.5l3 3M13.5 3.5l3 3"
            stroke="#F5A800"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="6" cy="5.2" r="2" stroke="#F05032" strokeWidth="1.5" />
          <circle cx="6" cy="14.8" r="2" stroke="#F05032" strokeWidth="1.5" />
          <circle cx="14.2" cy="10" r="2" stroke="#F05032" strokeWidth="1.5" />
          <path d="M6 7.2v5.6M8 5.8c3 0 4.2 1.2 4.2 3.2" stroke="#F05032" strokeWidth="1.5" />
        </svg>
      );
    case "pytest":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="2.8" height="12" rx="0.8" fill="#0A9EDC" />
          <rect x="6.9" y="4" width="2.8" height="9.5" rx="0.8" fill="#C7D92D" />
          <rect x="10.8" y="4" width="2.8" height="7" rx="0.8" fill="#F29111" />
          <rect x="14.7" y="4" width="2.8" height="4.5" rx="0.8" fill="#D946EF" />
        </svg>
      );
    case "keycloak":
    case "oidc":
    case "rls":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M10 2.2l6.2 2.6v4.8c0 4-2.6 7.2-6.2 8.2-3.6-1-6.2-4.2-6.2-8.2V4.8L10 2.2Z"
            stroke="#B91C1C"
            strokeWidth="1.5"
            fill="#B91C1C"
            fillOpacity="0.12"
          />
          <path
            d="M7.6 10l1.7 1.7 3.2-3.3"
            stroke="#B91C1C"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="1.7" fill="#087EA4" />
          <ellipse cx="10" cy="10" rx="7.5" ry="3" stroke="#087EA4" strokeWidth="1.3" />
          <ellipse
            cx="10"
            cy="10"
            rx="7.5"
            ry="3"
            stroke="#087EA4"
            strokeWidth="1.3"
            transform="rotate(60 10 10)"
          />
          <ellipse
            cx="10"
            cy="10"
            rx="7.5"
            ry="3"
            stroke="#087EA4"
            strokeWidth="1.3"
            transform="rotate(120 10 10)"
          />
        </svg>
      );
    case "playwright":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M3 5.5c0-.8.7-1.4 1.5-1.2l5 1.3v8.4c0 1.8-1.6 3-3.4 2.5C4.2 16 3 14.3 3 12.2V5.5Z"
            fill="#2EAD33"
            fillOpacity="0.22"
            stroke="#2EAD33"
            strokeWidth="1.4"
          />
          <path
            d="M17 5.5c0-.8-.7-1.4-1.5-1.2l-5 1.3v8.4c0 1.8 1.6 3 3.4 2.5 1.9-.5 3.1-2.2 3.1-4.3V5.5Z"
            fill="#D65348"
            fillOpacity="0.22"
            stroke="#D65348"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "linalg":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M2.5 10c2-6 4-6 5 0s3 6 5 0 3-6 5 0"
            stroke="#0284C7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "rl":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M4 14l4-4 3 2.5 5-6.5"
            stroke="#16A34A"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 6h3v3"
            stroke="#16A34A"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "etl":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="4" height="12" rx="1" stroke="#0891B2" strokeWidth="1.4" />
          <rect x="13.5" y="4" width="4" height="12" rx="1" stroke="#0891B2" strokeWidth="1.4" />
          <path
            d="M6.5 10h7m-2-2.2L13.5 10l-2 2.2"
            stroke="#0891B2"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ast":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="4.5" r="2" stroke="#7C3AED" strokeWidth="1.5" />
          <circle cx="5.2" cy="14.5" r="2" stroke="#7C3AED" strokeWidth="1.5" />
          <circle cx="14.8" cy="14.5" r="2" stroke="#7C3AED" strokeWidth="1.5" />
          <path d="M9.1 6.3L6.1 12.7M10.9 6.3l3 6.4" stroke="#7C3AED" strokeWidth="1.4" />
        </svg>
      );
    case "sklearn":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle
            cx="8"
            cy="10"
            r="5"
            stroke="#F7931E"
            strokeWidth="1.6"
            fill="#F7931E"
            fillOpacity="0.16"
          />
          <circle
            cx="13.2"
            cy="10"
            r="3.6"
            stroke="#3499CD"
            strokeWidth="1.5"
            fill="#3499CD"
            fillOpacity="0.16"
          />
        </svg>
      );
    case "onnx":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" stroke="#005CED" strokeWidth="1.5" />
          <circle cx="14" cy="6" r="2.2" stroke="#005CED" strokeWidth="1.5" />
          <circle cx="10" cy="14" r="2.2" stroke="#005CED" strokeWidth="1.5" />
          <path d="M8 6h4M7.2 7.8l2 4.2M12.8 7.8l-2 4.2" stroke="#005CED" strokeWidth="1.3" />
        </svg>
      );
    case "fem":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="3,16 10,3 17,16"
            stroke="#2563EB"
            strokeWidth="1.5"
            fill="#2563EB"
            fillOpacity="0.12"
          />
          <path d="M6.5 9.5h7M10 3v13" stroke="#2563EB" strokeWidth="1.2" />
        </svg>
      );
    case "hpc":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="2.5" y="3" width="15" height="3.5" rx="0.8" stroke="#0D9488" strokeWidth="1.4" />
          <rect
            x="2.5"
            y="8.2"
            width="15"
            height="3.5"
            rx="0.8"
            stroke="#0D9488"
            strokeWidth="1.4"
          />
          <rect
            x="2.5"
            y="13.5"
            width="15"
            height="3.5"
            rx="0.8"
            stroke="#0D9488"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "xarray":
    case "zarr":
    case "parquet":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="6"
            height="6"
            rx="1"
            stroke="#0284C7"
            strokeWidth="1.4"
            fill="#0284C7"
            fillOpacity="0.14"
          />
          <rect x="11" y="3" width="6" height="6" rx="1" stroke="#0284C7" strokeWidth="1.4" />
          <rect x="3" y="11" width="6" height="6" rx="1" stroke="#0284C7" strokeWidth="1.4" />
          <rect
            x="11"
            y="11"
            width="6"
            height="6"
            rx="1"
            stroke="#0284C7"
            strokeWidth="1.4"
            fill="#0284C7"
            fillOpacity="0.14"
          />
        </svg>
      );
    case "biopython":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M6 2.5c0 4 8 4 8 7.5s-8 3.5-8 7.5M14 2.5c0 4-8 4-8 7.5s8 3.5 8 7.5"
            stroke="#059669"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "grpc":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M3 7h11m-2.5-2.5L14 7l-2.5 2.5M17 13H6m2.5-2.5L6 13l2.5 2.5"
            stroke="#0F766E"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "rdkit":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,2.5 16.5,6.2 16.5,13.8 10,17.5 3.5,13.8 3.5,6.2"
            stroke="#059669"
            strokeWidth="1.5"
            fill="#059669"
            fillOpacity="0.14"
          />
          <circle cx="10" cy="10" r="2.3" stroke="#059669" strokeWidth="1.4" />
        </svg>
      );
    case "snakemake":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M4 14.5c0-3 3-3 6-4.5s6-1.5 6-4.5"
            stroke="#16A34A"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="4" cy="14.5" r="1.6" fill="#16A34A" />
          <circle cx="16" cy="5.5" r="1.6" fill="#16A34A" />
        </svg>
      );
    case "dicom":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="2.5" y="3" width="15" height="14" rx="2" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="4" stroke="#0284C7" strokeWidth="1.4" />
          <path d="M10 6v8M6 10h8" stroke="#0284C7" strokeWidth="1.1" />
        </svg>
      );
    case "opencv":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="6" r="3" stroke="#DC2626" strokeWidth="1.7" />
          <circle cx="6.2" cy="13.2" r="3" stroke="#16A34A" strokeWidth="1.7" />
          <circle cx="13.8" cy="13.2" r="3" stroke="#2563EB" strokeWidth="1.7" />
        </svg>
      );
    case "dask":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M3.5 14L9 4.5M8.5 15.5L14 6M13 15.5L17 8.5"
            stroke="#D97706"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "airflow":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M10 10L4 4l1 6 5 0Zm0 0l6-6-6 1 0 5Zm0 0l6 6-1-6-5 0Zm0 0l-6 6 6-1 0-5Z"
            fill="#017CEE"
            fillOpacity="0.24"
            stroke="#017CEE"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mlflow":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="#0194E2" strokeWidth="1.5" />
          <path
            d="M6.5 13V7.5l3.5 3 3.5-3V13"
            stroke="#0194E2"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "terraform":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon points="3,4 7.8,6.8 7.8,12 3,9.2" fill="#7B42BC" />
          <polygon points="8.6,7.2 13.4,10 13.4,15.2 8.6,12.4" fill="#7B42BC" />
          <polygon points="14.2,4 17.6,6 17.6,10.5 14.2,8.5" fill="#7B42BC" opacity="0.72" />
        </svg>
      );
    case "angular":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <polygon
            points="10,2 17,4.8 15.8,14.5 10,18 4.2,14.5 3,4.8"
            fill="#DD0031"
            fillOpacity="0.14"
            stroke="#DD0031"
            strokeWidth="1.4"
          />
          <path
            d="M10 5.5l3.5 8.2H12l-.8-1.9H8.8L8 13.7H6.5L10 5.5Zm0 2.7l-.8 2.1h1.6L10 8.2Z"
            fill="#DD0031"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

interface Props {
  readonly lang: Lang;
  readonly heading?: string;
  readonly hint?: string;
  /** When set (e.g. on the home page), each logo chip renders as a link to the skills atlas pre-filtered to that tool. */
  readonly chipHrefBase?: string;
  /** Render inside an existing section without adding an inner <section> or <h2>. */
  readonly embedded?: boolean;
}

/**
 * Recognizable individual technology & tool logo wall. Every chip uses canonical ATS/SEO tool
 * names and either filters the proof cards on /skills/ or links directly into the filtered atlas.
 */
export function TechLogoWall({ lang, heading, hint, chipHrefBase, embedded = false }: Props) {
  const groups = (
    <div className="tech-wall-groups">
      {TECH_GROUPS.map((group) => {
        const items = TECH_CHIPS.filter((chip) => chip.group === group.id);
        return (
          <div key={group.id} className="tech-wall-group">
            <h3>{group.label[lang]}</h3>
            <ul className="tech-chip-list">
              {items.map((chip) => (
                <li key={chip.id}>
                  {chipHrefBase ? (
                    <a
                      className="tech-chip"
                      href={`${chipHrefBase}#q=${encodeURIComponent(chip.query)}`}
                    >
                      <TechLogo id={chip.id} />
                      <span>{chip.label}</span>
                      {chip.badge === "merged" && (
                        <span className="tech-chip-dot tech-chip-dot-ok" aria-hidden="true" />
                      )}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="tech-chip"
                      data-tech-chip={chip.query}
                      aria-pressed="false"
                    >
                      <TechLogo id={chip.id} />
                      <span>{chip.label}</span>
                      {chip.badge === "merged" && (
                        <span className="tech-chip-dot tech-chip-dot-ok" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );

  if (embedded) {
    return <div className="tech-wall tech-wall-embedded">{groups}</div>;
  }

  return (
    <section className="tech-wall" aria-labelledby="tech-wall-title">
      {heading && (
        <div className="skills-coverage-head">
          <h2 id="tech-wall-title">{heading}</h2>
          {hint && <span className="skills-coverage-hint needs-js">{hint}</span>}
        </div>
      )}
      {groups}
    </section>
  );
}
