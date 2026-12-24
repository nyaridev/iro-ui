/** Stands for an id unique on the page; `Icon` (or the app) replaces it, since every mask needs its own. */
export declare const ID = "__ID__";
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
/** Builds an icon's two drawings from its parts. */
export declare function icon(name: string, { body, hole, cut, split, pieces, bold, slash }: IconParts): IconData;
/** Builds a brand's mark: one silhouette, the same in both drawings and at every weight, since a mark keeps its own
 *  proportions. `cut` is knocked out of `shape`, and `top` is drawn over both. Made of `solid` and `stroke`. */
export declare function mark(name: string, shape: string, cut?: string, top?: string): IconData;
/** The drawings with `__ID__` replaced by `id`, for apps that build the svg themselves. */
export declare function iconMarkup({ line, solid }: IconData, id: string): {
    line: string;
    solid: string;
};
/** A path. */
export declare const p: (d: string) => string;
/** A circle. */
export declare const c: (cx: number, cy: number, r: number) => string;
/** A rounded rectangle. */
export declare const r: (x: number, y: number, w: number, h: number, rx?: number) => string;
/** An ellipse. */
export declare const e: (cx: number, cy: number, rx: number, ry: number) => string;
/** A filled path of a `mark`; a path inside another one is an opening. */
export declare const solid: (d: string) => string;
/** A line of a `mark`, at a width of its own: a mark's lines don't follow the style's weight. */
export declare const stroke: (width: number, d: string, ends?: "round" | "flat") => string;
/** A filled dot: solid in every drawing (cut out when it's a cut). It's drawn with the line, so it grows with the weight;
 *  `rad` is its size in the bold line drawing, 1.25 inside a shape or 1.75 alone. */
export declare const dot: (cx: number, cy: number, rad?: 1.25 | 1.75) => string;
