// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { EXPERIENCE } from "../data/experience.ts";
import { cvFor } from "../data/profile.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";

export function Experience({ lang }: { lang: Lang }) {
  const x = EXPERIENCE[lang],
    t = STRINGS[lang];
  return (
    <section id="background" aria-labelledby="background-title">
      <h2 id="background-title">{t.backgroundSection}</h2>
      <div className="experience">
        <article className="work-column">
          <div id="work">
            <p className="eyebrow">Inosoft AG</p>
            <h3>{x.job}</h3>
            <p className="minor">{x.date}</p>
            <p>{x.intro}</p>
          </div>
          <details className="work-story">
            <summary>
              <span>{x.more} ↓</span>
              <span>{x.less} ↑</span>
            </summary>
            <div className="work-full">
              <ul>
                {x.detail.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}</strong> {text}
                  </li>
                ))}
              </ul>
              <p>
                <strong>{x.tools}</strong> Python, FastAPI, PostgreSQL, LangChain, LangGraph, MCP,
                Docker, Kubernetes, GitLab CI
              </p>
            </div>
          </details>
        </article>
        <article id="education">
          <p className="eyebrow">Philipps-Universität Marburg</p>
          <h3>{x.degree}</h3>
          <p className="minor">{x.years}</p>
          <p>{x.thesis}</p>
          <a href="https://github.com/zuhalsicim/Text-2-SQL">{x.thesisLink}</a>
          <details className="study-history">
            <summary>{x.earlier}</summary>
            {x.history.map((text, i) => (
              <div key={text}>
                <h4>{x.studies[i]}</h4>
                <p>{text}</p>
              </div>
            ))}
            <h4>{x.studies[2]}</h4>
            <ul className="plain">
              {x.credentials.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </details>
        </article>
      </div>
      <div className="xp-foot">
        <div>
          <p className="eyebrow">{x.languages}</p>
          <ul>
            {x.levels.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
        <a href="#skills">{t.skillsHomeTitle} →</a>
        <a className="btn-secondary" href={cvFor(lang)}>
          {t.downloadCv}
        </a>
      </div>
    </section>
  );
}
