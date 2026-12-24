// Template: Harbor's changelog, kept like a ship's log. Releases by date, their changes marked new, better or fixed; the
// big ones show what they do in a preview that works. Kind, part and words narrow it, the months jump through it, and a
// line marks where you stopped reading last time.

// ── Dependencies ──────────────────────────
import { Fragment, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Button, EmptyState, Field, Icon, NativeSelect, Popover, Segmented, TextField, Toaster } from "../../../src";
import { FilterIcon, SearchIcon } from "../../../src/icons";
import { glideTo, onScrollByHand } from "../glide";
import { HarborMark } from "../Harbor";
import { type Change, KINDS, type Kind, LAST_VISIT, PARTS, RELEASES } from "./data";
import { Follow } from "./Follow";
import { Preview } from "./Previews";

// ── Constants ─────────────────────────────
const KIND_NAMES: Record<Kind, string> = { new: "New", better: "Better", fixed: "Fixed" };
const ALL = RELEASES.reduce((sum, { changes }) => sum + changes.length, 0);

// ── Private helpers ───────────────────────
/** A date's words, read as UTC so no clock moves it. */
const words = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(new Date(date));
const dayOf = (date: string) => words(date, { day: "numeric", month: "long" });
const monthOf = (date: string) => date.slice(0, 7);

/** A text with the searched words marked. */
function marked(text: string, query: string): ReactNode {
  const at = query ? text.toLowerCase().indexOf(query) : -1;
  if (at < 0) return text;
  const end = at + query.length;
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, end)}</mark>
      {marked(text.slice(end), query)}
    </>
  );
}

/** A text with what's between backticks as code. */
const written = (text: string, query: string): ReactNode =>
  text.split("`").map((part, index) => {
    const inside = marked(part, query);
    // biome-ignore lint/suspicious/noArrayIndexKey: a part is its place in the text.
    return index % 2 ? <code key={index}>{inside}</code> : <Fragment key={index}>{inside}</Fragment>;
  });

function Entry({ change, query }: { change: Change; query: string }) {
  const { kind, part, title, text, shows } = change;
  return (
    <article className="tpl-changelog-entry" data-big={shows ? "" : undefined}>
      <p>
        <span data-kind={kind}>{KIND_NAMES[kind]}</span>
        <span>{marked(part, query)}</span>
      </p>
      <div>
        <h3>{written(title, query)}</h3>
        {text && <p>{written(text, query)}</p>}
        {shows && <Preview shows={shows} />}
      </div>
    </article>
  );
}

// ── Public API ────────────────────────────
/** The changelog page. */
export default function Changelog() {
  const [search, setSearch] = useState("");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [part, setPart] = useState("all");
  const [read, setRead] = useState(false);
  const [reading, setReading] = useState(monthOf(RELEASES[0].date));
  const log = useRef<HTMLDivElement>(null);
  /** The month jumped to stays marked until the reader scrolls: the last ones can't come up far enough to say so. */
  const jumped = useRef(false);

  const query = search.trim().toLowerCase();
  const releases = useMemo(
    () =>
      RELEASES.map(({ date, changes }) => ({
        date,
        changes: changes.filter(
          (change) =>
            (kind === "all" || change.kind === kind) &&
            (part === "all" || change.part === part) &&
            `${change.title} ${change.text ?? ""} ${change.part}`.replaceAll("`", "").toLowerCase().includes(query),
        ),
      })).filter(({ changes }) => changes.length > 0),
    [query, kind, part],
  );
  const shown = releases.reduce((sum, { changes }) => sum + changes.length, 0);
  const months = [...new Set(RELEASES.map(({ date }) => monthOf(date)))].map((month) => ({
    month,
    count: releases.filter(({ date }) => monthOf(date) === month).reduce((sum, { changes }) => sum + changes.length, 0),
  }));
  const unread = RELEASES.filter(({ date }) => date > LAST_VISIT).reduce((sum, { changes }) => sum + changes.length, 0);
  /** The first release already read, which the line stands over; none when everything shown is on one side of it. */
  const stop = releases.findIndex(({ date }) => date <= LAST_VISIT);

  // The month being read is the one whose release last passed the top third of the screen.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the sections watched are the releases shown.
  useEffect(() => {
    const sections = [...(log.current?.querySelectorAll<HTMLElement>("section[data-month]") ?? [])];
    const watch = new IntersectionObserver(
      ([{ rootBounds }]) => {
        if (jumped.current) return;
        const line = rootBounds?.bottom ?? 0;
        const passed = sections.filter((each) => each.getBoundingClientRect().top < line);
        const month = (passed.at(-1) ?? sections[0]).dataset.month;
        if (month) setReading(month);
      },
      { rootMargin: "-10% 0px -70% 0px" },
    );
    for (const each of sections) watch.observe(each);
    return () => watch.disconnect();
  }, [releases]);
  useEffect(
    () =>
      onScrollByHand(() => {
        jumped.current = false;
      }),
    [],
  );

  const jump = (month: string) => {
    jumped.current = true;
    glideTo(log.current?.querySelector(`[data-month="${month}"]`));
    setReading(month);
  };
  const clear = () => {
    setSearch("");
    setKind("all");
    setPart("all");
  };

  const kinds = <Segmented aria-label="Kind of change" options={KINDS} value={kind} onValueChange={setKind} />;
  const parts = (
    <NativeSelect aria-label="Part of Harbor" value={part} onChange={(event) => setPart(event.target.value)}>
      <option value="all">All parts</option>
      {PARTS.map((each) => (
        <option key={each}>{each}</option>
      ))}
    </NativeSelect>
  );
  const filters = Number(kind !== "all") + Number(part !== "all");

  return (
    <div className="tpl-changelog">
      <header className="tpl-changelog-bar">
        <div className="tpl-changelog-top">
          <span className="tpl-changelog-brand">
            <HarborMark />
            Harbor <span>changelog</span>
          </span>
          <Follow />
        </div>
      </header>

      <div className="tpl-changelog-head">
        <h1>What changed in Harbor</h1>
        {read ? (
          <p>You're up to date. The next release is on Thursday 26 November</p>
        ) : (
          <p>
            {unread} changes since you were here on {dayOf(LAST_VISIT)}
            <Button size="sm" onClick={() => setRead(true)}>
              Mark as read
            </Button>
          </p>
        )}
      </div>

      <div className="tpl-changelog-tools">
        <TextField
          type="search"
          aria-label="Search the changelog"
          placeholder="Search"
          start={<Icon icon={SearchIcon} />}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onClear={() => setSearch("")}
        />
        {kinds}
        {parts}
        <Popover
          align="end"
          className="tpl-changelog-filters"
          trigger={
            <Button className="tpl-changelog-filter" icon={<Icon icon={FilterIcon} />} data-lab-state="click">
              Filters{filters > 0 && `, ${filters}`}
            </Button>
          }
        >
          <Field label="Kind">{kinds}</Field>
          <Field label="Part">{parts}</Field>
        </Popover>
      </div>

      <div className="tpl-changelog-body">
        <nav className="tpl-slides" aria-label="Months">
          {months.map(({ month, count }) => (
            <button
              key={month}
              type="button"
              disabled={count === 0}
              aria-current={month === reading ? "true" : undefined}
              onClick={() => jump(month)}
            >
              {words(`${month}-01`, { month: "long" })} <span>{count}</span>
            </button>
          ))}
        </nav>

        <div className="tpl-changelog-log" ref={log}>
          {shown < ALL && shown > 0 && (
            <p className="tpl-changelog-count" role="status">
              {shown} of {ALL} changes
              <Button size="sm" onClick={clear}>
                Show all
              </Button>
            </p>
          )}
          {shown === 0 && (
            <EmptyState
              icon={<Icon icon={SearchIcon} />}
              title="No change matches"
              action={<Button onClick={clear}>Show all</Button>}
            >
              Try another word, or fewer filters
            </EmptyState>
          )}
          {releases.map(({ date, changes }, index) => (
            <Fragment key={date}>
              {!read && index === stop && index > 0 && (
                <p className="tpl-changelog-mark">You stopped here on {dayOf(LAST_VISIT)}</p>
              )}
              <section data-month={monthOf(date)} aria-label={dayOf(date)}>
                <h2>
                  <time dateTime={date}>{dayOf(date)}</time>
                </h2>
                {changes.map((change) => (
                  <Entry key={change.id} change={change} query={query} />
                ))}
              </section>
            </Fragment>
          ))}
        </div>
      </div>
      <Toaster />
    </div>
  );
}
