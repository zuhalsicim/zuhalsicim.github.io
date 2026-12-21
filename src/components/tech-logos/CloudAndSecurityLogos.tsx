// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { ReactNode } from "react";

export function renderCloudOrSecurityLogo(id: string): ReactNode {
  switch (id) {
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
    case "ast":
      return (
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="10" cy="4.5" r="2" stroke="#7C3AED" strokeWidth="1.5" />
          <circle cx="5.2" cy="14.5" r="2" stroke="#7C3AED" strokeWidth="1.5" />
          <circle cx="14.8" cy="14.5" r="2" stroke="#7C3AED" strokeWidth="1.5" />
          <path d="M9.1 6.3L6.1 12.7M10.9 6.3l3 6.4" stroke="#7C3AED" strokeWidth="1.4" />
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
      return null;
  }
}
