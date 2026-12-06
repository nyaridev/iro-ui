# Architecture overview

iro-ui is two libraries with one design (ADR-0023): **`web/`**, the React package, and **`rust/`**, the same styles
drawn natively on GPUI. Read `docs/adr/README.md` first; the reasons are in `docs/adr/`.

## Where things live

| Folder | Holds | Rules |
|---|---|---|
| `web/` | the React package: everything that builds, runs or tests it, its `CHANGELOG.md` | `architecture/web/` (paths there are inside `web/`) |
| `rust/` | the Cargo workspace: `iro-ui/` (the crate), `iro-lab/` (its Lab), its `CHANGELOG.md`, `check.ps1` | `architecture/rust/` (paths there are inside `rust/`) |
| `docs/` | `adr/` (both libraries, one numbering), one adopting guide per library | — |
| `assets/brand/` | the README plaque and the app icon | — |

- Nothing at the root builds or runs. Web commands run from `web/`, Rust commands from `rust/`.
- Neither library imports the other. The one link is the design export (ADR-0025): `pnpm export:design` in `web/`
  writes `rust/iro-ui/design/`.

## One design, two libraries

- A value (color, size, shadow, timing) changes only in `web/src/styles/`. Then run `pnpm export:design` and commit
  the new `rust/iro-ui/design/` with it. Never edit `rust/iro-ui/design/` by hand.
- A new token, style, theme or accent lands in the web library first (`web/styles.md`); the export carries it to
  Rust.
- A component in both libraries keeps one name and the same props, written the way each language writes them
  (`variant="primary"` / `.variant(Variant::Primary)`).

## Versions

- Both libraries share one version and release together under one tag, `vX.Y.Z` (ADR-0033): `web/package.json`
  and `rust/Cargo.toml` always match, and a break in either library is a major for both. Each keeps its own
  `CHANGELOG.md`.
- Releasing is in `AGENTS.md` → Releasing. Pushing and tagging wait for Nari's yes.

## Changing the architecture

A change to modules, dependencies, the public surface, how styles work or how the libraries share the design needs a
new ADR in `docs/adr/` (supersede, never rewrite), then an update to `docs/adr/README.md` and these rules.
