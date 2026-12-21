// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "../../data/types.ts";
import type { NoteSlug } from "../../routes.ts";

export const NOTE_CHROME: Readonly<
  Record<
    Lang,
    {
      readonly breadcrumb: string;
      readonly home: string;
      readonly writing: string;
      readonly kicker: string;
    }
  >
> = {
  en: {
    breadcrumb: "Breadcrumb",
    home: "Home",
    writing: "Writing",
    kicker: "Engineering note · 7 December 2026",
  },
  de: {
    breadcrumb: "Seitenpfad",
    home: "Startseite",
    writing: "Artikel",
    kicker: "Technischer Bericht · 7. Dezember 2026",
  },
  tr: {
    breadcrumb: "Sayfa yolu",
    home: "Ana sayfa",
    writing: "Yazılar",
    kicker: "Mühendislik notu · 7 Aralık 2026",
  },
};

export function noteLanguages(slug: NoteSlug) {
  return {
    en: `/notes/${slug}/`,
    de: `/de/notes/${slug}/`,
    tr: `/tr/notes/${slug}/`,
  } as const;
}

export function NoteCrumbs({ lang, slug }: { lang: Lang; slug: NoteSlug }) {
  const chrome = NOTE_CHROME[lang];
  const home = lang === "en" ? "/" : `/${lang}/`;
  return (
    <nav className="crumbs" aria-label={chrome.breadcrumb}>
      <a href={home}>{chrome.home}</a> <span aria-hidden="true">/</span>{" "}
      <a href={`${home}#article`}>{chrome.writing}</a> <span aria-hidden="true">/</span>{" "}
      <span aria-current="page">{slug}</span>
    </nav>
  );
}
