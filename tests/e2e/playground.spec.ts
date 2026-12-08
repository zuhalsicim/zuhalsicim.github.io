// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { expect, test } from "./api.ts";

test("playground sits right after the wave PDE and before experience, and unlocks badges across tabs", async ({
  page,
}) => {
  await page.goto("/");

  // Verify ordering: .hero < #playground < #background
  const positions = await page.evaluate(() => {
    const hero = document.querySelector(".hero")?.getBoundingClientRect().top ?? 0;
    const playground = document.getElementById("playground")?.getBoundingClientRect().top ?? 0;
    const background = document.getElementById("background")?.getBoundingClientRect().top ?? 0;
    return { hero, playground, background };
  });
  expect(positions.playground).toBeGreaterThan(positions.hero);
  expect(positions.background).toBeGreaterThan(positions.playground);

  // Scroll into view so Wind Tunnel lazy-loads and starts.
  const playground = page.locator("#playground");
  await playground.scrollIntoViewIfNeeded();
  await expect(playground.locator(".wind-canvas")).toBeVisible();

  // Apply Teardrop preset and confirm controls update.
  await playground.getByRole("button", { name: "Teardrop Fairing" }).click();
  await expect(playground.getByRole("button", { name: "Teardrop Fairing" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  // Switch to Float32 Freeze and confirm Precision Detective unlocks.
  await playground.getByRole("tab", { name: "Float32 Freeze" }).click();
  await expect(playground.getByRole("button", { name: "288 K (Earth, Freezes)" })).toBeVisible();
  await expect(playground.locator(".badge-tray-count")).toContainText("1 / 6");

  // Switch to Spot the Bug and catch PhiFlow #219.
  await playground.getByRole("tab", { name: "Spot the Bug" }).click();
  await playground
    .getByRole("button", { name: /v4 = make_incompressible\(v \+ dt \* rhs2\)/ })
    .click();
  await expect(playground.locator(".badge-tray-count")).toContainText("2 / 6");

  // Switch to Optical Aliasing and cross 40.4 mm.
  await playground.getByRole("tab", { name: "Optical Aliasing" }).click();
  await playground.getByRole("button", { name: "70 mm (Aliased)" }).click();
  await expect(playground.locator(".badge-tray-count")).toContainText("3 / 6");

  // Badges survive reload.
  await page.reload();
  await expect(page.locator("#playground .badge-tray-count")).toContainText("3 / 6");
});

test("playground localizes cleanly in German and Turkish", async ({ page }) => {
  await page.goto("/de/");
  await expect(page.getByRole("heading", { name: "Interaktives Labor" })).toBeVisible();
  await page.goto("/tr/");
  await expect(page.getByRole("heading", { name: "Etkileşimli laboratuvar" })).toBeVisible();
});
