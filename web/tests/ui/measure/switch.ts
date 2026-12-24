// Theme switch measures: what each root looks like in the very frame its look changes, once it has settled, and beside
// the same page opened fresh. They run in the page; `watch` is installed before the Lab loads and closes over nothing.

// ── Dependencies ──────────────────────────
import type { RawFinding } from "./page";

// ── Types ─────────────────────────────────
/** Every color an element and its ::before and ::after draw, by element. */
type Colors = Map<Element, string[]>;

interface Switched {
  root: Element;
  /** Transitions of a color running in the first frame: these elements lag behind the rest. */
  fading: { element: Element; what: string }[];
  first: Colors;
}

interface IroSwitch {
  switched: Switched[];
  colors(root: Element): Colors;
  /** What differs between two readings of an element: `color rgb(…) not rgb(…)`. */
  differs(now: string[], then: string[]): string | null;
  /** Each element's place in its root (`div:0/button:2`), so two mounts of a page can be paired. */
  places(root: Element): Map<string, Element>;
  /** Readings kept across a remount, by the root's place and the element's. */
  kept: Map<string, string[]>[];
}

declare global {
  var iroSwitch: IroSwitch;
}

// ── Public API ────────────────────────────
/** Installs `globalThis.iroSwitch`, which reads every root whose theme changes before the browser paints it. */
export function watch() {
  const PROPS = [
    "color",
    "background-color",
    "background-image",
    "border-top-color",
    "border-right-color",
    "border-bottom-color",
    "border-left-color",
    "box-shadow",
    "text-decoration-color",
    "fill",
    "stroke",
    "stop-color",
  ];
  const PARTS = ["", "::before", "::after"];
  const isColor = (property: string) => /color|background|shadow|fill|stroke/i.test(property);

  const ui: IroSwitch = {
    switched: [],
    kept: [],
    colors(root) {
      // A loop that draws in colors (a flash, a pulse) never holds still, and neither does what inherits from it.
      const looping = new Set(
        root
          .getAnimations({ subtree: true })
          .filter((each) => !(each instanceof CSSTransition) && each.effect instanceof KeyframeEffect)
          .filter((each) =>
            (each.effect as KeyframeEffect).getKeyframes().some((frame) => Object.keys(frame).some(isColor)),
          )
          .map((each) => (each.effect as KeyframeEffect).target),
      );
      const out: Colors = new Map();
      const read = (element: Element) => {
        if (looping.has(element)) return;
        out.set(
          element,
          PARTS.flatMap((part) => {
            const style = getComputedStyle(element, part || null);
            // A gradient's id (React's useId) differs between two mounts of the same page; its stops' colors are read
            // where they are, so the reference is compared without it.
            return part && style.content === "none"
              ? []
              : PROPS.map(
                  (prop) => `${part}${prop} ${style.getPropertyValue(prop).replace(/url\("#[^"]*"\)/g, 'url("#")')}`,
                );
          }),
        );
        for (const child of element.children) read(child);
      };
      read(root);
      return out;
    },
    differs(now, then) {
      const index = now.findIndex((value, i) => value !== then[i]);
      return index < 0 ? null : `${now[index]}, not ${then[index]?.replace(/^\S+ /, "")}`;
    },
    places(root) {
      const out = new Map<string, Element>();
      const walk = (element: Element, place: string) => {
        out.set(place, element);
        [...element.children].forEach((child, index) => {
          walk(child, `${place}/${child.tagName}:${index}`);
        });
      };
      walk(root, "");
      return out;
    },
  };
  globalThis.iroSwitch = ui;

  // Runs after React's commit and before the paint: what it reads is what the first frame draws.
  new MutationObserver((records) => {
    for (const root of new Set(records.map(({ target }) => target as Element))) {
      const fading = root
        .getAnimations({ subtree: true })
        .filter((each): each is CSSTransition => each instanceof CSSTransition && isColor(each.transitionProperty))
        .map((each) => ({
          element: (each.effect as KeyframeEffect).target as Element,
          what: `${each.transitionProperty} over ${Math.round(Number(each.effect?.getComputedTiming().duration))} ms`,
        }));
      ui.switched.push({ root, fading, first: ui.colors(root) });
    }
  }).observe(document, { attributes: true, attributeFilter: ["data-iro-theme"], subtree: true });
}

/** Whether a switch has been seen since the last measure. */
export const seen = () => iroSwitch.switched.length > 0;

/** `switch.fading` and `switch.late`: elements that glide to the new colors while the rest are already there, and ones
 *  whose colors still change once the first frame is drawn. */
export function lagging(to: string): RawFinding[] {
  const out = iroSwitch.switched.flatMap(({ root, fading, first }) => {
    const slow = new Set(fading.map(({ element }) => element));
    const late = [...iroSwitch.colors(root)].flatMap(([element, now]) => {
      const then = first.get(element);
      const change = then && !slow.has(element) ? iroSwitch.differs(now, then) : null;
      return change
        ? [iroUi.finding("switch.late", element, `to ${to}, changes after the first frame: ${change}`)]
        : [];
    });
    return [
      ...fading.map(({ element, what }) => iroUi.finding("switch.fading", element, `to ${to}, fades its ${what}`)),
      ...late,
    ];
  });
  iroSwitch.switched = [];
  return out;
}

/** Keeps the colors of the roots `selector` finds, to hold against the same page opened fresh. */
export function keep(selector: string) {
  iroSwitch.kept = [...document.querySelectorAll(selector)].map((root) => {
    const colors = iroSwitch.colors(root);
    return new Map(
      [...iroSwitch.places(root)].flatMap(([place, element]) => {
        const read = colors.get(element);
        return read ? [[place, read] as const] : [];
      }),
    );
  });
  return iroSwitch.kept.map((root) => [...root]);
}

/** `switch.stale`: elements that a switch left in other colors than the page opened in that theme has. */
export function stale([selector, to, kept]: [string, string, [string, string[]][][]]): RawFinding[] {
  return [...document.querySelectorAll(selector)].flatMap((root, index) => {
    const before = new Map(kept[index] ?? []);
    const colors = iroSwitch.colors(root);
    return [...iroSwitch.places(root)].flatMap(([place, element]) => {
      const [fresh, switched] = [colors.get(element), before.get(place)];
      const change = fresh && switched ? iroSwitch.differs(switched, fresh) : null;
      return change ? [iroUi.finding("switch.stale", element, `switched to ${to} it has ${change}`)] : [];
    });
  });
}
