# Changelog

All notable architectural, verification, and publication updates to `zuhalsicim.github.io` are recorded in this file.

## [2.1.0] - 2026-12-21

### Added

- Added `Apache-2.0` governance and citation documentation (`NOTICE`, `ARCHITECTURE.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `CITATION.cff`, and `.github/pull_request_template.md`).
- Added optional `href` target support on `MoreRepo` entries across `src/data/profile.ts`, `src/pages/Home.tsx`, and `src/llms.ts` so consolidated domain verification modules resolve directly to live `v1.2.0` crates and packs in `vericore`, `invaria`, `physdeck`, `mixed-precision-stencils`, and `sql-rewrite-scorecard`.
- Added tool-comparison tables to `/for-teams/` and `/for-games/` and `v1.2.0` `Apache-2.0` drop-in integration callouts across `/blog/*`.

### Changed

- Aligned trilingual (`en`, `de`, `tr`) descriptions, theorem counts (`861` constructive Lean 4.36.0 theorems across `10` domains in `VeriCore v1.2.0`), simulation counts (`7` real-time simulations and `<physdeck-trace-viewer>` in `PhysDeck v1.2.0`), and invariant counts (`22` Python and NumPy checks across `6` domains in `Invaria v1.2.0`).
- Updated the `scientia-finita` home result to report finite-precision NVIDIA L4 (`24 GB`, `48 MB` L2) shifted-`float32` stencil throughput and mixed-precision CG defect-correction accuracy (`2.37e-11`) from `l4_24gb_gpu_profile.json`.
- Disabled retired Hugging Face Space demo links in `src/data/pending.ts` and removed privatized Hugging Face dataset references so every published link resolves cleanly under automated link verification.
- Modularized `src/pages/NotePage.tsx` into `src/pages/notes/` (`NoteShell.tsx` and five `<220L` note components), `src/components/TechLogoWall.tsx` into `src/data/tech-chips.ts` and `src/components/tech-logos/` (`<450L` SVG modules), and `src/styles/components.css` into six `<550L` partials under `src/styles/components/`.

## [2.0.0] - 2026-12-19

### Added

- Trilingual (`en`, `de`, `tr`) static prerendered React 19 + Vite 8 + TypeScript 6 architecture with five client islands, zero client-side router overhead, and `<90 KB` gzipped pre-interaction JavaScript budget.
- Automated claim-verification suite (`src/data/claims.test.ts`) checking figure provenance, commit-pinned permalinks, Zenodo DOI formatting, and cross-language numeric parity.
- Compositor-driven Rule 30 cellular automaton band (`src/automaton/`), WebGL2/Canvas2D damped 2D wave solver (`src/sim/`), interactive playground labs, skills and proof atlas (`/skills/`), standalone technical explorables (`/float32/`, `/sql-null/`, `/five-judge-bugs/`, `/for-teams/`, `/for-games/`, `/bugs-log/`), `/llms.txt`, and Sigstore build provenance attestations.
