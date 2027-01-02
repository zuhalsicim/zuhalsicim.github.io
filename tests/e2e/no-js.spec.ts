// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { expect, test } from "@playwright/test";

test("without JavaScript the whole page is readable and nothing is hidden", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();
  const cards = page.locator(".card");
  await expect(cards).toHaveCount(20);
  await cards.last().scrollIntoViewIfNeeded();
  await expect(cards.last()).toBeVisible();
  await expect(page.locator(".hero-poster")).toBeVisible();
  await expect(page.locator(".automaton-poster")).toBeVisible();
  await expect(page.locator(".automaton canvas")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Jump to/ })).toBeHidden();
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeHidden();
  await expect(page.locator(".segmented")).toBeHidden();
});

test("the tool list and its direct links work without JavaScript", async ({ page }) => {
  await page.goto("/");
  const tools = page.locator("#skills .by-tool");
  await tools.locator("summary").focus();
  await page.keyboard.press("Enter");
  const scipy = tools.getByRole("link", { name: "SciPy", exact: true });
  await expect(scipy).toBeVisible();
  await expect(scipy).toHaveAttribute("href", "/skills/#q=scipy");
  await scipy.click();
  await expect(page.locator("#skills-atlas")).toBeVisible();
});

test("without JavaScript the figures show their proven values", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "3.2 points" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "0 of 252" }).first()).toBeAttached();
});

test("without JavaScript the live table shows its numbers and claims no check", async ({
  page,
}) => {
  await page.goto("/projects/sql-under-compression/");
  await expect(page.locator(".live").getByRole("link", { name: "614 / 1,034" })).toBeAttached();
  await expect(page.locator(".live-status")).toBeHidden();
});

test("without JavaScript a project page is complete", async ({ page }) => {
  await page.goto("/projects/differentiable-optics/");
  await expect(page.getByRole("heading", { name: "Reproduce it" })).toBeVisible();
  await expect(page.locator("pre.commands")).toContainText("python -m scripts.run_design");
});

test("a visitor can read the complete PR record and reach my email and CV without JS", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#open-source");
  const extra = section.locator("details.pr-archive").first();
  const link = extra.locator("tbody a").first();
  await expect(link).toBeHidden();
  await extra.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(link).toBeVisible();
  await expect(page.locator(".intro-actions button")).toBeHidden();
  await page.locator('.intro-actions a[href="/cv/"]').click();
  await expect(page.locator("article h1")).toHaveText("Zuhal Karadavut");
  await expect(page.locator("article a[href^='mailto:']")).toBeVisible();
  await expect(page.locator("article a[download][href$='.txt']")).toHaveAttribute(
    "href",
    "/cv/resume.txt",
  );
  await page.locator('article a[href="/for-teams/"]').click();
  await expect(page.locator("article a[href^='mailto:']").first()).toBeVisible();
});
