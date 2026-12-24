# ADR-0022: Window effects close and open in pairs, played on a picture of the window

**Status:** Accepted
**Date:** 2026-12-24

## Context

Apps close and open windows with an effect: a reveal from the centre, a black hole, a CRT switching off, a genie into a
dock, a burn, shattering glass, a water ripple, an ink bleed, a fold, grains blown away, a sheet peeling off. Bending,
cutting and masking the live element with SVG filters, clip paths and copies of it stops at what CSS can do to a box: a
black hole is a shrinking circle, fire is filtered noise, glass breaks into flat copies. A filter over a large window
also runs far below 60 frames a second, and every browser draws it a little differently.

## Decision

- **Every window effect is a pair, `openX` and `closeX`,** with the same shape, `(node, options)`: reveal, black hole,
  CRT, genie, burn, shatter, ripple, ink bleed, fold, disperse and peel. A close leaves the element hidden; any open
  brings it back, so an app may close with one and open with another. `hideWindow(node)` hides one at once, ready to
  open. An effect that aims somewhere takes it as an option: the genie's `target`, the shatter's and the ripple's
  `from` (a point, such as a click, or an element). Each takes `speed` and follows `motionOf` (ADR-0007).
- **They share one runner, `transition()` in `window/state.ts`.** It marks the element `data-iro-reveal` (`closed`,
  `opening`, `open`, `closing`), does nothing when it's already there, clears what an interrupted effect left, plays
  the fade or the jump that reduced and off motion get, and leaves the element shown or hidden with no effect styles
  when the effect ends. An effect only draws its frames, so a new one takes over one that's mid-way.
- **An effect plays on a picture of the window.** `window/picture/` draws the element, its styles, fonts, images and
  canvases into an SVG `foreignObject`, and that onto a WebGL2 texture. The window itself is hidden while its picture
  plays on a canvas over the page.
- **An effect is a shader.** `shaded()` in `window/surface.ts` takes one fragment shader; `played()` takes programs and
  geometry of the effect's own, for one that cuts or folds the window. `sparks.ts` adds what flies off.
- **It models what happens** rather than the look of it: light bent around a mass, waves of water that travel at their
  own speeds, a sheet that creases, a front that dries. The noise is the one the backdrop's layers use
  (`src/effects/noise.ts`).
- **A window that can't be pictured fades,** in the same time: no WebGL2, or a picture the browser refuses.
- **Every effect gets a demo** on the Lab's Effects page; the screenshot tests mask the moving canvases.

## Options considered

- **CSS and SVG filters on the live window:** no lens, no light, no depth, and slow on a large window. Rejected.
- **Copies of the window's DOM** (a copy per shard or band): they copy its state, canvases and frames, and a live app's
  window can't be copied safely. Rejected.
- **Drawing the live element into a canvas (`html-in-canvas`):** the right tool, but one browser has it, behind a flag.
  Rejected until it's Baseline.
- **A library that turns HTML into a picture:** a dependency for one job, and none reads this library's masks and color
  functions right. Rejected.

## Consequences

- **Easier:** an effect can do anything a shader can, runs at full speed on any window, and looks the same in every
  browser. An app can let people pick how windows close and open, since every pair has the same shape; a new window
  effect is one file in `window/` that draws its frames inside `transition()`.
- **Harder:** the picture is a moment of the window: a video or an animation in it stands still while an effect plays.
  What the page may not read (a picture from another site without CORS, an `iframe`) is missing from it.
- **Public surface:** the `openX` and `closeX` pairs, their options types, `hideWindow` and `data-iro-reveal`.
- **Rules:** `.claude/rules/architecture/web/modules.md` (A window effect).
