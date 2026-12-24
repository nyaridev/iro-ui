---
paths:
  - "web/src/styles/**"
  - "web/src/tailwind.css"
---

# Styles

## A style

- There are two (ADR-0002): clean, the default (`clean.md`), and cobalt. A change that brings them closer together is
  wrong. cobalt keeps its look, above all its sliders, switches, buttons and button groups: polish one part at a time
  and hold it beside what it was.
- No lips and no underlines on controls: no darker band along a button's bottom, no line under what's picked in a group.
  Only a `Tabs` line is one.
- `src/styles/<name>/` holds `index.css`, `tokens.css`, `themes.css`, `accents.css`, `components.css` with
  `components/<name>.css`, and `flourish.css` only when the root has decoration. `index.css` holds no rules: the layer order
  (`@layer iro.base, iro.tokens, iro.components, iro.flourish;`), the fonts, then the files with `layer()`
  (`../../base.css` into `iro.base`; `tokens`, `themes`, `accents`, then `../../motion.css` into `iro.tokens`;
  `../../components.css`, `../../animations.css` and `../../effects/effects.css` into `iro.components`; `flourish`
  and `components` into `iro.flourish`). Copy `cobalt/index.css`.
- Motion modes (`src/motion.css`) override the motion tokens for every style; a style sets only its full-motion
  values, and never its own `prefers-reduced-motion` block.
- Raw values (hex, px, font names, easings) live only here. Each style defines every name in
  `src/styles/contract.ts`; `tests/contract.test.ts` fails otherwise.
- Scope everything to the style: `[data-iro-style="<name>"]` for the defaults, and the attributes combined on one
  element for the rest (`[data-iro-style="<name>"][data-iro-theme="light"]`), so several styles can load at once (the
  Lab does). No theme or accent attribute means the defaults.
- The defaults set `color-scheme`, and the default theme is named after it, `light` or `dark`: that name works as
  `data-iro-theme` too (no block matches it, so the defaults show), so no `themes.css` block may use it. The Lab
  lists it first.
- `accents.css` lists the default accent first, with the same values as the defaults, so it has a name too.
- `themes.css` ends with the high-contrast blocks (ADR-0018): `[data-iro-contrast="more"]` on the style for its
  default brightness, and with the other brightness's theme name for the rest, mixed from the theme's tokens. Copy
  clean's. cobalt is the exception (ADR-0020): one block of the promise-keeping values, then one per theme for its edge
  and muted text.
- `chart-1` to `chart-8` keep their hue order (blue, orange, aqua, yellow, magenta, green, violet, red) in every
  style (ADR-0009). A theme of the other light or dark sets that mode's steps. Changing a value means checking the
  eight again for color-blind separation and contrast on the style's surfaces.
- Values a style shares between its own files but that aren't in the contract are named `--<style>-*`
  (`--clean-*`). Colors mixed from other tokens (`accent-soft`, `disabled`) go in a "Derived colors" block, so
  themes and accents carry through.
- Fonts come from `@fontsource-variable/*` packages, imported in `index.css`. Nothing loads from the network.
- `components/<name>.css` holds what a value can't say about one component, in `@layer iro.flourish`, so it wins over the
  shared CSS without `!important`. It may change layout and sizes. `flourish.css` only decorates the root.

## How to add a style

1. Copy `src/styles/cobalt/` to `src/styles/<name>/` and change the values; keep every name.
2. Add its theme and accent sets, and its fonts as dependencies.
3. Add its entry to the package `exports` (`iro-ui/styles/<name>.css`).
4. Check it in the Lab (it appears in the style picker), run `pnpm check`, and add a changelog line (a minor).

## How to add a theme or accent

1. Add the block to the style's `themes.css` or `accents.css`, overriding only the names that change.
2. Check it in the Lab, and add a changelog line.

## How to add a token

1. Add the name to `src/styles/contract.ts`, with a one-line comment on what uses it.
2. Define it in every style in the same change, and add it to `src/tailwind.css` if it maps to a Tailwind name.
3. Update the API snapshot (`tests/api.test.ts`) and add a changelog line. Renaming a token is a breaking change
   (`modules.md` → Public surface).

A **hook** (`--iro-index`) is a name the app sets for iro-ui's CSS to read. It goes in `HOOKS` in the contract,
and styles don't define it.
