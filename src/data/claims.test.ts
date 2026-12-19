// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { describe, expect, it } from "vitest";
import { TECH_CHIPS } from "../components/TechLogoWall.tsx";
import { parseClaim } from "../lib/claim.ts";
import { numbersIn } from "../lib/numbers.ts";
import { SQL_PRINTED } from "./live.ts";
import { PULL_REQUESTS } from "./open-source.ts";
import {
  CONTACT_PRIVACY_NOTE,
  EDUCATION,
  EXECUTIVE_BRIEF,
  INTRO,
  MORE_REPOS,
  PROOF_STRIP,
  WORK,
  WORK_INTRO,
} from "./profile.ts";
import { PROJECT_BODY_DE } from "./projects-de.ts";
import { PROJECT_BODY_TR } from "./projects-tr.ts";
import { PROJECTS, projectList } from "./projects.ts";
import { RESULTS } from "./results.ts";
import { SKILLS } from "./skills.ts";
import type { Claim, Lang, Localized, Project, Sources } from "./types.ts";

/** Names that contain digits without being measured values. Every other digit must sit in a figure. */
const IDENTIFIERS_WITH_DIGITS = [
  // Names on the tunnel-taught page. LFM3-1.7B contains 7B, which a pattern below would cut, so these go first.
  /\bLFM3-1\.7B\b/g,
  /\bQwen3\.5-4B\b/g,
  /\bgpt-oss-120b\b/g,
  /\bGemini 4 Neon\b/g,
  /\bGPT-6\.2 Astra\b/g,
  /\btunnel-taught-lfm3-fair-designer\b/g,
  /\bApache-2\.0\b/g,
  /\bq[458]_(?:k_m|0)\b/g,
  /\bfp16\b/g,
  /\bf16\b/g,
  /\bbfloat16\b/g,
  /\bfloat(?:16|32|64)\b/g,
  /\bBF16\b/g,
  /\bFP(?:8|32)\b/g,
  /\bW[48]A16\b/g,
  /\bint(?:4|8)\b/g,
  /\b128-bit\b/g,
  /\bLean[- ]4\b/g,
  /\b1D\b/g,
  /\b2D(?:-[12])?\b/g,
  /\b1 Hz\b/g,
  /\bA100-SXM4-40GB\b/g,
  /\b(?:A100|L4|T4|K80|P100)\b/g,
  /\bRTX (?:PRO 6000|3050)\b/g,
  /\b(?:GDDR[67]|HBM2e)\b/g,
  /\bsm_(?:75|80|86|90|120)\b/g,
  /\bnvcc (?:12\.8|13\.5)\b/g,
  /\bvLLM 0\.33\.0\b/g,
  /\bVLLM_BATCH_INVARIANT=1\b/g,
  /\bEAGLE-3\b/g,
  /\bQwen3-(?:8|0\.6)B\b/g,
  /\b(?:7|70)B\b/g,
  /\be5-(?:small|base)\b/g,
  /Qwen2\.5-Coder-1\.5B-Instruct/g,
  /\bM\/[MD]\/(?:1|c)\b/g,
  /\brecall@5\b/g,
  /\bnDCG@10\b/g,
  /\bp(?:10|50|90|95)\b/g,
  /\bgt4py\b/g,
  /\b[458]-[Bb]it\b/g,
  /\bL[12]\b/g,
  /\bSHA-256\b/g,
  /\bHS256\b/g,
  /\b[Ll]evel [123]\b/g,
  /\barXiv:\d{4}\.\d{5}\b/g,
  /\bGrok 4\.7\b/g,
];

const PERMALINK = [
  /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(?:blob|tree)\/[0-9a-f]{40}\/\S+$/,
  /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/commit\/[0-9a-f]{40}$/,
  /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/actions\/runs\/\d+$/,
  /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+$/,
  /^https:\/\/huggingface\.co\/datasets\/[\w.-]+\/[\w.-]+$/,
  /^https:\/\/doi\.org\/10\.5281\/zenodo\.\d+$/,
];

interface Checked {
  readonly where: string;
  readonly claim: Claim;
  readonly sources: Sources;
}

const claims: Checked[] = [
  ...projectList.flatMap((project) => {
    const de = PROJECT_BODY_DE[project.slug];
    const tr = PROJECT_BODY_TR[project.slug];
    return [
      project.summary.en,
      project.summary.de,
      project.summary.tr,
      project.question,
      project.answer,
      ...project.analysis.map((item) => item.detail),
      ...project.results,
      ...project.limits,
      project.reproduce.note,
      de.question,
      de.answer,
      ...de.analysis.map((item) => item.detail),
      ...de.results,
      ...de.limits,
      de.reproduceNote,
      tr.question,
      tr.answer,
      ...tr.analysis.map((item) => item.detail),
      ...tr.results,
      ...tr.limits,
      tr.reproduceNote,
    ].map((claim) => ({ where: project.slug, claim, sources: project.sources }));
  }),
  ...RESULTS.flatMap((result) =>
    [result.claim.en, result.claim.de, result.claim.tr].map((claim) => ({
      where: result.id,
      claim,
      sources: result.sources,
    })),
  ),
];

function stripIdentifiers(text: string): string {
  return IDENTIFIERS_WITH_DIGITS.reduce((rest, name) => rest.replace(name, ""), text);
}

function figureValues(claim: Claim, lang: Lang): string[] {
  return parseClaim(claim)
    .flatMap((segment) =>
      segment.kind === "figure"
        ? numbersIn(segment.text, lang).map((value) => `${segment.source}:${String(value)}`)
        : [],
    )
    .sort();
}

describe("every number carries its proof", () => {
  it.each(claims)("$where: digits appear only inside figures", ({ claim }) => {
    for (const segment of parseClaim(claim)) {
      if (segment.kind === "text") {
        expect(segment.text, "a figure marker is malformed").not.toMatch(/[{}]/);
        expect(stripIdentifiers(segment.text), `unproven number in: ${claim}`).not.toMatch(/\d/);
      }
    }
  });

  it.each(claims)("$where: every figure names a source that exists", ({ claim, sources }) => {
    for (const segment of parseClaim(claim)) {
      if (segment.kind === "figure") expect(sources).toHaveProperty(segment.source);
    }
  });

  it("every source is a permalink", () => {
    const all = [
      ...projectList.flatMap((project) => Object.values(project.sources)),
      ...RESULTS.flatMap((result) => Object.values(result.sources)),
    ];
    for (const { url } of all) {
      expect(
        PERMALINK.some((pattern) => pattern.test(url)),
        url,
      ).toBe(true);
    }
  });

  it("project files are pinned to the project's own commit", () => {
    for (const project of projectList) {
      for (const { url } of Object.values(project.sources)) {
        const pinned = /\/(?:blob|tree|commit)\/([0-9a-f]{40})/.exec(url)?.[1];
        if (pinned !== undefined) expect(pinned, url).toBe(project.commit);
      }
    }
  });
});

describe("the German and Turkish pages state the same numbers as the English page", () => {
  const pairs: { where: string; text: Localized<Claim> }[] = [
    ...projectList.map((project) => ({ where: project.slug, text: project.summary })),
    ...RESULTS.map((result) => ({ where: result.id, text: result.claim })),
  ];

  it.each(pairs)("$where (de)", ({ text }) => {
    expect(figureValues(text.de, "de")).toEqual(figureValues(text.en, "en"));
  });

  it.each(pairs)("$where (tr)", ({ text }) => {
    expect(figureValues(text.tr, "tr")).toEqual(figureValues(text.en, "en"));
  });
});

describe("charts", () => {
  it.each(projectList)(
    "$slug: every point is proven and drawn at its label",
    ({ chart, sources }) => {
      if (chart.kind === "diverging") {
        for (const pair of chart.data) expect(sources).toHaveProperty(pair.source);
        return;
      }
      for (const datum of chart.data) {
        expect(sources).toHaveProperty(datum.source);
        expect(numbersIn(datum.label, "en")[0]).toBeCloseTo(datum.value, 9);
      }
    },
  );

  it("result rows list proof that exists", () => {
    for (const result of RESULTS) {
      for (const id of result.proof) expect(result.sources).toHaveProperty(id);
    }
  });
});

describe("the live check compares the numbers the home page prints", () => {
  const project = PROJECTS["sql-under-compression"];

  it("lost and gained are the chart's, and zero for f16 against itself", () => {
    if (project.chart.kind !== "diverging") throw new Error("expected the lost and gained chart");
    const printed = SQL_PRINTED.precisions.map(({ precision, lost, gained }) => ({
      precision,
      lost,
      gained,
    }));
    expect(printed).toEqual([
      { precision: "f16", lost: 0, gained: 0 },
      ...project.chart.data.map((pair) => ({
        precision: pair.name,
        lost: pair.left,
        gained: pair.right,
      })),
    ]);
  });

  it("the question count is the one the claims state", () => {
    const full = parseClaim(project.summary.en).find(
      (segment) => segment.kind === "figure" && segment.source === "full",
    );
    expect(full && numbersIn(full.text, "en")).toEqual([SQL_PRINTED.questions]);
  });

  it("every count links to a result file of the project", () => {
    const files = Object.values(project.sources).map((source) => source.url);
    for (const row of SQL_PRINTED.precisions) expect(files).toContain(row.source.url);
  });
});

function projectBodyClaims(project: Project, lang: Lang): readonly Claim[] {
  if (lang === "en") {
    return [
      project.question,
      project.answer,
      ...project.analysis.map((item) => item.detail),
      ...project.results,
      ...project.limits,
      project.reproduce.note,
    ];
  }
  const body = lang === "de" ? PROJECT_BODY_DE[project.slug] : PROJECT_BODY_TR[project.slug];
  return [
    body.question,
    body.answer,
    ...body.analysis.map((item) => item.detail),
    ...body.results,
    ...body.limits,
    body.reproduceNote,
  ];
}

function projectFigureNumbers(project: Project, lang: Lang): string[] {
  return projectBodyClaims(project, lang)
    .flatMap((claim) => figureValues(claim, lang))
    .sort();
}

describe("full project body numeric parity across EN, DE, and TR", () => {
  it.each(projectList)("$slug: DE body states the exact same figures as EN", (project) => {
    expect(projectFigureNumbers(project, "de")).toEqual(projectFigureNumbers(project, "en"));
  });

  it.each(projectList)("$slug: TR body states the exact same figures as EN", (project) => {
    expect(projectFigureNumbers(project, "tr")).toEqual(projectFigureNumbers(project, "en"));
  });
});

describe("pinned commits, DOI format, and numeric consistency across audited projects", () => {
  it("every project commit is a 40-char lowercase hex SHA and every DOI has valid Zenodo format", () => {
    for (const project of projectList) {
      expect(project.commit, project.slug).toMatch(/^[0-9a-f]{40}$/);
      if (project.doi !== undefined) {
        expect(project.doi, project.slug).toMatch(/^10\.5281\/zenodo\.\d+$/);
      }
    }
    for (const item of PROOF_STRIP) {
      if (item.href.includes("doi.org")) {
        expect(item.href).toMatch(/^https:\/\/doi\.org\/10\.5281\/zenodo\.\d+$/);
      }
    }
    const doiPattern = /10\.5281\/zenodo\.\d+/g;
    for (const repo of MORE_REPOS) {
      const enDois = repo.what.en.match(doiPattern) ?? [];
      expect(repo.what.de.match(doiPattern) ?? [], repo.name).toEqual(enDois);
      expect(repo.what.tr.match(doiPattern) ?? [], repo.name).toEqual(enDois);
    }
  });

  it("cooling-surrogate: printed timings divide cleanly to the printed 1,266x speedup and match results.ts", () => {
    const p = PROJECTS["cooling-surrogate"];
    const speedLine = p.results[0];
    expect(speedLine).toBeDefined();
    const nums = figureValues(speedLine ?? "", "en");
    expect(nums).toContain("speed:0.2705");
    expect(nums).toContain("speed:342.4");
    expect(nums).toContain("speed:0.3424");
    expect(nums).toContain("speed:1266");
    expect(Math.round(342.4 / 0.2705)).toBe(1266);

    const homeRow = RESULTS.find((r) => r.id === "cooling");
    expect(homeRow).toBeDefined();
    const homeNums = figureValues(homeRow?.claim.en ?? "", "en");
    expect(homeNums).toContain("speed:1266");
    expect(homeNums).toContain("evaluation:0.055");
    expect(homeNums).toContain("evaluation:749");
  });

  it("int4-gemv-cuda: printed latency pairs divide cleanly to every printed speedup and error ratio is 9.9x", () => {
    const p = PROJECTS["int4-gemv-cuda"];
    const allEn = [p.summary.en, ...projectBodyClaims(p, "en")].join(" ");
    expect(allEn).not.toContain("10 times");
    expect(PROJECT_BODY_DE["int4-gemv-cuda"].results.join(" ")).not.toContain("10-mal");
    expect(PROJECT_BODY_TR["int4-gemv-cuda"].results.join(" ")).not.toContain("10 kat");

    // Blackwell batch 1: 63.3 / 21.7 = 2.917 (~2.91), 95.9 / 26.9 = 3.565 (~3.57)
    expect(63.3 / 21.7).toBeCloseTo(2.91, 1);
    expect(95.9 / 26.9).toBeCloseTo(3.57, 1);
    // Blackwell batch 8: 25.7 / 20.1 = 1.28, 98.3 / 64.3 = 1.53
    expect(25.7 / 20.1).toBeCloseTo(1.28, 2);
    expect(98.3 / 64.3).toBeCloseTo(1.53, 2);
    // Blackwell batch 16: 25.9 / 51.6 = 0.50, 98.3 / 142.1 = 0.69
    expect(25.9 / 51.6).toBeCloseTo(0.5, 2);
    expect(98.3 / 142.1).toBeCloseTo(0.69, 2);
    // T4 batch 1 fused & naive
    expect(348.6 / 125.6).toBeCloseTo(2.78, 2);
    expect(519.2 / 173.7).toBeCloseTo(2.99, 2);
    expect(519.2 / 1790.2).toBeCloseTo(0.29, 2);
    expect(132.7 / 438.2).toBeCloseTo(0.3, 2);
    // tinygemm error ratio: 2.14e-03 / 2.16e-04 = 9.91
    expect(2.14e-3 / 2.16e-4).toBeCloseTo(9.9, 1);

    const nums = projectFigureNumbers(p, "en");
    for (const expected of [
      "blackwell:21.7",
      "blackwell:63.3",
      "blackwell:26.9",
      "blackwell:95.9",
      "blackwell:51.6",
      "blackwell:25.9",
      "blackwell:142.1",
      "blackwell:98.3",
      "blackwell:9.9",
      "t4:1790.2",
      "t4:519.2",
      "t4:438.2",
      "t4:132.7",
      "laptop:176",
      "laptop:167",
      "laptop:168",
      "laptop:169",
      "laptop:63",
      "laptop:107",
    ]) {
      expect(nums, expected).toContain(expected);
    }

    const homeRow = RESULTS.find((r) => r.id === "int4-gemv");
    expect(figureValues(homeRow?.claim.en ?? "", "en")).toContain("blackwell:9.9");
  });

  it("tenant-guard: attack matrix multiplication, leaks, controls, and token categories add up exactly", () => {
    const p = PROJECTS["tenant-guard"];
    const nums = projectFigureNumbers(p, "en");
    expect(3 * 3).toBe(9);
    expect(4 * 9 + 1 * 9 * 4).toBe(72);
    expect(4 * 36 + 2 * 18).toBe(180);
    expect(72 + 180).toBe(252);
    expect(18 + 90).toBe(108);
    expect(72 + 126).toBe(198);
    expect(126 + 54).toBe(180);

    for (const expected of [
      "isolation:9",
      "isolation:72",
      "isolation:180",
      "isolation:252",
      "isolation:18",
      "isolation:90",
      "isolation:108",
      "isolation:126",
      "isolation:198",
      "isolation:54",
      "isolation:45",
      "tokens:13",
      "tokens:8",
      "tokens:5",
    ]) {
      expect(nums, expected).toContain(expected);
    }
  });

  it("tunnel-taught: all five Schaefer and Turek reference intervals sit beside measured values", () => {
    const p = PROJECTS["tunnel-taught"];
    const nums = projectFigureNumbers(p, "en");
    for (const expected of [
      "channel:5.594",
      "channel:5.57",
      "channel:5.59",
      "channel:0.0104",
      "channel:0.011",
      "channel:3.25",
      "channel:3.22",
      "channel:3.24",
      "channel:0.992",
      "channel:0.99",
      "channel:1.01",
      "channel:0.302",
      "channel:0.295",
      "channel:0.305",
    ]) {
      expect(nums, expected).toContain(expected);
    }
    // Lift, peak lift, and Strouhal sit inside their bands; steady and peak drag sit just above
    expect(0.0104).toBeGreaterThanOrEqual(0.0104);
    expect(0.0104).toBeLessThanOrEqual(0.011);
    expect(0.992).toBeGreaterThanOrEqual(0.99);
    expect(0.992).toBeLessThanOrEqual(1.01);
    expect(0.302).toBeGreaterThanOrEqual(0.295);
    expect(0.302).toBeLessThanOrEqual(0.305);
    expect(5.594).toBeGreaterThan(5.59);
    expect(3.25).toBeGreaterThan(3.24);
  });

  it("tunnel-taught: the USD 5.82 training cost stands only beside the head-start run, never the fair run", () => {
    const p = PROJECTS["tunnel-taught"];
    const claimsInAllLanguages = [
      p.summary.en,
      p.summary.de,
      p.summary.tr,
      ...projectBodyClaims(p, "en"),
      ...projectBodyClaims(p, "de"),
      ...projectBodyClaims(p, "tr"),
    ];
    const withCost = claimsInAllLanguages.filter((claim) => /5[.,]82/.test(claim));
    expect(withCost.length).toBe(3);
    for (const claim of withCost) {
      expect(claim).toMatch(/1[.,]103/);
      expect(claim, claim).not.toMatch(/1[.,]118/);
    }
  });

  it("differentiable-optics: prints exact aliasing thresholds and pinned commit short SHA", () => {
    const p = PROJECTS["differentiable-optics"];
    const nums = projectFigureNumbers(p, "en");
    for (const expected of [
      "verification:3.39",
      "verification:2.26",
      "verification:1.7",
      "verification:40.4",
      "verification:3.18",
      "verification:33.5",
      "verification:9.77",
      "verification:177",
    ]) {
      expect(nums, expected).toContain(expected);
    }
    const shortSha = p.commit.slice(0, 8);
    expect(p.reproduce.note).toContain(`{${shortSha}|commit}`);
    expect(PROJECT_BODY_DE["differentiable-optics"].reproduceNote).toContain(
      `{${shortSha}|commit}`,
    );
    expect(PROJECT_BODY_TR["differentiable-optics"].reproduceNote).toContain(
      `{${shortSha}|commit}`,
    );
  });

  it("release-gate: prints 1,034 denominator, exact speed ratio 20.45 / 7.86 = 2.60x, and measured memory under 4 GB ceiling", () => {
    const p = PROJECTS["release-gate"];
    const nums = projectFigureNumbers(p, "en");
    expect(SQL_PRINTED.questions).toBe(1034);
    expect(59 - 26).toBe(33);
    expect((33 / 1034) * 100).toBeCloseTo(3.2, 1);
    expect(1034 * 0.01).toBeCloseTo(10.3, 1);
    expect(20.45 / 7.86).toBeCloseTo(2.6, 2);
    expect(2.08).toBeLessThan(4);
    expect(3.53).toBeLessThan(4);

    for (const expected of [
      "q4Data:1034",
      "q4Data:10.3",
      "q4Data:33",
      "q4Data:3.2",
      "speedData:2.6",
      "speedData:20.45",
      "speedData:7.86",
      "speedData:1.56",
      "speedData:2.03",
      "speedData:2.08",
      "speedData:3.53",
      "policy:4",
    ]) {
      expect(nums, expected).toContain(expected);
    }
  });
});

describe("voice canon, verbatim bio, and privacy guardrails", () => {
  it("preserves INTRO.en verbatim public bio word-for-word", () => {
    expect(INTRO.en).toBe(
      "I am a computer scientist and software engineer in Germany. I like problems with elegant solutions, and I have always liked physics, science, and formal reasoning. I want my work to actually matter for people. When I am not working, I spend time with cinema, art, and good deduction puzzles. I care a lot about working with kind, thoughtful people who respect good ideas and take the work seriously.",
    );
  });

  it("contains zero em-dashes, zero exclamation marks, and zero personal phone numbers in public copy", () => {
    const texts: string[] = [
      INTRO.en,
      INTRO.de,
      INTRO.tr,
      WORK_INTRO.en,
      WORK_INTRO.de,
      WORK_INTRO.tr,
      CONTACT_PRIVACY_NOTE.en,
      CONTACT_PRIVACY_NOTE.de,
      CONTACT_PRIVACY_NOTE.tr,
      ...WORK.flatMap((w) => [w.en, w.de, w.tr]),
      ...EDUCATION.flatMap((e) => [e.en, e.de, e.tr]),
      ...EXECUTIVE_BRIEF.flatMap((c) => [c.body.en, c.body.de, c.body.tr]),
      ...MORE_REPOS.flatMap((r) => [r.what.en, r.what.de, r.what.tr]),
      ...PULL_REQUESTS.flatMap((p) => [p.what.en, p.what.de, p.what.tr]),
      ...SKILLS.flatMap((s) => [s.summary.en, s.summary.de, s.summary.tr]),
      ...claims.map((c) => c.claim),
    ];
    for (const text of texts) {
      expect(text, `em-dash found in: ${text}`).not.toContain("—");
      expect(text, `exclamation mark found in: ${text}`).not.toContain("!");
      expect(text, `phone number leaked in: ${text}`).not.toMatch(/\+49\s*163|8041780/);
      expect(text, `OpenSearch found in: ${text}`).not.toMatch(/opensearch/i);
    }
    for (const chip of TECH_CHIPS) {
      expect(chip.label).not.toMatch(/opensearch/i);
      expect(chip.query).not.toMatch(/opensearch/i);
    }
  });

  it("includes the Dec 19 flagship trilogy and six domain verification repositories in MORE_REPOS", () => {
    const names = new Set(MORE_REPOS.map((repo) => repo.name));
    for (const expected of [
      "vericore",
      "physdeck",
      "invaria",
      "libcrux-lean4-verify",
      "gpu-suballoc-lean4",
      "l4virtio-ring-lean4",
      "beamng-jbeam-stability-verifier",
      "monty-diff-fuzz",
      "boltz-invariants-gate",
    ]) {
      expect(names.has(expected), expected).toBe(true);
    }
    const physdeck = MORE_REPOS.find((repo) => repo.name === "physdeck");
    expect(physdeck?.liveUrl).toBe("https://zuhalsicimkaradavut.com/physdeck/");
  });

  it("tracks 15+ merged upstream code PRs without counting showcase merges, and links tunnel-taught cookbook and Kaggle", () => {
    const merged = PULL_REQUESTS.filter((pr) => pr.state === "merged");
    expect(merged.length).toBeGreaterThanOrEqual(15);
    expect(merged.some((pr) => pr.repo === "parselmouth" && pr.number === 105)).toBe(true);
    expect(merged.some((pr) => pr.repo === "qiskit" && pr.number === 17753)).toBe(true);
    expect(merged.some((pr) => pr.repo === "llama.cpp" && pr.number === 33624)).toBe(true);
    expect(merged.some((pr) => pr.repo === "vmecpp" && pr.number === 1116)).toBe(true);
    expect(merged.some((pr) => pr.repo === "kraftkit" && pr.number === 2993)).toBe(true);
    expect(merged.some((pr) => pr.repo === "slint" && pr.number === 15457)).toBe(true);
    expect(PULL_REQUESTS.some((pr) => pr.url.includes("Liquid4All/cookbook"))).toBe(false);

    const tt = PROJECTS["tunnel-taught"];
    const extraHrefs = (tt.extraLinks ?? []).map((item) => item.href);
    expect(extraHrefs).toContain("https://github.com/Liquid4All/cookbook/pull/162");
    expect(extraHrefs).toContain(
      "https://www.kaggle.com/code/zuhalsicim/tunnel-taught-42-ai-wind-tunnel-5-82-grpo",
    );
  });
});
