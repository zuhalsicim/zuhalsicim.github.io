// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/**
 * Lazy-loaded F3 engine-style performance overlay. Built with plain DOM APIs and zero innerHTML so
 * it stays fully compliant with strict Trusted Types and CSP headers while costing 0 KB before use.
 */
const HISTORY_LEN = 60;

let root: HTMLElement | null = null;
let rafId = 0;
let clsTotal = 0;
let clsObserver: PerformanceObserver | null = null;
let keyHandler: ((event: KeyboardEvent) => void) | null = null;

function sumTransferredJsKb(): string {
  const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
  let total = 0;
  for (const entry of entries) {
    if (!entry.name.includes(".js")) continue;
    total += entry.transferSize > 0 ? entry.transferSize : entry.encodedBodySize;
  }
  return `${(total / 1024).toFixed(1)} KB`;
}

function makeRow(label: string): { readonly row: HTMLElement; readonly value: HTMLElement } {
  const row = document.createElement("div");
  row.className = "hud-row";
  const key = document.createElement("span");
  key.className = "hud-key";
  key.textContent = label;
  const value = document.createElement("span");
  value.className = "hud-val";
  value.textContent = "...";
  row.append(key, value);
  return { row, value };
}

function closeHud(): void {
  if (rafId !== 0) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
  if (clsObserver) {
    clsObserver.disconnect();
    clsObserver = null;
  }
  if (keyHandler) {
    window.removeEventListener("keydown", keyHandler);
    keyHandler = null;
  }
  root?.remove();
  root = null;
}

const HUD_LABELS = {
  en: {
    title: "ENGINE HUD · F3",
    aria: "Engine performance HUD",
    close: "Close HUD",
    frame: "Frame",
    dom: "DOM nodes",
    js: "JS (all chunks)",
    cls: "CLS",
    canvases: "Canvases",
    automaton: "Automaton",
    hint: "F3 / Esc closes · 0 KB until opened",
  },
  de: {
    title: "ENGINE-HUD · F3",
    aria: "Engine-Performance-HUD",
    close: "HUD schließen",
    frame: "Frame",
    dom: "DOM-Knoten",
    js: "JS (alle Chunks)",
    cls: "CLS",
    canvases: "Canvases",
    automaton: "Automat",
    hint: "F3 / Esc schließt · 0 KB bis geöffnet",
  },
  tr: {
    title: "ENGINE HUD · F3",
    aria: "Performans HUD katmanı",
    close: "HUD kapat",
    frame: "Kare",
    dom: "DOM düğümü",
    js: "JS (tüm parçalar)",
    cls: "CLS",
    canvases: "Canvas",
    automaton: "Otomat",
    hint: "F3 / Esc kapatır · açılana dek 0 KB",
  },
} as const;

function getLabels() {
  const lang = document.documentElement.lang;
  if (lang === "de") return HUD_LABELS.de;
  if (lang === "tr") return HUD_LABELS.tr;
  return HUD_LABELS.en;
}

function openHud(): void {
  if (root) return;
  const labels = getLabels();

  const panel = document.createElement("aside");
  panel.className = "engine-hud";
  panel.setAttribute("aria-label", labels.aria);

  const head = document.createElement("div");
  head.className = "hud-head";
  const title = document.createElement("span");
  title.className = "hud-title";
  title.textContent = labels.title;
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "hud-close";
  closeBtn.setAttribute("aria-label", labels.close);
  closeBtn.textContent = "x";
  closeBtn.addEventListener("click", closeHud);
  head.append(title, closeBtn);

  const canvas = document.createElement("canvas");
  canvas.className = "hud-graph";
  canvas.width = 180;
  canvas.height = 40;
  canvas.setAttribute("aria-hidden", "true");

  const fpsRow = makeRow(labels.frame);
  const domRow = makeRow(labels.dom);
  const jsRow = makeRow(labels.js);
  const clsRow = makeRow(labels.cls);
  const canvasRow = makeRow(labels.canvases);
  const bandRow = makeRow(labels.automaton);

  const hint = document.createElement("p");
  hint.className = "hud-hint";
  hint.textContent = labels.hint;

  panel.append(
    head,
    canvas,
    fpsRow.row,
    domRow.row,
    jsRow.row,
    clsRow.row,
    canvasRow.row,
    bandRow.row,
    hint,
  );
  document.body.append(panel);
  root = panel;

  clsTotal = 0;
  if (typeof PerformanceObserver !== "undefined") {
    try {
      clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & {
          value: number;
          hadRecentInput: boolean;
        })[]) {
          if (!entry.hadRecentInput) clsTotal += entry.value;
        }
      });
      clsObserver.observe({ type: "layout-shift", buffered: true });
    } catch {
      clsObserver = null;
    }
  }

  keyHandler = (event: KeyboardEvent) => {
    if (event.key === "Escape") closeHud();
  };
  window.addEventListener("keydown", keyHandler);

  const ctx = canvas.getContext("2d");
  const frameTimes: number[] = [];
  let last = performance.now();
  let ticks = 0;

  const drawGraph = () => {
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "rgba(8, 12, 24, 0.92)";
    ctx.fillRect(0, 0, w, h);

    // 16.67 ms (60 FPS) guide line.
    const targetY = h - (16.67 / 40) * h;
    ctx.strokeStyle = "rgba(127, 212, 160, 0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, targetY);
    ctx.lineTo(w, targetY);
    ctx.stroke();

    const barW = w / HISTORY_LEN;
    for (let i = 0; i < frameTimes.length; i++) {
      const dt = frameTimes[i] ?? 0;
      const barH = Math.min(h, Math.max(1, (dt / 40) * h));
      ctx.fillStyle = dt > 22 ? "#ff8a75" : dt > 17 ? "#f0b35c" : "#7fd4a0";
      ctx.fillRect(i * barW, h - barH, Math.max(1, barW - 0.5), barH);
    }
  };

  const loop = (now: number) => {
    const dt = Math.max(0.1, Math.min(250, now - last));
    last = now;
    frameTimes.push(dt);
    if (frameTimes.length > HISTORY_LEN) frameTimes.shift();
    ticks += 1;

    if (ticks % 4 === 0) {
      let sum = 0;
      for (const sample of frameTimes) sum += sample;
      const avg = sum / Math.max(1, frameTimes.length);
      const fps = Math.round(1000 / Math.max(1, avg));
      fpsRow.value.textContent = `${String(fps)} fps (${avg.toFixed(1)} ms)`;
      domRow.value.textContent = String(document.querySelectorAll("*").length);
      jsRow.value.textContent = sumTransferredJsKb();
      clsRow.value.textContent = clsTotal.toFixed(4);
      canvasRow.value.textContent = String(
        Math.max(0, document.querySelectorAll("canvas").length - 1),
      );
      const band = document.querySelector(".automaton")?.getAttribute("data-band") ?? "n/a";
      bandRow.value.textContent = band;
      drawGraph();
    }
    rafId = window.requestAnimationFrame(loop);
  };
  rafId = window.requestAnimationFrame(loop);
}

export function toggleEngineHud(): void {
  if (root) closeHud();
  else openHud();
}
