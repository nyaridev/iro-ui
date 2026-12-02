# ADR-0017: kon is BlomboUI's look, and iro-ui holds every BlomboUI control

**Status:** Accepted
**Date:** 2026-12-01

## Context

kon was made from BlomboUI's tokens (M1), and many of BlomboUI's controls were ported in M7 and M8. Since then the
two have drifted: measured side by side, kon's buttons have a 4 px icon gap where BlomboUI's have 6, small buttons
8 px of padding where BlomboUI's have 10, large-button icons 2 px smaller, a danger tint mixed from the light red text
color where BlomboUI mixes from the red fill, and a grey disabled danger button where BlomboUI's stays dark red. About
fifteen of BlomboUI's controls (the model card, the image strip, the crop box, the mask painter, the run bar…) aren't
in iro-ui at all, because the "Later" list said BlomboUI-only components stay in BlomboUI.

Nari wants BlomboUI to move onto iro-ui with nothing in it looking or working differently, except improvements.
BlomboUI itself isn't consistent everywhere: the same role uses different values in different controls (an accent
tint at 8, 10, 12, 15 or 18 %, a danger tint from the fill in one control and from the text color in another).

Component CSS is shared by every style, so a value changed there for kon moves kami and sumi too.

## Decision

- **kon matches BlomboUI**, control by control, measured: sizes, spacing, colors, states and behavior, in every
  theme and accent. Where BlomboUI uses different values for one role, kon takes BlomboUI's most common one, and
  every control with that role uses it. That's the only change allowed besides ADR-0014's promises.
- **kon-only values arrive as tokens.** When BlomboUI's value for something differs from what the shared CSS does,
  the CSS reads a new contract token; kon sets BlomboUI's value, and kami and sumi set the value they had, so they
  don't move. Tokens are named by role (`control-gap`, `danger-fill`), never after kon or BlomboUI.
- **kon keeps its departures for ADR-0014**: the lighter `fg-3`, `fg-4` at 4.5:1, the light theme's darker inks and
  `--iro-edge`. They're the improvements.
- **Every control in BlomboUI's `ui/` comes into iro-ui**, under a name that says what it is in any app, built from
  the public entries' rules (Base UI for behavior, tokens for values). The "Later" note that kept BlomboUI-only
  components out is withdrawn: a component one app needs may come in when that app moves onto iro-ui.
- **The Lab shows what BlomboUI's Lab shows**: each component's page has the rows BlomboUI's Design Lab has for it,
  so the two can be compared side by side.
- What BlomboUI's Lab shows from its features rather than its `ui/` (the batch view, the prompt editor), and its app
  settings (the Generate orange, prompt syntax colors, high contrast, the font choice) come in too, as the last
  milestone: a tone for a screen's main action, high contrast and the font choice for every style, the syntax colors
  with the editor that uses them, and the batch view. The editor's dependency gets its own ADR then.

## Options considered

- **A kon file of component overrides** (`kon/components.css`): the smallest diffs, but styles would reach into
  component internals, against ADR-0002 (styles are token sets) and the contract test that keeps them complete.
- **Component tokens with fallbacks** (`var(--button-gap, …)` set only by kon): no contract growth, but the names
  wouldn't be checked, every style wouldn't define them, and they'd be public without being listed.
- **Change the shared CSS for every style**: simplest, but moves kami and sumi, which nobody asked for.
- **Contract tokens by role** (chosen): a few more names, but checked, defined by every style, and reusable by the
  next control with the same role.

## Consequences

- The contract grows by a handful of tokens per milestone (`overview.md` → Public surface: each is a minor version
  and a changelog line).
- Parity is checked by measuring both Labs (computed sizes and colors of paired controls) in dark, light and a
  dark-text accent, then `pnpm check:ui` and the screenshots: kami and sumi must not move.
- BlomboUI moves onto iro-ui later, in its own task, once every milestone is done.
