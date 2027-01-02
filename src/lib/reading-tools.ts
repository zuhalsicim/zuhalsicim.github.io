// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { grow, flip } from "../automaton/rule.ts";

function paginate(section: HTMLElement) {
  const rows = [...section.querySelectorAll("tbody tr")];
  const nav = section.querySelector<HTMLElement>(".page-controls");
  const [prev, next] = section.querySelectorAll<HTMLButtonElement>(".page-controls button");
  const tally = nav?.querySelector("span");
  const size = 7;
  if (!nav || !prev || !next || !tally || rows.length <= size) return;
  let offset = 0;
  function render() {
    rows.forEach((row, i) => row.toggleAttribute("hidden", i < offset || i >= offset + size));
  }
  const move = (delta: number) => {
    offset += delta;
    render();
    prev.disabled = offset === 0;
    next.disabled = offset + size >= rows.length;
    tally.textContent =
      String(offset + 1) +
      "–" +
      String(Math.min(rows.length, offset + size)) +
      " / " +
      String(rows.length);
  };
  nav.hidden = false;
  prev.addEventListener("click", () => {
    move(-size);
  });
  next.addEventListener("click", () => {
    move(size);
  });
  move(0);
}

export function enhanceReading(target: HTMLElement) {
  document.querySelectorAll<HTMLElement>(".pr-archive").forEach(paginate);
  const lab = target.querySelector<HTMLElement>("[data-rule-lab]");
  const button = lab?.querySelector<HTMLButtonElement>(".rule-board");
  const canvas = button?.querySelector("canvas");
  const ctx = canvas?.getContext("2d");
  const hint = lab?.querySelector<HTMLElement>("[data-hint]");
  const reset = lab?.querySelector<HTMLButtonElement>("[data-reset]");
  const question = target.querySelector<HTMLElement>("[data-question]");
  if (!lab || !button || !canvas || !ctx || !hint || !reset || !question) return;
  const columns = 51,
    height = 17,
    offset = columns,
    size = 32;
  let rule = 30;
  let rows = grow(rule, columns, 8);
  let changes: Uint8Array[] = [];
  let from = -1;
  let lit: number[] = [];
  let cursor = 0;
  const buttons = lab.querySelectorAll<HTMLButtonElement>("[data-rule-choice]");
  const paint = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const foreground = getComputedStyle(button).color;
    for (let x = 0; x < columns; x++) {
      for (let y = 0; y < height; y++) {
        const value = rows[x]?.[offset + y];
        const changed = changes[x - from]?.[offset + y];
        if (!value && !changed) continue;
        ctx.fillStyle = changed ? "#ffab60" : foreground;
        ctx.fillRect(x * size + 3, y * size + 3, 26, 26);
        if (changed && value) ctx.clearRect(x * size + 10, y * size + 10, 12, 12);
        if (button.matches(":focus-visible") && x * height + y === lit[cursor]) {
          ctx.strokeStyle = "#ffab60";
          ctx.lineWidth = 7;
          ctx.strokeRect(x * size + 4, y * size + 4, 24, 24);
        }
      }
    }
  };
  const setup = () => {
    rows = grow(rule, columns, 8);
    lit = [];
    rows.forEach((row, x) => {
      row.slice(offset, offset + height).forEach((value, y) => {
        if (value) lit.push(x * height + y);
      });
    });
    cursor = Math.floor(lit.length / 5);
    changes = [];
    from = -1;
    hint.textContent = hint.dataset.hint ?? "";
    reset.hidden = true;
    paint();
  };
  const select = (i: number) => {
    const x = Math.floor(i / height),
      y = (i % height) + offset;
    if (!rows[x]?.[y] || changes[x - from]?.[y]) return;
    changes = flip(rule, rows, x, y);
    from = x;
    cursor = lit.indexOf(i);
    reset.hidden = false;
    hint.textContent = hint.dataset.active ?? "";
    paint();
  };
  button.addEventListener("click", (e) => {
    if (e.detail === 0) {
      select(lit[cursor] ?? -1);
      return;
    }
    const box = canvas.getBoundingClientRect();
    const x = ((e.clientX - box.left) * columns) / box.width,
      y = ((e.clientY - box.top) * height) / box.height;
    const fx = x - Math.floor(x),
      fy = y - Math.floor(y);
    if (
      x < 0 ||
      y < 0 ||
      x >= columns ||
      y >= height ||
      Math.min(fx, fy, 1 - fx, 1 - fy) < 3 / size
    )
      return;
    select(Math.floor(x) * height + Math.floor(y));
  });
  button.addEventListener("keydown", (e) => {
    if (!["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 1;
    let remaining = lit.length;
    while (remaining-- > 0) {
      cursor = (cursor + step + lit.length) % lit.length;
      const cell = lit[cursor] ?? 0;
      if (!changes[Math.floor(cell / height) - from]?.[(cell % height) + offset]) break;
    }
    paint();
  });
  button.addEventListener("focus", paint);
  button.addEventListener("blur", paint);
  reset.addEventListener("click", () => {
    setup();
    button.focus({ preventScroll: true });
  });
  buttons.forEach((b) => {
    b.addEventListener("click", () => {
      rule = Number(b.dataset.ruleChoice);
      buttons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === b));
      });
      target
        .querySelectorAll<HTMLElement>("[data-rule-table]")
        .forEach((table) => (table.hidden = Number(table.dataset.ruleTable) !== rule));
      question.textContent = question.dataset.question?.replace("#", String(rule)) ?? "";
      setup();
    });
  });
  lab.hidden = false;
  setup();
}
