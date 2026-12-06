# ADR-0023: One repo, two libraries: `web/` and `rust/`

**Status:** Accepted (moves ADR-0006's install line into `web/`; one version and one tag for both: ADR-0033)
**Date:** 2026-12-06

## Context

iro-ui gets a second library: the same kami, sumi and kon drawn natively in Rust on GPUI, for standalone desktop apps
(ADR-0024). Both libraries share one design (ADR-0025), one set of decisions and one Design Lab idea, and change
together: a new token or style lands in both. Until now the React package filled the repo root, so a Rust crate beside
it would leave no clear line between the two.

## Decision

- The repo holds two libraries side by side, each self-contained:
  - **`web/`**: the React package as it was, unchanged inside: `package.json`, `src/`, `lab/`, `tests/`, `scripts/`,
    `dist/`, its configs, `start.bat`, `CHANGELOG.md`. Its commands run from `web/`.
  - **`rust/`**: a Cargo workspace: `iro-ui/` (the crate), `iro-lab/` (its Design Lab), `CHANGELOG.md`,
    `check.ps1`.
- **Shared at the root:** `docs/` (one ADR numbering for both, the tracker, one adopting guide per library),
  `assets/brand/`, `README.md`, `LICENSE`, `AGENTS.md`, `.claude/`. Nothing at the root builds or runs.
- **Versions and tags:** each library has its own version. The web library keeps `v*` tags; the Rust library tags
  `rust-v*`.
- **Installing the web library:** `pnpm add "github:nyaridev/iro-ui#vX.Y.Z&path:/web"`. Tags before the move keep
  working with the old line. Because the old line no longer works for new tags, the first release after the move is
  `2.0.0`. A copy of `LICENSE` sits in `web/`, since a `path:` install takes only that folder.
- **Rules:** `.claude/rules/architecture/overview.md` covers the repo; `architecture/web/` and `architecture/rust/`
  cover each library, their paths relative to their folder.

## Options considered

- **A separate repo, the two grouped as a suite in `frameworks/iro/`:** two places to change for one token, and two
  sets of ADRs that must agree. Rejected by Nari.
- **Rust beside the web files at the root:** no visible line between the libraries.
- **A pnpm workspace at the root:** brings Node tooling to the root for one package.

## Consequences

- **Easier:** a change to the design is one commit across both libraries; each library's folder says what it is.
- **Harder:** every web command runs from `web/`; installs need pnpm (npm has no `path:` for git installs).
- **Later:** a third target (another engine) would be a third folder beside these, fed by the same export.
- **Rules:** `.claude/rules/architecture/overview.md`.
