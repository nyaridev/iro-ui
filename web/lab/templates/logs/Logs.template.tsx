// Template: harbor-web's live logs on Harbor. The last half hour as a histogram to drag a range over, the lines
// streaming in under it, newest first, filtered by level, service and text, and beside them the opened line with its
// request, or the crash the last release brought. Opening a line pauses the stream, so what's being read holds still.

// ── Dependencies ──────────────────────────
import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Chip, Icon, Sheet, StatusDot, TextField, Toaster, toast } from "../../../src";
import { motionOf } from "../../../src/effects";
import { ChevronRightIcon, FilterIcon, PauseIcon, PlayIcon, SearchIcon } from "../../../src/icons";
import { HarborMark } from "../Harbor";
import { GroupDetails, LineDetails } from "./Details";
import {
  BUCKET,
  CRASH,
  CRASH_AT,
  clock,
  DEPLOY,
  LEVELS,
  type Level,
  LINES,
  type LogLine,
  NOW,
  placeOf,
  SAVED,
  SERVICES,
  type Search,
  type Service,
  STREAM_END,
  WINDOW,
} from "./data";
import { Filters } from "./Filters";
import { type Bucket, Histogram, type TimeRange } from "./Histogram";
import { LineList } from "./LineList";

// ── Constants ─────────────────────────────
const TICK = 1000;
const ALL_LEVELS = LEVELS.map(({ id }) => id);
/** Debug lines are two in five of all: they wait until they're asked for. */
const START: Search = { text: "", levels: ["error", "warn", "info"], services: [...SERVICES] };

// ── Private helpers ───────────────────────
/** How many lines hold each value, every value named. */
function tally<K extends string>(keys: readonly K[], lines: LogLine[], keyOf: (line: LogLine) => K): Record<K, number> {
  const counts = Object.fromEntries(keys.map((key) => [key, 0])) as Record<K, number>;
  for (const line of lines) counts[keyOf(line)]++;
  return counts;
}

/** The window's bars, with the lines each holds. */
function bucketsOf(lines: LogLine[], start: number): Bucket[] {
  const buckets: Bucket[] = Array.from({ length: WINDOW / BUCKET }, (_, index) => ({
    at: start + index * BUCKET,
    counts: { error: 0, warn: 0, info: 0, debug: 0 },
    total: 0,
  }));
  for (const { at, level } of lines) {
    const bucket = buckets[Math.floor((at - start) / BUCKET)];
    if (!bucket) continue;
    bucket.counts[level]++;
    bucket.total++;
  }
  return buckets;
}

// ── Public API ────────────────────────────
/** The logs screen. */
export default function Logs() {
  const root = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLElement>(null);
  const [now, setNow] = useState(NOW);
  const [running, setRunning] = useState(true);
  const [search, setSearch] = useState<Search>(START);
  const [range, setRange] = useState<TimeRange | null>(null);
  const [saved, setSaved] = useState(SAVED);
  const [opened, setOpened] = useState<LogLine | "group" | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const live = running && now < STREAM_END;
  useEffect(() => {
    // Someone who asked for less motion starts the stream themselves.
    const motion = motionOf(root.current);
    if (motion === "reduced" || motion === "off") setRunning(false);
  }, []);
  useEffect(() => {
    if (!live) return;
    const timer = window.setInterval(() => setNow((at) => Math.min(at + TICK, STREAM_END)), TICK);
    return () => window.clearInterval(timer);
  }, [live]);

  const start = Math.ceil(now / BUCKET) * BUCKET - WINDOW;
  const inWindow = useMemo(() => LINES.slice(placeOf(start), placeOf(now)), [start, now]);
  const crashes = useMemo(() => LINES.slice(placeOf(DEPLOY.at), placeOf(now)).filter(({ crash }) => crash), [now]);

  const { matching, shown, levelCounts, serviceCounts } = useMemo(() => {
    const words = search.text.toLowerCase().split(/\s+/).filter(Boolean);
    const found = inWindow.filter(({ text }) => words.every((word) => text.includes(word)));
    const inRange = (line: LogLine) => !range || (line.at >= range.from && line.at < range.to);
    const ranged = found.filter(inRange);
    const matches = found.filter(
      ({ level, service }) => search.levels.includes(level) && search.services.includes(service),
    );
    return {
      matching: matches,
      shown: matches.filter(inRange),
      // A filter's counts are what ticking it would bring, whatever it's set to now.
      levelCounts: tally<Level>(
        ALL_LEVELS,
        ranged.filter(({ service }) => search.services.includes(service)),
        ({ level }) => level,
      ),
      serviceCounts: tally<Service>(
        SERVICES,
        ranged.filter(({ level }) => search.levels.includes(level)),
        ({ service }) => service,
      ),
    };
  }, [inWindow, search, range]);
  const buckets = useMemo(() => bucketsOf(matching, start), [matching, start]);

  const open = (next: LogLine | "group") => {
    setOpened(next);
    if (next !== "group") setRunning(false);
  };
  const close = () => setOpened(null);
  // The focus goes with the content: to the panel where it takes the list's place, back to the list once it's gone.
  const wasOpen = useRef(false);
  useEffect(() => {
    const list = root.current?.querySelector<HTMLElement>("[role=listbox]");
    if (opened && list?.clientWidth === 0) side.current?.focus({ preventScroll: true });
    if (!opened && wasOpen.current && !root.current?.contains(root.current.ownerDocument.activeElement))
      list?.focus({ preventScroll: true });
    wasOpen.current = opened !== null;
  }, [opened]);

  const showAll = () => {
    setSearch({ text: "", levels: ALL_LEVELS, services: [...SERVICES] });
    setRange(null);
  };

  const filters = (
    <Filters
      search={search}
      levelCounts={levelCounts}
      serviceCounts={serviceCounts}
      saved={saved}
      onSearchChange={setSearch}
      onSavedPick={() => setFiltersOpen(false)}
      onSavedChange={(next) => {
        if (next.length > saved.length) toast({ title: "Search saved" });
        else toast({ title: "Search removed", action: { label: "Undo", onClick: () => setSaved(saved) } });
        setSaved(next);
      }}
    />
  );

  return (
    <div className="tpl-logs" ref={root}>
      <header className="tpl-logs-bar">
        <span className="tpl-logs-brand">
          <HarborMark />
          harbor-web
        </span>
        <h1>Logs</h1>
        <span className="tpl-logs-state">
          <StatusDot tone={live ? "success" : "neutral"} pulse={live ? "slow" : undefined} />
          {live ? "Live" : now < STREAM_END ? "Paused" : "Stream ended"}
          <time>{clock(now)} UTC</time>
        </span>
        <Button
          size="sm"
          icon={<Icon icon={live ? PauseIcon : PlayIcon} />}
          disabled={now >= STREAM_END}
          onClick={() => setRunning(!live)}
        >
          {live ? "Pause" : "Resume"}
        </Button>
      </header>

      <Histogram buckets={buckets} range={range} onRangeChange={setRange} />

      <div className="tpl-logs-body">
        <div className="tpl-logs-rail">{filters}</div>
        <div className="tpl-logs-work" data-open={opened ? true : undefined}>
          <div className="tpl-logs-main">
            <div className="tpl-logs-find">
              <TextField
                start={<Icon icon={SearchIcon} />}
                aria-label="Search the lines"
                placeholder="Message, path, request or region"
                value={search.text}
                onChange={(event) => setSearch({ ...search, text: event.target.value })}
                onClear={() => setSearch({ ...search, text: "" })}
              />
              <Sheet
                side="left"
                title="Filters"
                open={filtersOpen}
                onOpenChange={setFiltersOpen}
                trigger={
                  <Button className="tpl-logs-more" icon={<Icon icon={FilterIcon} />} data-lab-state="click">
                    Filters
                  </Button>
                }
              >
                {filters}
              </Sheet>
              {range ? (
                <Chip onRemove={() => setRange(null)} removeLabel="Show the whole half hour">
                  {clock(range.from)} to {clock(range.to)}
                </Chip>
              ) : null}
              <span className="tpl-logs-count">
                {shown.length.toLocaleString("en-US")} {shown.length === 1 ? "line" : "lines"}
              </span>
            </div>
            <button
              type="button"
              className="tpl-logs-group"
              aria-pressed={opened === "group"}
              onClick={() => (opened === "group" ? close() : open("group"))}
            >
              <span className="tpl-logs-group-text">
                <strong>{CRASH}</strong>
                <span>
                  {crashes.length} times since #{DEPLOY.id}, never before it · web, {CRASH_AT}
                </span>
              </span>
              <Icon icon={ChevronRightIcon} />
            </button>
            <LineList
              key={`${search.levels} ${search.services}`}
              lines={shown}
              openId={opened && opened !== "group" ? opened.id : null}
              beside={opened !== null}
              onOpen={open}
              onClose={close}
              onShowAll={showAll}
            />
          </div>
          {opened === "group" ? (
            <GroupDetails
              ref={side}
              crashes={crashes}
              now={now}
              onClose={close}
              onOpen={open}
              onShowLines={() => {
                setSearch({ text: "typeerror", levels: ["error"], services: [...SERVICES] });
                setRange(null);
                close();
              }}
            />
          ) : opened ? (
            <LineDetails
              ref={side}
              line={opened}
              onClose={close}
              onOpen={open}
              onOpenGroup={() => open("group")}
              onOnlyRequest={(request) => {
                setSearch({ text: request, levels: ALL_LEVELS, services: [...SERVICES] });
                setRange(null);
                close();
              }}
            />
          ) : null}
        </div>
      </div>
      <Toaster />
    </div>
  );
}
