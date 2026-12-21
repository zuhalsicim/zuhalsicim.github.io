# Contributing

Bug reports, broken-link notices, accessibility improvements, and factual corrections are welcome.

## Repository Invariants

Every pull request must preserve seven repository-wide invariants:

1. **Every measured number carries its proof**: Numeric claims in `src/data/` must wrap measured figures in `{value|source}` markup backed by an immutable permalink (commit-pinned file, CI run, pull request, or Zenodo DOI). English, German, and Turkish editions must state identical numeric sets (`src/data/claims.test.ts`).
2. **Strict Content-Security-Policy and Trusted Types**: Never introduce inline `style="..."` attributes, `<style>` elements, external third-party scripts/fonts, or unhashed inline `<script>` blocks. Standalone HTML pages under `public/**/*.html` must preserve the exact SHA-256-hashed theme-boot script in `<head>`.
3. **Focused module sizes**: Keep individual UI components, engineering notes, and CSS partials modular and under 550 lines (`src/pages/notes/`, `src/components/tech-logos/`, `src/styles/components/`).
4. **Zero unused code**: `npm run knip` must report zero unused files, exports, types, or dependencies.
5. **Apache-2.0 SPDX headers and pure LF line endings**: Every `.ts`, `.tsx`, `.js`, and `.css` source file must begin with the two-line `Apache-2.0` SPDX header and use LF (`\n`) line endings (`.gitattributes` and `.editorconfig`).
6. **Editorial style guardrails**: Published copy must contain zero em-dashes (`\u2014`), zero placeholder tokens (`TODO`, `FIXME`, `lorem ipsum`), and zero private contact numbers (`scripts/verify-dist.ts` and `src/data/claims.test.ts`).
7. **Performance and accessibility budgets**: Gzipped JavaScript before interaction must stay at or below 90 KB (`scripts/check-budget.ts`), Lighthouse mobile scores must remain at least 95 in every category with CLS below 0.05, and Playwright + axe checks must pass in both light and dark themes.

## Prerequisites

- **Node.js**: Version `26` (matching `.node-version`).
- **npm**: Clean lockfile installation via `npm ci`.

## Local Verification Suite

Run all checks locally before opening a pull request:

```bash
npm ci
npm run format:check
npm run typecheck
npm run lint
npm run knip
npm test
npm run build
npm run verify:dist
npm run budget
```

To run the full browser and accessibility suite locally:

```bash
npx playwright install chromium firefox webkit
npm run test:e2e
npm run lighthouse
```

## License

By contributing source code to this repository, you agree that your code contributions will be licensed under the Apache License, Version 2.0 (`LICENSE` and `NOTICE`).
