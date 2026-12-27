// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { resetBadgesCache } from "../lib/badges.ts";
import { Playground } from "./Playground.tsx";

beforeAll(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }));
  HTMLCanvasElement.prototype.getContext = () => null;
});

beforeEach(() => {
  window.localStorage.clear();
  resetBadgesCache();
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  resetBadgesCache();
});

describe("Playground", () => {
  it("renders all five localized tabs and supports keyboard arrow navigation", async () => {
    const user = userEvent.setup();
    render(<Playground lang="en" />);

    const windTab = screen.getByRole("tab", { name: "Wind Tunnel" });
    const floatTab = screen.getByRole("tab", { name: "Float32 Freeze" });
    const bugTab = screen.getByRole("tab", { name: "Spot the Bug" });
    const opticsTab = screen.getByRole("tab", { name: "Optical Aliasing" });
    const qecTab = screen.getByRole("tab", { name: "QEC Surface Code" });

    expect(windTab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByText("0 / 7 badges unlocked")).toBeTruthy();

    windTab.focus();
    await user.keyboard("{ArrowRight}");
    expect(floatTab.getAttribute("aria-selected")).toBe("true");
    await user.keyboard("{End}");
    expect(qecTab.getAttribute("aria-selected")).toBe("true");
    await user.keyboard("{ArrowLeft}");
    expect(opticsTab.getAttribute("aria-selected")).toBe("true");
    await user.keyboard("{ArrowLeft}");
    expect(bugTab.getAttribute("aria-selected")).toBe("true");
  });

  it("unlocks Bug Hunter when a silent bug is caught and persists the badge", async () => {
    const user = userEvent.setup();
    render(<Playground lang="en" />);

    await user.click(screen.getByRole("tab", { name: "Spot the Bug" }));
    const buggyLine = await screen.findByRole(
      "button",
      { name: /v4 = make_incompressible\(v \+ dt \* rhs2\)/ },
      { timeout: 4000 },
    );
    await user.click(buggyLine);

    await waitFor(() => {
      expect(screen.getByText("1 / 7 badges unlocked")).toBeTruthy();
    });
    expect(window.localStorage.getItem("playground-badges-v1")).toContain("bug-hunter");
  });

  it("unlocks Cliff Finder in Optics tab when crossing 40.4 mm", async () => {
    const user = userEvent.setup();
    render(<Playground lang="en" />);

    await user.click(screen.getByRole("tab", { name: "Optical Aliasing" }));
    const aliasedBtn = await screen.findByRole(
      "button",
      { name: "70 mm (Aliased)" },
      { timeout: 4000 },
    );
    await user.click(aliasedBtn);

    await waitFor(() => {
      expect(screen.getByText("1 / 7 badges unlocked")).toBeTruthy();
    });
    expect(window.localStorage.getItem("playground-badges-v1")).toContain("cliff-finder");
  });

  it("unlocks QEC Decoder in QEC Surface Code tab", async () => {
    const user = userEvent.setup();
    render(<Playground lang="en" />);

    await user.click(screen.getByRole("tab", { name: "QEC Surface Code" }));
    await waitFor(
      () => {
        expect(screen.getByText("1 / 7 badges unlocked")).toBeTruthy();
      },
      { timeout: 4000 },
    );
    expect(window.localStorage.getItem("playground-badges-v1")).toContain("qec-decoder");
  });

  it("renders German and Turkish headers and badge counters", () => {
    const { rerender } = render(<Playground lang="de" />);
    expect(screen.getByRole("heading", { name: "Interaktives Labor" })).toBeTruthy();
    expect(screen.getByText("0 / 7 Abzeichen freigeschaltet")).toBeTruthy();

    rerender(<Playground lang="tr" />);
    expect(screen.getByRole("heading", { name: "Etkileşimli laboratuvar" })).toBeTruthy();
    expect(screen.getByText("0 / 7 rozet açıldı")).toBeTruthy();
  });
});
