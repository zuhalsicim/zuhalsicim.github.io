// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang } from "../data/types.ts";
import { SKILL_DOMAINS } from "../data/skills.ts";
import { SKILL_EXAMPLES } from "../data/skill-examples.ts";
import { STRINGS } from "../i18n.ts";
import { localPath } from "../routes.ts";
import { ClaimText } from "./ClaimText.tsx";
import { TechLogoWall } from "./TechLogoWall.tsx";

export function TechnicalSkills({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const atlas = localPath(lang, "/skills/");
  const count = { en: "examples", de: "Beispiele", tr: "örnek" }[lang];
  return (
    <section id="skills" aria-labelledby="skills-home-title">
      <h2 id="skills-home-title">{t.skillsHomeTitle}</h2>
      {SKILL_EXAMPLES.map((g, index) => (
        <details key={g.heading.en} open={index === 0} className="fold skill-area">
          <summary>
            <span className="skill-head">
              <span>{g.heading[lang]}</span>
              <small>
                {g.examples.length} {count}
              </small>
              <span className="subline">{g.tools[lang]}</span>
            </span>
          </summary>
          <ul className="skill-stories">
            {g.examples.map((item) => {
              const url = item.href.startsWith("/") ? localPath(lang, item.href) : item.href;
              return (
                <li key={item.heading.en}>
                  <h3>
                    {url ? <a href={url}>{item.heading[lang]}</a> : item.heading[lang]}{" "}
                    <span>{item.label[lang]}</span>
                  </h3>
                  <p>
                    <ClaimText
                      claim={item.text[lang]}
                      sources={{ proof: { label: item.heading[lang], url: item.proof } }}
                    />
                  </p>
                </li>
              );
            })}
          </ul>
        </details>
      ))}
      <details className="fold by-tool">
        <summary>{t.browseTools}</summary>
        <ul className="home-skill-domains">
          {SKILL_DOMAINS.map((domain) => (
            <li key={domain.id}>
              <a className="pill" href={atlas + "#domain=" + encodeURIComponent(domain.id)}>
                {domain.shortLabel[lang]}
              </a>
            </li>
          ))}
        </ul>
        <TechLogoWall lang={lang} embedded chipHrefBase={atlas} />
      </details>
      <p className="link-row">
        <a href={atlas}>{t.skillsAtlasLink} →</a>
      </p>
    </section>
  );
}
