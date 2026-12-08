// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../components/Layout.tsx";
import { Portrait } from "../components/Portrait.tsx";
import { ProfileItems } from "../components/ProfileLinks.tsx";
import { ExecutiveBrief, ProofStrip } from "../components/ProofAndBrief.tsx";
import { INTRO, PERSON, PLACE, ROLE } from "../data/profile.ts";
import { STRINGS } from "../i18n.ts";
import type { AliasSlug } from "../routes.ts";

export function AliasPage({ slug }: { slug: AliasSlug }) {
  const t = STRINGS.en;
  return (
    <Layout lang="en" languages={{ en: "/", de: "/de/", tr: "/tr/" }}>
      <section className="intro" aria-labelledby="name">
        <div className="intro-head">
          <p className="kicker">@{slug}</p>
          <h1 id="name">
            {PERSON.name} <span className="nee">née {PERSON.birthName}</span>
          </h1>
          <div className="intro-meta">
            <p className="role">{ROLE.en}</p>
            <p className="place">{PLACE.en}</p>
          </div>
          <Portrait lang="en" />
        </div>
        <ProofStrip lang="en" baseHref="/" />
        <p className="lede">{INTRO.en}</p>
        <ul className="contact">
          <li>
            <a href="/">{t.fullPortfolio}</a>
          </li>
          <li>
            <a href="/de/" hrefLang="de" lang="de">
              {t.germanPortfolio}
            </a>
          </li>
          <li>
            <a href="/tr/" hrefLang="tr" lang="tr">
              {t.turkishPortfolio}
            </a>
          </li>
          <li className="contact-email">
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            <button
              type="button"
              className="copy-email needs-js"
              data-copy-email={PERSON.email}
              data-label={t.copyEmailShort}
              data-copied={t.copiedShort}
              aria-label={t.copyEmail}
              title={t.copyEmail}
            >
              {t.copyEmailShort}
            </button>
          </li>
          <ProfileItems />
        </ul>
      </section>

      <ExecutiveBrief lang="en" baseHref="/" />
    </Layout>
  );
}
