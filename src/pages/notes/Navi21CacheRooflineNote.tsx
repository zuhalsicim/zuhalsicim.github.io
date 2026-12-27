// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function Navi21CacheRooflineNote({ lang }: { lang: Lang }) {
  const copy = {
    en: {
      kicker: "Engineering note · 27 December 2026",
      title:
        "Mapping the 128 MB Infinity Cache cliff, FMA roofline, and LDS bank conflicts on AMD Radeon RX 6950 XT",
      lede: "Incompressible float4 STREAM sweeps on physical Navi 21 hardware (gfx1030, 80 CUs) reveal a 7.18x bandwidth drop from 3,022.07 GB/s on-chip to 420.87 GB/s in GDDR6, a 24.164 TFLOP/s FP32 vs 1.594 TFLOP/s FP64 roofline (15.16x), and a 10.79x LDS 32-way bank-conflict slowdown.",
      s1Title: "1. Why cache-compression traps invalidate naive GPU bandwidth benchmarks",
      s1Body:
        "Standard constant-filled buffers let RDNA 2 delta color compression collapse memory traffic and inflate measured GB/s. All sweeps in rx6950xt-gpu-kernel-suite v0.2.0 use incompressible pseudo-random float32 arrays, explicit cl.Kernel caching, and sustained 8-accumulator FMA loops across 262,144 work-items on an AMD Radeon RX 6950 XT (17.16 GB VRAM, native cl_khr_fp64).",
      s2Title: "2. Hardware-measured memory hierarchy, roofline, and LDS penalties",
      s3Title: "3. Concrete kernel design rules for RDNA 2 and GPU compilers",
      s3Body:
        "Keeping hot working sets below the 128 MB Infinity Cache boundary cuts the FP32 roofline ridge point from 57.41 FLOPs/byte (GDDR6) down to 8.00 FLOPs/byte (on-chip). Pairing cache-resident tiling with padded shared-memory layouts (+1 float stride to avoid 32-way bank conflicts) directly explains why our 16x16 LDS-tiled GEMM gains 3.14x and fused online-softmax reaches 26.20x speedup.",
      linksLabel: "Reproducible SLSA-attested release, live API, and hiring-manager brief:",
    },
    de: {
      kicker: "Technischer Bericht · 27. Dezember 2026",
      title:
        "Vermessung der 128-MB-Infinity-Cache-Kante, FMA-Roofline und LDS-Bankkonflikte auf AMD Radeon RX 6950 XT",
      lede: "Nicht komprimierbare float4-STREAM-Läufe auf echter Navi-21-Hardware (gfx1030, 80 CUs) zeigen einen 7,18x-Bandbreitenabfall von 3.022,07 GB/s On-Chip auf 420,87 GB/s im GDDR6, eine FMA-Roofline von 24,164 TFLOP/s FP32 zu 1,594 TFLOP/s FP64 (15,16x) sowie eine 10,79x-Verlangsamung durch 32-fache LDS-Bankkonflikte.",
      s1Title: "1. Warum Cache-Kompression naive GPU-Bandbreitenmessungen verfälscht",
      s1Body:
        "Konstant gefüllte Puffer lassen RDNA-2-Delta-Kompression den Speicherverkehr stark reduzieren und verfälschen GB/s-Werte. Alle Messreihen in rx6950xt-gpu-kernel-suite v0.2.0 nutzen nicht komprimierbare Pseudozufalls-float32-Felder, gecachte cl.Kernel-Objekte und 8-Akkumulator-FMA-Schleifen über 262.144 Work-Items auf einer AMD Radeon RX 6950 XT (17,16 GB VRAM, natives cl_khr_fp64).",
      s2Title: "2. Gemessene Speicherhierarchie, Roofline und LDS-Strafen",
      s3Title: "3. Konkrete Kernel-Regeln für RDNA 2 und GPU-Compiler",
      s3Body:
        "Bleibt das Arbeitsfeld innerhalb des 128-MB-Infinity-Cache, sinkt der FP32-Roofline-Knickpunkt von 57,41 FLOPs/Byte (GDDR6) auf 8,00 FLOPs/Byte (On-Chip). Cache-residentes Tiling kombiniert mit Bank-konfliktfreiem Shared-Memory-Padding erklärt unmittelbar den 3,14x-Gewinn beim 16x16-LDS-GEMM und den 26,20x-Gewinn beim fusionierten Online-Softmax.",
      linksLabel: "Reproduzierbares SLSA-Release, Live-API und Kurzprofil:",
    },
    tr: {
      kicker: "Mühendislik notu · 27 Aralık 2026",
      title:
        "AMD Radeon RX 6950 XT üzerinde 128 MB Infinity Cache sınırı, FMA roofline ve LDS banka çakışmalarının haritalanması",
      lede: "Gerçek Navi 21 donanımında (gfx1030, 80 CU) sıkıştırılamaz float4 STREAM taramaları, yonga içi 3.022,07 GB/s düzeyinden GDDR6'da 420,87 GB/s'ye 7,18x bant genişliği düşüşü, 24,164 TFLOP/s FP32 ve 1,594 TFLOP/s FP64 (15,16x) roofline ile 10,79x LDS 32-yollu banka çakışması yavaşlaması gösteriyor.",
      s1Title: "1. Önbellek sıkıştırması basit GPU bant genişliği testlerini neden bozar",
      s1Body:
        "Sabit değerli tamponlar RDNA 2 delta sıkıştırmasının bellek trafiğini düşürmesine ve ölçülen GB/s değerlerini şişirmesine yol açar. rx6950xt-gpu-kernel-suite v0.2.0 içindeki tüm ölçümler, sıkıştırılamaz sözde rastgele float32 dizileri, önbelleklenmiş cl.Kernel nesneleri ve 262.144 iş öğesi üzerinde 8 toplayıcılı FMA döngüleri ile bir AMD Radeon RX 6950 XT (17,16 GB VRAM, yerel cl_khr_fp64) kartında alınmıştır.",
      s2Title: "2. Donanımda ölçülen bellek hiyerarşisi, roofline ve LDS cezaları",
      s3Title: "3. RDNA 2 ve GPU derleyicileri için somut çekirdek tasarım kuralları",
      s3Body:
        "Sıcak çalışma kümesini 128 MB Infinity Cache sınırının altında tutmak, FP32 roofline eşik noktasını 57,41 FLOP/bayt (GDDR6) düzeyinden 8,00 FLOP/bayt (yonga içi) düzeyine indirir. Önbellek içi döşemeyi 32-yollu banka çakışmalarını önleyen paylaşımlı bellek dolgusu ile birleştirmek, 16x16 LDS-GEMM çekirdeğindeki 3,14x ve birleşik online-softmax çekirdeğindeki 26,20x hızlanmayı doğrudan açıklar.",
      linksLabel: "Tekrarlanabilir SLSA onaylı sürüm, canlı API ve teknik özet:",
    },
  }[lang];

  return (
    <Layout lang={lang} languages={noteLanguages("navi21-infinity-cache-roofline")}>
      <NoteCrumbs lang={lang} slug="navi21-infinity-cache-roofline" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="question">{copy.lede}</p>
        </header>

        <section aria-labelledby="navi21-method">
          <h2 id="navi21-method">{copy.s1Title}</h2>
          <p>{copy.s1Body}</p>
        </section>

        <section aria-labelledby="navi21-results">
          <h2 id="navi21-results">{copy.s2Title}</h2>
          <ul>
            <li>
              <strong>Vectorized float4 STREAM copy (2 MB to 512 MB working set):</strong> peaks at
              3,022.07 GB/s at 8 MB (L2/on-chip), sustains 1,747.95 to 1,824.23 GB/s across 32 to
              128 MB inside the 128 MB Infinity Cache, holds 1,706.72 GB/s at 256 MB while the 128
              MB read buffer stays cache-resident with write-bypass, and drops to 420.87 GB/s at 512
              MB GDDR6 spill (7.18x bandwidth cliff).
            </li>
            <li>
              <strong>Sustained FMA compute roofline (262,144 work-items, 8 accumulators):</strong>{" "}
              24.164 TFLOP/s FP32 (5.688 ms) vs 1.594 TFLOP/s native FP64 (10.778 ms), giving an
              empirical 15.16x FP32-to-FP64 ratio matching RDNA 2's 1/16 double-precision rate.
            </li>
            <li>
              <strong>Empirical FP32 roofline ridge points:</strong> 57.41 FLOPs/byte when bound by
              GDDR6 (420.87 GB/s) vs 8.00 FLOPs/byte when tiled inside on-chip cache (3,022.07
              GB/s).
            </li>
            <li>
              <strong>Local Data Share (LDS) bank-conflict audit:</strong> stride-1 conflict-free
              shared-memory access completes in 1.911 ms vs 20.627 ms under stride-32 32-way bank
              conflicts, a 10.79x hardware serialization penalty.
            </li>
          </ul>
        </section>

        <section aria-labelledby="navi21-takeaway">
          <h2 id="navi21-takeaway">{copy.s3Title}</h2>
          <p>{copy.s3Body}</p>
          <p>
            {copy.linksLabel}{" "}
            <a href="https://github.com/zuhalsicim/rx6950xt-gpu-kernel-suite/releases/tag/v0.2.0">
              rx6950xt-gpu-kernel-suite v0.2.0
            </a>
            {" · "}
            <a href="https://proof-api.sicimzuhal.workers.dev/api/gpu/cache-cliff">
              /api/gpu/cache-cliff
            </a>
            {" · "}
            <a href="https://proof-api.sicimzuhal.workers.dev/for/gpu-compilers">
              /for/gpu-compilers
            </a>
          </p>
        </section>
      </article>
    </Layout>
  );
}
