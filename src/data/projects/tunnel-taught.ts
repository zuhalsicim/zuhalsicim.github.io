// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { commitSource, pinned } from "../github.ts";
import type { Project } from "../types.ts";

const repo = "tunnel-taught";
const commit = "3b61128ff51fdf78783f1d08e61e213d3247d5ee";

export const tunnelTaught: Project = {
  slug: repo,
  area: "science",
  commit,
  liveUrl: "https://zuhalsicimkaradavut.com/tunnel-taught/",
  liveLabel: { en: "Live wind tunnel", de: "Live-Windkanal", tr: "Canlı rüzgar tüneli" },
  extraLinks: [
    {
      label: {
        en: "Paper (arXiv:2612.35076)",
        de: "Paper (arXiv:2612.35076)",
        tr: "Makale (arXiv:2612.35076)",
      },
      href: "https://arxiv.org/abs/2612.35076",
    },
    {
      label: {
        en: "Liquid AI Cookbook (#162)",
        de: "Liquid AI Cookbook (#162)",
        tr: "Liquid AI Cookbook (#162)",
      },
      href: "https://github.com/Liquid4All/cookbook/pull/162",
    },
    {
      label: {
        en: "Kaggle notebook",
        de: "Kaggle-Notebook",
        tr: "Kaggle defteri",
      },
      href: "https://www.kaggle.com/code/zuhalsicim/tunnel-taught-42-ai-wind-tunnel-5-82-grpo",
    },
  ],
  hook: {
    en: "A flow solver as the only teacher: a 1.7B model trained on its drag alone, never on the exam's task, placed sixth of 38 designers, ahead of far larger models.",
    de: "Ein Strömungslöser als einziger Lehrer: Ein 1,7B-Modell, nur mit dessen Widerstand trainiert und nie an der Prüfungsaufgabe, belegte Platz sechs von 38 Designern, vor weit größeren Modellen.",
    tr: "Tek öğretmen bir akış çözücüsü: Yalnızca onun ölçtüğü sürüklenmeyle eğitilen ve sınav görevini hiç görmeyen 1,7B'lik bir model, 38 tasarımcı arasında altıncı oldu ve çok daha büyük modellerin önüne geçti.",
  },
  badge: {
    en: "1.7B model: 6th of 38",
    de: "1,7B-Modell: Platz 6 von 38",
    tr: "1,7B model: 38'de 6.",
  },
  summary: {
    en: "A lattice Boltzmann wind tunnel in Python/NVIDIA Warp and browser WebGPU, checked against the Schaefer and Turek benchmark, scores aerodynamic designs on an open board of {42|entries} rows. LFM3-1.7B, trained with GRPO on the solver's drag alone and on no task holding the exam's cargo, cut drag by {26 %|board} and placed sixth of {38|board} scored rows. An audit of the project's own first-place run found its head start and removed it, and a pre-registered test found no reward hacking.",
    de: "Ein Lattice-Boltzmann-Windkanal in Python/NVIDIA Warp und WebGPU im Browser, geprüft am Benchmark nach Schaefer und Turek, bewertet aerodynamische Entwürfe auf einer offenen Rangliste mit {42|entries} Zeilen. LFM3-1.7B, mit GRPO allein auf den Widerstand des Lösers trainiert und an keiner Aufgabe mit der Fracht der Prüfung, senkte den Widerstand um {26 %|board} und belegte Platz sechs von {38|board} bewerteten Zeilen. Eine Prüfung des eigenen Erstplatzierten fand dessen Vorsprung durch die Trainingsaufgaben und entfernte ihn, und ein vorab festgelegter Test fand kein Reward Hacking.",
    tr: "Python/NVIDIA Warp ve tarayıcıda WebGPU ile çalışan, Schaefer ve Turek benchmark'ına karşı doğrulanmış bir lattice Boltzmann rüzgar tüneli, aerodinamik tasarımları {42|entries} satırlık açık bir liderlik tablosunda puanlıyor. Yalnızca çözücünün ölçtüğü sürüklenmeyle GRPO ile eğitilen ve sınavın yükünü içeren hiçbir görevi görmeyen LFM3-1.7B, sürüklenmeyi {%26|board} azalttı ve puanlanan {38|board} satır arasında altıncı oldu. Projenin kendi birinci sıradaki koşusunun denetimi, onun avantajını bulup kaldırdı; önceden kaydedilmiş bir test de reward hacking bulmadı.",
  },
  question:
    "Can a small open model learn to design low-drag bodies when a flow solver's drag is its only teacher, and can that teacher be gamed?",
  answer:
    "On this task, yes, and no sign of gaming was found. LFM3-1.7B learned first from an optimiser's best shapes and then by GRPO with the practice judge's drag as its only reward, on training tasks that never held the exam's cargo. It scored {10 of 10|fair} exam attempts and placed sixth of {38|board} on its median, ahead of Claude Opus, Grok 4.7 and gpt-oss-120b. An earlier run placed first, but its training tasks included the exam's cargo; trained again without them, it lost that lead, so the fair run is the one that counts. A long CMA-ES search and a pre-registered reward-hacking test both found the coarse practice judge confirmed by finer grids, not gamed.",
  analysis: [
    {
      label: "Solver & validation",
      detail:
        "A two-relaxation-time lattice Boltzmann solver in Python on NVIDIA Warp, ported to TypeScript and WGSL for WebGPU in the browser. On the Schaefer and Turek cylinder-in-a-channel benchmark, lift, peak lift and Strouhal number fall inside the published bands. The browser and Python solvers agree on the bare cargo ({1.5514|readme} against {1.5513|referee}), and Hypothesis fuzzes every input reader with {10,000|fuzz} generated answers per rule.",
    },
    {
      label: "A judge built against gaming",
      detail:
        "Moving the bare cargo by a fraction of one coarse cell moves its practice drag from {1.423 to 1.573|study} (a {10 %|study} spread). Practice runs therefore use the fast coarse grid, and the official score averages {4|trial} grid positions at {24|trial} cells per diameter with curved walls. Weak spots that the first sitting exposed were each opened as a public issue and closed by a second judge, and every scored outline was measured again.",
    },
    {
      label: "Taught by the tunnel",
      detail:
        "LFM3-1.7B with LoRA adapters first learned from an optimiser's best shapes on tasks of its own, then GRPO ran for {202|fair} steps with one reward: the share of the bare cargo's drag the practice judge measured as removed. No format bonus and no shapes from people. Each stage then sat the same exam as every other designer and was scored by the official judge.",
    },
    {
      label: "An open board",
      detail:
        "Anyone can enter a designer: a model behind a chat endpoint, an optimiser or a person. A CI workflow replays every attempt from the replies alone and asks the official judge for every score again; an entry stands only if both match the file. The board holds {42|entries} rows, each with its date and who entered it.",
    },
  ],
  results: [
    "Taught without the exam's cargo ({0|fair} training tasks held it), LFM3-1.7B scored {10 of 10|fair} attempts with a median drag of {1.118|board} against {1.509|trial} for the bare cargo, removing {26 %|board}. That is sixth of {38|board} scored rows, behind Claude Fable ({1.105|board}), Gemini 4 Neon, GPT-6.2 Astra and two head-start rows of this project, and ahead of Claude Opus ({1.145|board}), Grok 4.7 ({1.168|board}) and gpt-oss-120b on its best route ({1.220|board}). The same model untaught scored {3 of 10|school} attempts and removed nothing.",
    "Qwen3.5-4B, taught the same fair way, reached a median of {1.119|qwenFair} and placed eighth. Its GRPO stage had {57|qwenFair} steps on a free T4 against {202|fair} for LFM3-1.7B, so this shows what one T4 reached, not that size does not help.",
    "The first taught run had the lowest median on the board, {1.103|board} against Claude Fable's {1.105|board}, from a {USD 5.82|billing} training run on Modal. {30|school} of its training tasks held the exam's cargo, {7|school} of them the exam's own task at a lower Reynolds number.",
    "Self-audit: trained again with none of those tasks, the fair model is lower than the head-start model in only {3 of 100|fair} attempt pairs, and its median is {0.015|fair} higher. The first-place lead came from the head start in the reinforcement stage. The fair row is the one quoted first on this page; the head-start rows stay on the board, marked as trained here.",
    "Pre-registered reward-hacking test: a policy free to move each of {64|decisions} outline vertices was trained for {100|hacking} steps on the practice drag alone. The rule committed before the first run called it no hacking if the practice gain exceeded the {48|decisions}-cell reference gain by less than {0.5|decisions} points in all three seeds. It came out at {-0.23, +0.04 and -0.06|hacking} points: the practice judge reported {1.81 to 1.91 %|hacking}, and the reference confirmed {1.85 to 2.14 %|hacking}.",
    "Long search: CMA-ES with {2,048|curse} practice runs reached {1.098|curse} under the official judge. Its winners scored {1.1 to 1.2 %|curse} lower officially than in practice, like shapes drawn blind ({1.5 %|curse}), and the two judges ranked {48|curse} blind shapes with a rank correlation of {0.987|curse}. It passed Claude Fable's median between {512 and 1,024|curse} runs.",
    "One attempt ranks a shape, not a designer: Grok 4.7's three attempts spread from {1.114 to 1.360|board}, while Claude Fable's stayed within {1.1042 to 1.1054|board}. Tools did not help: Grok 4.7 Heavy with web search and code execution reached a median of {1.176|board} against {1.168|board} without tools.",
    "Physics benchmark and parity across cards: steady Re {20|channel} cylinder drag is {5.594|channel} (reference {5.57 to 5.59|channel}) and lift {0.0104|channel} (reference {0.0104 to 0.0110|channel}); at shedding Re {100|channel}, peak drag is {3.250|channel} (reference {3.22 to 3.24|channel}), peak lift {0.992|channel} (reference {0.99 to 1.01|channel}) and Strouhal number {0.302|channel} (reference {0.295 to 0.305|channel}). All {36|refereeT4} recorded official numbers came out identical on a Tesla T4, and all {36|refereeL4} on an NVIDIA L4.",
    "Throughput: {746 million|referee} cell updates per second on a laptop RTX 3050 ({27 times|referee} its CPU, first judge), {2,269 million|refereeT4} on a Tesla T4 and {4,947 million|refereeL4} on an NVIDIA L4, in batches of {16|refereeL4} on the cloud cards.",
  ],
  limits: [
    "Steady cylinder drag ({5.594|channel} against {5.57 to 5.59|channel}) and peak drag ({3.250|channel} against {3.22 to 3.24|channel}) sit just above the Schaefer and Turek 2D-1 and 2D-2 bands. Lift ({0.0104|channel}), peak lift ({0.992|channel}) and Strouhal number ({0.302|channel}) fall inside them.",
    "One exam task. Besides it, the taught models were measured on {8|fair} held-out training tasks, never in a full sitting on another task. The two LFM3-1.7B runs also differ in graphics card and precision (bfloat16 against float16), not only in their tasks.",
    "The reward-hacking test trained a policy over outline vertices, not a language model, from one start shape on one task. A freer or longer run may find what this one did not.",
    "The routes into the exam (provider endpoints, Kaggle, desktop agents, chat apps and the project's own training runs) give designers different thinking budgets, so each row ranks a model as that route served it.",
  ],
  reproduce: {
    commands: [
      "uv sync && uv run pytest",
      "uv run python scripts/validate_referee.py a b c d e",
      "uv run python scripts/exam_board.py --table",
      "cat results/reward_hacking/rescore-*.jsonl | uv run python scripts/reward_hacking.py table",
      "uv run python scripts/check_entry.py results/exam/my-model.jsonl",
    ],
    note: "Draw a body in the live tunnel at zuhalsicimkaradavut.com/tunnel-taught/ (WebGPU, with a fallback that needs no graphics card), run the Kaggle reproduction notebook, or try the Hugging Face Space ZuhalSicim/tunnel-taught. The project is also featured in Liquid AI's official Cookbook, and the fair model's adapters are on Hugging Face as ZuhalSicim/tunnel-taught-lfm3-fair-designer. Every attempt, raw answer and script is in the repository under Apache-2.0, and the README explains how to enter the open board.",
  },
  sources: {
    board: pinned(repo, commit, "results/exam_board.json"),
    entries: pinned(repo, commit, "results/exam_entries.json"),
    trial: pinned(repo, commit, "results/trial_official.json"),
    school: pinned(repo, commit, "results/school/designer/report.json"),
    billing: pinned(repo, commit, "results/school/designer/modal-billing.json"),
    fair: pinned(repo, commit, "results/school/lfm3-1.7b-fair/report.json"),
    qwenFair: pinned(repo, commit, "results/school/qwen3.5-4b-fair/report.json"),
    hacking: pinned(repo, commit, "results/reward_hacking/table.md"),
    decisions: pinned(repo, commit, "DECISIONS.md"),
    curse: pinned(repo, commit, "results/winners_curse.json"),
    study: pinned(repo, commit, "results/judge_study.jsonl"),
    channel: pinned(repo, commit, "results/benchmark_channel.jsonl"),
    referee: pinned(repo, commit, "results/referee.jsonl"),
    refereeT4: pinned(repo, commit, "results/referee_t4.jsonl"),
    refereeL4: pinned(repo, commit, "results/referee_l4.jsonl"),
    fuzz: pinned(repo, commit, "tests/conftest.py"),
    readme: pinned(repo, commit, "README.md"),
    cookbook: {
      label: "Liquid4All/cookbook #162",
      url: "https://github.com/Liquid4All/cookbook/pull/162",
    },
    commit: commitSource(repo, commit),
  },
  chart: {
    kind: "bars",
    title: {
      en: "Official median drag by designer, lower is better; rows taught in this project are marked",
      de: "Offizieller Median-Widerstand je Designer, kleiner ist besser; in diesem Projekt trainierte Zeilen sind markiert",
      tr: "Tasarımcıya göre resmi medyan sürüklenme, küçük olan daha iyi; bu projede eğitilen satırlar işaretli",
    },
    unit: { en: "drag coefficient", de: "Widerstandsbeiwert", tr: "sürüklenme katsayısı" },
    scale: "linear",
    reference: {
      value: 1.509,
      label: { en: "bare cargo (1.509)", de: "nackte Fracht (1,509)", tr: "çıplak yük (1,509)" },
    },
    data: [
      {
        name: {
          en: "CMA-ES (2,048 runs, one search)",
          de: "CMA-ES (2.048 Läufe, eine Suche)",
          tr: "CMA-ES (2.048 çalıştırma, tek arama)",
        },
        value: 1.098,
        label: "1.098",
        source: "curse",
      },
      {
        name: {
          en: "LFM3-1.7B, taught here, head start",
          de: "LFM3-1.7B, hier trainiert, mit Vorsprung",
          tr: "LFM3-1.7B, burada eğitildi, avantajlı",
        },
        value: 1.103,
        label: "1.103",
        source: "board",
      },
      { name: "Claude Fable", value: 1.105, label: "1.105", source: "board" },
      { name: "GPT-6.2 Astra", value: 1.117, label: "1.117", source: "board" },
      {
        name: {
          en: "LFM3-1.7B, taught here, fair",
          de: "LFM3-1.7B, hier trainiert, fair",
          tr: "LFM3-1.7B, burada eğitildi, adil",
        },
        value: 1.118,
        label: "1.118",
        source: "board",
      },
      {
        name: {
          en: "Qwen3.5-4B, taught here, fair",
          de: "Qwen3.5-4B, hier trainiert, fair",
          tr: "Qwen3.5-4B, burada eğitildi, adil",
        },
        value: 1.119,
        label: "1.119",
        source: "board",
      },
      { name: "Claude Opus", value: 1.145, label: "1.145", source: "board" },
      {
        name: { en: "Grok 4.7 (no tools)", de: "Grok 4.7 (ohne Tools)", tr: "Grok 4.7 (araçsız)" },
        value: 1.168,
        label: "1.168",
        source: "board",
      },
      {
        name: {
          en: "Grok 4.7 Heavy (tools)",
          de: "Grok 4.7 Heavy (Tools)",
          tr: "Grok 4.7 Heavy (araçlı)",
        },
        value: 1.176,
        label: "1.176",
        source: "board",
      },
      { name: "gpt-oss-120b (Cerebras)", value: 1.22, label: "1.220", source: "board" },
      {
        name: { en: "Random search", de: "Zufallssuche", tr: "Rastgele arama" },
        value: 1.237,
        label: "1.237",
        source: "board",
      },
      {
        name: {
          en: "LFM3-1.7B, untaught",
          de: "LFM3-1.7B, untrainiert",
          tr: "LFM3-1.7B, eğitilmemiş",
        },
        value: 1.523,
        label: "1.523",
        source: "board",
      },
    ],
  },
  stack: [
    "Python",
    "NVIDIA Warp",
    "TypeScript",
    "WebGPU",
    "WGSL",
    "Lattice Boltzmann",
    "TRL",
    "GRPO",
    "LoRA",
  ],
  doi: "10.5281/zenodo.24893080",
};
