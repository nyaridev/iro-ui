/** A soft band around the element: how far out it has come, in px, and how strong it is. */
export type Wave = readonly [out: number, alpha: number];
/** Light on `node`'s edge in `color`, as values for `boxShadow`. */
export declare function rimLight(node: HTMLElement, color: string, strength?: number): {
    /** A glow around the rim, `blur` px soft and spread `spread` px, at `alpha`: a tight light, a wide one and a faint
     *  far one, as light falls off, and a little on the element's own edge. */
    glow: (blur: number, spread: number, alpha: number) => string;
    /** A thin line of light on the edge, at `rim`, and the waves that have left it: the farther they are the softer, by
     *  `soft` of the way they've come. */
    waves: (rim: number, waves: readonly Wave[], soft?: number) => string;
    /** Light where it's struck from inside: a thin line all around at `rim`, and a deep one on its right side (`push`
     *  1) or its left (-1) at `alpha`. */
    struck: (rim: number, push: number, alpha: number) => string;
};
/** A band of light that crosses `node` behind its content from `from` to `to` (0 to 1) of `duration`; resolves once the
 *  duration is over. A new one takes the place of one still crossing. */
export declare function sheen(node: HTMLElement, color: string, alpha: number, duration: number, from: number, to: number): Promise<void>;
/** A wave `u` (0 to 1) of its way out to `reach` px: it leaves fast, slows, and thins as it spreads. */
export declare function spread(u: number, reach: number, alpha: number): Wave;
