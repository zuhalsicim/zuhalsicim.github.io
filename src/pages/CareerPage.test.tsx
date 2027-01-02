// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { OpenSource } from "../components/OpenSource.tsx";
import { SITE_URL } from "../config.ts";
import { cvContent, cvText } from "../data/cv.ts";
import { ADDITIONAL_PRS, PULL_REQUESTS } from "../data/open-source.ts";
import { HOURS, INTERESTS, PERSON, cvFor } from "../data/profile.ts";
import { sitemap } from "../entry-server.tsx";
import { Head } from "../head.tsx";
import { plainText } from "../lib/claim.ts";
import { llmsTxt } from "../llms.ts";
import { ROUTES, localPath, pathOf, resolve } from "../routes.ts";
import { CareerPage } from "./CareerPage.tsx";

function parse(html: string) {
  return new DOMParser().parseFromString(html, "text/html");
}

const langs = ["en", "de", "tr"] as const;

describe("links between the profile, application documents and research", () => {
  it.each(langs)("publishes an ISO date and time for the profile in %s only when known", (lang) => {
    const route = resolve(localPath(lang, "/"));
    const stamp = "2026-12-31T12:15:34+01:00";
    const json = (profileModified?: string) =>
      parse(
        renderToStaticMarkup(<Head route={route} profileModified={profileModified} />),
      ).querySelector('script[type="application/ld+json"]')?.textContent ?? "";
    expect(json(stamp)).toContain('"dateModified":"' + stamp + '"');
    expect(json()).not.toContain("dateModified");
  });
  it("uses readable, distinct titles and descriptions for localized pages", () => {
    const titles = new Set<string>();
    for (const route of ROUTES) {
      if (!("lang" in route)) continue;
      const path = pathOf(route);
      const doc = parse(renderToStaticMarkup(<Head route={route} />));
      expect(doc.title, path).toContain(PERSON.name);
      expect(doc.title, path).not.toContain("…");
      expect(titles.has(doc.title), path).toBe(false);
      titles.add(doc.title);
      const description =
        doc.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? "";
      expect(description.length, path).toBeGreaterThanOrEqual(50);
      expect(description.length, path).toBeLessThanOrEqual(160);
      expect(description, path).not.toMatch(/\{[^}]+\|[^}]+\}/);
    }
  });
  it.each(langs)("makes the CV, hiring guide and profile discoverable in %s", (lang) => {
    const xml = sitemap();
    for (const base of ["/", "/cv/", "/for-teams/"]) {
      const path = localPath(lang, base);
      const url = SITE_URL + path;
      const route = resolve(path);
      expect(pathOf(route)).toBe(path);
      const doc = parse(renderToStaticMarkup(<Head route={route} />));
      expect(doc.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
      expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(url);
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute("content")).toMatch(/^index,/);
      const ld = doc.querySelector('script[type="application/ld+json"]')?.textContent ?? "";
      expect(JSON.parse(ld)).toBeDefined();
      expect(ld).toContain(SITE_URL + "/#person");
      expect(ld).toContain(PERSON.name);
      const rows = xml.split("\n").filter((line) => line.includes("<loc>" + url + "</loc>"));
      expect(rows).toHaveLength(1);
      for (const code of [...langs, "x-default"] as const) {
        const target = SITE_URL + localPath(code === "x-default" ? "en" : code, base);
        expect(doc.querySelector('link[hreflang="' + code + '"]')?.getAttribute("href")).toBe(
          target,
        );
        expect(rows[0]).toContain('hreflang="' + code + '" href="' + target + '"');
      }
      expect(llmsTxt()).toContain("(" + url + ")");
    }
  });
  it.each(langs)(
    "puts every CV entry and source in the same order in HTML and text (%s)",
    (lang) => {
      const cv = cvContent(lang);
      const html = parse(renderToStaticMarkup(<CareerPage lang={lang} page="cv" />));
      const page = html.querySelector("article");
      const text = cvText(lang);
      expect(html.querySelectorAll("h1")).toHaveLength(1);
      expect(page?.querySelector("h1")?.textContent).toBe(PERSON.name);
      expect(text.split("\n").slice(0, 5)).toEqual([
        PERSON.name,
        cv.title,
        cv.location,
        PERSON.email,
        SITE_URL,
      ]);
      expect(text).not.toMatch(/[{}]|work permit|Arbeitserlaubnis|çalışma izni|\+49 |\u2014|!/i);
      const hrefs = Array.from(page?.querySelectorAll("a") ?? [], (a) => a.getAttribute("href"));
      expect(hrefs).toContain(localPath(lang, "/cv/resume.txt"));
      expect(hrefs).toContain(cvFor(lang));
      expect(hrefs).toContain(localPath(lang, "/for-teams/"));
      const body = page?.textContent ?? "";
      let htmlIndex = 0;
      let textIndex = 0;
      for (const section of cv.sections) {
        expect(text).toContain("\n" + section.title + "\n");
        for (const entry of section.entries) {
          const content = plainText(entry.body);
          const i = body.indexOf(content, htmlIndex);
          const j = text.indexOf(content, textIndex);
          expect(i, content).toBeGreaterThanOrEqual(htmlIndex);
          expect(j, content).toBeGreaterThanOrEqual(textIndex);
          htmlIndex = i + content.length;
          textIndex = j + content.length;
          if (entry.href) {
            expect(hrefs).toContain(entry.href);
            expect(text).toContain(content + " | " + entry.href);
          }
        }
      }
    },
  );
  it.each(langs)(
    "includes terms, contact and public examples on the hiring guide in %s",
    (lang) => {
      const html = parse(renderToStaticMarkup(<CareerPage lang={lang} page="teams" />));
      const page = html.querySelector("article");
      expect(page?.textContent).toContain(HOURS[lang]);
      expect(page?.textContent).toContain(INTERESTS[lang]);
      const hrefs = Array.from(page?.querySelectorAll("a") ?? [], (a) => a.getAttribute("href"));
      for (const href of [
        PERSON.cv,
        PERSON.cvDe,
        "mailto:" + PERSON.email,
        localPath(lang, "/cv/"),
        "https://github.com/tum-pbs/PhiFlow/pull/219",
        "https://arxiv.org/abs/2612.35076",
        SITE_URL + "/sql-rewrite-scorecard/",
        SITE_URL + "/tunnel-taught/",
      ]) {
        expect(hrefs).toContain(href);
      }
    },
  );
  it("shows a short list of merged work and keeps every PR accessible once", () => {
    const page = parse(renderToStaticMarkup(<OpenSource lang="en" />));
    const listed = Array.from(page.querySelectorAll("tbody a"), (a) => a.getAttribute("href"));
    expect(new Set(listed).size).toBe(listed.length);
    expect(listed.sort()).toEqual([...PULL_REQUESTS, ...ADDITIONAL_PRS].map((p) => p.url).sort());
    const featured = Array.from(
      page.querySelectorAll(".contribution .link-row a:first-of-type"),
      (a) => a.getAttribute("href"),
    );
    expect(featured).toHaveLength(5);
    expect(featured[0]).toBe("https://github.com/pyro-ppl/numpyro/pull/2511");
    for (const url of featured)
      expect(PULL_REQUESTS.find((p) => p.url === url)?.state).toBe("merged");
  });
});
