// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

// Renders the 1200x630 portfolio and lab cards with the site's fonts and portrait. Run `npm run og`
// when headline results or the domain change; the PNG stays committed so CI builds without a browser.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

async function dataUri(path: string, mime: string): Promise<string> {
  const bytes = await readFile(path);
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

const sans400 = await dataUri("src/fonts/inter-latin-400-normal.woff2", "font/woff2");
const sans600 = await dataUri("src/fonts/inter-latin-600-normal.woff2", "font/woff2");
const mono400 = await dataUri("src/fonts/ibm-plex-mono-latin-400-normal.woff2", "font/woff2");
const portrait = await dataUri("public/portrait.jpg", "image/jpeg");

const band = await dataUri("public/automaton-poster.png", "image/png");

interface SocialCard {
  readonly name: string;
  readonly heading: string;
  readonly subtitle: string;
  readonly slug: string;
}

const cards: readonly SocialCard[] = [
  {
    name: "Zuhal Karadavut",
    heading: "Scientific software<br>and formal verification",
    subtitle: "Python in production<br>Open-source work in SciPy, PhiFlow and Z3",
    slug: "",
  },
  {
    name: "PhysDeck",
    heading: "Pause a simulation.<br>Inspect the next step.",
    subtitle: "Fluid flow, suspension stability<br>and floating-point rounding",
    slug: "physdeck",
  },
  {
    name: "Invaria",
    heading: "When a good average<br>hides a wrong answer",
    subtitle: "Test rounding, conservation laws<br>and statistical power in Python",
    slug: "invaria",
  },
  {
    name: "VeriCore",
    heading: "From a counterexample<br>to a checked proof",
    subtitle: "Ten systems bugs, Lean 4 proofs<br>and Rust checks in WebAssembly",
    slug: "vericore",
  },
  {
    name: "Float32",
    heading: "Where did the heat go?",
    subtitle: "At 288 K, rounding erased 84.5% of the<br>updates in my diffusion experiment.",
    slug: "float32",
  },
  {
    name: "SQL and NULL",
    heading: "One missing value<br>can change a query.",
    subtitle: "Compare NOT IN with NOT EXISTS<br>and check the proof in Lean 4.",
    slug: "sql-null",
  },
  {
    name: "Tunnel-Taught",
    heading: "Five bugs in a wind tunnel<br>reward function",
    subtitle: "655 answers exposed four weak spots.<br>Reviewing the fix revealed a fifth.",
    slug: "five-judge-bugs",
  },
];

function markup({ name, heading, subtitle, slug }: SocialCard): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      @font-face {
        font-family: "Inter";
        font-weight: 400;
        src: url("${sans400}") format("woff2");
      }
      @font-face {
        font-family: "Inter";
        font-weight: 600;
        src: url("${sans600}") format("woff2");
      }
      @font-face {
        font-family: "IBM Plex Mono";
        font-weight: 400;
        src: url("${mono400}") format("woff2");
      }
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        width:1200px;
        height:630px;
        font-family:"Inter",sans-serif;
        background:#f7f6f2;
        color:#16181b;
      }
      .band {
        height:94px;
        background:url("${band}") no-repeat 160px center,linear-gradient(90deg,#0c1b58,#2340c4);
      }
      main {
        margin:60px 66px 0;
        display:grid;
        grid-template-columns: 1fr 270px;
        column-gap:48px;
        align-items:center;
      }
      img {
        width:270px;
        height:270px;
        border-radius:10px;
      }
      h1 {
        font-size:84px;
        letter-spacing:-4px;
        line-height:1.04;
        font-weight:600;
      }
      h2 {
        font-size:42px;
        letter-spacing:-1.6px;
        font-weight:600;
        color:#2340c4;
        margin:28px 0 0;
        line-height:1.16;
      }
      p {
        font-size:30px;
        line-height:1.4;
        letter-spacing:-0.8px;
        margin-top:24px;
      }
      footer {
        margin:52px 66px 0;
        padding-top:26px;
        border-top:2px solid #d5d4ce;
        display:flex;
        justify-content:space-between;
        font:26px "IBM Plex Mono",monospace;
      }
      .place {color:#454b54;}
    </style>
  </head>
  <body>
    <div class="band"></div>
    <main>
      <div>
        <h1>${name}</h1>
        <h2>${heading}</h2>
        <p>${subtitle}</p>
      </div>
      <img src="${portrait}" alt="Zuhal Karadavut">
    </main>
    <footer><span>zuhalsicimkaradavut.com${slug ? "/" + slug + "/" : ""}</span><span class="place">${slug ? "Zuhal Karadavut" : "Marburg, Germany"}</span></footer>
  </body>
</html>`;
}

async function launchBrowser() {
  for (const channel of [undefined, "chrome", "msedge"] as const) {
    try {
      return await chromium.launch(channel ? { channel } : undefined);
    } catch {
      // Try next installed Chromium-based browser.
    }
  }
  throw new Error("No Chromium, Chrome or Edge browser found to render og.png");
}

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await mkdir("public/og", { recursive: true });
try {
  for (const card of cards) {
    const path = card.slug ? "public/og/" + card.slug + ".png" : "public/og.png";
    await page.setContent(markup(card), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const fits = await page.evaluate(
      () =>
        document.documentElement.scrollWidth === 1200 &&
        document.documentElement.scrollHeight === 630 &&
        (document.querySelector("footer")?.getBoundingClientRect().bottom ?? Infinity) < 610,
    );
    if (!fits) throw new Error("Social card overflows the 1200 by 630 canvas");
    const png = await page.screenshot({ type: "png" });
    await writeFile(path, png);
    console.log(`Wrote ${path} (${String(png.byteLength)} bytes).`);
  }
} finally {
  await browser.close();
}
