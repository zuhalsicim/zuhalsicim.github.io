// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut
/* global document, window, performance, HTMLCanvasElement, HTMLInputElement */

// Zero-dependency interactive labs for /for-games/.
// Uses canvas and DOM node creation only (no innerHTML) to satisfy trusted-types 'none'.

function initSuspensionLab() {
  const canvas = document.getElementById("susp-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const btnEuler = document.getElementById("susp-mode-euler");
  const btnSub = document.getElementById("susp-mode-sub");
  const btnCurb = document.getElementById("susp-curb");
  const btnSpike = document.getElementById("susp-spike");
  const btnReset = document.getElementById("susp-reset");
  const kInput = document.getElementById("susp-k");
  const cInput = document.getElementById("susp-c");
  const kVal = document.getElementById("susp-k-val");
  const cVal = document.getElementById("susp-c-val");
  const stateEl = document.getElementById("susp-state");
  const peakEl = document.getElementById("susp-peak");
  const energyEl = document.getElementById("susp-energy");
  const subEl = document.getElementById("susp-substeps");
  const noteEl = document.getElementById("susp-note");

  const MASS = 35; // kg unsprung wheel corner
  const HISTORY = 180;
  let mode = "sub";
  let k = 90000;
  let c = 1400;
  let x = 0;
  let v = 0;
  let road = 0;
  let pendingSpike = false;
  let peak = 0;
  let exploded = false;
  let lastSubsteps = 33;
  const xHist = new Array(HISTORY).fill(0);
  const roadHist = new Array(HISTORY).fill(0);
  const eHist = new Array(HISTORY).fill(0);

  function setStatus(text, cls) {
    if (!noteEl) return;
    noteEl.textContent = text;
    noteEl.className = cls ? `lab-status ${cls}` : "lab-status";
  }

  function reset() {
    x = 0;
    v = 0;
    road = 0;
    peak = 0;
    exploded = false;
    pendingSpike = false;
    xHist.fill(0);
    roadHist.fill(0);
    eHist.fill(0);
    setStatus("Reset. Hit the curb or trigger a 20 fps frame spike.", "");
  }

  function stepPhysics(dtFrame) {
    if (exploded) return;
    if (mode === "euler") {
      // Single explicit Euler step over the whole frame (classic game-physics blow-up).
      lastSubsteps = 1;
      const a = (k * (road - x) - c * v) / MASS;
      x += v * dtFrame;
      v += a * dtFrame;
    } else {
      const targetSubDt = 1 / 2000;
      const steps = Math.max(1, Math.min(200, Math.ceil(dtFrame / targetSubDt)));
      const dt = dtFrame / steps;
      lastSubsteps = steps;
      for (let i = 0; i < steps; i++) {
        const a = (k * (road - x) - c * v) / MASS;
        v += a * dt; // semi-implicit (symplectic) velocity first
        x += v * dt;
      }
    }

    if (!Number.isFinite(x) || !Number.isFinite(v) || Math.abs(x) > 5) {
      exploded = true;
      peak = Math.max(peak, Math.abs(Number.isFinite(x) ? x : 99));
      setStatus(
        "Solver exploded: explicit Euler injected energy during the step. Switch to 2000 Hz substepping and reset.",
        "is-warn",
      );
      return;
    }

    peak = Math.max(peak, Math.abs(x));
    const energy = 0.5 * MASS * v * v + 0.5 * k * (x - road) * (x - road);
    xHist.push(x);
    xHist.shift();
    roadHist.push(road);
    roadHist.shift();
    eHist.push(energy);
    eHist.shift();
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1;
    for (let y = 30; y < h; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Left diagram: spring-mass wheel corner
    const cx = 86;
    const baseY = 128;
    const pxPerM = 280;
    const clampedX = Math.max(-0.32, Math.min(0.32, x));
    const wheelY = baseY - clampedX * pxPerM;
    const roadY = baseY + 34 - road * pxPerM;

    // Top mount
    ctx.fillStyle = "#64748b";
    ctx.fillRect(cx - 28, 22, 56, 8);

    // Spring zig-zag
    ctx.strokeStyle = exploded ? "#ff8a75" : mode === "sub" ? "#5eead4" : "#f0b35c";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, 30);
    const coils = 7;
    for (let i = 1; i <= coils; i++) {
      const t = i / (coils + 1);
      const y = 30 + t * (wheelY - 46);
      const dx = i % 2 === 0 ? -12 : 12;
      ctx.lineTo(cx + dx, y);
    }
    ctx.lineTo(cx, wheelY - 16);
    ctx.stroke();

    // Wheel mass
    ctx.fillStyle = exploded ? "#c83e2b" : "#e2e8f0";
    ctx.beginPath();
    ctx.arc(cx, wheelY, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0b1120";
    ctx.beginPath();
    ctx.arc(cx, wheelY, 7, 0, Math.PI * 2);
    ctx.fill();

    // Road line
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(26, roadY);
    ctx.lineTo(146, roadY);
    ctx.stroke();

    // Right chart: road vs wheel displacement
    const plotX = 178;
    const plotW = w - plotX - 20;
    const midY = 108;

    // Road dashed trace
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let i = 0; i < HISTORY; i++) {
      const px = plotX + (i / (HISTORY - 1)) * plotW;
      const py = midY - (roadHist[i] ?? 0) * 260;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Wheel displacement trace
    ctx.strokeStyle = exploded ? "#ff8a75" : mode === "sub" ? "#5eead4" : "#f0b35c";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < HISTORY; i++) {
      const px = plotX + (i / (HISTORY - 1)) * plotW;
      const val = Math.max(-0.34, Math.min(0.34, xHist[i] ?? 0));
      const py = midY - val * 260;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Bottom energy sparkline
    const maxE = Math.max(100, ...eHist);
    ctx.strokeStyle = "rgba(142, 162, 255, 0.85)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < HISTORY; i++) {
      const px = plotX + (i / (HISTORY - 1)) * plotW;
      const py = h - 14 - Math.min(1, (eHist[i] ?? 0) / maxE) * 32;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText("Displacement (solid) vs road (dashed)", plotX, 20);
    ctx.fillText("Energy sparkline", plotX, h - 50);

    if (stateEl) {
      stateEl.textContent = exploded ? "BLEW UP" : "Stable";
      stateEl.className = exploded ? "stat-val is-bad" : "stat-val is-ok";
    }
    if (peakEl) peakEl.textContent = `${peak.toFixed(3)} m`;
    const latestE = eHist[eHist.length - 1] ?? 0;
    if (energyEl) energyEl.textContent = exploded ? "INF" : `${latestE.toFixed(1)} J`;
    if (subEl) subEl.textContent = String(lastSubsteps);
  }

  function updateButtons() {
    btnEuler?.classList.toggle("is-active", mode === "euler");
    btnSub?.classList.toggle("is-active", mode === "sub");
  }

  btnEuler?.addEventListener("click", () => {
    mode = "euler";
    updateButtons();
    reset();
    road = 0.12;
    setStatus("Explicit Euler active at 60 Hz. Try hitting a 20 fps frame spike.", "");
  });
  btnSub?.addEventListener("click", () => {
    mode = "sub";
    updateButtons();
    reset();
    road = 0.12;
    setStatus("Substepped semi-implicit Euler active at 2000 Hz.", "is-ok");
  });
  btnCurb?.addEventListener("click", () => {
    if (exploded) reset();
    road = road > 0.05 ? 0 : 0.12;
    setStatus(road > 0.05 ? "Hit 12 cm curb." : "Dropped off curb.", "");
  });
  btnSpike?.addEventListener("click", () => {
    if (exploded) reset();
    road = 0.12;
    pendingSpike = true;
  });
  btnReset?.addEventListener("click", reset);

  kInput?.addEventListener("input", () => {
    if (!(kInput instanceof HTMLInputElement)) return;
    k = Number(kInput.value);
    if (kVal) kVal.textContent = `${k.toLocaleString("en-US")} N/m`;
  });
  cInput?.addEventListener("input", () => {
    if (!(cInput instanceof HTMLInputElement)) return;
    c = Number(cInput.value);
    if (cVal) cVal.textContent = `${c.toLocaleString("en-US")} N·s/m`;
  });

  // Start with a subtle live curb step already visible.
  road = 0.12;
  let lastTs = performance.now();
  function tick(ts) {
    const dt = pendingSpike ? 0.05 : Math.min(0.025, Math.max(0.008, (ts - lastTs) / 1000));
    lastTs = ts;
    if (pendingSpike) {
      pendingSpike = false;
      setStatus(
        mode === "euler"
          ? "Injected one 50 ms frame hitch into Explicit Euler."
          : "Injected one 50 ms frame hitch into 2000 Hz substepping: stayed stable.",
        mode === "sub" ? "is-ok" : "",
      );
    }
    stepPhysics(dt);
    draw();
    window.requestAnimationFrame(tick);
  }
  window.requestAnimationFrame(tick);
}

function initVramLab() {
  const canvas = document.getElementById("vram-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const ARENA_KB = 16384; // 16 MB
  const btnFirst = document.getElementById("vram-fit-first");
  const btnBest = document.getElementById("vram-fit-best");
  const btnTex = document.getElementById("vram-add-tex");
  const btnMesh = document.getElementById("vram-add-mesh");
  const btnScratch = document.getElementById("vram-add-scratch");
  const btnRt = document.getElementById("vram-add-rt");
  const btnFrag = document.getElementById("vram-frag");
  const btnFreeRand = document.getElementById("vram-free-rand");
  const btnReset = document.getElementById("vram-reset");
  const usedEl = document.getElementById("vram-used");
  const holeEl = document.getElementById("vram-hole");
  const fragEl = document.getElementById("vram-frag-pct");
  const invEl = document.getElementById("vram-inv");
  const statusEl = document.getElementById("vram-status");
  const blocksEl = document.getElementById("vram-blocks");

  const COLORS = {
    Texture: "#0d9488",
    Mesh: "#3b82f6",
    Scratch: "#d97706",
    Target: "#e04c3a",
  };

  let strategy = "first";
  let nextId = 1;
  /** @type {Array<{id:number,kind:string,offset:number,size:number,align:number}>} */
  let blocks = [];

  function alignUp(offset, align) {
    return Math.ceil(offset / align) * align;
  }

  function freeHoles() {
    const sorted = [...blocks].sort((a, b) => a.offset - b.offset);
    const holes = [];
    let cursor = 0;
    for (const blk of sorted) {
      if (blk.offset > cursor) holes.push({ start: cursor, end: blk.offset });
      cursor = blk.offset + blk.size;
    }
    if (cursor < ARENA_KB) holes.push({ start: cursor, end: ARENA_KB });
    return holes;
  }

  function findSlot(size, align) {
    const holes = freeHoles();
    let best = null;
    for (const hole of holes) {
      const start = alignUp(hole.start, align);
      const end = start + size;
      if (end > hole.end) continue;
      if (strategy === "first") return { offset: start, waste: hole.end - end };
      const waste = hole.end - end;
      if (!best || waste < best.waste) best = { offset: start, waste };
    }
    return best;
  }

  function setStatus(text, cls) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = cls ? `lab-status ${cls}` : "lab-status";
  }

  function checkInvariants() {
    const sorted = [...blocks].sort((a, b) => a.offset - b.offset);
    let overlaps = 0;
    let misaligned = 0;
    for (let i = 0; i < sorted.length; i++) {
      const a = sorted[i];
      if (!a) continue;
      if (a.offset % a.align !== 0 || a.offset < 0 || a.offset + a.size > ARENA_KB) misaligned += 1;
      const b = sorted[i + 1];
      if (b && a.offset + a.size > b.offset) overlaps += 1;
    }
    return { overlaps, misaligned };
  }

  function allocate(kind, size, align) {
    const slot = findSlot(size, align);
    if (!slot) {
      const totalFree = ARENA_KB - blocks.reduce((s, b) => s + b.size, 0);
      if (totalFree >= size) {
        setStatus(
          `OOM despite ${(totalFree / 1024).toFixed(1)} MB free: no contiguous aligned hole fits ${(size / 1024).toFixed(1)} MB (${align} KB align).`,
          "is-warn",
        );
      } else {
        setStatus(
          `Out of memory: need ${(size / 1024).toFixed(1)} MB, only ${(totalFree / 1024).toFixed(1)} MB free.`,
          "is-warn",
        );
      }
      render();
      return false;
    }
    blocks.push({ id: nextId++, kind, offset: slot.offset, size, align });
    setStatus(
      `Allocated ${kind} #${String(nextId - 1)} at ${(slot.offset / 1024).toFixed(2)} MB.`,
      "is-ok",
    );
    render();
    return true;
  }

  function triggerFragmentation() {
    blocks = [];
    nextId = 1;
    // Alternate 2 MB textures and 1 MB meshes across the full 16 MB arena, then free textures.
    const seq = [
      ["Texture", 2048, 64],
      ["Mesh", 1024, 256],
      ["Texture", 2048, 64],
      ["Mesh", 1024, 256],
      ["Texture", 2048, 64],
      ["Mesh", 1024, 256],
      ["Texture", 2048, 64],
      ["Mesh", 1024, 256],
      ["Texture", 2048, 64],
      ["Mesh", 1024, 256],
      ["Texture", 1024, 64],
    ];
    for (const [kind, size, align] of seq) allocate(kind, size, align);
    blocks = blocks.filter((blk) => blk.kind === "Mesh");
    setStatus(
      "Fragmented: 11.0 MB is free across isolated holes (max 2.0 MB), so + Target (4 MB) hits OOM.",
      "is-warn",
    );
    render();
  }

  function render() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, w, h);

    // Subtle 1 MB grid ticks
    ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
    ctx.lineWidth = 1;
    ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillStyle = "#94a3b8";
    for (let mb = 0; mb <= 16; mb += 2) {
      const x = (mb / 16) * (w - 2) + 1;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h - 18);
      ctx.stroke();
      const label = `${mb} MB`;
      ctx.fillText(label, mb === 16 ? x - 34 : x + 3, h - 5);
    }

    // Draw live blocks
    for (const blk of blocks) {
      const x0 = (blk.offset / ARENA_KB) * (w - 2) + 1;
      const bw = Math.max(4, (blk.size / ARENA_KB) * (w - 2) - 1);
      ctx.fillStyle = COLORS[blk.kind] ?? "#64748b";
      ctx.fillRect(x0, 12, bw, h - 38);
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1;
      ctx.strokeRect(x0 + 0.5, 12.5, Math.max(1, bw - 1), h - 39);
      if (bw > 44) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
        ctx.fillText(`${blk.kind[0]}${blk.id}`, x0 + 6, 38);
      }
    }

    const usedKb = blocks.reduce((s, b) => s + b.size, 0);
    const freeKb = ARENA_KB - usedKb;
    const holes = freeHoles();
    let maxHole = 0;
    for (const hole of holes) maxHole = Math.max(maxHole, hole.end - hole.start);
    const fragPct = freeKb > 0 ? Math.round((1 - maxHole / freeKb) * 100) : 0;
    const inv = checkInvariants();

    if (usedEl)
      usedEl.textContent = `${(usedKb / 1024).toFixed(1)} / ${(freeKb / 1024).toFixed(1)} MB`;
    if (holeEl) holeEl.textContent = `${(maxHole / 1024).toFixed(1)} MB`;
    if (fragEl) {
      fragEl.textContent = `${String(fragPct)}%`;
      fragEl.className = fragPct >= 40 ? "stat-val is-bad" : "stat-val";
    }
    if (invEl) {
      const ok = inv.overlaps === 0 && inv.misaligned === 0;
      invEl.textContent = ok
        ? "0 overlaps · all aligned"
        : `${inv.overlaps} overlap / ${inv.misaligned} align`;
      invEl.className = ok ? "stat-val is-ok" : "stat-val is-bad";
    }

    if (blocksEl) {
      const chips = [];
      for (const blk of blocks) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "block-chip";
        chip.textContent = `Free ${blk.kind} #${blk.id} (${(blk.size / 1024).toFixed(1)} MB)`;
        chip.addEventListener("click", () => {
          blocks = blocks.filter((item) => item.id !== blk.id);
          setStatus(`Freed ${blk.kind} #${blk.id}.`, "");
          render();
        });
        chips.push(chip);
      }
      blocksEl.replaceChildren(...chips);
    }
  }

  canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    const frac = (event.clientX - rect.left) / Math.max(1, rect.width);
    const kb = frac * ARENA_KB;
    const hit = blocks.find((b) => kb >= b.offset && kb <= b.offset + b.size);
    if (!hit) return;
    blocks = blocks.filter((item) => item.id !== hit.id);
    setStatus(`Freed ${hit.kind} #${hit.id}.`, "");
    render();
  });

  btnFirst?.addEventListener("click", () => {
    strategy = "first";
    btnFirst.classList.add("is-active");
    btnBest?.classList.remove("is-active");
  });
  btnBest?.addEventListener("click", () => {
    strategy = "best";
    btnBest.classList.add("is-active");
    btnFirst?.classList.remove("is-active");
  });
  btnTex?.addEventListener("click", () => allocate("Texture", 2048, 64));
  btnMesh?.addEventListener("click", () => allocate("Mesh", 1024, 256));
  btnScratch?.addEventListener("click", () => allocate("Scratch", 512, 64));
  btnRt?.addEventListener("click", () => allocate("Target", 4096, 256));
  btnFrag?.addEventListener("click", triggerFragmentation);
  btnFreeRand?.addEventListener("click", () => {
    if (blocks.length === 0) return;
    const idx = Math.floor(Math.random() * blocks.length);
    const [removed] = blocks.splice(idx, 1);
    if (removed) setStatus(`Freed ${removed.kind} #${removed.id}.`, "");
    render();
  });
  btnReset?.addEventListener("click", () => {
    blocks = [];
    nextId = 1;
    setStatus("Heap cleared. 16.0 MB contiguous free.", "is-ok");
    render();
  });

  // Start with a realistic initial frame so the ribbon is immediately informative.
  allocate("Texture", 2048, 64);
  allocate("Mesh", 1024, 256);
  allocate("Scratch", 512, 64);
  allocate("Target", 4096, 256);
}

initSuspensionLab();
initVramLab();
