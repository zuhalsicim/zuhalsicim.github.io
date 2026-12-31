// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PROJECT_SLUGS } from "../data/types.ts";
import { Home } from "../pages/Home.tsx";
import { ProjectPage } from "../pages/ProjectPage.tsx";

function parse(html: string) {
  return new DOMParser().parseFromString(html, "text/html");
}

const langs = ["en", "de", "tr"] as const;

describe("illustrations in the project archive", () => {
  it.each(langs)("describes every image in %s without repeating the card link", (lang) => {
    const home = parse(renderToStaticMarkup(<Home lang={lang} />));
    const pictures = home.querySelectorAll<HTMLImageElement>(".card-visual img");
    expect(pictures).toHaveLength(PROJECT_SLUGS.length);
    const captions = new Set<string>();
    for (const picture of pictures) {
      expect(picture.alt.trim()).not.toBe("");
      expect(picture.closest("a")?.getAttribute("aria-hidden")).toBe("true");
      expect(picture.closest("a")?.tabIndex).toBe(-1);
      expect(picture.closest(".card")?.querySelector("h3 a")?.getAttribute("href")).toBe(
        picture.closest("a")?.getAttribute("href"),
      );
      captions.add(picture.alt);
    }
    expect(captions.size).toBe(pictures.length);
  });

  it.each(PROJECT_SLUGS)("provides distinct translated descriptions for %s", (slug) => {
    const captions = langs.map((lang) => {
      const doc = parse(renderToStaticMarkup(<ProjectPage slug={slug} lang={lang} />));
      const image = doc.querySelector<HTMLImageElement>(".project-visual img");
      expect(image?.closest('[aria-hidden="true"]')).toBeNull();
      expect(image?.alt.trim()).toBeTruthy();
      expect(image?.getAttribute("src")).toBe(`/thumbs/${slug}.webp`);
      return image?.alt;
    });
    expect(new Set(captions).size).toBe(langs.length);
  });
});
