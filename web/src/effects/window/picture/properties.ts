// The CSS a window's picture copies from each element: everything that changes how it's laid out or painted.

// ── Private helpers ───────────────────────
const list = (names: string) => names.trim().split(/\s+/);
const sides = (name: string) => ["top", "right", "bottom", "left"].map((side) => name.replace("*", side)).join(" ");

// ── Public API ────────────────────────────
/** Passed down to children: written where it differs from the parent's. */
export const INHERITED = list(`
  color direction font-family font-feature-settings font-kerning font-optical-sizing font-size font-stretch font-style
  font-variant-caps font-variant-east-asian font-variant-ligatures font-variant-numeric font-variation-settings
  font-weight hyphens letter-spacing line-height list-style-position list-style-type overflow-wrap tab-size text-align
  text-indent text-rendering text-shadow text-transform text-wrap-mode text-wrap-style visibility white-space-collapse
  word-break word-spacing writing-mode border-collapse border-spacing -webkit-text-fill-color
  -webkit-text-stroke-color -webkit-text-stroke-width
`);

/** Written where it differs from the property's initial value. */
export const OWN = list(`
  display position ${sides("*")} z-index float clear box-sizing width height min-width min-height max-width max-height
  aspect-ratio ${sides("margin-*")} ${sides("padding-*")}
  ${sides("border-*-width")} ${sides("border-*-style")} ${sides("border-*-color")}
  border-top-left-radius border-top-right-radius border-bottom-right-radius border-bottom-left-radius corner-shape
  background-color background-image background-position-x background-position-y background-size background-repeat
  background-origin background-clip background-attachment background-blend-mode
  box-shadow opacity overflow-x overflow-y clip-path filter backdrop-filter mix-blend-mode isolation
  mask-image mask-position mask-size mask-repeat mask-origin mask-clip mask-composite mask-mode
  transform transform-origin transform-style translate rotate scale perspective perspective-origin backface-visibility
  flex-direction flex-wrap flex-grow flex-shrink flex-basis order
  align-items align-self align-content justify-content justify-items justify-self row-gap column-gap
  grid-template-columns grid-template-rows grid-template-areas grid-auto-flow grid-auto-columns grid-auto-rows
  grid-row-start grid-row-end grid-column-start grid-column-end
  outline-width outline-style outline-color outline-offset
  text-decoration-line text-decoration-style text-decoration-color text-decoration-thickness text-underline-offset
  text-overflow vertical-align object-fit object-position unicode-bidi column-count column-width
  -webkit-line-clamp -webkit-box-orient
`);

/** What an SVG's shapes add. */
export const SHAPES = list(`
  fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-dasharray
  stroke-dashoffset stop-color stop-opacity paint-order vector-effect transform transform-origin transform-box
  opacity display visibility translate rotate scale filter mix-blend-mode text-anchor dominant-baseline
  font-family font-size font-weight color clip-path
  mask-image mask-position mask-size mask-repeat mask-origin mask-clip mask-composite mask-mode
`);
