// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { StrictMode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "./App.tsx";
import { UPDATED } from "./components/Layout.tsx";
import { SITE_URL } from "./config.ts";
import { Head } from "./head.tsx";
import { ROUTES, alternatesFor, langOf, pathOf } from "./routes.ts";
import { REFERRER_POLICY, contentSecurityPolicy } from "./security.ts";

export { cvText } from "./data/cv.ts";
export { llmsTxt } from "./llms.ts";

export interface Page {
  readonly path: string;
  readonly lang: string;
  readonly head: string;
  readonly body: string;
}

/** Every route as HTML: the body is hydrated in the browser, the head stays static. */
export function renderPages(profileModified?: string): Page[] {
  return ROUTES.map((route) => ({
    path: pathOf(route),
    lang: langOf(route),
    head: renderToStaticMarkup(<Head route={route} profileModified={profileModified} />),
    body: renderToString(
      <StrictMode>
        <App route={route} />
      </StrictMode>,
    ),
  }));
}

/** `inlineScriptHash` is the CSP source for src/theme-boot.js, for example "sha256-…". */
export function securityTags(inlineScriptHash: string, launchBadges = false): string {
  return renderToStaticMarkup(
    <>
      <meta
        httpEquiv="Content-Security-Policy"
        content={contentSecurityPolicy(inlineScriptHash, launchBadges)}
      />
      <meta name="referrer" content={REFERRER_POLICY} />
    </>,
  );
}

export function sitemap(lastmodFor?: (path: string) => string | undefined): string {
  function entry(path: string, links = "") {
    const modified = lastmodFor ? lastmodFor(path) : UPDATED;
    const date = modified ? `<lastmod>${modified}</lastmod>` : "";
    return `<url><loc>${SITE_URL}${path}</loc>${date}${links}</url>`;
  }
  const urls = ROUTES.filter((route) => route.page !== "notFound" && route.page !== "alias").map(
    (route) => {
      const links = alternatesFor(route)
        .map(
          ({ code, path }) =>
            `<xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}${path}"/>`,
        )
        .join("");
      return entry(pathOf(route), links);
    },
  );
  const staticExplorables = [
    "/for-games/",
    "/bugs-log/",
    "/vericore/",
    "/sql-rewrite-scorecard/",
    "/physdeck/",
    "/invaria/",
    "/when-tests-pass/",
    "/tunnel-taught/",
    "/dynamics-release-gate/",
    "/float32/",
    "/blackwell-atlas/",
    "/sql-null/",
    "/five-judge-bugs/",
    "/blog/aerotransformer-precision-audit/",
    "/blog/esm2-precision-audit/",
    "/blog/arrow-signed-zero-topk/",
    "/blog/qiskit-inverse-cancellation-3q/",
  ].map((path) => entry(path));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    ...staticExplorables,
    "</urlset>",
    "",
  ].join("\n");
}
