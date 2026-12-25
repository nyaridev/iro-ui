# ADR-0007: Effects as a second entry, `iro-ui/effects`

**Status:** Accepted
**Date:** 2026-12-24

## Context

Two of the apps iro-ui is for have effects that go past CSS animations: a window backdrop of soft glows, film grain, a vignette
and a flowing "liquid" WebGL shader; windows that open from their centre and close the same way backwards; a minimise
that pours the window into a black hole; a sparkle burst for rewards. They're written in TypeScript against the DOM,
driven frame by frame, and they follow the app's motion setting. Every new app would copy them, and the copies would
drift.

## Decision

- **A second entry, `iro-ui/effects`,** holds the effects as plain TypeScript functions that act on a DOM element:
  the backdrop (`mountBackdrop`, `updateBackdrop`, ADR-0014), window effects in close and open pairs (ADR-0022),
  feedback, and `motionOf(element)`. They import nothing from React, so a Svelte app or plain page uses the same code.
  React apps get one wrapper from `iro-ui`, `<Backdrop>`; the other effects are calls on a ref.
- **They follow the motion mode** (ADR-0006) of the element's root, read with `motionOf`: `full` plays everything,
  `smooth` a shorter and calmer version, `reduced` only fades, `off` jumps to the end.
- **Colors come from tokens:** `glow-1`, `glow-2`, `glow-3` (the backdrop's glow colours), `glow-strength`, `grain`
  (the film grain's opacity) and `spark` (sparks and rims). Effects resolve them inside the element, so the theme and
  accent apply, and what's drawn on a canvas repaints when the root's style, theme or accent changes.
- **Feedback says what happened to a window and closes nothing,** so it runs on Web Animations: `shake` ("no"),
  `pulse` ("look here"), `flash` ("this changed"), `success` ("saved"), `bounce` ("something new"), `wiggle` (a
  hint), `heartbeat` ("liked"), `tap` ("got your press"), and `burst` and `confetti` for rewards.
  `feedback/animate.ts` plays them, and a new one of the same kind replaces the last. They move with the `translate`,
  `scale` and `rotate` properties, so they add to the element's own transform; rings are outlines and glows add to its
  own shadow. Amounts are cut to a few pixels on a big element (`within`). None leaves a style behind. Under reduced
  motion, what would move flashes an outline or glows instead.
- **`src/effects/` is in three folders:** `backdrop/`, `window/` and `feedback/`, with `color.ts`, `motion.ts`,
  `noise.ts` and `options.ts` beside them and `index.ts` as the entry.
- **Their CSS** (`src/effects/effects.css`) is in every style, like the shared animations, so the effects need no
  stylesheet of their own. Its class names stay internal; the functions create the markup.

## Options considered

- **React components only** (`<Reveal>`, `<BlackHole>`): natural in React, but one of the apps is Svelte and would keep
  its own copy, which is what this replaces.
- **In the main entry:** one import, but every app would bundle the shaders. Apps without effects shouldn't pay for
  them.
- **A shader library** (one app tried one): it compiled for about 0.4 s and froze the window; hand-written shaders
  compile in milliseconds and add no dependency.
- **Pulse and shake as CSS classes:** no script, but the app would have to add and remove the class at the right
  time, and a box-shadow ring fills a solid band rather than running outward.
- **Feedback on the button pressed** (a like on the heart): the feedback is about the window, and amounts sized for a
  button looked wrong once a window played them.

## Consequences

- **Easier:** any app gets the backdrop, the window effects and feedback with a few calls, in every style, theme and
  motion mode.
- **Harder:** feedback writes inline styles while it plays, so an app's own inline styles there are overwritten until it
  ends. The element needs a position (`relative` is enough) for the backdrop and the parts drawn inside it.
- **Public surface:** the `iro-ui/effects` path and its exports, the tokens above and `<Backdrop>`.
- **Rules:** `.agents/rules/architecture/web/modules.md` (the effects rows) and `web/styles.md` (the tokens).
