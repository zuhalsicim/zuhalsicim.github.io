// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { ReactNode } from "react";

export function renderScimlOrBioLogo(id: string): ReactNode {
  switch (id) {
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
    default:
      return null;
  }
}
