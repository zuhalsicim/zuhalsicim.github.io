// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { CommandPalette } from "./CommandPalette.tsx";

beforeAll(() => {
  // jsdom has <dialog> but does not implement its modal methods.
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

function open(onClose = vi.fn<() => void>()) {
  render(<CommandPalette lang="en" onClose={onClose} />);
  return { input: screen.getByRole("combobox"), onClose };
}

describe("CommandPalette", () => {
  it("lists only Sections and Projects, without Actions or Profiles", () => {
    open();
    const groups = new Set(
      screen
        .getAllByRole("option")
        .map((option) => option.querySelector(".palette-group")?.textContent),
    );
    expect([...groups]).toEqual(["Sections", "Projects"]);
  });

  it("filters by every word typed", async () => {
    const user = userEvent.setup();
    const { input } = open();
    await user.type(input, "cool");
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      "Projectscooling-surrogate",
    ]);
  });

  it("moves the selection with the arrow keys", async () => {
    const user = userEvent.setup();
    const { input } = open();
    await user.type(input, "section");
    expect(input.getAttribute("aria-activedescendant")).toMatch(/section-playground$/);
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(input.getAttribute("aria-activedescendant")).toMatch(/section-education$/);
  });

  it("says when nothing matches", async () => {
    const user = userEvent.setup();
    const { input } = open();
    await user.type(input, "nonsense words");
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getByText("Nothing matches.")).toBeTruthy();
  });
});
