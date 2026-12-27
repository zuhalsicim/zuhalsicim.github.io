// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function Bf16RankCollapseNote({ lang }: { lang: Lang }) {
  const copy = {
    en: {
      kicker: "Engineering note · 27 December 2026",
      title:
        "When MSE < 1e-5 hides rank collapse and neighbor flips: RX 6950 XT and BF16 precision audit",
      lede: "Aggregate mean-squared error passes green while BF16 drops Top-16 Kendall-tau from 1.0000 to 0.3536, flips 52.32 percent of triclinic crystal neighbor lists, and FP32 LBM loses 1.3e8x mass conservation for only 1.02x GPU throughput.",
      s1Title: "1. Why low MSE gates miss ranking and physics failures",
      s1Body:
        "Across sciml-precision-audit and rx6950xt-gpu-kernel-suite, four scientific and ML workloads were audited on an AMD Radeon RX 6950 XT (gfx1030, 17.16 GB VRAM, native cl_khr_fp64). In every domain, an aggregate L2 or MSE threshold below 1e-3 looked safe even when downstream decisions broke.",
      s2Title: "2. Hardware-verified measurements on AMD Radeon RX 6950 XT",
      s3Title: "3. Practical guardrails for GPU and quantized pipelines",
      s3Body:
        "Keep periodic-boundary wrapping and symplectic force accumulation in FP32 or FP64, fuse online-softmax reductions in shared local memory with running maxima so +85.0 outlier logits stay finite, and gate quantized models on task-level order statistics (Kendall-tau, neighbor-list overlap, and conservation drift) rather than raw MSE alone.",
      linksLabel: "Reproducible code and live API:",
    },
    de: {
      kicker: "Technischer Bericht · 27. Dezember 2026",
      title:
        "Wenn MSE < 1e-5 Rang-Kollaps und Nachbar-Flips verbirgt: RX-6950-XT- und BF16-Präzisionsprüfung",
      lede: "Aggregierter MSE bleibt grün, während BF16 den Top-16-Kendall-Tau von 1,0000 auf 0,3536 einbrechen lässt, 52,32 Prozent der triklinen Kristall-Nachbarlisten kippt und FP32-LBM 1,3e8x Massenerhaltung für nur 1,02x Durchsatz opfert.",
      s1Title: "1. Warum niedrige MSE-Schwellen Rang- und Physikfehler übersehen",
      s1Body:
        "In sciml-precision-audit und rx6950xt-gpu-kernel-suite wurden vier wissenschaftliche und ML-Workloads auf einer AMD Radeon RX 6950 XT (gfx1030, 17,16 GB VRAM, natives cl_khr_fp64) vermessen. In jeder Domäne wirkte ein aggregierter MSE-Wert unter 1e-3 unauffällig, obwohl nachgelagerte Entscheidungen versagten.",
      s2Title: "2. Hardware-geprüfte Messwerte auf AMD Radeon RX 6950 XT",
      s3Title: "3. Praktische Leitplanken für GPU- und Quantisierungs-Pipelines",
      s3Body:
        "Periodische Randbedingungen und symplektische Kraftakkumulation sollten in FP32 oder FP64 bleiben, Online-Softmax-Reduktionen im Shared Local Memory mit laufendem Maximum fusioniert werden und Quantisierungs-Gates auf Rang- und Erhaltungsmetriken statt nur auf MSE prüfen.",
      linksLabel: "Reproduzierbarer Code und Live-API:",
    },
    tr: {
      kicker: "Mühendislik notu · 27 Aralık 2026",
      title:
        "MSE < 1e-5 sıralama çöküşünü ve komşu kaymalarını gizlediğinde: RX 6950 XT ve BF16 precision denetimi",
      lede: "Toplu MSE yeşil kalırken BF16, Top-16 Kendall-tau değerini 1,0000'dan 0,3536'ya düşürüyor, triklinik kristal komşu listelerinin %52,32'sini bozuyor ve FP32 LBM yalnızca 1,02x GPU hız artışı için 1,3e8x kütle korunumu kaybediyor.",
      s1Title: "1. Düşük MSE eşikleri sıralama ve fizik hatalarını neden kaçırıyor",
      s1Body:
        "sciml-precision-audit ve rx6950xt-gpu-kernel-suite kapsamında dört bilimsel ve ML iş yükü bir AMD Radeon RX 6950 XT (gfx1030, 17,16 GB VRAM, yerel cl_khr_fp64) üzerinde ölçüldü. Her alanda 1e-3 altındaki MSE değerleri güvenli görünürken alt aşama kararları bozuldu.",
      s2Title: "2. AMD Radeon RX 6950 XT üzerinde donanımla doğrulanmış ölçümler",
      s3Title: "3. GPU ve nicemlenmiş boru hatları için pratik korkuluklar",
      s3Body:
        "Periyodik sınır sarımı ve simplektik kuvvet toplamı FP32 veya FP64 düzeyinde tutulmalı, online-softmax indirgemeleri +85,0 uç değerlerde taşmayı önlemek için yerel bellekte birleştirilmeli ve nicemleme kapıları yalnızca MSE yerine sıra istatistikleri ve korunum sapması üzerinden geçirilmelidir.",
      linksLabel: "Tekrarlanabilir kod ve canlı API:",
    },
  }[lang];

  return (
    <Layout lang={lang} languages={noteLanguages("bf16-rank-collapse")}>
      <NoteCrumbs lang={lang} slug="bf16-rank-collapse" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.lede}</p>
        </header>

        <section aria-labelledby="bf16-why">
          <h2 id="bf16-why">{copy.s1Title}</h2>
          <p>{copy.s1Body}</p>
        </section>

        <section aria-labelledby="bf16-numbers">
          <h2 id="bf16-numbers">{copy.s2Title}</h2>
          <ul>
            <li>
              <strong>LayerNorm and Top-16 ranking (256 x 4096):</strong> BF16 records MSE 1.131e-5
              yet drops Top-16 Kendall-tau from 1.0000 to 0.3536. Naive FP16 log-sum-exp overflows
              on 100 percent of outlier rows.
            </li>
            <li>
              <strong>Triclinic crystal PBC (4,096 pairs):</strong> FP32 keeps 0 neighbor-list flips
              (max error 6.22e-4 A), whereas TF32/FP16 flips 17.97 percent (736 pairs) and BF16
              flips 52.32 percent (2,143 pairs, 21.31 A max error).
            </li>
            <li>
              <strong>D2Q9 LBM CFD on RX 6950 XT (512x512, 200 steps):</strong> FP64 delivers
              2,087.13 MLUPS with 1.843e-14 relative mass drift vs FP32 at 2,136.54 MLUPS with
              2.467e-6 drift. The 18.9 MB lattice fits in Navi 21's 128 MB Infinity Cache, so FP64
              runs at 97.7 percent of FP32 throughput while conserving mass 1.3e8x tighter.
            </li>
            <li>
              <strong>Custom OpenCL C GPU kernels on gfx1030:</strong> 16x16 local LDS-tiled GEMM
              reaches 3,074.2 GFLOP/s FP32 (3.14x over naive) and 1,230.0 GFLOP/s native FP64
              (2.3e-14 error vs BLAS). Fused local-memory online-softmax on 4096x4096 logits with
              +85.0 outliers runs in 0.517 ms (26.20x faster than 3-pass, 259.61 GB/s effective
              bandwidth, 0 NaN/Inf).
            </li>
          </ul>
        </section>

        <section aria-labelledby="bf16-guardrails">
          <h2 id="bf16-guardrails">{copy.s3Title}</h2>
          <p>{copy.s3Body}</p>
          <p>
            {copy.linksLabel}{" "}
            <a href="https://github.com/zuhalsicim/sciml-precision-audit">sciml-precision-audit</a>
            {" · "}
            <a href="https://github.com/zuhalsicim/rx6950xt-gpu-kernel-suite">
              rx6950xt-gpu-kernel-suite
            </a>
            {" · "}
            <a href="https://proof-api.sicimzuhal.workers.dev/api/proofs">
              proof-api.sicimzuhal.workers.dev
            </a>
          </p>
        </section>
      </article>
    </Layout>
  );
}
