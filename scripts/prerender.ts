// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

// Turns the client build into one static HTML file per route. Runs after both Vite builds:
// dist/ holds the client bundle and its index.html template, dist-ssr/ the server bundle.
import { execFileSync } from "node:child_process";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = "dist";
const SERVER = "dist-ssr";

/** Fonts used above the fold. Preloading them lets the text render in its final face at once. */
const PRELOADED_FONTS = [
  /^inter-latin-400-normal-.*\.woff2$/,
  /^inter-latin-600-normal-.*\.woff2$/,
  /^ibm-plex-mono-latin-400-normal-.*\.woff2$/,
];

/** Extra latin-ext subsets preloaded only on Turkish pages (EN/DE pages never download them). */
const PRELOADED_FONTS_TR = [
  /^inter-latin-ext-400-normal-.*\.woff2$/,
  /^inter-latin-ext-600-normal-.*\.woff2$/,
  /^ibm-plex-mono-latin-ext-400-normal-.*\.woff2$/,
];

type Server = typeof import("../src/entry-server.tsx");

/** Replaces a placeholder that must occur exactly once; a changed template fails the build. */
function fill(html: string, marker: string, value: string): string {
  const parts = html.split(marker);
  if (parts.length !== 2) throw new Error(`index.html must contain ${marker} exactly once`);
  return parts.join(value);
}

const server = (await import(pathToFileURL(join(SERVER, "entry-server.js")).href)) as Server;
const template = await readFile(join(DIST, "index.html"), "utf8");
// Inlined, so a stored theme applies before the first paint without an extra request.
const themeBoot = await readFile("src/theme-boot.js", "utf8");
const themeBootHash = `sha256-${createHash("sha256").update(themeBoot).digest("base64")}`;
const assets = await readdir(join(DIST, "assets"));
function fontPreloads(patterns: readonly RegExp[]): string {
  return patterns
    .map((pattern) => {
      const file = assets.find((name) => pattern.test(name));
      if (!file) throw new Error(`No built font matches ${String(pattern)}`);
      return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`;
    })
    .join("");
}
const preloads = fontPreloads(PRELOADED_FONTS);
const preloadsTr = preloads + fontPreloads(PRELOADED_FONTS_TR);

function sourcePathsForRoute(routePath: string): string[] {
  if (routePath === "/" || routePath === "/de/" || routePath === "/tr/") {
    return [
      "src/pages/Home.tsx",
      "src/data/profile.ts",
      "src/data/open-source.ts",
      "src/components/OpenSource.tsx",
      "src/components/ProofAndBrief.tsx",
    ];
  }
  if (routePath.endsWith("/cv/") || routePath.endsWith("/for-teams/")) {
    return ["src/pages/CareerPage.tsx", "src/data/cv.ts", "src/data/profile.ts"];
  }
  if (routePath.endsWith("/skills/") || routePath === "/skills/") {
    return [
      "src/pages/SkillsPage.tsx",
      "src/data/skills.ts",
      "src/data/tech-chips.ts",
      "src/components/TechLogoWall.tsx",
      "src/components/tech-logos",
    ];
  }
  const projectMatch = /^(?:\/(?:de|tr))?\/projects\/([^/]+)\/$/.exec(routePath);
  if (projectMatch?.[1]) {
    return [
      "src/pages/ProjectPage.tsx",
      "src/data/projects.ts",
      `src/data/projects/${projectMatch[1]}.ts`,
      "src/data/project-search.ts",
      "src/data/projects-de.ts",
      "src/data/projects-tr.ts",
    ];
  }
  const noteMatch = /^(?:\/(?:de|tr))?\/notes\/([^/]+)\/$/.exec(routePath);
  if (noteMatch?.[1]) {
    return ["src/pages/NotePage.tsx", "src/pages/notes", "src/head.tsx"];
  }
  if (
    routePath.startsWith("/blog/") ||
    routePath === "/for-games/" ||
    routePath === "/bugs-log/" ||
    routePath === "/float32/" ||
    routePath === "/blackwell-atlas/" ||
    routePath === "/sql-null/" ||
    routePath === "/five-judge-bugs/"
  ) {
    return [`public${routePath}index.html`];
  }
  // The other labs are published by separate repositories, with independent dates.
  return [];
}

const lastModCache = new Map<string, string | undefined>();

function gitLastMod(routePath: string): string | undefined {
  const files = sourcePathsForRoute(routePath);
  if (!files.length) return undefined;
  const key = files.join("|");
  if (lastModCache.has(key)) return lastModCache.get(key);
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], {
      encoding: "utf8",
    }).trim();
    // Search Console expects ProfilePage.dateModified to include the time and UTC offset.
    // Preserve the actual commit time. A rebuild alone is not a content change.
    const parsed = Number.isFinite(Date.parse(out)) ? out : undefined;
    lastModCache.set(key, parsed);
    return parsed;
  } catch {
    lastModCache.set(key, undefined);
    return undefined;
  }
}

for (const page of server.renderPages(gitLastMod("/"))) {
  let html = fill(template, '<html lang="en">', `<html lang="${page.lang}">`);
  html = fill(html, "<!--security-->", server.securityTags(themeBootHash, page.path === "/"));
  html = fill(html, "<!--theme-boot-->", `<script>${themeBoot}</script>`);
  html = fill(html, "<!--head-->", page.head + (page.lang === "tr" ? preloadsTr : preloads));
  html = fill(html, "<!--app-->", page.body);
  const file = page.path.endsWith(".html")
    ? join(DIST, page.path)
    : join(DIST, page.path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

await writeFile(
  join(DIST, "sitemap.xml"),
  server.sitemap((path) => gitLastMod(path)?.slice(0, 10)),
);
for (const lang of ["en", "de", "tr"] as const) {
  await writeFile(join(DIST, lang === "en" ? "" : lang, "cv", "resume.txt"), server.cvText(lang));
}
await writeFile(join(DIST, "llms.txt"), server.llmsTxt());
await rm(SERVER, { recursive: true });
