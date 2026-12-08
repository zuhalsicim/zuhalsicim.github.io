// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { LAB_COPY } from "../data/playground-labs.ts";
import type { Lang } from "../data/types.ts";
import type { BadgeId } from "../lib/badges.ts";
import {
  TUNNEL_NX,
  TUNNEL_NY,
  createWindTunnel,
  type TunnelMetrics,
  type WindPreset,
  type WindTunnelSim,
} from "../sim/wind-tunnel.ts";

interface Props {
  readonly lang: Lang;
  readonly onUnlockBadge: (id: BadgeId) => void;
}

const SUBSTEPS_PER_FRAME = 4;
const STREAMLINER_PCT = 15;
const AI_TARGET_PCT = 27;

export function WindTunnelLab({ lang, onUnlockBadge }: Props) {
  const copy = LAB_COPY[lang].wind;
  const noseId = useId();
  const tailId = useId();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<WindTunnelSim | null>(null);
  const lastPointRef = useRef<readonly [number, number] | null>(null);
  const drawingRef = useRef(false);
  const modeRef = useRef<"paint" | "erase">("paint");
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const onUnlockRef = useRef(onUnlockBadge);

  const [toolMode, setToolMode] = useState<"paint" | "erase">("paint");
  const [activePreset, setActivePreset] = useState<WindPreset | "custom">("bare");
  const [nosePct, setNosePct] = useState(0);
  const [tailPct, setTailPct] = useState(0);
  const [paused, setPaused] = useState(false);
  const [metrics, setMetrics] = useState<TunnelMetrics>({
    steps: 0,
    drag: 1.663,
    baselineDrag: 1.663,
    reductionPct: 0,
    ratio: 1,
    settled: false,
  });

  useEffect(() => {
    onUnlockRef.current = onUnlockBadge;
  }, [onUnlockBadge]);

  useEffect(() => {
    modeRef.current = toolMode;
  }, [toolMode]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sim = createWindTunnel();
    // Warm up a small number of steps so the first painted frame already shows live airflow.
    sim.stepMany(24);
    simRef.current = sim;

    const offscreen = document.createElement("canvas");
    offscreen.width = TUNNEL_NX;
    offscreen.height = TUNNEL_NY;
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    const imageData = offCtx.createImageData(TUNNEL_NX, TUNNEL_NY);
    let rafId = 0;
    let frameCount = 0;

    const drawFrame = () => {
      sim.renderToRgba(imageData.data);
      offCtx.putImageData(imageData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(offscreen, 0, 0, canvas.width, canvas.height);

      // Subtle inlet flow arrows along the left edge so flow direction is unmistakable.
      ctx.save();
      ctx.strokeStyle = "rgba(226, 236, 255, 0.45)";
      ctx.lineWidth = 1.5;
      for (const frac of [0.22, 0.5, 0.78]) {
        const y = Math.round(canvas.height * frac);
        ctx.beginPath();
        ctx.moveTo(8, y);
        ctx.lineTo(24, y);
        ctx.lineTo(19, y - 4);
        ctx.moveTo(24, y);
        ctx.lineTo(19, y + 4);
        ctx.stroke();
      }
      ctx.restore();
    };

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (pausedRef.current || !visibleRef.current || document.hidden) return;
      sim.stepMany(SUBSTEPS_PER_FRAME);
      drawFrame();
      frameCount += 1;
      if (frameCount % 6 === 0) {
        const next = sim.getMetrics();
        setMetrics(next);
        if (next.settled && next.reductionPct >= STREAMLINER_PCT) {
          onUnlockRef.current("streamliner");
        }
        if (next.settled && next.reductionPct >= AI_TARGET_PCT) {
          onUnlockRef.current("beat-ai");
        }
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              visibleRef.current = entries.some((entry) => entry.isIntersecting);
            },
            { threshold: 0.05 },
          )
        : null;
    observer?.observe(canvas);

    drawFrame();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      simRef.current = null;
    };
  }, []);

  const toGridCoords = (event: PointerEvent<HTMLCanvasElement>): readonly [number, number] => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * TUNNEL_NX;
    const y = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * TUNNEL_NY;
    return [x, y];
  };

  const paintBetween = (from: readonly [number, number], to: readonly [number, number]) => {
    const sim = simRef.current;
    if (!sim) return;
    const changed = sim.paintSegment(from[0], from[1], to[0], to[1], modeRef.current);
    if (changed) {
      setActivePreset("custom");
      onUnlockBadge("sculptor");
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    const pt = toGridCoords(event);
    lastPointRef.current = pt;
    paintBetween(pt, pt);
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const pt = toGridCoords(event);
    const prev = lastPointRef.current ?? pt;
    paintBetween(prev, pt);
    lastPointRef.current = pt;
  };

  const handlePointerEnd = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const handlePreset = (preset: WindPreset) => {
    const sim = simRef.current;
    if (!sim) return;
    const params = sim.applyPreset(preset);
    setNosePct(params.nosePct);
    setTailPct(params.tailPct);
    setActivePreset(preset);
    if (paused) setPaused(false);
  };

  const handleReset = () => {
    const sim = simRef.current;
    if (!sim) return;
    sim.applyPreset("bare");
    sim.resetFlow();
    sim.stepMany(20);
    setNosePct(0);
    setTailPct(0);
    setActivePreset("bare");
    setPaused(false);
    setMetrics(sim.getMetrics());
  };

  const handleNoseChange = (value: number) => {
    setNosePct(value);
    setActivePreset("custom");
    simRef.current?.applyParametric(value, tailPct);
  };

  const handleTailChange = (value: number) => {
    setTailPct(value);
    setActivePreset("custom");
    simRef.current?.applyParametric(nosePct, value);
  };

  const reductionRounded = Math.round(metrics.reductionPct);
  const deltaText =
    reductionRounded > 0
      ? `-${String(reductionRounded)}%`
      : reductionRounded < 0
        ? `+${String(Math.abs(reductionRounded))}%`
        : "0%";
  const progressValue = Math.max(0, Math.min(35, Math.round(metrics.reductionPct)));
  const hitStreamliner = metrics.settled && metrics.reductionPct >= STREAMLINER_PCT;
  const hitAi = metrics.settled && metrics.reductionPct >= AI_TARGET_PCT;

  return (
    <div className="lab-body">
      <p className="lab-intro">{copy.intro}</p>

      <div className="lab-stage-wrap">
        <canvas
          ref={canvasRef}
          width={512}
          height={224}
          className="lab-canvas wind-canvas"
          aria-label={copy.canvasLabel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        />
        <div className="lab-legend" aria-hidden="true">
          <span className="legend-item">
            <span className="legend-swatch swatch-cargo" />
            {copy.legendCargo}
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-fairing" />
            {copy.legendFairing}
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-vortex" />
            {copy.legendVortex}
          </span>
          <span className="legend-flow">{copy.flowDirection}</span>
        </div>
      </div>

      <div className="drag-scoreboard">
        <div className="drag-score-row">
          <span className="drag-score-label">{copy.dragLabel}</span>
          <span className="drag-score-value">
            <strong>{deltaText}</strong>{" "}
            <span className="drag-score-sub">
              ({metrics.ratio.toFixed(2)}x {copy.vsBare})
            </span>
          </span>
        </div>
        <progress
          className="drag-progress"
          value={progressValue}
          max={35}
          aria-label={copy.dragLabel}
        />
        <div className="drag-milestones">
          <span className="milestone is-reached">{copy.milestoneBare}</span>
          <span className={hitStreamliner ? "milestone is-reached" : "milestone"}>
            {copy.milestoneStreamliner}
          </span>
          <span className={hitAi ? "milestone is-reached" : "milestone"}>{copy.milestoneAi}</span>
        </div>
      </div>

      <div className="lab-controls-grid">
        <div className="lab-control-group">
          <button
            type="button"
            className="lab-btn"
            aria-pressed={toolMode === "paint"}
            onClick={() => {
              setToolMode("paint");
            }}
          >
            {copy.paint}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={toolMode === "erase"}
            onClick={() => {
              setToolMode("erase");
            }}
          >
            {copy.erase}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={paused}
            onClick={() => {
              setPaused((prev) => !prev);
            }}
          >
            {paused ? copy.play : copy.pause}
          </button>
        </div>

        <div className="lab-control-group">
          <button
            type="button"
            className="lab-btn"
            aria-pressed={activePreset === "bare"}
            onClick={() => {
              handlePreset("bare");
            }}
          >
            {copy.presetBare}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={activePreset === "wedge"}
            onClick={() => {
              handlePreset("wedge");
            }}
          >
            {copy.presetWedge}
          </button>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={activePreset === "teardrop"}
            onClick={() => {
              handlePreset("teardrop");
            }}
          >
            {copy.presetTeardrop}
          </button>
          <button type="button" className="lab-btn" onClick={handleReset}>
            {copy.reset}
          </button>
        </div>
      </div>

      <div className="lab-sliders">
        <div className="lab-slider">
          <div className="lab-slider-head">
            <label htmlFor={noseId}>{copy.noseLength}</label>
            <span className="lab-slider-val">{String(nosePct)}%</span>
          </div>
          <input
            id={noseId}
            type="range"
            min={0}
            max={100}
            step={5}
            value={nosePct}
            onChange={(event) => {
              handleNoseChange(Number(event.target.value));
            }}
          />
        </div>

        <div className="lab-slider">
          <div className="lab-slider-head">
            <label htmlFor={tailId}>{copy.tailTaper}</label>
            <span className="lab-slider-val">{String(tailPct)}%</span>
          </div>
          <input
            id={tailId}
            type="range"
            min={0}
            max={100}
            step={5}
            value={tailPct}
            onChange={(event) => {
              handleTailChange(Number(event.target.value));
            }}
          />
        </div>
      </div>

      <p className="lab-footer-link">
        <a href="https://zuhalsicimkaradavut.com/tunnel-taught/">
          {copy.fullTunnel} <span aria-hidden="true">→</span>
        </a>
      </p>
    </div>
  );
}
