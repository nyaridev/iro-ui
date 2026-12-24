// The Icons page's categories. They come in one after another, and in each that can be seen the icons do too, a few per
// frame: the page answers at once however many there are, and changing what they show never holds it up.

// ── Dependencies ──────────────────────────
import { type CSSProperties, memo, useEffect, useMemo, useRef, useState } from "react";
import { Icon, type IconProps } from "../../src";
import type { IconData } from "../../src/icons";
import { useNear } from "./useNear";

// ── Constants ─────────────────────────────
/** How many categories are there from the start. */
const FIRST = 3;
/** Icons per millisecond: a steady pace one can follow, quicker while many are waiting (all of them in about PATIENCE). */
const PACE = 0.12;
const PATIENCE = 400;
/** The most drawings a frame has time for, and the longest gap between two frames that is made up for. */
const MOST = 24;
const GAP = 32;

// ── Types ─────────────────────────────────
type Look = IconProps["variant"];

export interface ShelfCategory {
  name: string;
  icons: IconData[];
}

interface IconShelfProps {
  /** The same array until other icons are wanted. */
  categories: ShelfCategory[];
  /** What each tile shows side by side; undefined is the style's own. The same array until that changes. */
  looks: Look[];
  size: number;
  /** The same function every time, or every tile is drawn again. */
  onPick: (name: string) => void;
}

interface CategoryProps extends ShelfCategory {
  looks: Look[];
  size: number;
  /** How many of its icons have had their turn. */
  done: number;
  onNear: (name: string, near: boolean) => void;
  onPick: (name: string) => void;
}

// ── Private helpers ───────────────────────
/** One icon and its name. Until its turn (`looks`) it keeps what it shows, which is nothing at first. */
const Tile = memo(function Tile({
  icon,
  looks,
  onPick,
}: {
  icon: IconData;
  looks?: Look[];
  onPick: CategoryProps["onPick"];
}) {
  const [drawn, setDrawn] = useState(looks);
  if (looks && looks !== drawn) setDrawn(looks);
  const art = useMemo(
    () => drawn?.map((look) => <Icon key={look ?? "style"} icon={icon} size="1em" variant={look} />),
    [drawn, icon],
  );
  return (
    <button type="button" className="lab-icon-tile" onClick={() => onPick(icon.name)}>
      {/* A new element for each look, so it comes in (CSS). */}
      <span key={drawn?.join()} className="lab-icon-art">
        {art}
      </span>
      <span className="lab-icon-name">{icon.name}</span>
    </button>
  );
});

/** One category's tiles, all there from the start so that nothing moves as their icons come in. */
const Category = memo(function Category({ name, icons, looks, size, done, onNear, onPick }: CategoryProps) {
  const [part, near] = useNear<HTMLDivElement>();
  useEffect(() => {
    onNear(name, near);
    return () => onNear(name, false);
  }, [name, near, onNear]);
  // Out of sight it keeps the sizes it has: giving every tile of the page a new one takes a tenth of a second.
  const wide = Math.max(88, looks.length * (size + 16) + 16);
  const [sizes, setSizes] = useState({ wide, size });
  if (near && (sizes.wide !== wide || sizes.size !== size)) setSizes({ wide, size });
  return (
    <div ref={part} className="lab-icons-group">
      <h3>
        {name} <span className="lab-icons-count">{icons.length}</span>
      </h3>
      <div className="lab-icons" style={{ "--tile": `${sizes.wide}px`, "--art": `${sizes.size}px` } as CSSProperties}>
        {icons.map((icon, index) => (
          <Tile key={icon.name} icon={icon} looks={index < done ? looks : undefined} onPick={onPick} />
        ))}
      </div>
    </div>
  );
});

// ── Public API ────────────────────────────
/** Every category with its icons, in the order they come in. */
export function IconShelf({ categories, looks, size, onPick }: IconShelfProps) {
  const [open, setOpen] = useState(FIRST);
  const [near, setNear] = useState<ReadonlySet<string>>(new Set());
  /** The icons that had their turn, by category, for these categories in this look. */
  const [turns, setTurns] = useState({ categories, looks, done: {} as Record<string, number> });
  if (turns.categories !== categories || turns.looks !== looks) {
    setTurns({ categories, looks, done: {} });
    setOpen(Math.max(FIRST, Math.min(open, categories.length)));
  }
  const [noteNear] = useState(() => (name: string, is: boolean) => {
    setNear((all) => {
      if (all.has(name) === is) return all;
      const next = new Set(all);
      if (is) next.add(name);
      else next.delete(name);
      return next;
    });
  });

  const listed = categories.slice(0, open);
  const doneIn = ({ name }: ShelfCategory) => turns.done[name] ?? 0;
  const queue = listed.filter((each) => near.has(each.name) && doneIn(each) < each.icons.length);
  const waiting = queue.reduce((sum, each) => sum + each.icons.length - doneIn(each), 0);
  const growing = open < categories.length;
  const last = useRef(0);

  // One step per frame, each drawn before the next is asked for.
  useEffect(() => {
    if (!waiting && !growing) return;
    const frame = requestAnimationFrame((now) => {
      const gap = Math.min(GAP, now - last.current);
      last.current = now;
      if (growing) setOpen(open + 1);
      let left = Math.ceil(Math.min(MOST / looks.length, gap * Math.max(PACE, waiting / PATIENCE)));
      const done = { ...turns.done };
      for (const each of queue) {
        const taken = Math.min(left, each.icons.length - doneIn(each));
        done[each.name] = doneIn(each) + taken;
        left -= taken;
        if (left === 0) break;
      }
      if (waiting) setTurns({ ...turns, done });
    });
    return () => cancelAnimationFrame(frame);
  });

  return (
    <div data-lab-busy={waiting > 0 || growing || undefined}>
      {listed.map((each) => (
        <Category
          key={each.name}
          {...each}
          looks={looks}
          size={size}
          done={doneIn(each)}
          onNear={noteNear}
          onPick={onPick}
        />
      ))}
    </div>
  );
}
