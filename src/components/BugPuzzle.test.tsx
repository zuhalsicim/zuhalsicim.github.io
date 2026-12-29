// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { BugPuzzle } from "./BugPuzzle.tsx";

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("BugPuzzle", () => {
  it("gives a hint on a valid line and reveals the failure mode on the buggy line", () => {
    render(<BugPuzzle />);

    fireEvent.click(screen.getByRole("button", { name: /rhs1 = rhs\(v\)/ }));
    expect(screen.getByText(/standard RK4/i)).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: /v4 = make_incompressible\(v \+ dt \* rhs2\)/ }),
    );
    expect(screen.getByText(/order 3\.05 instead of 4/i)).toBeTruthy();
    expect(screen.getByText(/Failing input:/i)).toBeTruthy();
  });

  it("loads the six extra upstream bugs and tracks first-try solves", async () => {
    render(<BugPuzzle />);

    const qiskitLine = await screen.findByRole("button", {
      name: /unroll_3q_or_more\(dag, target, synthesis_state\)\?;/,
    });
    fireEvent.click(qiskitLine);
    expect(screen.getByText(/Qiskit\/qiskit#17753/)).toBeTruthy();
    expect(screen.getByText("First try")).toBeTruthy();
    expect(screen.getByText("Solved 1 / 8 · First try: 1")).toBeTruthy();

    const z3Line = await screen.findByRole("button", {
      name: /strchr\(str, ' '\) == nullptr/,
    });
    fireEvent.click(z3Line);
    expect(screen.getByText(/Z3Prover\/z3#12293/)).toBeTruthy();
    expect(screen.getByText("Solved 2 / 8 · First try: 2")).toBeTruthy();
  });

  it("renders German prompts and feedback when lang is de", () => {
    render(<BugPuzzle lang="de" />);

    fireEvent.click(screen.getByRole("button", { name: /rhs1 = rhs\(v\)/ }));
    expect(screen.getByText(/Zeile 1:/)).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: /v4 = make_incompressible\(v \+ dt \* rhs2\)/ }),
    );
    expect(screen.getByText(/3,05 statt 4/)).toBeTruthy();
  });

  it("renders Turkish prompts and feedback when lang is tr", () => {
    render(<BugPuzzle lang="tr" />);

    fireEvent.click(screen.getByRole("button", { name: /rhs1 = rhs\(v\)/ }));
    expect(screen.getByText(/Satır 1:/)).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: /v4 = make_incompressible\(v \+ dt \* rhs2\)/ }),
    );
    expect(screen.getByText(/4 yerine 3,05/)).toBeTruthy();
  });
});
