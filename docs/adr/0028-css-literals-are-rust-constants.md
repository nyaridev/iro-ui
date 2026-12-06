# ADR-0028: The CSS's literal values are constants in Rust

**Status:** Accepted (amends ADR-0025: not every value comes through the export)
**Date:** 2026-12-06

## Context

ADR-0025 sends every design value from the web CSS to Rust through `pnpm export:design`, and the export reads
tokens. R4 found that the components' CSS also writes values as literals, not tokens: color mixes
(`color-mix(in oklab, var(--iro-danger-fill) 35%, transparent)`), `filter: brightness(1.1)`, font weights 500 and 600,
icon sizes in `em`, and the focus ring's 2 px width and offset. These values are the same in every style.

## Decision

- **A value the web CSS writes as a literal is a named constant in the Rust component that uses it,** in that file's
  Constants section, with a comment that names the CSS file. Values two components share (`brightness(1.1)`, the ring's
  width) are constants in `components/shared/`.
- **The literal stays a literal on the web.** If a style ever needs a different value, it becomes a token in the web
  CSS first, then the export carries it to Rust, and the Rust constant is removed.

## Options considered

- **Promote every literal to a token:** one export path for every value. But the contract would grow by dozens of
  tokens that no style changes, and every component's CSS would change for no visible gain. Rejected for now.
- **Parse the components' CSS in the export:** Rust would follow CSS edits, but the export would have to understand
  selectors and states. Rejected.

## Consequences

- **Easier:** the contract keeps only values that differ between styles, and each Rust component shows the CSS values
  it copies beside the code that uses them.
- **Harder:** an edit to one of these literals in the web CSS doesn't reach Rust by itself. Changing one means
  changing its Rust constant in the same task.
- **Rules:** `.claude/rules/architecture/rust/components.md`, `web/components.md`.
