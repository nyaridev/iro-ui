import { type ComponentProps } from "react";
export interface IroRootProps extends ComponentProps<"div"> {
    /** The style: `kon`, `sumi`… (its CSS must be imported). */
    styleName: string;
    /** One of the style's themes; leave it out, or name the default (`light` in kami, `dark` in sumi and kon). */
    theme?: string;
    /** One of the style's accents; leave it out for the style's default (the first in its `accents.css`). */
    accent?: string;
    /** How much things move: `full`, `smooth` (no overshoot), `reduced` (fades only) or `off`. Leave it out to follow
     *  the system's reduced-motion setting. */
    motion?: "full" | "smooth" | "reduced" | "off";
    /** `more`: stronger text, borders and fields in any theme (pictures stay as they are). */
    contrast?: "more";
    /** The UI text's font, as a CSS font-family list (`'"Inter Variable", system-ui, sans-serif'`); the app loads it.
     *  Leave it out for the style's own. A style's display face for titles (sumi's Cinzel) stays. */
    font?: string;
}
/** The element floating layers portal into: the nearest IroRoot's layer, or null outside any root. */
export declare function useIroLayer(): HTMLElement | null;
/** Sets `data-iro-style`, `-theme`, `-accent`, `-motion` and `-contrast` (and the font) on a div, paints the style's
 *  background, and keeps popups inside. */
export declare function IroRoot({ styleName, theme, accent, motion, contrast, font, className, style, children, ...rest }: IroRootProps): import("react").JSX.Element;
