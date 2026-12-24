// Finds the same element in another column. Every column draws the same page, so an element's twin is at the end of the
// same way down from the column: at each step, the tag, the first class and which one of its like it is. Ids can't
// tell, since each column makes its own.

// ── Types ─────────────────────────────────
interface Step {
  like: string;
  nth: number;
}

// ── Private helpers ───────────────────────
/** What an element is, whatever its state: states are data attributes, and later classes can come and go. */
const kindOf = (node: Element) => `${node.tagName} ${node.getAttribute("class")?.trim().split(/\s+/)[0] ?? ""}`;

const likeIn = (parent: Element, like: string) => [...parent.children].filter((child) => kindOf(child) === like);

/** The way from `root` down to `node`, or null when it isn't in there. */
function wayTo(node: Element, root: Element): Step[] | null {
  const way: Step[] = [];
  let at = node;
  while (at !== root) {
    const parent = at.parentElement;
    if (!parent) return null;
    const like = kindOf(at);
    way.unshift({ like, nth: likeIn(parent, like).indexOf(at) });
    at = parent;
  }
  return way;
}

// ── Public API ────────────────────────────
/** The element in `to` that `node` is in `from`, or null when that column doesn't show it. */
export function twinOf(node: Element, from: Element, to: Element): Element | null {
  const way = wayTo(node, from);
  if (!way) return null;
  let at: Element | undefined = to;
  for (const { like, nth } of way) at = at && likeIn(at, like)[nth];
  return at ?? null;
}
