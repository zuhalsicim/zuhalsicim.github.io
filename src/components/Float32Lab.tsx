// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LAB_COPY } from "../data/playground-labs.ts";
import type { Lang } from "../data/types.ts";
import type { BadgeId } from "../lib/badges.ts";
import { FLOAT32_BUMP_K, createFloat32Sim, type Float32Sim } from "../sim/float32.ts";

interface Props {
  readonly lang: Lang;
  readonly onUnlockBadge: (id: BadgeId) => void;
}

interface Snapshot {
  readonly steps: number;
  readonly droppedPct: number;
  readonly ulp: number;
}

function drawPlot(canvas: HTMLCanvasElement, sim: Float32Sim): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const padL = 46;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const isDark =
    document.documentElement.dataset.theme === "dark" ||
    (document.documentElement.dataset.theme !== "light" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  ctx.fillStyle = isDark ? "#12151a" : "#ffffff";
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal grid lines (0, 5, 10 mK).
  ctx.strokeStyle = isDark ? "#2a2e35" : "#e2dfd7";
  ctx.lineWidth = 1;
  ctx.font = '11px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillStyle = isDark ? "#a9adb4" : "#4b5058";

  for (const mk of [0, 5, 10]) {
    const y = padT + plotH * (1 - mk / 10.5);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.fillText(`${String(mk)} mK`, 4, y + 4);
  }

  const drawCurve = (data: Float64Array, color: string, width: number, dash: readonly number[]) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash([...dash]);
    ctx.beginPath();
    for (let i = 0; i < sim.n; i++) {
      const x = padL + (i / (sim.n - 1)) * plotW;
      const frac = Math.max(-0.05, Math.min(1.08, (data[i] ?? 0) / (FLOAT32_BUMP_K * 1.05)));
      const y = padT + plotH * (1 - frac);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  };

  drawCurve(sim.initialDelta, isDark ? "#626770" : "#9aa0a8", 1.5, [4, 4]);
  drawCurve(sim.f64Delta, isDark ? "#8ea2ff" : "#2340c4", 2.5, []);
  drawCurve(sim.f32Delta, isDark ? "#ff8a75" : "#c43d2b", 2.5, []);
}

function createInitialState(): { readonly sim: Float32Sim; readonly snap: Snapshot } {
  const sim = createFloat32Sim(288);
  sim.step(120);
  return {
    sim,
    snap: {
      steps: sim.steps,
      droppedPct: sim.droppedPct,
      ulp: sim.ulpAtBackground,
    },
  };
}

export function Float32Lab({ lang, onUnlockBadge }: Props) {
  const copy = LAB_COPY[lang].float32;
  const sliderId = useId();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [initial] = useState(createInitialState);
  const simRef = useRef<Float32Sim>(initial.sim);
  const runningRef = useRef(true);
  const onUnlockRef = useRef(onUnlockBadge);

  const [bgTemp, setBgTemp] = useState(288);
  const [running, setRunning] = useState(true);
  const [guess, setGuess] = useState<"smooth" | "drift" | "freeze" | null>(null);
  const [snap, setSnap] = useState<Snapshot>(initial.snap);

  useEffect(() => {
    onUnlockRef.current = onUnlockBadge;
  }, [onUnlockBadge]);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  const syncUi = useCallback((sim: Float32Sim) => {
    if (canvasRef.current) drawPlot(canvasRef.current, sim);
    setSnap({
      steps: sim.steps,
      droppedPct: sim.droppedPct,
      ulp: sim.ulpAtBackground,
    });
    if (sim.backgroundK >= 288 && sim.steps >= 40 && sim.droppedPct >= 80) {
      onUnlockRef.current("precision");
    }
  }, []);

  useEffect(() => {
    const sim = simRef.current;
    if (canvasRef.current) drawPlot(canvasRef.current, sim);
    if (sim.backgroundK >= 288 && sim.steps >= 40 && sim.droppedPct >= 80) {
      onUnlockRef.current("precision");
    }

    const timer = window.setInterval(() => {
      if (!runningRef.current || document.hidden) return;
      if (sim.steps >= 600) {
        setRunning(false);
        return;
      }
      sim.step(6);
      syncUi(sim);
    }, 90);

    return () => {
      window.clearInterval(timer);
    };
  }, [syncUi]);

  const applyTemperature = (nextK: number) => {
    setBgTemp(nextK);
    const sim = simRef.current;
    sim.setBackground(nextK);
    sim.step(120);
    setRunning(true);
    syncUi(sim);
  };

  const handleStep = () => {
    const sim = simRef.current;
    sim.step(40);
    syncUi(sim);
  };

  const handleReset = () => {
    const sim = simRef.current;
    sim.reset();
    setRunning(true);
    syncUi(sim);
  };

  const projectHref =
    lang === "en"
      ? "/projects/mixed-precision-stencils/"
      : `/${lang}/projects/mixed-precision-stencils/`;

  return (
    <div className="lab-body">
      <div className="experiment-heading">
        <h3>
          {
            {
              en: "Can rounding stop heat from spreading?",
              de: "Kann Rundung die Wärmeausbreitung stoppen?",
              tr: "Yuvarlama ısının yayılmasını durdurabilir mi?",
            }[lang]
          }
        </h3>
        <p>
          {
            {
              en: "Compare the same 0.01 K temperature bump at 0 K and 288 K. Watch the float32 curve.",
              de: "Vergleichen Sie eine Erwärmung um 0,01 K bei 0 K und 288 K. Beobachten Sie die float32-Kurve.",
              tr: "0 K ve 288 K üzerinde aynı 0,01 K artışı karşılaştırın. float32 eğrisini izleyin.",
            }[lang]
          }
        </p>
      </div>

      <div className="lab-stage-wrap">
        <canvas
          ref={canvasRef}
          width={560}
          height={216}
          className="lab-canvas plot-canvas"
          aria-label={copy.canvasLabel}
        />
        <div className="lab-legend" aria-hidden="true">
          <span className="legend-item">
            <span className="legend-swatch swatch-dashed" />
            {copy.legendInitial}
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-accent" />
            {copy.legendF64}
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-warn" />
            {copy.legendF32}
          </span>
        </div>
      </div>

      <div className="lab-metrics">
        <div className="lab-metric">
          <span className="lab-metric-label">{copy.droppedLabel}</span>
          <strong className={snap.droppedPct >= 80 ? "lab-metric-val is-warn" : "lab-metric-val"}>
            {snap.droppedPct.toFixed(1)}%
          </strong>
        </div>
        <div className="lab-metric">
          <span className="lab-metric-label">{copy.stepsLabel}</span>
          <strong className="lab-metric-val">{String(snap.steps)}</strong>
        </div>
        <div className="lab-metric">
          <span className="lab-metric-label">{copy.ulpLabel}</span>
          <strong className="lab-metric-val">{snap.ulp.toExponential(2)} K</strong>
        </div>
      </div>

      <div className="lab-sliders">
        <div className="lab-slider">
          <div className="lab-slider-head">
            <label htmlFor={sliderId}>{copy.bgTempLabel}</label>
            <span className="lab-slider-val">{String(bgTemp)} K</span>
          </div>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={500}
            step={2}
            value={bgTemp}
            onChange={(event) => {
              applyTemperature(Number(event.target.value));
            }}
          />
        </div>
      </div>

      <div className="lab-controls-grid">
        <div className="lab-control-group">
          <button
            type="button"
            className="lab-btn"
            aria-pressed={bgTemp === 0}
            onClick={() => {
              applyTemperature(0);
            }}
          >
            {copy.presetZero}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={bgTemp === 288}
            onClick={() => {
              applyTemperature(288);
            }}
          >
            {copy.presetEarth}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={bgTemp === 500}
            onClick={() => {
              applyTemperature(500);
            }}
          >
            {copy.presetHot}
          </button>
        </div>

        <div className="lab-control-group">
          <button type="button" className="lab-btn" onClick={handleStep}>
            {copy.stepBtn}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={running}
            onClick={() => {
              setRunning((prev) => !prev);
            }}
          >
            {running ? copy.pause : copy.play}
          </button>
          <button type="button" className="lab-btn" onClick={handleReset}>
            {copy.reset}
          </button>
        </div>
      </div>

      <details className="fold lab-options">
        <summary>
          {
            {
              en: "About the calculation",
              de: "Zur Berechnung",
              tr: "Hesaplama hakkında",
            }[lang]
          }
        </summary>
        <p>{copy.intro}</p>
        <div className="lab-predict" role="group" aria-label={copy.predictPrompt}>
          <p className="lab-predict-prompt">{copy.predictPrompt}</p>
          <div className="lab-control-group">
            <button
              type="button"
              className="lab-btn"
              aria-pressed={guess === "smooth"}
              onClick={() => {
                setGuess("smooth");
              }}
            >
              {copy.predictSmooth}
            </button>
            <button
              type="button"
              className="lab-btn"
              aria-pressed={guess === "drift"}
              onClick={() => {
                setGuess("drift");
              }}
            >
              {copy.predictDrift}
            </button>
            <button
              type="button"
              className="lab-btn"
              aria-pressed={guess === "freeze"}
              onClick={() => {
                setGuess("freeze");
                applyTemperature(288);
              }}
            >
              {copy.predictFreeze}
            </button>
          </div>
          {guess !== null && (
            <p
              className={
                guess === "freeze"
                  ? "bug-puzzle-feedback is-correct"
                  : "bug-puzzle-feedback is-wrong"
              }
              role="status"
            >
              {guess === "freeze" ? copy.predictRight : copy.predictWrong}
            </p>
          )}
        </div>
      </details>
      <p className="lab-footer-link">
        <a href={projectHref}>
          {copy.caseStudy} <span aria-hidden="true">→</span>
        </a>
      </p>
    </div>
  );
}
