// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import atlasHtml from "../../public/blackwell-atlas/index.html?raw";
import { PEERPUSH_ATLAS } from "../config.ts";
import { contentSecurityPolicy } from "../security.ts";
import { Home } from "./Home.tsx";
import { ProjectPage } from "./ProjectPage.tsx";

const SERVERDEX = "https://serverdex.io/server/io-github-zuhalsicim-sim-tools-mcp";

describe("approved project directory links", () => {
  it.each(["en", "de", "tr"] as const)(
    "cooling-surrogate has a normal related-resource link in %s",
    (lang) => {
      const page = renderToStaticMarkup(<ProjectPage slug="cooling-surrogate" lang={lang} />);
      expect(page).toContain(`<a href="${SERVERDEX}">`);
      expect(page).not.toContain(`<a href="${SERVERDEX}" rel="nofollow"`);
      const proof = /<ul class="sources">(.*?)<\/ul>/s.exec(page)?.[1];
      expect(proof).not.toContain(SERVERDEX);
    },
  );

  it("does not add the cooling-surrogate reference to other pages", () => {
    expect(renderToStaticMarkup(<ProjectPage slug="tunnel-taught" />)).not.toContain(SERVERDEX);
    expect(renderToStaticMarkup(<Home lang="en" />)).not.toContain(SERVERDEX);
  });

  it("renders the official PeerPush badge on the English homepage and not other React pages", () => {
    const home = renderToStaticMarkup(<Home lang="en" />);
    expect(home).toContain(`href="${PEERPUSH_ATLAS.href}" target="_blank" rel="noopener"`);
    expect(home).toContain(`src="${PEERPUSH_ATLAS.badgeUrl}"`);
    expect(home).toContain('alt="Blackwell sm_120 Precision Atlas on PeerPush"');
    expect(home).toContain('width="230" height="65" loading="lazy" referrerPolicy="no-referrer"');
    expect(renderToStaticMarkup(<Home lang="de" />)).not.toContain(PEERPUSH_ATLAS.badgeUrl);
    expect(renderToStaticMarkup(<Home lang="tr" />)).not.toContain(PEERPUSH_ATLAS.badgeUrl);
    expect(renderToStaticMarkup(<ProjectPage slug="cooling-surrogate" />)).not.toContain(
      PEERPUSH_ATLAS.badgeUrl,
    );
  });

  it("includes the official badge in static HTML for the exact Atlas product landing", () => {
    const page = new DOMParser().parseFromString(atlasHtml, "text/html");
    const link = page.querySelector(`a[href="${PEERPUSH_ATLAS.href}"]`);
    expect(link?.getAttribute("rel")).toBe("noopener");
    const badge = link?.querySelector(`img[src="${PEERPUSH_ATLAS.badgeUrl}"]`);
    expect(badge?.getAttribute("alt")).toBe("Blackwell sm_120 Precision Atlas on PeerPush");
    expect(badge?.getAttribute("width")).toBe("230");
    expect(badge?.getAttribute("height")).toBe("65");
    expect(badge?.getAttribute("referrerpolicy")).toBe("no-referrer");
    const csp = page
      .querySelector('meta[http-equiv="Content-Security-Policy"]')
      ?.getAttribute("content");
    expect(csp?.split(";").find((directive) => directive.trim().startsWith("img-src"))).toBe(
      ` img-src 'self' https://queue.simpleanalyticscdn.com ${PEERPUSH_ATLAS.badgeUrl}`,
    );
    expect(csp?.split(";").filter((directive) => directive.includes("peerpush.com"))).toHaveLength(
      1,
    );
    expect(csp).not.toContain("launchzone.co");
  });

  it("offers the actual study instead of the removed directory listing", () => {
    const study =
      "https://github.com/zuhalsicim/invaria/blob/main/benchmarks/BLACKWELL_GPU_VERIFICATION_STUDY.md";
    for (const html of [renderToStaticMarkup(<Home lang="en" />), atlasHtml]) {
      const doc = new DOMParser().parseFromString(html, "text/html");
      expect(doc.querySelector('a[href*="launchzone.co"],img[src*="launchzone.co"]')).toBeNull();
      expect(doc.querySelector('a[href="' + study + '"]')).not.toBeNull();
    }
  });

  it("allows only the specific badge image path without changing other CSP directives", () => {
    const base = contentSecurityPolicy("sha256-test");
    const homepage = contentSecurityPolicy("sha256-test", true);
    expect(base).not.toContain("peerpush.com");
    expect(base).not.toContain("launchzone.co");
    expect(homepage).toContain(` ${PEERPUSH_ATLAS.badgeUrl};`);
    expect(homepage.replace(` ${PEERPUSH_ATLAS.badgeUrl}`, "")).toEqual(base);
  });
});
