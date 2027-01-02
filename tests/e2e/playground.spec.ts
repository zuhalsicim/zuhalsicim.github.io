// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { expect, test } from "./api.ts";

test("experience precedes the wave PDE and playground, which unlocks badges across tabs", async ({
  page,
}) => {
  await page.goto("/");

  // Hiring readers reach experience first. The live wave and playground stay together.
  const positions = await page.evaluate(() => {
    const hero = document.querySelector(".hero")?.getBoundingClientRect().top ?? 0;
    const playground = document.getElementById("playground")?.getBoundingClientRect().top ?? 0;
    const background = document.getElementById("background")?.getBoundingClientRect().top ?? 0;
    return { hero, playground, background };
  });
  expect(positions.playground).toBeGreaterThan(positions.hero);
  expect(positions.background).toBeGreaterThan(0);
  expect(positions.hero).toBeGreaterThan(positions.background);

  // The selected work links still lead to both the research and the live experiments.
  const playground = page.locator("#playground");
  const links = page.locator("#highlights .proof-strip");
  await expect(links.getByRole("link", { name: "Wind tunnel" })).toHaveAttribute(
    "href",
    /\/tunnel-taught\/$/,
  );
  await links.locator('a[href="#playground"]').click();
  await expect(playground).toBeInViewport();
  await expect(playground.locator(".wind-canvas")).toBeVisible();

  // Apply Teardrop preset and confirm controls update.
  await playground.getByRole("button", { name: "Teardrop Fairing" }).click();
  await expect(playground.getByRole("button", { name: "Teardrop Fairing" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  // Switch to Float32 Freeze and confirm Precision Detective unlocks.
  await playground.getByRole("tab", { name: "Float32" }).click();
  await expect(playground.getByRole("button", { name: "288 K (Earth, Freezes)" })).toBeVisible();
  await expect(playground.locator(".badge-tray-count")).toContainText("1 / 7");

  // Switch to Spot the Bug and catch PhiFlow #219.
  await playground.getByRole("tab", { name: "Find the bug" }).click();
  await playground
    .getByRole("button", { name: /v4 = make_incompressible\(v \+ dt \* rhs2\)/ })
    .click();
  await expect(playground.locator(".badge-tray-count")).toContainText("2 / 7");

  // Switch to Optical Aliasing and cross 40.4 mm.
  await playground.getByRole("tab", { name: "Optics" }).click();
  await playground.getByRole("button", { name: "70 mm (Aliased)" }).click();
  await expect(playground.locator(".badge-tray-count")).toContainText("3 / 7");

  // Badges survive reload.
  await page.reload();
  await expect(page.locator("#playground .badge-tray-count")).toContainText("3 / 7");
});

test("playground localizes cleanly in German and Turkish", async ({ page }) => {
  await page.goto("/de/");
  await expect(page.getByRole("heading", { name: "Experimente" })).toBeVisible();
  await page.goto("/tr/");
  await expect(page.getByRole("heading", { name: "Deneyler" })).toBeVisible();
});
