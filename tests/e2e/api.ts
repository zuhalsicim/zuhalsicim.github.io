// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { readFileSync } from "node:fs";
import { test as base } from "@playwright/test";
import { LAUNCHZONE_ATLAS, PEERPUSH_ATLAS } from "../../src/config.ts";

export { expect } from "@playwright/test";

export const API_URL = "https://zuhalsicim-results-api.hf.space/v1/sql-under-compression/summary";

interface Row {
  readonly precision: string;
  readonly correct: number;
}

/** The API's answer of 29 November 2026, the same file the unit tests read. */
export const ANSWER = JSON.parse(
  readFileSync(new URL("../fixtures/results-api-summary.json", import.meta.url), "utf8"),
) as { readonly precisions: readonly Row[] };

/** A CORS answer as the API sends it, so the browser hands it to the page. */
export function answer(body: unknown) {
  return { json: body, headers: { "access-control-allow-origin": "*" } };
}

/**
 * Every test page gets the recorded answer instead of the network, so no test depends on the
 * Hugging Face Space being awake. A test can route the URL again to answer differently.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(API_URL, (route) => route.fulfill(answer(ANSWER)));
    await page.route("https://cloudflareinsights.com/cdn-cgi/rum*", (route) =>
      route.fulfill({
        status: 204,
        headers: {
          "access-control-allow-origin": route.request().headers().origin ?? "*",
          "access-control-allow-credentials": "true",
        },
      }),
    );
    await page.route("https://scripts.simpleanalyticscdn.com/latest.js*", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/javascript",
        body: "",
      }),
    );
    await page.route("https://queue.simpleanalyticscdn.com/*", (route) =>
      route.fulfill({ status: 204 }),
    );
    // Keep browser tests independent of the public launch badge's uptime.
    await page.route(PEERPUSH_ATLAS.badgeUrl, (route) =>
      route.fulfill({
        status: 200,
        contentType: "image/svg+xml",
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="460" height="130"></svg>',
      }),
    );
    await page.route(LAUNCHZONE_ATLAS.badgeUrl, (route) =>
      route.fulfill({
        status: 200,
        contentType: "image/svg+xml",
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="48"></svg>',
      }),
    );
    await use(page);
  },
});
