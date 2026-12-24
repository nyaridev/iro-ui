// Logs' list: the newest line on top, only the rows in sight drawn, so thousands stay quick. It's one stop for the Tab
// key; the arrows walk the lines. Scrolled down, new lines are added above without moving what's being read.

// ── Dependencies ──────────────────────────
import { type KeyboardEvent, memo, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button, EmptyState, Icon } from "../../../src";
import { ArrowUpIcon, SearchIcon } from "../../../src/icons";
import { pace } from "../glide";
import { clock, type LogLine } from "./data";

// ── Constants ─────────────────────────────
/** A row's height in px: one line of text, or two where the list is narrow. */
const ROW = 28;
const TALL_ROW = 52;
const NARROW = 480;
/** Rows drawn past each end of what's in sight, so a fast scroll shows no gap. */
const SPARE = 12;

// ── Types ─────────────────────────────────
interface LineListProps {
  /** Oldest first. */
  lines: LogLine[];
  openId: string | null;
  /** Whether the panel is open beside the list. */
  beside: boolean;
  onOpen: (line: LogLine) => void;
  onClose: () => void;
  onShowAll: () => void;
}

// ── Private helpers ───────────────────────
/** How many lines came after a moment. */
function newerThan(lines: LogLine[], at: number): number {
  let count = 0;
  while (count < lines.length && lines[lines.length - 1 - count].at > at) count++;
  return count;
}

const Row = memo(function Row({ line, id, top, height, open, place, count }: RowProps) {
  return (
    // biome-ignore lint/a11y/useFocusableInteractive: the list holds the focus and names the picked row.
    <div
      id={id}
      className="tpl-logs-row"
      role="option"
      aria-selected={open}
      aria-setsize={count}
      aria-posinset={place + 1}
      data-id={line.id}
      data-level={line.level}
      style={{ top, height }}
    >
      <span className="tpl-logs-at">{clock(line.at, true)}</span>
      <span className="tpl-logs-level">{line.level}</span>
      <span className="tpl-logs-service">{line.service}</span>
      <span className="tpl-logs-message">{line.message}</span>
    </div>
  );
});

interface RowProps {
  line: LogLine;
  id: string;
  top: number;
  height: number;
  open: boolean;
  place: number;
  count: number;
}

// ── Public API ────────────────────────────
/** The lines, newest first. */
export function LineList({ lines, openId, beside, onOpen, onClose, onShowAll }: LineListProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const prefix = useId();
  const [box, setBox] = useState({ width: 0, height: 600 });
  const [first, setFirst] = useState(0);
  /** The newest line when the list was last at its top: what came after it is new. */
  const [seen, setSeen] = useState<number | null>(null);

  // Beside the panel a row keeps its one line, cut short: two would move the line just pressed out of sight.
  const height = !beside && box.width > 0 && box.width < NARROW ? TALL_ROW : ROW;
  const newest = lines.at(-1)?.at ?? 0;
  const lineAt = (place: number) => lines[lines.length - 1 - place];
  const openPlace = openId ? lines.length - 1 - lines.findIndex(({ id }) => id === openId) : -1;
  const waiting = seen === null ? 0 : newerThan(lines, seen);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setBox({ width: element.clientWidth, height: element.clientHeight }));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Lines added above push the rest down: scroll by as much, so the rows being read stay where they are.
  const before = useRef(newest);
  const gliding = useRef(false);
  useLayoutEffect(() => {
    const element = scroller.current;
    const last = before.current;
    before.current = newest;
    // On the way to the top, moving the list would stop the glide.
    if (!element || newest <= last || element.scrollTop < height || gliding.current) return;
    element.scrollTop += newerThan(lines, last) * height;
  }, [lines, newest, height]);

  const scrolled = () => {
    const top = scroller.current?.scrollTop ?? 0;
    setFirst(Math.floor(top / height));
    if (top < height) {
      gliding.current = false;
      setSeen(null);
    } else setSeen((now) => now ?? newest);
  };

  /** Glides to the newest line; from far down, only the last two screens of the way. */
  const toNewest = () => {
    const element = scroller.current;
    if (!element) return;
    gliding.current = true;
    element.scrollTop = Math.min(element.scrollTop, 2 * box.height);
    element.scrollTo({ top: 0, behavior: pace(element) });
  };

  const walk = (event: KeyboardEvent) => {
    if (event.key === "Escape" && openId) {
      event.preventDefault();
      return onClose();
    }
    const page = Math.max(1, Math.floor(box.height / height) - 1);
    const steps: Record<string, number> = {
      ArrowDown: openPlace < 0 ? first : openPlace + 1,
      ArrowUp: openPlace < 0 ? first : openPlace - 1,
      PageDown: Math.max(openPlace, first) + page,
      PageUp: Math.max(openPlace, first) - page,
      Home: 0,
      End: lines.length - 1,
    };
    if (!(event.key in steps) || lines.length === 0) return;
    event.preventDefault();
    const next = Math.min(Math.max(steps[event.key], 0), lines.length - 1);
    const element = scroller.current;
    if (element) {
      if (next * height < element.scrollTop) element.scrollTop = next * height;
      else if ((next + 1) * height > element.scrollTop + element.clientHeight)
        element.scrollTop = (next + 1) * height - element.clientHeight;
    }
    onOpen(lineAt(next));
  };

  const from = Math.max(0, first - SPARE);
  const to = Math.min(lines.length, first + Math.ceil(box.height / height) + SPARE);

  return (
    <div className="tpl-logs-list tpl-turn">
      <div
        ref={scroller}
        className="tpl-logs-scroll"
        role="listbox"
        tabIndex={0}
        aria-label="Log lines, newest first"
        aria-activedescendant={openPlace >= from && openPlace < to ? `${prefix}${openId}` : undefined}
        data-tall={height === TALL_ROW || undefined}
        data-beside={beside || undefined}
        onScroll={scrolled}
        onScrollEnd={() => {
          gliding.current = false;
        }}
        onKeyDown={walk}
        onClick={(event) => {
          const id = (event.target as Element).closest<HTMLElement>("[data-id]")?.dataset.id;
          const line = lines.find((each) => each.id === id);
          if (line) onOpen(line);
        }}
      >
        <div role="presentation" style={{ height: lines.length * height }}>
          {Array.from({ length: Math.max(0, to - from) }, (_, index) => {
            const place = from + index;
            const line = lineAt(place);
            return (
              <Row
                key={line.id}
                id={`${prefix}${line.id}`}
                line={line}
                top={place * height}
                height={height}
                open={line.id === openId}
                place={place}
                count={lines.length}
              />
            );
          })}
        </div>
      </div>
      {lines.length === 0 ? (
        <EmptyState
          className="tpl-logs-none"
          title="No lines match"
          icon={<Icon icon={SearchIcon} />}
          action={<Button onClick={onShowAll}>Show all lines</Button>}
        />
      ) : null}
      {waiting > 0 ? (
        <Button size="sm" className="tpl-logs-new" icon={<Icon icon={ArrowUpIcon} />} onClick={toNewest}>
          {waiting} new {waiting === 1 ? "line" : "lines"}
        </Button>
      ) : null}
    </div>
  );
}
