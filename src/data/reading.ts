// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

export const LEADS = [
  {
    url: "https://zuhalsicimkaradavut.com/notes/dead-ends-and-rejected-fixes/",
    topic: {
      en: "Open source",
      de: "Open Source",
      tr: "Açık kaynak",
    },
    title: {
      en: "The PyPSA fix I didn’t submit",
      de: "Warum ich den PyPSA-Patch nicht eingereicht habe",
      tr: "PyPSA düzeltmesini neden göndermedim?",
    },
    text: {
      en: "I got the example in the bug report to work. Then I tried a network with just enough capacity to meet its energy target. My fix broke that one.",
      de: "Das Beispiel aus dem Fehlerbericht lief. Dann probierte ich ein Netz aus, dessen Kapazität gerade für das Energieziel reichte. Mein Patch machte diesen Fall kaputt.",
      tr: "Hata bildirimindeki örneği çalıştırmayı başardım. Sonra kapasitesi enerji hedefini tam karşılayan bir şebeke denedim. Yaptığım değişiklik bu örneği bozdu.",
    },
    sortExample: false,
  },
  {
    url: "https://zuhalsicimkaradavut.com/five-judge-bugs/",
    topic: {
      en: "AI evaluation",
      de: "KI-Evaluation",
      tr: "Yapay zekâ değerlendirmesi",
    },
    title: {
      en: "Five bugs in my wind tunnel",
      de: "Fünf Fehler in meinem Windkanal",
      tr: "Rüzgâr tünelimdeki beş hata",
    },
    text: {
      en: "I asked language models to draw shapes with as little drag as possible. My simulation couldn’t score 94 of the 655 answers. All 94 shapes were unusually tall.",
      de: "Ich bat Sprachmodelle, Formen mit möglichst wenig Luftwiderstand zu zeichnen. Für 94 der 655 Antworten konnte die Simulation keinen Wert berechnen. Alle 94 Formen waren ungewöhnlich hoch.",
      tr: "Dil modellerinden hava direnci olabildiğince düşük şekiller çizmelerini istedim. Benzetim 655 yanıtın 94 tanesine puan veremedi. Bu 94 şeklin hepsi alışılmadık derecede yüksekti.",
    },
    sortExample: false,
  },
  {
    url: "https://zuhalsicimkaradavut.com/notes/sql-engine-divergences/",
    topic: {
      en: "SQL",
      de: "SQL",
      tr: "SQL",
    },
    title: {
      en: "What comes before infinity?",
      de: "Was kommt vor unendlich?",
      tr: "Sonsuzdan önce ne gelir?",
    },
    text: {
      en: "I asked four SQL engines to sort the same eight values from largest to smallest. Here’s what each one put first.",
      de: "Vier SQL-Engines sollten dieselben acht Werte absteigend sortieren. Diese Werte standen jeweils an erster Stelle.",
      tr: "Dört SQL motorundan aynı sekiz değeri büyükten küçüğe sıralamalarını istedim. İlk sıraya bu değerleri koydular.",
    },
    sortExample: true,
  },
];
export const READING_LIST = [
  [
    {
      url: "https://zuhalsicimkaradavut.com/notes/bf16-rank-collapse/",
      short: "How BF16 changed rankings and which atoms counted as neighbours",
    },
    {
      url: "https://dev.to/zuhalsicim/building-a-browser-webgpu-wind-tunnel-that-matches-nvidia-warp-to-00001-drag-p8k",
      short: "Comparing my browser wind tunnel with NVIDIA Warp",
    },
    {
      url: "https://zuhalsicimkaradavut.com/notes/silent-numerical-bugs/",
      short: "Six bugs where the code returned a plausible number",
    },
    {
      url: "https://zuhalsicimkaradavut.com/notes/ghg-precision-audit/",
      short: "Rounding errors in atmospheric gas and pressure data",
    },
    {
      url: "https://doi.org/10.5281/zenodo.24952062",
      short: "When aggregate metrics pass and physics breaks",
    },
  ],
  [
    {
      url: "https://zuhalsicimkaradavut.com/notes/reward-hacking-negative-result/",
      short: "Testing for reward hacking on a coarse fluid grid (and finding none)",
    },
    {
      url: "https://zuhalsicimkaradavut.com/blog/aerotransformer-precision-audit/",
      short: "Six layers that mattered when I quantized an aerodynamics model",
    },
    {
      url: "https://zuhalsicimkaradavut.com/blog/esm2-precision-audit/",
      short: "What perplexity missed about protein contacts in ESM-2",
    },
    {
      url: "https://huggingface.co/blog/ZuhalSicim/4-bit-loss-200-questions-could-not-see",
      short: "The 4-bit loss that 200 test questions could not see",
    },
  ],
  [
    {
      url: "https://zuhalsicimkaradavut.com/notes/navi21-infinity-cache-roofline/",
      short: "How the working set changes GPU bandwidth on a Radeon RX 6950 XT",
    },
    {
      url: "https://zuhalsicimkaradavut.com/blog/arrow-signed-zero-topk/",
      short: "How a negative zero made a row disappear in DataFusion",
    },
    {
      url: "https://zuhalsicimkaradavut.com/blog/qiskit-inverse-cancellation-3q/",
      short: "Cancelling three-qubit gates before Qiskit breaks them down",
    },
    {
      url: "https://zuhalsicimkaradavut.com/sql-null/",
      short: "Trying SQL rewrites with NULL and checking them in Lean 4",
    },
    {
      url: "https://zuhalsicimkaradavut.com/notes/production-postmortems/",
      short: "An OpenShift memory leak and a lesson from checking OCR output",
    },
  ],
];
