// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { SkillIconId } from "../data/skills.ts";

/**
 * Crisp inline 24x24 SVG logos for each skill cluster. Zero external CDN dependencies,
 * zero inline style attributes (CSP-safe), and balanced contrast in light and dark themes.
 */
export function SkillIcon({ id }: { readonly id: SkillIconId }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M12 2c-3.2 0-3 1.4-3 1.4V6h6v1H7.5S4 6.7 4 10.5s2.5 3.6 2.5 3.6H8v-2.2s-.1-2.4 2.4-2.4h4.2s2.4 0 2.4-2.3V4.3S17.4 2 12 2Zm-1.5 1.8a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
            fill="#3776AB"
          />
          <path
            d="M12 22c3.2 0 3-1.4 3-1.4V18H9v-1h7.5s3.5.3 3.5-3.5-2.5-3.6-2.5-3.6H16v2.2s.1 2.4-2.4 2.4H9.4S7 14.5 7 16.8v2.9S6.6 22 12 22Zm1.5-1.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
            fill="#E0A800"
          />
        </svg>
      );
    case "scipy":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#0C55A5" strokeWidth="1.8" />
          <path
            d="M5.5 15.5c2.2-5.5 4.8-7.5 6.5-4.5s4.3 1 6.5-3.5"
            stroke="#0C55A5"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="18.5" cy="7.5" r="1.5" fill="#0C55A5" />
        </svg>
      );
    case "jax":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <polygon points="4,17 9,7 14,17" fill="#5E97F6" />
          <polygon points="10,17 15,7 20,17" fill="#9C27B0" opacity="0.85" />
          <polygon points="7,12 12,4 17,12" fill="#26A69A" opacity="0.88" />
        </svg>
      );
    case "warp":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="#5D9A00" strokeWidth="1.8" />
          <path
            d="M6.5 15.5C8.5 9 11 9 12 12s3.5 3 5.5-3.5"
            stroke="#5D9A00"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="7" cy="8.5" r="1.2" fill="#5D9A00" />
          <circle cx="17" cy="15.5" r="1.2" fill="#5D9A00" />
        </svg>
      );
    case "float":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="2.5" y="6" width="19" height="12" rx="2.5" stroke="#C26D0A" strokeWidth="1.7" />
          <path d="M6.5 6v12M12.5 6v12" stroke="#C26D0A" strokeWidth="1.3" />
          <text
            x="4.5"
            y="14.5"
            textAnchor="middle"
            fontSize="7"
            fontFamily="monospace"
            fill="#C26D0A"
          >
            S
          </text>
          <text
            x="9.5"
            y="14.5"
            textAnchor="middle"
            fontSize="7"
            fontFamily="monospace"
            fill="#C26D0A"
          >
            E
          </text>
          <text
            x="17"
            y="14.5"
            textAnchor="middle"
            fontSize="7"
            fontFamily="monospace"
            fill="#C26D0A"
          >
            M
          </text>
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M13 2L4.5 13H12l-1 9 8.5-11H12l1-9Z"
            fill="#C43D2B"
            fillOpacity="0.16"
            stroke="#C43D2B"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "optics":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M12 3c2.8 3.5 2.8 14.5 0 18-2.8-3.5-2.8-14.5 0-18Z"
            stroke="#0284C7"
            strokeWidth="1.7"
            fill="#0284C7"
            fillOpacity="0.14"
          />
          <path
            d="M2.5 8h7.5M2.5 12h19M2.5 16h7.5M14 8l7.5 4-7.5 4"
            stroke="#0284C7"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "surrogate":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path d="M4 17c3-9 7-11 16-10" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M4 17c3-6 7-8 16-7"
            stroke="#0D9488"
            strokeWidth="1.8"
            strokeDasharray="3 2"
            strokeLinecap="round"
          />
          <circle cx="17" cy="14" r="4" stroke="#0D9488" strokeWidth="1.5" />
          <path
            d="M15.4 14l1.1 1.1 2.2-2.2"
            stroke="#0D9488"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "bio":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9"
            stroke="#059669"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M8.5 6.5h7M9 12h6M8.5 17.5h7" stroke="#059669" strokeWidth="1.3" />
        </svg>
      );
    case "clinical":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="2.5"
            stroke="#0891B2"
            strokeWidth="1.7"
          />
          <path
            d="M6.5 12.5h2.5l1.6-3.5 2.4 6.5 1.8-3h2.7"
            stroke="#0891B2"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "lean":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
            fill="#4F46E5"
            fillOpacity="0.14"
            stroke="#4F46E5"
            strokeWidth="1.7"
          />
          <text
            x="12"
            y="16.2"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fontFamily="serif"
            fill="#4F46E5"
          >
            ∀
          </text>
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <ellipse
            cx="12"
            cy="6.5"
            rx="7.5"
            ry="3"
            stroke="#336791"
            strokeWidth="1.7"
            fill="#336791"
            fillOpacity="0.14"
          />
          <path
            d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11"
            stroke="#336791"
            strokeWidth="1.7"
          />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#336791" strokeWidth="1.5" />
        </svg>
      );
    case "security":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5l7.5 3.2v5.8c0 4.8-3.2 8.7-7.5 10-4.3-1.3-7.5-5.2-7.5-10V5.7L12 2.5Z"
            stroke="#B91C1C"
            strokeWidth="1.7"
            fill="#B91C1C"
            fillOpacity="0.12"
          />
          <path
            d="M9.2 12l2 2 3.8-4"
            stroke="#B91C1C"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="9.5"
            fill="#009688"
            fillOpacity="0.14"
            stroke="#009688"
            strokeWidth="1.7"
          />
          <path d="M12.8 5.5L7.5 13h4.2l-.7 5.5 5.5-7.5h-4.2l.5-5.5Z" fill="#009688" />
        </svg>
      );
    case "rust":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="6.5" stroke="#CE422B" strokeWidth="2" />
          <path
            d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"
            stroke="#CE422B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#CE422B"
          >
            R
          </text>
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <polygon
            points="12,2.5 20.2,7.2 20.2,16.8 12,21.5 3.8,16.8 3.8,7.2"
            fill="#00599C"
            fillOpacity="0.14"
            stroke="#00599C"
            strokeWidth="1.7"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fontFamily="monospace"
            fill="#00599C"
          >
            C++
          </text>
        </svg>
      );
    case "ts":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
          <text
            x="12.5"
            y="17"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      );
    case "k8s":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <polygon
            points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
            stroke="#326CE5"
            strokeWidth="1.7"
            fill="#326CE5"
            fillOpacity="0.12"
          />
          <circle cx="12" cy="12" r="3" stroke="#326CE5" strokeWidth="1.6" />
          <path
            d="M12 5v4M12 15v4M6 8.5l3.5 2M14.5 13.5l3.5 2M18 8.5l-3.5 2M9.5 13.5L6 15.5"
            stroke="#326CE5"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M6.5 14.5h11a3.5 3.5 0 0 0 .6-6.95A5.5 5.5 0 0 0 7.4 6.5 4 4 0 0 0 6.5 14.5Z"
            stroke="#D97706"
            strokeWidth="1.7"
            fill="#D97706"
            fillOpacity="0.14"
          />
          <path
            d="M6 18.2c3.5 2 8.5 2 12 0"
            stroke="#D97706"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "stats":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path d="M3 18h18" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M4 17c3 0 4.5-11 8-11s5 11 8 11"
            stroke="#7C3AED"
            strokeWidth="2"
            fill="#7C3AED"
            fillOpacity="0.14"
          />
          <path d="M12 5v13" stroke="#7C3AED" strokeWidth="1.3" strokeDasharray="2.5 2" />
        </svg>
      );
    case "mcp":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" stroke="#0F766E" strokeWidth="1.7" />
          <circle cx="18" cy="6.5" r="2.5" stroke="#0F766E" strokeWidth="1.7" />
          <circle cx="18" cy="17.5" r="2.5" stroke="#0F766E" strokeWidth="1.7" />
          <path d="M8.3 11l7.4-3.5M8.3 13l7.4 3.5" stroke="#0F766E" strokeWidth="1.6" />
        </svg>
      );
    case "quantum":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#6929C4" strokeWidth="1.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="3.2"
            stroke="#6929C4"
            strokeWidth="1.3"
            strokeDasharray="2.5 2"
          />
          <path d="M12 12l4.5-5.5" stroke="#6929C4" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="16.5" cy="6.5" r="1.4" fill="#6929C4" />
        </svg>
      );
    case "ee":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M2.5 12h3.5l1.5-4 2.5 8 2.5-8 2.5 8 1.5-4h5"
            stroke="#B45309"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cs":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.2" stroke="#2563EB" strokeWidth="1.7" />
          <circle cx="6" cy="17.5" r="2.2" stroke="#2563EB" strokeWidth="1.7" />
          <circle cx="18" cy="17.5" r="2.2" stroke="#2563EB" strokeWidth="1.7" />
          <path
            d="M10.9 7.5L7.1 15.5M13.1 7.5l3.8 8M8.2 17.5h7.6"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "network":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="7" height="5.5" rx="1.2" stroke="#0369A1" strokeWidth="1.6" />
          <rect
            x="14"
            y="14.5"
            width="7"
            height="5.5"
            rx="1.2"
            stroke="#0369A1"
            strokeWidth="1.6"
          />
          <path
            d="M10 7h6.5v5.5M14 17H7.5v-5.5"
            stroke="#0369A1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="4.5"
            width="18"
            height="15"
            rx="2.5"
            stroke="#475569"
            strokeWidth="1.7"
            fill="#475569"
            fillOpacity="0.1"
          />
          <path
            d="M7 10l3 2.5L7 15M12 15h5"
            stroke="#475569"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "temporal":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#6366F1" strokeWidth="1.7" />
          <path d="M12 7.5V12l3.2 2" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M18.5 5.5l2 1.5-1.8 1.8"
            stroke="#6366F1"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M5.5 11h10v5a4.5 4.5 0 0 1-4.5 4.5H10A4.5 4.5 0 0 1 5.5 16v-5Z"
            stroke="#EA580C"
            strokeWidth="1.6"
          />
          <path
            d="M15.5 12h2a2 2 0 0 1 0 4h-2M9 4c1 1.5-1 2.5 0 4M12.5 3.5c1 1.5-1 2.5 0 4"
            stroke="#EA580C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "go":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="4"
            fill="#00ADD8"
            fillOpacity="0.14"
            stroke="#00ADD8"
            strokeWidth="1.7"
          />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="#008BB3"
          >
            Go
          </text>
        </svg>
      );
    case "gpu":
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="6"
            width="18"
            height="12"
            rx="2"
            stroke="#15803D"
            strokeWidth="1.7"
            fill="#15803D"
            fillOpacity="0.12"
          />
          <circle cx="9" cy="12" r="2.6" stroke="#15803D" strokeWidth="1.5" />
          <circle cx="15.5" cy="12" r="2.6" stroke="#15803D" strokeWidth="1.5" />
        </svg>
      );
  }
}
