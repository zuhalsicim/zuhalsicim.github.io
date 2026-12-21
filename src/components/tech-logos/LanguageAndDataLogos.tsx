// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { ReactNode } from "react";

export function renderLanguageOrDataLogo(id: string): ReactNode {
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
    case "mcp":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="5" cy="10" r="2.1" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="15" cy="5.5" r="2.1" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="15" cy="14.5" r="2.1" stroke="#0F766E" strokeWidth="1.5" />
          <path d="M7 9.2l6-2.9M7 10.8l6 2.9" stroke="#0F766E" strokeWidth="1.4" />
        </svg>
      );
    default:
      return null;
  }
}
