# ADR-0019: Picture tools handle their own pointer and keys, a third exception to Base UI for behavior

**Status:** Accepted (adds an exception to ADR-0003, like ADR-0013 and ADR-0018)
**Date:** 2026-12-01

## Context

ADR-0003 says behavior comes from Base UI. BlomboUI's picture parts (ADR-0017, M41 and M42) work a picture with the
pointer and the keyboard in ways Base UI has no part for:

- **The image strip** draws only the tiles in view (BlomboUI uses a virtualizer package), turns the mouse wheel into
  sideways scrolling, and with `keys` steps the picture with ← / → anywhere on the page while it's on screen.
- **The image viewer** (`Lightbox`) zooms around the pointer with the wheel, moves a zoomed picture by dragging, fits
  it again on a double click, and steps through pictures with the wheel beside a fitted picture.
- **Image compare's slider** follows a drag continuously but moves 2 % per arrow key and 10 % with Shift. Base UI's
  slider has one `step` for both: 2 snaps every drag to 2 %, a small step makes the arrows crawl.
- **The crop box, the image framer and the mask painter** (M42) draw, move and resize boxes, place a picture on a
  canvas, and paint with a brush, each with its own keys ([ and ] for the brush, + and − to zoom, 0 to fit).

## Decision

These parts handle their own pointer and keys, each on a small pure module with tests, so the hand-built part is
only the wiring:

| Part | Hand-built | Pure module |
|---|---|---|
| `ImageStrip` | the tiles in view, the wheel, page-wide ← / → with `keys` | `image-strip/window.ts` |
| `Lightbox` | wheel zoom, drag, double-click fit, wheel stepping | `lightbox/zoom.ts` |
| `ImageCompare` | the slider handle (`role="slider"`, drag, ← → Home End) | none: one clamp |
| `CropBox`, `ImageFramer`, `MaskPainter` | dragging, drawing, painting and their keys | their geometry and mask modules |

Their keys, part by part:

- **ImageStrip:** ← / → anywhere on the page only with `keys`; ignored while typing, with a modifier, when another
  handler already took the key, while a dialog, menu or listbox is open, and while the strip is hidden.
- **MaskPainter:** [ ] (brush size), X (brush or eraser), B (the mask alone), 0 (fit) and Ctrl+Z (undo) anywhere on the
  page while it's on screen, since a canvas can't hold focus; ignored while typing, while it's hidden, and while an
  overlay that doesn't hold it is open (it's often in a dialog itself).
- **CropBox, ImageFramer, ImageCompare's handle:** only while focused. A pointer never focuses the crop box, so the
  page's own ← / → keep working after a drag; the framer takes focus on a click, as BlomboUI's does.
- **Lightbox:** its dialog has focus, so its keys are the dialog's.

Rules they share:

- A drag shows on screen and is committed on release, so one drag is one change (a brush stroke is one undo step).
- Wheel listeners are native and non-passive only where they must stop the page from scrolling.

Everything else in these parts stays on Base UI: the viewer is Base UI's dialog, the compare dialog is `Dialog`, the
mask painter's menus are `Popover`.

## Options considered

- **Base UI's slider for the compare handle:** one step for drag and keys. Rejected, as above.
- **A virtualizer package for the strip:** a dependency for one sum (which tiles are in view). Rejected.
- **A hook per gesture, exported** (BlomboUI exports `useZoomPan` and `useSharp`): public surface that's hard to
  take back. Not now: they stay internal; an app that needs them keeps its own until a second caller asks.
- **Own handling, on tested pure modules** (chosen).

## Consequences

- `components.md` lists these parts with the tree and the rate field as exceptions.
- A change to their keys updates the part's file header and its Lab row's label.
