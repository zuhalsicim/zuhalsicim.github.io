// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { INTERESTS, INTRO, PERSON, ROLE, cvFor } from "../../src/data/profile.ts";
import { localPath } from "../../src/routes.ts";
import { expect, test } from "./api.ts";

for (const lang of ["en", "de", "tr"] as const) {
  test("CV, direct email and hiring guide fit a narrow screen in " + lang, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const fits = async () => {
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        320,
      );
    };
    const cv = localPath(lang, "/cv/");
    const teams = localPath(lang, "/for-teams/");
    await page.goto(localPath(lang, "/"));
    await fits();
    const intro = page.locator(".profile-intro");
    await expect(intro.locator(".role")).toHaveText(ROLE[lang]);
    await expect(intro.locator(".lede#about")).toHaveText(INTRO[lang]);
    await expect(page.getByText(INTRO[lang], { exact: true })).toHaveCount(1);
    await expect(intro.locator(".role-fit p")).toHaveText(INTERESTS[lang]);
    await expect(intro.locator(".role-fit a")).toHaveAttribute("href", teams);
    for (const language of await page.locator(".tools a").all()) {
      const code = await language.getAttribute("hreflang");
      expect(code).toBeTruthy();
      await expect(language).toHaveAccessibleName(
        new RegExp("^" + (code ?? "").toUpperCase() + " "),
      );
    }
    const actions = page.locator(".intro-actions");
    await expect(actions.locator("a[href^='mailto:']")).toHaveAttribute(
      "href",
      "mailto:" + PERSON.email,
    );
    await expect(actions.locator("a[href^='mailto:']")).toBeInViewport({ ratio: 1 });
    await expect(actions.locator('a[href="' + cvFor(lang) + '"]')).toBeInViewport({ ratio: 1 });
    await actions.locator('a[href="' + cv + '"]').click();
    await expect(page.locator("article h1")).toHaveText(PERSON.name);
    await fits();
    await expect(page.locator("article a[download][href$='.pdf']")).toHaveAttribute(
      "href",
      cvFor(lang),
    );
    await expect(page.locator("article a[download][href$='.txt']")).toHaveAttribute(
      "href",
      cv + "resume.txt",
    );
    await page.locator('article a[href="' + teams + '"]').click();
    await fits();
    await expect(page.locator("article a[href^='mailto:']").first()).toHaveText(PERSON.email);
    await expect(page.locator('article a[href$=".pdf"]')).toHaveCount(2);
  });
}

test("a printed profile, hiring guide or CV keeps its contact on one A4 page", async ({
  page,
  browserName,
  isMobile,
}) => {
  test.skip(browserName !== "chromium" || isMobile, "PDF export requires desktop Chromium");
  for (const lang of ["en", "de", "tr"] as const) {
    for (const path of ["/", "/cv/", "/for-teams/"]) {
      const url = localPath(lang, path);
      await page.goto(url);
      await page.emulateMedia({ media: "print" });
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("main a[href^='mailto:']:visible").first()).toHaveText(
        PERSON.email,
      );
      const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true });
      const pages = pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? [];
      expect(pages, url).toHaveLength(1);
    }
  }
});

test("a reader can load the same-origin profile and text résumé from the page", async ({
  page,
}) => {
  await page.goto("/cv/");
  await expect(page.locator('link[rel="describedby"]')).toHaveAttribute("href", /\/llms\.txt$/);
  for (const path of ["/llms.txt", "/cv/resume.txt"]) {
    const profile = await page.evaluate(async (url) => {
      const result = await fetch(url);
      return result.ok ? result.text() : "";
    }, path);
    expect(profile).toContain(PERSON.name);
    expect(profile).toContain(PERSON.email);
  }
});

test("charts, code samples and interactive proofs reflow on a narrow phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of [
    "/notes/ghg-precision-audit/",
    "/de/notes/silent-numerical-bugs/",
    "/tr/projects/tenant-guard/",
    "/sql-null/",
    "/blog/arrow-signed-zero-topk/",
    "/blog/qiskit-inverse-cancellation-3q/",
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(320);
  }
});
