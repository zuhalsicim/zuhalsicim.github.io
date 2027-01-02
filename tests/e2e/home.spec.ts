// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { expect, test } from "./api.ts";

test("direct links and keyboard focus reach the catalogue before scrolling", async ({ page }) => {
  await page.goto("/tr/#skills");
  await expect(page.locator("#skills-home-title")).toBeInViewport();

  await page.goto("/");
  const panel = page.locator(".playground-panel");
  const initialHeight = await panel.evaluate((element) => element.clientHeight);
  const firstExample = page.locator(".skill-area[open] h3 a").first();
  await firstExample.focus();
  await expect(firstExample).toBeFocused();
  await expect(firstExample).toBeInViewport();
  await page.keyboard.press("Tab");
  // Loading the wind tunnel above the focused link must not push it out of view.
  await expect(panel.locator(".wind-canvas")).toBeVisible();
  expect(await panel.evaluate((element) => element.clientHeight)).toBe(initialHeight);
  await expect(page.locator("#skills :focus")).toBeInViewport();
});

test("the demos link, topic filters and inline previews work together", async ({ page }) => {
  await page.goto("/#demos");
  const demos = page.locator("[data-with-demos]");
  const entries = page.locator(".project-entry:visible");
  await expect(demos).toBeChecked();
  await expect(entries).toHaveCount(await page.locator('.project-entry[data-demo="true"]').count());
  await page.locator('[data-filter="ml"]').click();
  await expect(page.locator('.project-entry:not([data-topic~="ml"]):visible')).toHaveCount(0);
  const cooling = page.locator('[data-preview="cooling-surrogate"]');
  await cooling.click();
  const results = page.locator("#trial-cooling-surrogate");
  await expect(results).toContainText("749");
  await results.getByRole("button", { name: "Float32" }).click();
  await expect(results).toContainText("One test case");
  await page.locator('[data-preview="tunnel-taught"]').click();
  await expect(results).toBeHidden();
  await expect(page.locator("#trial-tunnel-taught canvas").first()).toBeVisible();
  await demos.uncheck();
  await expect(page.locator(".trial:visible")).toHaveCount(0);
  await page.locator('[data-filter="all"]').click();
  await expect(entries).toHaveCount(6);
  await page.locator("[data-show-all-projects]").click();
  await expect(entries).toHaveCount(20);
});

test("only live cells change the rule board and changing rule clears the edit", async ({
  page,
}) => {
  await page.goto("/#rule-30");
  const board = page.locator(".rule-board");
  const canvas = board.locator("canvas");
  const reset = page.locator("[data-reset]");
  await expect(board).toBeVisible();
  const box = await canvas.boundingBox();
  if (!box) throw new Error("Missing rule board");
  const x = box.width / 102;
  await canvas.click({ position: { x, y: box.height / 34 } });
  await expect(reset).toBeHidden();
  await canvas.click({ position: { x, y: box.height / 2 } });
  await expect(reset).toBeVisible();
  await page.locator('[data-rule-choice="90"]').click();
  await expect(reset).toBeHidden();
  await page.locator("[data-question]").click();
  await expect(page.locator('[data-rule-table="90"]')).toBeVisible();
  await expect(page.locator('[data-rule-table="30"]')).toBeHidden();
  await board.press("ArrowRight");
  await board.press("Enter");
  await expect(reset).toBeVisible();
  await reset.click();
  await expect(board).toBeFocused();
});

test("the archive can page through pull requests on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto("/de/#open-source");
  const archive = page.locator(".pr-archive").first();
  await archive.locator("summary").click();
  const rows = archive.locator("tbody tr:visible");
  const controls = archive.locator(".page-controls button");
  await expect(controls.first()).toBeDisabled();
  await expect(rows).toHaveCount(7);
  const firstLink = rows.first().locator("a");
  const first = await firstLink.innerText();
  await controls.last().click();
  await expect(firstLink).not.toHaveText(first);
  await controls.first().click();
  await expect(firstLink).toHaveText(first);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
