// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useMemo, useState } from "react";
import type { Lang } from "../data/types.ts";
import type { BadgeId } from "../lib/badges.ts";
import {
  buildSurfaceCodeLattice,
  decodeSurfaceCode,
  samplePhysicalErrors,
  type QecDistance,
  type QecPrecision,
} from "../sim/qec.ts";

interface Props {
  readonly lang: Lang;
  readonly onUnlockBadge: (id: BadgeId) => void;
}

const COPY = {
  en: {
    intro:
      "Click any data-qubit edge on the planar surface code to inject an X error, or sample random noise. The Union-Find peeling decoder extracts stabilizer defects and computes a minimum-weight correction chain in FP64 or FPGA-quantized INT8 LLR.",
    distanceLabel: "Code distance",
    precisionLabel: "LLR weights",
    fp64Label: "FP64 LLR",
    int8Label: "INT8 FPGA LLR",
    sampleBtn: "Random shot (p=0.05)",
    pairBtn: "2-qubit error chain",
    logicalBtn: "Logical X chain (fails)",
    clearBtn: "Clear lattice",
    defectsLabel: "Syndrome defects",
    errorsLabel: "Physical X errors",
    correctionLabel: "Decoder correction",
    statusClean: "Decoded cleanly (logical parity preserved)",
    statusFail: "Logical X failure (residual spans boundaries)",
    edgeHint:
      "Click edges to toggle physical X errors. Left and right dashed rails are logical X boundaries.",
    repoLink: "Open qec-compiler-verifier on GitHub",
    apiLink: "Try live Cloudflare Edge QEC API",
  },
  de: {
    intro:
      "Klicken Sie eine Daten-Qubit-Kante im planaren Surface Code an, um einen X-Fehler zu setzen, oder ziehen Sie Zufallsrauschen. Der Union-Find-Peeling-Decoder extrahiert Stabilisator-Defekte und berechnet die Korrekturkette in FP64 oder FPGA-quantisiertem INT8-LLR.",
    distanceLabel: "Code-Distanz",
    precisionLabel: "LLR-Gewichte",
    fp64Label: "FP64 LLR",
    int8Label: "INT8 FPGA LLR",
    sampleBtn: "Zufalls-Shot (p=0,05)",
    pairBtn: "2-Qubit-Fehlerkette",
    logicalBtn: "Logische X-Kette (scheitert)",
    clearBtn: "Gitter leeren",
    defectsLabel: "Syndrom-Defekte",
    errorsLabel: "Physische X-Fehler",
    correctionLabel: "Decoder-Korrektur",
    statusClean: "Sauber korrigiert (logische Parität erhalten)",
    statusFail: "Logischer X-Fehler (Restkette kreuzt Ränder)",
    edgeHint:
      "Kanten anklicken, um physische X-Fehler umzuschalten. Gestrichelte Linien markieren logische X-Ränder.",
    repoLink: "qec-compiler-verifier auf GitHub öffnen",
    apiLink: "Live-Cloudflare-Edge-QEC-API testen",
  },
  tr: {
    intro:
      "Düzlemsel yüzey kodunda herhangi bir veri kübiti kenarına tıklayarak X hatası ekleyin veya rastgele gürültü örnekleyin. Union-Find soyma çözücüsü sabitleyici kusurlarını çıkarır ve FP64 ya da FPGA nicemlenmiş INT8 LLR ile düzeltme zincirini hesaplar.",
    distanceLabel: "Kod mesafesi",
    precisionLabel: "LLR ağırlıkları",
    fp64Label: "FP64 LLR",
    int8Label: "INT8 FPGA LLR",
    sampleBtn: "Rastgele atış (p=0,05)",
    pairBtn: "2 kübitlik hata zinciri",
    logicalBtn: "Mantıksal X zinciri (başarısız)",
    clearBtn: "Örgüyü temizle",
    defectsLabel: "Sendrom kusurları",
    errorsLabel: "Fiziksel X hataları",
    correctionLabel: "Çözücü düzeltmesi",
    statusClean: "Temiz çözüldü (mantıksal parite korundu)",
    statusFail: "Mantıksal X hatası (artık zincir sınırları geçiyor)",
    edgeHint:
      "Fiziksel X hatalarını açıp kapatmak için kenarlara tıklayın. Kesikli çizgiler mantıksal X sınırlarıdır.",
    repoLink: "GitHub'da qec-compiler-verifier deposunu aç",
    apiLink: "Canlı Cloudflare Edge QEC API'sini dene",
  },
} as const;

export function QecLab({ lang, onUnlockBadge }: Props) {
  const copy = COPY[lang];
  const [distance, setDistance] = useState<QecDistance>(5);
  const [precision, setPrecision] = useState<QecPrecision>("int8");
  const [errors, setErrors] = useState<readonly number[]>([0, 6]);
  const [seedCounter, setSeedCounter] = useState(11);

  const lattice = useMemo(() => buildSurfaceCodeLattice(distance), [distance]);
  const result = useMemo(
    () => decodeSurfaceCode(distance, errors, precision),
    [distance, errors, precision],
  );

  useEffect(() => {
    if (result.errorEdges.length >= 2 && !result.logicalError) {
      onUnlockBadge("qec-decoder");
    }
  }, [result.errorEdges.length, result.logicalError, onUnlockBadge]);

  const errorSet = useMemo(() => new Set(result.errorEdges), [result.errorEdges]);
  const corrSet = useMemo(() => new Set(result.correctionEdges), [result.correctionEdges]);
  const defectSet = useMemo(() => new Set(result.syndromeDefects), [result.syndromeDefects]);

  const toggleEdge = (index: number) => {
    setErrors((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );
  };

  const handleDistance = (next: QecDistance) => {
    setDistance(next);
    setErrors(next === 3 ? [0] : [0, next + 1]);
  };

  const padX = 48;
  const padY = 32;
  const step = distance === 7 ? 46 : distance === 5 ? 60 : 84;
  const width = padX * 2 + distance * step;
  const height = padY * 2 + (distance - 1) * step;

  const nodePos = (
    node: number,
    fallbackRow: number,
  ): { readonly x: number; readonly y: number } => {
    if (node === lattice.bLeft) return { x: padX, y: padY + fallbackRow * step };
    if (node === lattice.bRight) return { x: padX + distance * step, y: padY + fallbackRow * step };
    const r = Math.floor(node / lattice.cols);
    const c = node % lattice.cols;
    return { x: padX + (c + 1) * step, y: padY + r * step };
  };

  return (
    <div className="lab-body">
      <div className="experiment-heading">
        <h3>
          {
            {
              en: "Which errors can the decoder miss?",
              de: "Welche Fehler kann der Decoder übersehen?",
              tr: "Çözücü hangi hataları gözden kaçırabilir?",
            }[lang]
          }
        </h3>
        <p>{copy.edgeHint}</p>
      </div>

      <div className="lab-controls">
        <div className="lab-control-group">
          <button
            type="button"
            className="lab-btn"
            onClick={() => {
              const nextSeed = seedCounter + 17;
              setSeedCounter(nextSeed);
              setErrors(samplePhysicalErrors(distance, 0.05, nextSeed));
            }}
          >
            {copy.sampleBtn}
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={() => {
              setErrors([0, distance + 1]);
            }}
          >
            {copy.pairBtn}
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={() => {
              const chain: number[] = [];
              for (let c = 0; c < distance; c++) chain.push(c);
              setErrors(chain);
            }}
          >
            {copy.logicalBtn}
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={() => {
              setErrors([]);
            }}
          >
            {copy.clearBtn}
          </button>
        </div>
      </div>

      <div className="lab-readout" role="status" aria-live="polite">
        <strong>{result.logicalError ? copy.statusFail : copy.statusClean}</strong>
        <span>
          {` · ${copy.errorsLabel}: ${String(result.errorEdges.length)} · ${copy.defectsLabel}: ${String(result.syndromeDefects.length)} · ${copy.correctionLabel}: ${String(result.correctionEdges.length)}`}
        </span>
      </div>

      <div className="lab-canvas-wrap">
        <svg
          viewBox={`0 0 ${String(width)} ${String(height)}`}
          role="img"
          aria-label={`Planar surface code d=${String(distance)} lattice`}
          style={{ width: "100%", maxWidth: "560px", height: "auto", display: "block" }}
        >
          <line
            x1={padX}
            y1={padY - 12}
            x2={padX}
            y2={height - padY + 12}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeDasharray="4 4"
            strokeWidth={2}
          />
          <line
            x1={padX + distance * step}
            y1={padY - 12}
            x2={padX + distance * step}
            y2={height - padY + 12}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeDasharray="4 4"
            strokeWidth={2}
          />

          {lattice.edges.map((edge) => {
            const p1 = nodePos(edge.u, edge.row);
            const p2 = nodePos(edge.v, edge.row);
            const hasErr = errorSet.has(edge.index);
            const hasCorr = corrSet.has(edge.index);
            const stroke =
              hasErr && hasCorr
                ? "#10b981"
                : hasErr
                  ? "#ef4444"
                  : hasCorr
                    ? "#3b82f6"
                    : "currentColor";
            const opacity = hasErr || hasCorr ? 0.95 : 0.25;
            const sw = hasErr || hasCorr ? 5 : 2.5;
            return (
              <g key={edge.index} style={{ cursor: "pointer" }}>
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={stroke}
                  strokeOpacity={opacity}
                  strokeWidth={sw}
                  strokeLinecap="round"
                />
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="transparent"
                  strokeWidth={18}
                  role="button"
                  tabIndex={0}
                  aria-label={`Toggle data qubit edge ${String(edge.index)}`}
                  onClick={() => {
                    toggleEdge(edge.index);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      toggleEdge(edge.index);
                    }
                  }}
                />
              </g>
            );
          })}

          {Array.from({ length: lattice.nChecks }, (_, checkIdx) => {
            const pos = nodePos(checkIdx, 0);
            const isDefect = defectSet.has(checkIdx);
            return (
              <circle
                key={checkIdx}
                cx={pos.x}
                cy={pos.y}
                r={isDefect ? 8 : 4.5}
                fill={isDefect ? "#f59e0b" : "currentColor"}
                fillOpacity={isDefect ? 1 : 0.45}
              />
            );
          })}
        </svg>
      </div>

      <details className="fold lab-options">
        <summary>
          {{ en: "Decoder settings", de: "Decoder-Einstellungen", tr: "Çözücü ayarları" }[lang]}
        </summary>
        <div className="lab-controls">
          {" "}
          <div className="lab-control-group" role="group" aria-label={copy.distanceLabel}>
            {([3, 5, 7] as const).map((d) => (
              <button
                key={d}
                type="button"
                className="lab-btn"
                aria-pressed={distance === d}
                onClick={() => {
                  handleDistance(d);
                }}
              >
                {`d=${String(d)}`}
              </button>
            ))}
          </div>
          <div className="lab-control-group" role="group" aria-label={copy.precisionLabel}>
            <button
              type="button"
              className="lab-btn"
              aria-pressed={precision === "fp64"}
              onClick={() => {
                setPrecision("fp64");
              }}
            >
              {copy.fp64Label}
            </button>
            <button
              type="button"
              className="lab-btn"
              aria-pressed={precision === "int8"}
              onClick={() => {
                setPrecision("int8");
              }}
            >
              {copy.int8Label}
            </button>
          </div>
        </div>
        <p>{copy.intro}</p>
      </details>
      <p className="lab-links">
        <a href="https://github.com/zuhalsicim/qec-compiler-verifier">{copy.repoLink}</a>
        {" · "}
        <a href="https://proof-api.sicimzuhal.workers.dev">{copy.apiLink}</a>
      </p>
    </div>
  );
}
