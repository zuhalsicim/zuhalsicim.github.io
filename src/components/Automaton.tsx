// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useRef, useState } from "react";
import {
  startAutomaton,
  type AutomatonHandle,
  type BandState,
  type FlipReport,
} from "../automaton/client.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";
import { useReducedMotion } from "../lib/motion.ts";

const RULES = [30, 110, 90] as const;
type RuleNum = (typeof RULES)[number];

/**
 * The band at the top of the home page: Rule 30 grown from one cell, computed in the browser. The
 * prerendered page shows the first cell only, or, without JavaScript and with reduced motion, a
 * still of the grown band rendered at build time by the same rule.
 */
export function Automaton({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const reducedMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const handleRef = useRef<AutomatonHandle | null>(null);
  const [state, setState] = useState<BandState>("idle");
  const [rule, setRule] = useState<RuleNum>(30);
  const [flipInfo, setFlipInfo] = useState<FlipReport | null>(null);

  useEffect(() => {
    const element = stage.current;
    if (reducedMotion || !element) return;
    const handle = startAutomaton(element, setState, setFlipInfo);
    handleRef.current = handle;
    return () => {
      handle.stop();
      handleRef.current = null;
      setState("idle");
      setFlipInfo(null);
    };
  }, [reducedMotion]);

  const selectRule = (next: RuleNum) => {
    setRule(next);
    setFlipInfo(null);
    handleRef.current?.setRule(next);
  };

  return (
    <figure className="automaton" data-band={state}>
      <div ref={stage} className="automaton-stage" role="img" aria-label={t.automatonAlt}>
        <div className="automaton-poster" />
      </div>
      <figcaption className="automaton-caption">
        <a href="#rule-30">
          {rule === 30 ? t.automatonCaption : `Rule ${String(rule)}`}
          <span className="automaton-more">
            {flipInfo
              ? ` · gen ${String(flipInfo.generation)} -> ${String(flipInfo.changed)}`
              : t.automatonCaptionMore}
          </span>
        </a>
        {state === "done" && (
          <span className="automaton-rules needs-js needs-motion" role="group" aria-label="Rule">
            {RULES.map((r) => (
              <button
                key={r}
                type="button"
                className={r === rule ? "automaton-rule-btn is-active" : "automaton-rule-btn"}
                aria-pressed={r === rule}
                onClick={() => {
                  selectRule(r);
                }}
              >
                {String(r)}
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
