// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../components/Layout.tsx";
import { Portrait } from "../components/Portrait.tsx";
import { ProfileItems } from "../components/ProfileLinks.tsx";
import { ReviewerPath } from "../components/ProofAndBrief.tsx";
import { OpenSource } from "../components/OpenSource.tsx";
import { RuleSection } from "../components/RuleSection.tsx";
import { Island } from "../components/Island.tsx";
import { Experience } from "../components/Experience.tsx";
import { TechnicalSkills } from "../components/TechnicalSkills.tsx";
import { ProjectIndex } from "../components/ProjectIndex.tsx";
import { Writing } from "../components/Writing.tsx";
import { PERSON, INTRO, ROLE, PLACE, INTERESTS, cvFor } from "../data/profile.ts";
import { localPath } from "../routes.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";

export function Home({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const neeLabel = lang === "de" ? "geb." : lang === "tr" ? "doğ." : "née";
  return (
    <Layout lang={lang} languages={{ en: "/", de: "/de/", tr: "/tr/" }}>
      <Island name="automaton" lang={lang} />

      <section className="intro profile-intro" aria-labelledby="name">
        <div className="intro-head">
          <div className="intro-name">
            <h1 id="name">{PERSON.name}</h1>
            <p className="nee">
              {neeLabel} {PERSON.birthFullName} · @zuhalsicim
            </p>
          </div>
          <div className="intro-meta">
            <p className="role">{ROLE[lang]}</p>
            <p className="place">{PLACE[lang]}</p>
          </div>
          <p className="lede" id="about">
            {INTRO[lang]}
          </p>
          <Portrait lang={lang} />
        </div>

        <div className="intro-actions">
          <a className="btn-primary" href={localPath(lang, "/cv/")}>
            {t.readCv}
          </a>
          <a className="btn-secondary" href={cvFor(lang)}>
            {t.cvPdf}
          </a>
          <a className="intro-email" href={`mailto:${PERSON.email}`}>
            {PERSON.email}
          </a>
          <button
            type="button"
            className="copy-email needs-js"
            data-fallback={t.copyFallback}
            aria-live="polite"
            data-copy-email={PERSON.email}
            data-label={t.copyEmailShort}
            data-copied={t.copiedShort}
            title={t.copyEmail}
          >
            {t.copyEmailShort}
          </button>
        </div>

        <ul className="contact">
          <ProfileItems group="primary" />
        </ul>
        <div className="role-fit">
          <p>{INTERESTS[lang]}</p>
          <a href={localPath(lang, "/for-teams/")}>
            {t.forTeams} <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <ReviewerPath lang={lang} />

      <Experience lang={lang} />
      <Island name="hero" lang={lang} />
      <Island name="playground" lang={lang} />
      <div className="home-catalogue">
        <TechnicalSkills lang={lang} />
        <ProjectIndex lang={lang} />
        <OpenSource lang={lang} />
        <Writing lang={lang} />
        <RuleSection lang={lang} />
      </div>
    </Layout>
  );
}
