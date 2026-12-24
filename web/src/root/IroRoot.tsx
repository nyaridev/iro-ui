// IroRoot: picks the style, theme, accent, contrast and font for everything inside it, changes them all in one frame
// (ADR-0023), and holds its floating layers.

// ── Dependencies ──────────────────────────
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

// ── Types ─────────────────────────────────
export interface IroRootProps extends ComponentProps<"div"> {
  /** The style: `clean` or `cobalt` (its CSS must be imported). */
  styleName: string;
  /** One of the style's themes; leave it out, or name the default (`light` in clean, `dark` in cobalt). */
  theme?: string;
  /** One of the style's accents; leave it out for the style's default (the first in its `accents.css`). */
  accent?: string;
  /** How much things move: `full`, `smooth` (no overshoot), `reduced` (fades only) or `off`. Leave it out to follow
   *  the system's reduced-motion setting. */
  motion?: "full" | "smooth" | "reduced" | "off";
  /** `more`: stronger text, borders and fields in any theme (pictures stay as they are). */
  contrast?: "more";
  /** The UI text's font, as a CSS font-family list (`'"Inter Variable", system-ui, sans-serif'`); the app loads it.
   *  Leave it out for the style's own. A style's display face for titles stays. */
  font?: string;
}

// ── State ─────────────────────────────────
const LayerContext = createContext<HTMLElement | null>(null);

// ── Private helpers ───────────────────────
/** Draws a root's new look at once: base.css holds every transition while the attribute is set, and reading a size makes
 *  the browser take in the new colors before it goes. Hover fades and the like are back for the next change. */
function drawAtOnce(root: HTMLElement) {
  root.setAttribute("data-iro-switching", "");
  root.getBoundingClientRect();
  root.removeAttribute("data-iro-switching");
}

// ── Public API ────────────────────────────
/** The element floating layers portal into: the nearest IroRoot's layer, or null outside any root. */
export function useIroLayer(): HTMLElement | null {
  return useContext(LayerContext);
}

/** Sets `data-iro-style`, `-theme`, `-accent`, `-motion` and `-contrast` (and the font) on a div, paints the style's
 *  background, and keeps popups inside. */
export function IroRoot({
  styleName,
  theme,
  accent,
  motion,
  contrast,
  font,
  className,
  style,
  children,
  ...rest
}: IroRootProps) {
  const [layer, setLayer] = useState<HTMLDivElement | null>(null);
  const look = [styleName, theme, accent, contrast].join();
  const drawn = useRef(look);

  // Before the paint. The root is found through its layer, so an app's own `ref` stays the app's.
  useLayoutEffect(() => {
    if (drawn.current === look) return;
    drawn.current = look;
    if (layer?.parentElement) drawAtOnce(layer.parentElement);
  }, [look, layer]);

  return (
    <div
      data-iro-style={styleName}
      data-iro-theme={theme}
      data-iro-accent={accent}
      data-iro-motion={motion}
      data-iro-contrast={contrast}
      className={["iro-root", className].filter(Boolean).join(" ")}
      style={font ? ({ "--iro-font-ui": font, ...style } as CSSProperties) : style}
      {...rest}
    >
      <LayerContext value={layer}>{children}</LayerContext>
      <div ref={setLayer} className="iro-root-layer" />
    </div>
  );
}
