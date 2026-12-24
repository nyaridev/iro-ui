# ADR-0014: The backdrop's layers draw on the GPU

**Status:** Accepted
**Date:** 2026-12-24

## Context

A window backdrop of glows, grain and a vignette is the base (ADR-0007). Apps want more backgrounds to choose from, some
that suit a plain light look: an aurora, a mesh gradient, a pointer spotlight, a dot grid, paper, dust in window light,
rain on glass, contour lines, an ink wash, and the flowing liquid. Drawn in CSS (blurred gradient blobs moved by
keyframes) they look cheap: CSS can't draw rays that rise from a wavering edge, colors that blend without turning muddy,
or a grid that swells like a lens.

## Decision

- **Layers are options of `mountBackdrop`:** `{ liquid, aurora, mesh, spotlight, grid, paper, dust, rain, contours,
  ink }`, and `<Backdrop>` takes the same props. Any mix works. Each is `true` for its defaults, or an object of
  settings (`dust: { count: 2 }`): `speed`, `intensity` and up to three `colors` on every layer, and a few of its own.
  A setting's default and range live beside the layer's GLSL; numbers outside the range are held to it. The types are
  in `src/effects/options.ts`.
- **Settings change while it runs.** They're uniforms, not constants compiled in, and each layer keeps its own clock
  (so a new `speed` doesn't jump the motion). `updateBackdrop(host, options)` applies new settings and colors at the
  next frame; only turning a layer on or off builds a new shader. `<Backdrop>` does this when its props change.
- **One shader for the layers.** Each layer is a GLSL function in `src/effects/backdrop/glsl/<name>.ts` returning a
  premultiplied color. `backdrop/layers.ts` joins the ones asked for into one fragment shader, in a fixed order, each
  composited over the last: the surfaces, what's drawn on them, then what floats above. So a backdrop has at most two
  canvases (the liquid, and the layers), however many layers it shows: browsers allow only about sixteen WebGL contexts
  a page.
- **One renderer, `backdrop/shader.ts`,** runs the liquid and the layers: colors from tokens, repainted when the style,
  theme or accent changes; about 30 frames a second; speed by motion mode (`smooth` 0.6, `reduced` and `off` one still
  frame). Where the browser has `KHR_parallel_shader_compile`, shaders compile in the background, so mounting a
  backdrop never freezes the page. Without WebGL2 a shader's canvas is left out and the glows remain.
- **Layers use the glow colors,** with their own strengths, lighter on light backgrounds, so a layer shows in every
  style. The first color leads, and it's the accent, so a layer follows the accent the app picks.
- **A still layer draws once.** Paper is still unless `animated`; a backdrop whose layers are all still draws only when
  something changes.
- **The pointer layers share one tracker,** `followPointer` in `backdrop/pointer.ts`. The light moves with the hand,
  so reduced and off motion leave it out, and touch screens never see it.
- **The noise is shared** with the window effects (`src/effects/noise.ts`).

## Options considered

- **CSS layers:** no script and nothing to compile, but they look cheap, see Context.
- **One canvas per layer:** simpler shaders, but a backdrop with four layers would take four of the page's WebGL
  contexts, and the Lab shows many backdrops at once.
- **One `layers` list** (`mountBackdrop(host, { layers: ["aurora", "grid"] })`): shorter for many layers, but the order
  of the list would look like it matters.
- **Settings compiled into the shader as constants:** a little faster to draw, but every tweak (a slider in an app's
  settings) would compile a new shader and restart the motion.

## Consequences

- **Easier:** an app picks a background with a prop or two and can tune each layer, even from a live settings screen. A
  new layer is one file in `backdrop/glsl/`, a line in `backdrop/layers.ts`, and its type in `options.ts`.
- **Harder:** the layers need WebGL2, and a shader costs GPU time on large windows: the soft layers draw at half
  resolution, while the grid, contour lines and paper draw every pixel for their detail. Each mix of layers compiles
  its own shader once.
- **Public surface:** the layer options and their settings types, `updateBackdrop`, `<Backdrop>`'s props.
- **Rules:** `.claude/rules/architecture/web/modules.md` (A backdrop layer).
