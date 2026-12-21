# Architecture

This document maps the directory layout, build pipeline, and verification boundaries of `zuhalsicim.github.io` (live at [zuhalsicimkaradavut.com](https://zuhalsicimkaradavut.com)). For the rationale behind individual architectural choices and rejected alternatives, see [DECISIONS.md](DECISIONS.md).

## System Overview

The site is a trilingual (`en`, `de`, `tr`) static portfolio and technical publication index prerendered at build time with React 19, Vite 8, and TypeScript 6 in strict mode, then selectively hydrated in five client islands without a client-side router.

```
src/data/*.ts -----------------> src/pages/** + src/components/** --> scripts/prerender.ts
 typed claims {figure|source},    static JSX + build-time SVG          renderToString per route,
 commit-pinned proof links        charts + modular CSS                 SHA-256 CSP, sitemap, llms.txt
        |                                                                       |
 src/data/claims.test.ts                                             dist/**/index.html + public/**
 proves every digit, permalink,                                      hydrated in 5 islands (<90 KB gz)
 and EN/DE/TR numeric parity                                         verified by verify-dist & Nu HTML
```

## Modular Directory Layout

- **`src/data/`**: Typed single-source-of-truth modules for proven claims and trilingual copy.
  - `results.ts`, `projects.ts`, `projects/*.ts`, `projects-de.ts`, `projects-tr.ts`: Measured claims using `{value|source}` markup pinned to exact commit SHAs, CI runs, pull requests, or archival records.
  - `profile.ts`, `open-source.ts`, `pending.ts`: Biographical facts, executive brief, active `v1.2.0` repository mappings (`MORE_REPOS`), live Hugging Face Spaces (`DEMOS`), articles, and upstream pull requests.
  - `skills.ts`, `tech-chips.ts`: Skills and proof atlas inventory plus technology filter chips.
  - `silent-bugs-cases.ts`, `bug-puzzles-extra.ts`, `playground-labs.ts`, `rule-30.ts`, `live.ts`: Domain datasets for engineering notes, interactive bug-deduction puzzles, browser labs, and Rule 30.
  - `claims.test.ts`: Automated audit enforcing that every measured digit sits inside a proven figure, every source is an immutable permalink, and English, German, and Turkish editions state identical numeric sets.
- **`src/pages/`**: Route-level server-prerendered React pages.
  - `Home.tsx`, `ProjectPage.tsx`, `SkillsPage.tsx`, `AliasPage.tsx`, `NotFound.tsx`: Core portfolio and case-study views.
  - `NotePage.tsx` and `src/pages/notes/`: Thin dispatcher (`<40L`) routing to `NoteShell.tsx` and five focused `<220L` trilingual engineering notes (`SilentNumericalBugsNote.tsx`, `RewardHackingNote.tsx`, `GhgPrecisionAuditNote.tsx`, `ProductionPostmortemsNote.tsx`, `DeadEndsAndRejectedFixesNote.tsx`).
- **`src/components/`**: Focused UI components, build-time SVG charts (`Chart.tsx`), interactive labs (`Playground.tsx`, `WindTunnelLab.tsx`, `Float32Lab.tsx`, `OpticsLab.tsx`, `BugPuzzle.tsx`), and `TechLogoWall.tsx` backed by domain SVG modules in `src/components/tech-logos/` (`LanguageAndDataLogos.tsx`, `ScimlAndBioLogos.tsx`, `CloudAndSecurityLogos.tsx`).
- **`src/automaton/` & `src/sim/`**: Browser physics and discrete-systems kernels: the compositor-driven Rule 30 cellular automaton band and the leapfrog damped 2D wave solver (WebGL2 with Canvas2D and build-time PNG poster fallbacks).
- **`src/lib/`**: Pure utilities for figure parsing, locale-aware number extraction and count-up overlays, strict runtime schema checking for `results-api`, skills/project filtering, theme switching, and F3 HUD telemetry.
- **`src/styles/`**: Hand-written CSS using custom properties (`tokens.css`, `base.css`, `layout.css`, `skills.css`, `automaton.css`, `motion.css`, `print.css`, and `components.css` importing six focused `<550L` partials under `src/styles/components/`).
- **`public/`**: Static standalone technical explorables, executive summaries (`/for-teams/`, `/for-games/`), bug logs (`/bugs-log/`), deep-dive blog articles (`/blog/*/`), `/float32/`, `/sql-null/`, `/five-judge-bugs/`, `.well-known/atproto-did`, and PDF CVs. Each standalone HTML file carries the exact SHA-256-whitelisted theme-boot `<script>` in `<head>`.
- **`scripts/`**: Build-time poster generators (`make-poster.ts`, `make-automaton-poster.ts`, `make-og.ts`), static route prerenderer (`prerender.ts`), output auditor (`verify-dist.ts`), gzipped JS budget gate (`check-budget.ts`), GitHub Pages local server (`serve.ts`), and upstream PR state checkers.
- **`tests/e2e/`**: Cross-browser Playwright suites (Chromium, Firefox, WebKit, Pixel 7 mobile, JavaScript-disabled Chromium) verifying accessibility (`@axe-core/playwright` in light and dark themes), strict CSP (`securitypolicyviolation` listener), reduced motion, one-page A4 print layout, and interactive islands.

## Security and Verification Boundaries

1. **Strict Content-Security-Policy**: Delivered as the first `<meta http-equiv="Content-Security-Policy">` tag in every HTML page (`default-src 'none'`, `require-trusted-types-for 'script'`, `worker-src 'none'`, `object-src 'none'`, zero inline styles, and a single SHA-256-hashed theme boot script).
2. **Build Provenance**: Every push to `main` runs `check` (TypeScript, ESLint, Prettier, Knip, Vitest, build, `verify:dist`, JS budget, offline Lychee), `e2e` (Playwright), `lighthouse` (mobile score >= 95 across all categories, CLS < 0.05), and `html` (Nu Html Checker `vnu --Werror`) before signing artifacts with `actions/attest` and deploying to GitHub Pages.
