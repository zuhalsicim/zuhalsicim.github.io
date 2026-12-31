// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

export const SITE_URL = "https://zuhalsicimkaradavut.com";

/** Public launch-listing badge on the English homepage; no third-party scripts. */
export const PEERPUSH_ATLAS = {
  href: "https://peerpush.com/p/blackwell-sm120-precision-atlas-btsp",
  badgeUrl: "https://peerpush.com/p/blackwell-sm120-precision-atlas-btsp/badge.png",
} as const;

/** Public LaunchZone listing and exact static badge image. */
export const LAUNCHZONE_ATLAS = {
  href: "https://launchzone.co/tools/blackwell-sciml-atlas",
  badgeUrl: "https://launchzone.co/badges/classic-dark.svg",
} as const;

/** Proves the site to Google Search Console; removing it ends the verification. */
export const GOOGLE_SITE_VERIFICATION = "GSzl7kOXkrBUzqJcpH-JeodJ7YrAIsmxn5AVuvnE_yg";

/** Proves domain ownership to the Algolia DocSearch crawler (6FWJ9FV3GK). */
export const ALGOLIA_SITE_VERIFICATION = "17BD197218A77ED8";

interface ResultsApi {
  /** The only origin besides the site's own that the page may contact; the CSP allows it alone. */
  readonly origin: string;
  readonly summaryUrl: string;
  /** Off, the live table is not rendered and the CSP allows no connections at all. */
  readonly enabled: boolean;
  /** After this the check stops waiting and the committed numbers stay. */
  readonly timeoutMs: number;
}

const RESULTS_API_ORIGIN = "https://zuhalsicim-results-api.hf.space";

export const RESULTS_API: ResultsApi = {
  origin: RESULTS_API_ORIGIN,
  summaryUrl: `${RESULTS_API_ORIGIN}/v1/sql-under-compression/summary`,
  enabled: true,
  timeoutMs: 8000,
};

/** Count-up length for a figure entering the viewport. Long enough to see, short enough not to wait for. */
export const COUNT_UP_MS = 900;

/** Cookieless Cloudflare Web Analytics beacon (JS snippet only, no DNS proxy). */
export const CLOUDFLARE_WEB_ANALYTICS = {
  scriptOrigin: "https://static.cloudflareinsights.com",
  connectOrigin: "https://cloudflareinsights.com",
} as const;

/** Cookieless, EU-hosted Simple Analytics script and event queue (zero cookies). */
export const SIMPLE_ANALYTICS = {
  scriptOrigin: "https://scripts.simpleanalyticscdn.com",
  queueOrigin: "https://queue.simpleanalyticscdn.com",
} as const;

/** Algolia DocSearch public search-only configuration (index verified on zuhalsicimkaradavut.com). */
export const ALGOLIA_DOCSEARCH = {
  appId: "6FWJ9FV3GK",
  searchApiKey: "767576361307a8a09ad92099afd888d5",
  indexName: "zuhalsicimkaradavut-docs",
  connectOrigin: "https://6fwj9fv3gk-dsn.algolia.net",
} as const;
