// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { LAB_COPY } from "../data/playground-labs.ts";
import type { Lang } from "../data/types.ts";
import type { BadgeId } from "../lib/badges.ts";
import {
  OPTICS_ZC_WIDE_MM,
  propagateGaussian,
  type OpticsResult,
  type OpticsWindowMode,
} from "../sim/optics.ts";

interface Props {
  readonly lang: Lang;
  readonly onUnlockBadge: (id: BadgeId) => void;
}

function drawOpticsPlot(canvas: HTMLCanvasElement, result: OpticsResult): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const padL = 42;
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

  ctx.strokeStyle = isDark ? "#2a2e35" : "#e2dfd7";
  ctx.lineWidth = 1;
  ctx.font = '11px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillStyle = isDark ? "#a9adb4" : "#4b5058";

  for (const frac of [0, 0.5, 1]) {
    const y = padT + plotH * (1 - frac);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.fillText(frac.toFixed(1), 8, y + 4);
  }

  const halfL = result.windowWidthMm * 0.5;
  ctx.fillText(`-${halfL.toFixed(2)} mm`, padL, h - 8);
  ctx.fillText("0 mm", padL + plotW * 0.5 - 14, h - 8);
  ctx.fillText(`+${halfL.toFixed(2)} mm`, w - padR - 54, h - 8);

  const scale = result.peakIntensity * 1.08;
  const drawSeries = (values: Float64Array, color: string, width: number) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let i = 0; i < result.n; i++) {
      const x = padL + (i / (result.n - 1)) * plotW;
      const y = padT + plotH * (1 - (values[i] ?? 0) / scale);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  };

  drawSeries(result.exactIntensity, isDark ? "#8ea2ff" : "#2340c4", 2.6);
  drawSeries(result.fftIntensity, isDark ? "#ff8a75" : "#c43d2b", 2.0);
}

export function OpticsLab({ lang, onUnlockBadge }: Props) {
  const copy = LAB_COPY[lang].optics;
  const zId = useId();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [zMm, setZMm] = useState(10);
  const [windowMode, setWindowMode] = useState<OpticsWindowMode>("wide");
  const [guess, setGuess] = useState<"clean" | "blur" | "wrap" | null>(null);

  const result = useMemo(() => propagateGaussian(zMm, windowMode), [zMm, windowMode]);

  useEffect(() => {
    if (canvasRef.current) drawOpticsPlot(canvasRef.current, result);
  }, [result]);

  useEffect(() => {
    if (zMm >= OPTICS_ZC_WIDE_MM && result.relativeL2Error >= 0.01) {
      onUnlockBadge("cliff-finder");
    }
  }, [zMm, result.relativeL2Error, onUnlockBadge]);

  const l2Pct = result.relativeL2Error * 100;
  const isAliased = zMm >= result.zCriticalMm;
  const projectHref =
    lang === "en" ? "/projects/differentiable-optics/" : `/${lang}/projects/differentiable-optics/`;

  return (
    <div className="lab-body">
      <div className="experiment-heading">
        <h3>
          {
            {
              en: "When does the beam wrap around?",
              de: "Wann erscheint der Strahl am gegenüberliegenden Rand?",
              tr: "Işın ne zaman karşı kenardan geri gelir?",
            }[lang]
          }
        </h3>
        <p>
          {
            {
              en: "Increase the distance from 10 to 70 mm. Compare the FFT result with the exact beam.",
              de: "Erhöhen Sie die Entfernung von 10 auf 70 mm. Vergleichen Sie FFT und exakte Lösung.",
              tr: "Mesafeyi 10 mm’den 70 mm’ye çıkarın. FFT sonucunu kesin çözümle karşılaştırın.",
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
            <span className="legend-swatch swatch-accent" />
            {copy.legendExact}
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-warn" />
            {copy.legendFft}
          </span>
        </div>
      </div>

      <div className="lab-metrics">
        <div className="lab-metric">
          <span className="lab-metric-label">{copy.l2Label}</span>
          <strong className={isAliased ? "lab-metric-val is-warn" : "lab-metric-val"}>
            {l2Pct < 0.01 ? "< 0.01%" : `${l2Pct.toFixed(2)}%`}
          </strong>
        </div>
        <div className="lab-metric">
          <span className="lab-metric-label">{copy.zCritLabel}</span>
          <strong className="lab-metric-val">{result.zCriticalMm.toFixed(1)} mm</strong>
        </div>
      </div>

      <div className="lab-sliders">
        <div className="lab-slider">
          <div className="lab-slider-head">
            <label htmlFor={zId}>{copy.distanceLabel}</label>
            <span className="lab-slider-val">{zMm.toFixed(1)} mm</span>
          </div>
          <input
            id={zId}
            type="range"
            min={0}
            max={80}
            step={0.4}
            value={zMm}
            onChange={(event) => {
              setZMm(Number(event.target.value));
            }}
          />
          <span className="lab-threshold-hint">{copy.thresholdNote}</span>
        </div>
      </div>

      <div className="lab-controls-grid">
        <div className="lab-control-group">
          <button
            type="button"
            className="lab-btn"
            aria-pressed={Math.abs(zMm - 10) < 0.25}
            onClick={() => {
              setZMm(10);
            }}
          >
            {copy.presetClean}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={Math.abs(zMm - OPTICS_ZC_WIDE_MM) < 0.25}
            onClick={() => {
              setZMm(OPTICS_ZC_WIDE_MM);
            }}
          >
            {copy.presetCritical}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={Math.abs(zMm - 70) < 0.25}
            onClick={() => {
              setZMm(70);
            }}
          >
            {copy.presetAliased}
          </button>
        </div>

        <div className="lab-control-group" role="group" aria-label={copy.windowLabel}>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={windowMode === "wide"}
            onClick={() => {
              setWindowMode("wide");
            }}
          >
            {copy.windowWide}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={windowMode === "narrow"}
            onClick={() => {
              setWindowMode("narrow");
            }}
          >
            {copy.windowNarrow}
          </button>
        </div>
      </div>

      <details className="fold lab-options">
        <summary>
          {
            {
              en: "About the optical model",
              de: "Zum optischen Modell",
              tr: "Optik model hakkında",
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
              aria-pressed={guess === "clean"}
              onClick={() => {
                setGuess("clean");
              }}
            >
              {copy.predictStayClean}
            </button>
            <button
              type="button"
              className="lab-btn"
              aria-pressed={guess === "blur"}
              onClick={() => {
                setGuess("blur");
              }}
            >
              {copy.predictBlur}
            </button>
            <button
              type="button"
              className="lab-btn"
              aria-pressed={guess === "wrap"}
              onClick={() => {
                setGuess("wrap");
                setZMm(70);
              }}
            >
              {copy.predictWrap}
            </button>
          </div>
          {guess !== null && (
            <p
              className={
                guess === "wrap" ? "bug-puzzle-feedback is-correct" : "bug-puzzle-feedback is-wrong"
              }
              role="status"
            >
              {guess === "wrap" ? copy.predictRight : copy.predictWrong}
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
