# ADR-0024: Rune crates read the web CSS

**Status:** Accepted
**Date:** 2026-12-25

## Context

Native Rust apps should get both styles too, and pick one, the other or both at build time. Their UI framework is
[Rune](https://github.com/anomalyco/rune) (GPU-drawn, headless snapshots, phones and the web). The web library keeps
growing, so a Rust port must keep pace with it at little cost per change, and must not drift from it.

iro-ui's looks are about 13,000 lines of CSS over 145 components: tokens, themes, accents, and each style's own
component files (ADR-0021). Their selectors are regular: 84 % are a class, attributes and states, the rest mostly
`:has()`, siblings and keyframes.

## Decision

- **The web CSS is the source.** `scripts/sync-rune.ts` reads each style's `index.css` imports in order, with their
  layers, and writes every rule as Rust data, values exactly as written. It also writes the icons and copies the
  fonts. `pnpm check` fails when the Rust side is behind (`check:rune`).
- **A cascade in Rust reads it:** `rune/style/` (`iro-style`) matches selectors against an element and its
  ancestors, ranks layers, `!important`, specificity and order, inherits, and resolves `var()`, `calc()` and
  `color-mix()` where they're declared, as a browser does. A small built-in sheet stands for the browser's defaults.
  It knows no UI framework.
- **Components mirror their web markup.** `rune/ui/` (`iro-ui`) builds each component as its TSX does, with the
  same classes and attributes, and paints each part from what the cascade computes. Rune's headless parts give the
  behavior, as Base UI does on the web. The children a component builds are known up front, so `:has(> .part)` and
  `:has(:state)` work.
- **What the cascade can't match** (siblings, `:has()` with combinators, keyframes, container queries) never matches,
  and `rune/style/untranslated.md` lists each one, so nothing goes missing silently.
- **Styles are features:** `features = ["clean"]`, `["cobalt"]` or both; a style left out isn't compiled in, and one
  must be on.
- **One Rune revision:** the workspace pins one `dev` commit (Rune has no releases), and apps reach Rune through
  `iro_ui::rune`, so their pin always matches.
- **Releases stay one tag** (ADR-0004): `vX.Y.Z` carries the web package and the crates at the same version.
- **The Rune Lab** (`rune/lab/`, `start-rune.bat`) shows each component page in every style side by side, as the web
  Lab does, and renders any page headless (`--snap`, `--tree`) to compare with it.

## Options considered

- **Port the components by hand onto Rune's kit:** fastest start, but every web change is made twice and the two
  drift. Rejected.
- **Generate Rust per component from its CSS:** fewer moving parts at run time, but each style's files, tokens and
  inline styles combine per element; a cascade does that once for all. Rejected.
- **GPUI instead of Rune:** released and proven, but it can't scale or move an element, filter it or space its
  letters, which the styles' motion needs (156 of 283 component files). Rejected; the look data in `iro-style`
  would carry over if it's needed later.
- **Tokens only:** cheap, but the styles live as much in their component files as in their values (ADR-0021).
  Rejected.

## Consequences

- **Easier:** a CSS change reaches Rust with one command; a new component starts from its markup; a third style
  needs no Rust.
- **Harder:** a component's Rust structure follows its TSX by hand; a markup change is made in both. Rune is young:
  a bump of its pin can break the build, so it's tested in the Lab first.
- **Gaps today:** a popup takes the field's width from `Select::width` (Rune can't size an overlay to its anchor);
  hover and press are the only states Rune paints by itself, so a child's look under its parent's hover maps to
  `group_*` and a few CSS motions (a held switch's stretch) wait for Rune. A menu's headings and separators are
  disabled rows of Rune's menu, which its keys skip. Keyframes aren't read, so most entrances, sweeps and glides are
  missing; each component marks its own with a `shortcut:`. A sibling selector is read from the sibling a parent
  placed (`Computed::slot`), or as "any sibling before" for `* + x`; `:open` isn't read.
- **Rules:** `.agents/rules/architecture/rune.md`; `AGENTS.md` → Commands and Releasing.
