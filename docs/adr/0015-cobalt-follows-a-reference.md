# ADR-0015: cobalt follows a reference app, and iro-ui holds every control it has

**Status:** Accepted
**Date:** 2026-12-24

## Context

cobalt has a reference: a web app of Nari's, with its own controls in `ui/` and its own Design Lab. The decisions call it
"the reference". Nari wants the reference to move onto iro-ui with nothing in it looking or working differently, except
improvements.

The reference isn't consistent everywhere: the same role uses different values in different controls (an accent tint at
8, 10, 12, 15 or 18 %, a danger tint from the fill in one control and from the text color in another). And component CSS
is shared by both styles, so a value changed there for cobalt moves clean too.

## Decision

- **cobalt matches the reference**, control by control, measured: sizes, spacing, colors, states and behavior, in every
  theme and accent. Where the reference uses different values for one role, cobalt takes the reference's most common
  one, and every control with that role uses it.
- **Its departures are the improvements:** ADR-0012's promises, which cobalt keeps in high contrast (ADR-0020), and
  bolder icons, so the set has one character in every style (ADR-0008).
- **cobalt-only values arrive as tokens.** When the reference's value for something differs from what the shared CSS
  does, the CSS reads a contract token; cobalt sets the reference's value and clean the value it wants. Tokens are named
  by role (`control-gap`, `danger-fill`), never after cobalt or the reference. What a value can't say goes in cobalt's
  component files (ADR-0021).
- **Every control in the reference's `ui/` comes into iro-ui**, under a name that says what it is in any app, built to
  the library's rules (Base UI for behavior, tokens for values). So do the pieces its Lab shows from its features (the
  batch view, the prompt editor) and its app settings (a tone for a screen's main action, high contrast, the font
  choice, the syntax colors).
- **A bug found in a reference control is fixed in iro-ui,** never copied.
- **The Lab shows what the reference's Lab shows:** each component's page has the rows the reference's Design Lab has
  for it, so the two can be compared side by side.
- **Polish keeps cobalt's look:** its sliders, switches, buttons and button groups are right as they are; it's polished
  one part at a time against what it is.

## Options considered

- **Component tokens with fallbacks** (`var(--button-gap, …)` set only by cobalt): no contract growth, but the names
  wouldn't be checked, every style wouldn't define them, and they'd be public without being listed.
- **Change the shared CSS for every style:** simplest, but moves clean, which nobody asked for.
- **Contract tokens by role** (chosen): a few more names, but checked, defined by every style, and reusable by the next
  control with the same role.

## Consequences

- The contract grows by a token for each such role (`web/modules.md` → Public surface: each is a minor version and a
  changelog line).
- Parity is checked by measuring both Labs (computed sizes and colors of paired controls) in dark, light and a
  dark-text accent, then `pnpm check:ui` and the screenshots: clean must not move.
- The reference moves onto iro-ui in its own task.
