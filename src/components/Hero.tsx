// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useRef, useState } from "react";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";
import { useReducedMotion } from "../lib/motion.ts";
import type { HeroController, SimulationState } from "../sim/hero.ts";

/** Any of these means the visitor is here and using the page. */
const FIRST_INTERACTION = [
  "pointermove",
  "pointerdown",
  "touchstart",
  "keydown",
  "scroll",
] as const;

type HeroState = "poster" | SimulationState;

/**
 * The wave field. The prerendered page shows a poster made by the same solver at build time. The
 * live simulation is a separate chunk that loads on the visitor's first interaction, so loading
 * the page costs nothing for it, and never if the visitor has asked for reduced motion.
 */
export function Hero({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const reducedMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<HeroController | null>(null);
  const startRef = useRef<((dropAt?: readonly [number, number]) => void) | null>(null);
  const [state, setState] = useState<HeroState>("poster");
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const stageEl = stage.current;
    if (reducedMotion || !element || !stageEl) return;
    let cancelled = false;
    let starting = false;
    const listenerAbort = new AbortController();

    const start = (dropAt?: readonly [number, number]) => {
      if (controllerRef.current) {
        if (dropAt) controllerRef.current.drop(dropAt[0], dropAt[1]);
        return;
      }
      if (starting) return;
      starting = true;
      listenerAbort.abort();
      void import("../sim/hero.ts").then(({ startHero }) => {
        if (cancelled) return;
        const sim = startHero(element, setState);
        controllerRef.current = sim;
        if (dropAt) sim.drop(dropAt[0], dropAt[1]);
      });
    };
    startRef.current = start;

    const onFirstInteraction = () => {
      start();
    };
    for (const type of FIRST_INTERACTION) {
      window.addEventListener(type, onFirstInteraction, {
        once: true,
        passive: true,
        signal: listenerAbort.signal,
      });
    }

    const onStageDown = (event: PointerEvent) => {
      const box = stageEl.getBoundingClientRect();
      const nx = (event.clientX - box.left) / Math.max(box.width, 1);
      const ny = (event.clientY - box.top) / Math.max(box.height, 1);
      if (controllerRef.current) {
        setUserPaused(false);
        controllerRef.current.drop(nx, ny);
      } else {
        start([nx, ny]);
      }
    };
    stageEl.addEventListener("pointerdown", onStageDown, { passive: true });

    return () => {
      cancelled = true;
      listenerAbort.abort();
      stageEl.removeEventListener("pointerdown", onStageDown);
      startRef.current = null;
      controllerRef.current?.stop();
      controllerRef.current = null;
      setState("poster");
      setUserPaused(false);
    };
  }, [reducedMotion]);

  const handleDropWave = () => {
    if (reducedMotion) return;
    setUserPaused(false);
    if (controllerRef.current) {
      controllerRef.current.drop();
    } else {
      startRef.current?.([0.35 + Math.random() * 0.3, 0.35 + Math.random() * 0.3]);
    }
  };

  const handleTogglePause = () => {
    if (reducedMotion) return;
    if (!controllerRef.current) {
      setUserPaused(false);
      startRef.current?.();
      return;
    }
    const nextPaused = !userPaused;
    setUserPaused(nextPaused);
    controllerRef.current.setPaused(nextPaused);
  };

  const isPaused = userPaused || state === "paused";

  return (
    <figure className="hero" data-sim={state}>
      <div ref={stage} className="hero-stage">
        <div className="hero-poster" role="img" aria-label={t.heroAlt} />
        {!reducedMotion && <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />}
        <span className="hero-badge needs-js needs-motion" aria-hidden="true">
          <span className="live-dot" />
          {t.heroBadge}
        </span>
      </div>
      <figcaption className="hero-caption">
        <span className="hero-caption-text">
          <span className="equation">∂²u/∂t² + γ ∂u/∂t = c² ∇²u</span> {t.heroCaption}
        </span>
        <span className="hero-controls needs-js needs-motion">
          <button type="button" className="hero-btn" onClick={handleDropWave}>
            {t.heroDrop}
          </button>
          <button
            type="button"
            className="hero-btn"
            aria-pressed={isPaused}
            onClick={handleTogglePause}
          >
            {isPaused ? t.heroPlay : t.heroPause}
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
