// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { enhanceCopyEmail } from "./copy-email.ts";

describe("enhanceCopyEmail", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    Reflect.deleteProperty(navigator, "clipboard");
    vi.useRealTimers();
  });

  it("copies the email address and resets the button label", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    document.body.innerHTML =
      '<button type="button" data-copy-email="sicimzuhal@gmail.com" data-label="Copy email" data-copied="Copied">Copy email</button>';
    enhanceCopyEmail();

    const button = document.querySelector<HTMLButtonElement>("button[data-copy-email]");
    expect(button).not.toBeNull();
    button?.click();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith("sicimzuhal@gmail.com");
    expect(button?.textContent).toBe("Copied");
    expect(button?.classList.contains("is-copied")).toBe(true);

    vi.advanceTimersByTime(2000);
    expect(button?.textContent).toBe("Copy email");
    expect(button?.classList.contains("is-copied")).toBe(false);
  });

  it.each(["denied", "unavailable", "throws"])(
    "selects the visible address with clipboard mode %s",
    async (mode) => {
      vi.useFakeTimers();
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value:
          mode === "unavailable"
            ? undefined
            : {
                writeText: () => {
                  if (mode === "throws") throw new Error("disabled");
                  return Promise.reject(new Error("denied"));
                },
              },
      });
      document.body.innerHTML =
        '<a href="mailto:test@example.org">test@example.org</a><button type="button" data-label="Copy" data-copy-email="test@example.org" data-fallback="Selected">Copy</button>';
      enhanceCopyEmail();
      const button = document.querySelector("button");
      button?.click();
      await Promise.resolve();
      expect(window.getSelection()?.toString()).toBe("test@example.org");
      expect(button?.textContent).toBe("Selected");
      expect(button?.classList.contains("is-copied")).toBe(false);
      vi.advanceTimersByTime(2000);
      expect(button?.textContent).toBe("Copy");
    },
  );
});
