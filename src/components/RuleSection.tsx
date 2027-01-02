// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { ruleTable, type Cell } from "../automaton/rule.ts";
import { RULE_SECTION } from "../data/rule-30.ts";
import type { Lang } from "../data/types.ts";
import { SITE_REPO } from "./Layout.tsx";

/** Stephen Wolfram's announcement of the Rule 30 prize problems, the first of which is still open. */
const OPEN_QUESTION = "https://writings.stephenwolfram.com/2019/10/announcing-the-rule-30-prizes/";

function Cells({ cells }: { cells: readonly Cell[] }) {
  return (
    <span className="rule-cells" aria-hidden="true">
      {cells.map((cell, at) => (
        <span key={at} className={cell === 1 ? "rule-cell is-on" : "rule-cell"} />
      ))}
    </span>
  );
}

/** What the band at the top is: the rule as a table, why it is here, how it is drawn. */
export function RuleSection({ lang }: { lang: Lang }) {
  const t = RULE_SECTION[lang];

  return (
    <section id="rule-30" aria-labelledby="rule-30-title">
      <h2 id="rule-30-title">{t.title}</h2>
      <p>{t.what}</p>
      <div className="rule-lab" data-rule-lab="" hidden>
        <div className="rule-switch" role="group" aria-label={t.label}>
          {[30, 110, 90].map((rule) => (
            <button
              type="button"
              className="lab-btn"
              key={rule}
              data-rule-choice={rule}
              aria-pressed={rule === 30}
            >
              {t.label} {rule}
            </button>
          ))}
        </div>
        <button type="button" className="rule-board" aria-label={t.hint + " " + t.keyboard}>
          <canvas width="1632" height="544" />
        </button>
        <div className="rule-hint">
          <span aria-live="polite" data-hint={t.hint} data-active={t.active}>
            {t.hint}
          </span>
          <button type="button" data-reset="" hidden>
            {t.reset}
          </button>
        </div>
      </div>
      <details className="fold">
        <summary data-question={t.question}>{t.question.replace("#", "30")}</summary>
        <p>{t.how}</p>
        {[30, 110, 90].map((rule) => {
          const table = ruleTable(rule);
          return (
            <table key={rule} data-rule-table={rule} className="rule-table" hidden={rule !== 30}>
              <caption>{t.caption.replace("#", String(rule))}</caption>
              <tbody>
                <tr>
                  <th scope="row">{t.now}</th>
                  {table.map(({ pattern, cells }) => (
                    <td key={pattern}>
                      <Cells cells={cells} />
                      <code>{pattern}</code>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">{t.next}</th>
                  {table.map(({ pattern, next }) => (
                    <td key={pattern}>
                      <Cells cells={[next]} />
                      <code>{next}</code>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          );
        })}
      </details>
      <div className="link-row">
        <a href={SITE_REPO + "/tree/main/src/automaton"}>{t.code} ↗</a>
        <a href={OPEN_QUESTION}>{t.more} ↗</a>
      </div>
    </section>
  );
}
