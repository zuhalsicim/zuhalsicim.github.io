## Summary

Describe the page, data claim, simulation, or verification check updated and reference the proving commit, pull request, or Zenodo DOI where applicable.

## Verification Checklist

- [ ] Every new `.ts`, `.tsx`, `.js`, and `.css` file starts with the 2-line `Apache-2.0` SPDX header, uses pure LF (`\n`) line endings, and stays modular (`<550` lines).
- [ ] Published copy contains zero em-dashes (`\u2014`), zero exclamation marks in prose claims, and zero unverified digits outside `{figure|source}` markup (`npm test`).
- [ ] Standalone `public/**/*.html` pages preserve the exact SHA-256-whitelisted theme-boot `<script>` in `<head>` and introduce zero inline `style` attributes or `<style>` tags.
- [ ] `npm run format:check`, `npm run typecheck`, `npm run lint`, and `npm run knip` pass with zero warnings or unused exports.
- [ ] `npm run build`, `npm run verify:dist`, and `npm run budget` pass within the `<90 KB` gzipped JavaScript ceiling.
