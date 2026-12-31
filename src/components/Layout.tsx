// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Fragment, type ReactNode } from "react";
import { PERSON } from "../data/profile.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS, formatDate } from "../i18n.ts";
import { Island } from "./Island.tsx";
import { ProfileItems } from "./ProfileLinks.tsx";

/** The date the content was last checked against its sources. */
export const UPDATED = "2026-12-31";

export const SITE_REPO = "https://github.com/zuhalsicim/zuhalsicim.github.io";

const LANG_ORDER: readonly Lang[] = ["en", "de", "tr"];
const LANG_NAME: Readonly<Record<Lang, string>> = {
  en: "English",
  de: "Deutsch",
  tr: "Türkçe",
};

interface Props {
  readonly lang: Lang;
  /** Where each language link goes: the same page in that language, or its nearest equivalent. */
  readonly languages: Readonly<Record<Lang, string>>;
  readonly children: ReactNode;
}

export function Layout({ lang, languages, children }: Props) {
  const t = STRINGS[lang];
  const home = lang === "en" ? "/" : `/${lang}/`;
  const skillsHref = lang === "en" ? "/skills/" : `/${lang}/skills/`;
  const isSkills = languages.en === "/skills/";
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="topbar">
        <Island name="sidebar" lang={lang} />
        <a className="wordmark" href={home}>
          {PERSON.name}
        </a>
        <a className="topbar-link" href={skillsHref} aria-current={isSkills ? "page" : undefined}>
          {t.skillsNav}
        </a>
        <nav className="tools" aria-label={t.language}>
          {LANG_ORDER.map((code, index) => (
            <Fragment key={code}>
              {index > 0 && (
                <span className="lang-sep" aria-hidden="true">
                  ·
                </span>
              )}
              {code === lang ? (
                <span className="lang-current" aria-current="page" lang={code}>
                  <span className="long-lang">{LANG_NAME[code]}</span>
                  <span className="short-lang">
                    {code.toUpperCase()}
                    <span className="visually-hidden"> ({LANG_NAME[code]})</span>
                  </span>
                </span>
              ) : (
                <a href={languages[code]} hrefLang={code} lang={code}>
                  <span className="long-lang">{LANG_NAME[code]}</span>
                  <span className="short-lang">
                    {code.toUpperCase()}
                    <span className="visually-hidden"> ({LANG_NAME[code]})</span>
                  </span>
                </a>
              )}
            </Fragment>
          ))}
        </nav>
        <Island name="theme" lang={lang} />
        <Island name="palette" lang={lang} />
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <p>
          {PERSON.name}, Marburg. <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a> ·{" "}
          <a href={home + "cv/"}>{t.readCv}</a> · <a href={home + "for-teams/"}>{t.forTeams}</a> ·{" "}
          <a href="/for-games/">{t.forGames}</a> ·{" "}
          <button
            type="button"
            className="hud-trigger needs-js"
            data-hud-trigger=""
            aria-keyshortcuts="F3"
          >
            HUD (F3)
          </button>
        </p>
        <p className="footer-handles">
          {t.handlesLabel}: <span>zuhalsicim</span> · <span>zuhalkaradavut</span> ·{" "}
          <span>zuhalsicimkaradavut</span> · <span>Zuhal Sicim</span> ·{" "}
          <span>Zuhal Sicim Karadavut</span> · <span>Zuhal Karadavut Sicim</span>
        </p>
        <ul className="contact">
          <ProfileItems group="secondary" />
        </ul>
        <p>
          {t.updated} {formatDate(UPDATED, lang)}. <a href={SITE_REPO}>{t.siteSource}</a>
        </p>
      </footer>
    </>
  );
}
