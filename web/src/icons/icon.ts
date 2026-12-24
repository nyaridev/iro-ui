// The icon builder (ADR-0008): one geometry on a 24 px grid, split into parts by role, becomes two drawings. `line`
// strokes every part; `solid` fills the body, knocks the holes and cuts out of it and strokes bold parts
// heavier. Either is drawn at any weight (ADR-0008): the solid one's strokes carry a class, so icon.css can
// set them. Plain strings, no React, so any app can use them.

// ── Constants ─────────────────────────────
/** The solid drawing's own lines, in the bold weight. */
const LINES = 'class="iro-icon-lines" stroke-width="2.75"';
/** Its body's outline, which rounds the corners, and the cuts knocked out of it, in the bold weight. */
const SHAPE = 'class="iro-icon-shape" stroke-width="2"';
/** Width cleared along a slash: its own line plus a gap on each side, in the line and the solid drawing. */
const SLASH_LINE = 5.25;
const SLASH_SOLID = 5.75;
/** Stands for an id unique on the page; `Icon` (or the app) replaces it, since every mask needs its own. */
export const ID = "__ID__";

// ── Types ─────────────────────────────────
/** An icon's geometry, as SVG markup per role. */
export interface IconParts {
  /** Closed outlines: stroked in the line drawing, filled in the solid one. */
  body?: string;
  /** Openings in the body (a gear's center): outlined in line, cut through in solid. */
  hole?: string;
  /** Detail lines on the body (a document's text): stroked in line, knocked out of the solid body. */
  cut?: string;
  /** Lines that divide the body from edge to edge (a calendar's divider): stroked in line. `pieces` draws the rest. */
  split?: string;
  /** The body as the solid drawing fills it, when that isn't `body`: the shapes a `split` leaves, 4 units apart, each with
   *  round corners. */
  pieces?: string;
  /** Lines that stand alone (an arrow, a handle): stroked in line, stroked heavier in solid. */
  bold?: string;
  /** A strike across everything (eye-off, a divider): a line in line, bold in solid, with a gap cleared around it. */
  slash?: string;
}

/** One icon: its name and both drawings, as the inside of a `viewBox="0 0 24 24"` svg. */
export interface IconData {
  name: string;
  line: string;
  solid: string;
}

// ── Private helpers ───────────────────────
/** A mask that shows everything except what `inner` draws in black. */
const cover = (id: string, inner: string) =>
  `<mask id="${id}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">` +
  `<rect x="-4" y="-4" width="32" height="32" fill="white"/>${inner}</mask>`;

// ── Public API ────────────────────────────
/** Builds an icon's two drawings from its parts. */
export function icon(
  name: string,
  { body = "", hole = "", cut = "", split = "", pieces = body, bold = "", slash = "" }: IconParts,
): IconData {
  const knocked = hole || cut;
  const mask = knocked
    ? cover(
        ID,
        (cut ? `<g color="black" stroke="black" ${SHAPE}>${cut}</g>` : "") +
          (hole ? `<g fill="black" stroke="none">${hole}</g>` : ""),
      )
    : "";
  const filled = pieces ? `<g fill="currentColor" ${SHAPE}${knocked ? ` mask="url(#${ID})"` : ""}>${pieces}</g>` : "";
  const stroked = bold ? `<g ${LINES}>${bold}</g>` : "";
  if (!slash) return { name, line: `${body}${hole}${cut}${split}${bold}`, solid: `${mask}${filled}${stroked}` };
  const clear = (id: string, width: number) => cover(id, `<g stroke="black" stroke-width="${width}">${slash}</g>`);
  return {
    name,
    line: `${clear(`${ID}-line`, SLASH_LINE)}<g mask="url(#${ID}-line)">${body}${hole}${cut}${split}${bold}</g>${slash}`,
    solid:
      `${mask}${clear(`${ID}-slash`, SLASH_SOLID)}<g mask="url(#${ID}-slash)">${filled}${stroked}</g>` +
      `<g ${LINES}>${slash}</g>`,
  };
}

/** Builds a brand's mark: one silhouette, the same in both drawings and at every weight, since a mark keeps its own
 *  proportions. `cut` is knocked out of `shape`, and `top` is drawn over both. Made of `solid` and `stroke`. */
export function mark(name: string, shape: string, cut = "", top = ""): IconData {
  const draw = (id: string) =>
    cut
      ? `${cover(id, `<g color="black" stroke="black">${cut}</g>`)}<g mask="url(#${id})">${shape}</g>${top}`
      : `${shape}${top}`;
  return { name, line: draw(`${ID}-line`), solid: draw(ID) };
}

/** The drawings with `__ID__` replaced by `id`, for apps that build the svg themselves. */
export function iconMarkup({ line, solid }: IconData, id: string): { line: string; solid: string } {
  return { line: line.replaceAll(ID, id), solid: solid.replaceAll(ID, id) };
}

// ── Markup helpers ────────────────────────
// Short builders the set files use, so each icon reads as its shapes.

/** A path. */
export const p = (d: string) => `<path d="${d}"/>`;
/** A circle. */
export const c = (cx: number, cy: number, r: number) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
/** A rounded rectangle. */
export const r = (x: number, y: number, w: number, h: number, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
/** An ellipse. */
export const e = (cx: number, cy: number, rx: number, ry: number) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
/** A filled path of a `mark`; a path inside another one is an opening. */
export const solid = (d: string) => `<path fill="currentColor" stroke="none" fill-rule="evenodd" d="${d}"/>`;
/** A line of a `mark`, at a width of its own: a mark's lines don't follow the style's weight. */
export const stroke = (width: number, d: string, ends: "round" | "flat" = "round") =>
  `<path stroke-width="${width}"${ends === "flat" ? ' stroke-linecap="butt" stroke-linejoin="miter"' : ""} d="${d}"/>`;
/** A filled dot: solid in every drawing (cut out when it's a cut). It's drawn with the line, so it grows with the weight;
 *  `rad` is its size in the bold line drawing, 1.25 inside a shape or 1.75 alone. */
export const dot = (cx: number, cy: number, rad: 1.25 | 1.75 = 1.25) =>
  // A renderer can leave a hole where an outline is wider than its circle: the small dot is a tiny cross of round line
  // ends instead, and the big one has a disc over the hole.
  rad === 1.25
    ? p(`M${cx - 0.125} ${cy}h.25M${cx} ${cy - 0.125}v.25`)
    : `<g fill="currentColor">${c(cx, cy, 0.625)}<circle cx="${cx}" cy="${cy}" r="1" stroke="none"/></g>`;
