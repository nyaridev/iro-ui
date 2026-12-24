// The Lab's sidebar: a filter box over the current view's pages in sections that open and close. The filter finds pages
// by name and whole sections by theirs, closed ones too. Every row stays in the list and folds away when it isn't
// wanted, so the list closes up smoothly instead of jumping. On a wide window the sidebar sits beside the page and can
// be hidden; on a narrow one it floats over the page and closes after a pick.

// ── Dependencies ──────────────────────────
import { useLayoutEffect, useRef, useState } from "react";
import { Icon, TextField } from "../../src";
import { ChevronDownIcon, SearchIcon } from "../../src/icons";
import { useClosedSections } from "./closedSections";
import { useGlide } from "./glide";
import type { NavSection } from "./groups";
import type { View } from "./looks";

// ── Types ─────────────────────────────────
interface SidebarProps {
  open: boolean;
  view: View;
  /** The current view's pages, under their headings. */
  sections: NavSection[];
  /** The id of the page shown. */
  shown: string;
  onPick: (id: string) => void;
  onClose: () => void;
}

// ── Public API ────────────────────────────
/** The page list; `open` slides it in and out. */
export function Sidebar({ open, view, sections, shown, onPick, onClose }: SidebarProps) {
  const [filter, setFilter] = useState("");
  // Another view starts unfiltered.
  const [filtered, setFiltered] = useState(view);
  if (filtered !== view) {
    setFiltered(view);
    setFilter("");
  }
  const query = filter.trim().toLowerCase();
  const [closed, setOpen] = useClosedSections();
  const list = useRef<HTMLDivElement>(null);
  const mark = useGlide(shown);
  // A view opens at the top of its list, or with the page shown in the middle when it's further down. Not with
  // `scrollIntoView`, which would scroll the frame too while the sidebar is closed.
  // biome-ignore lint/correctness/useExhaustiveDependencies: only another view moves the list, never a pick in it.
  useLayoutEffect(() => {
    const box = list.current;
    const row = box?.querySelector('[aria-current="page"]');
    if (!box || !row) return;
    box.scrollTop = 0;
    const [outer, inner] = [box, row].map((part) => part.getBoundingClientRect());
    if (inner.bottom > outer.bottom) box.scrollTop = inner.top - outer.top - (outer.height - inner.height) / 2;
  }, [view]);
  const says = (text: string) => text.toLowerCase().includes(query);
  const listed = sections.map(({ name, items }) => ({
    name,
    items,
    found: says(name) ? items : items.filter(({ label }) => says(label)),
  }));
  const found = listed.flatMap((section) => section.found);
  /** What Enter opens: a page of that name before one whose section has it. */
  const first = (found.find(({ label }) => says(label)) ?? found[0])?.id;
  /** Both views can have a section of the same name. */
  const keyOf = (name: string) => `${view}/${name}`;

  /** Shows a page, and opens its section so its row can be seen once the filter is cleared. */
  const pick = (id: string) => {
    const home = sections.find(({ items }) => items.some((each) => each.id === id));
    if (home && closed.includes(keyOf(home.name))) setOpen(keyOf(home.name), true);
    onPick(id);
  };

  return (
    <>
      <nav className="lab-nav" aria-label="Lab pages" data-open={open} inert={!open}>
        <div className="lab-nav-search">
          <TextField
            size="sm"
            type="search"
            aria-label="Filter pages"
            placeholder="Filter pages"
            start={<Icon icon={SearchIcon} size="1em" />}
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value);
              list.current?.scrollTo({ top: 0 });
            }}
            onKeyDown={(event) => event.key === "Enter" && first && pick(first)}
          />
        </div>
        <div ref={list} className="lab-nav-list" data-iro-scroll="quiet">
          <div className="lab-nav-items">
            <span ref={mark} className="lab-nav-mark" aria-hidden="true" />
            {listed.map(({ name, items, found }) => {
              // While filtering, every match shows, and the headings only name the sections.
              const expanded = query !== "" || !closed.includes(keyOf(name));
              return (
                <section
                  key={keyOf(name)}
                  className="lab-nav-group lab-nav-fold"
                  aria-label={name}
                  data-gone={found.length === 0 || undefined}
                >
                  <div>
                    <h2>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        disabled={query !== ""}
                        data-holds-page={(!expanded && items.some(({ id }) => id === shown)) || undefined}
                        onClick={() => setOpen(keyOf(name), !expanded)}
                      >
                        {name}
                        {/* A section on its way out keeps its number. */}
                        <span>{found.length || items.length}</span>
                        <Icon icon={ChevronDownIcon} size="1em" />
                      </button>
                    </h2>
                    <div className="lab-nav-fold" data-gone={!expanded || undefined}>
                      <ul>
                        {items.map((each) => (
                          <li key={each.id} data-gone={!found.includes(each) || undefined}>
                            <button
                              type="button"
                              className="lab-nav-item"
                              aria-current={each.id === shown ? "page" : undefined}
                              onClick={() => pick(each.id)}
                            >
                              {each.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
          <div role="status">
            {found.length === 0 && <p className="lab-nav-none">Nothing matches “{filter.trim()}”</p>}
          </div>
        </div>
      </nav>
      {/* Narrow windows only (CSS): a click beside the floating sidebar closes it. */}
      <button
        type="button"
        className="lab-scrim"
        data-open={open}
        tabIndex={-1}
        aria-label="Close the page list"
        onClick={onClose}
      />
    </>
  );
}
