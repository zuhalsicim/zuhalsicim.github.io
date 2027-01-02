// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Fragment, type ReactNode } from "react";
import { PERSON, PROFILES, cvFor } from "../data/profile.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";
import { Island } from "./Island.tsx";

/** The date the content was last checked against its sources. */
export const UPDATED = "2027-01-02";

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
      <footer className="footer site-end">
        <div className="footer-name">
          <strong>{PERSON.name}</strong>
          <span>Marburg, {{ en: "Germany", de: "Deutschland", tr: "Almanya" }[lang]}</span>
        </div>
        <a className="footer-email" href={"mailto:" + PERSON.email}>
          {PERSON.email}
        </a>
        <div className="link-row">
          <a href={home + "cv/"}>{t.readCv}</a>
          <a href={cvFor(lang)}>{t.cvPdf}</a>
          <a href={home + "for-teams/"}>{t.forTeams} →</a>
        </div>
        <div className="link-row">
          {PROFILES.filter((p) => ["github", "linkedin", "scholar"].includes(p.id)).map((p) => (
            <a key={p.id} href={p.href} rel="me">
              {p.label}
            </a>
          ))}
        </div>
        <details className="fold">
          <summary>
            {{ en: "More links", de: "Weitere Links", tr: "Diğer bağlantılar" }[lang]}
          </summary>
          <div className="link-row">
            <a href="/for-games/">{t.forGames}</a>
            {PROFILES.filter((p) => !["github", "linkedin", "scholar"].includes(p.id)).map((p) => (
              <a key={p.id} href={p.href} rel={p.sameAs ? "me" : undefined}>
                {p.label}
              </a>
            ))}
            <button
              type="button"
              className="hud-trigger needs-js"
              data-hud-trigger=""
              aria-keyshortcuts="F3"
            >
              HUD (F3)
            </button>
          </div>
        </details>
        <div className="footer-tail">
          <a href={SITE_REPO}>{t.siteSource} ↗</a>
          <a href="#main">{{ en: "Back to top", de: "Nach oben", tr: "Başa dön" }[lang]} ↑</a>
        </div>
      </footer>
    </>
  );
}
