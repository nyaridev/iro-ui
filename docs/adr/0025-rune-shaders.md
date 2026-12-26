# ADR-0025: Native shaders in the Rune Lab

**Status:** Accepted
**Date:** 2026-12-26

## Context

The web CSS defines the shared controls. A native app also needs to shade a picture or animate a whole window
while keeping the content, state and motion preferences of that app. The Lab needs to show how the effect
behaves on different surfaces.

## Decision

- Put picture shaders in `iro-ui`. They take a Rune element and return the filtered element. Use the picture's
  color and alpha in the shader. Place text and controls above that layer when they need to stay sharp.
- Keep window transitions and feedback in `WindowEffect` and `Feedback`. The app drives progress, including
  reversals and the end of playback. The same motion settings apply in both Lab views.
- Show every shader-drawn effect under **Shaders** next to **Components**, on four pages: the picture filters, the
  backdrops, the open/close effects and the feedback. A page has all its effects one after another, each with a
  control for everything it can take and playing once as it's scrolled to. The Lab owns the artwork and the settings. The library has no dependency on those assets.
- List every shader in `iro_ui::shader_specs()`, so an app can compile them in the background after its first frame
  instead of stalling the frame that first plays one.

## Consequences

The native effects can ship independently of the web styles. A Lab column can show the original beside the
filtered result. Check the first play and repeat plays separately because the renderer may compile a shader
on its first use.
