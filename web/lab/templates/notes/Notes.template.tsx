// Template: a stage manager's notebook, laid out like a prompt book: the note on one page and, facing it, the stage plan
// of its scene with a mark per part to move, or the person it's about. Notes are searched, pinned, written in place,
// linked, and deleted with a way back. A note on nothing in particular has the room to itself. A narrow column shows the
// list or the open note.

// ── Dependencies ──────────────────────────
import { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Button,
  EmptyState,
  Icon,
  IconButton,
  ListItem,
  Select,
  TextArea,
  TextField,
  Toaster,
} from "../../../src";
import { ArrowLeftIcon, NotebookIcon, PinIcon, PlusIcon, SearchIcon, TrashIcon } from "../../../src/icons";
import { clockOf, NOW, PEOPLE, personOf, SCENES, sceneName, shortDay, TODAY } from "../calendar/company";
import { PromptCornerBar } from "../calendar/PromptCorner";
import { undoToast } from "../calendar/undoToast";
import { useNarrow } from "../calendar/useNarrow";
import { About } from "./About";
import { emptyNote, type Link, type Mark, NOTES, type Note } from "./data";
import { Editor } from "./Editor";

// ── Constants ─────────────────────────────
const NOTHING = "nothing";
const LINKS = [
  { value: NOTHING, label: "Nothing in particular" },
  ...SCENES.map(({ id }) => ({ value: `scene ${id}`, label: sceneName(id), group: "Scenes" })),
  ...PEOPLE.map(({ id, name }) => ({ value: `person ${id}`, label: name, group: "People" })),
];

// ── Private helpers ───────────────────────
const linkName = (link: Link) => LINKS.find(({ value }) => value === link)?.label ?? "";

/** When a note was changed: the time today, else the day. */
const whenOf = ({ day, at }: Note) => (day === TODAY ? clockOf(at) : shortDay(day));

/** A note's line in the list: how far its checks are, else how it begins. */
function gistOf({ blocks }: Note): string {
  const checks = blocks.filter(({ kind }) => kind === "check");
  if (checks.length) return `${checks.filter(({ done }) => done).length} of ${checks.length} done`;
  return blocks.find(({ text }) => text)?.text ?? "Empty";
}

const matches = (note: Note, query: string) =>
  [note.title, linkName(note.link), ...note.blocks.map(({ text, cue }) => `${cue ?? ""} ${text}`)]
    .join("\n")
    .toLowerCase()
    .includes(query);

/** The tab at the start of a row: the scene's number, the person, or a plain page. */
function Tab({ link }: { link: Link }) {
  const [kind, id] = link.split(" ");
  if (kind === "person") {
    const { name, color } = personOf(id);
    return <Avatar name={name} color={color} size={32} />;
  }
  return <span className="tpl-notes-tab">{kind === "scene" ? id : <Icon icon={NotebookIcon} />}</span>;
}

// ── Public API ────────────────────────────
/** The notebook. */
export default function Notes() {
  const [notes, setNotes] = useState(NOTES);
  const [openId, setOpenId] = useState("bear");
  /** On a narrow column: whether the open note covers the list. */
  const [reading, setReading] = useState(false);
  const [query, setQuery] = useState("");
  const [moved, setMoved] = useState<Record<string, Mark[]>>({});
  const added = useRef(0);
  const title = useRef<HTMLTextAreaElement>(null);
  const [fresh, setFresh] = useState("");
  const note = notes.find(({ id }) => id === openId);
  const root = useRef<HTMLDivElement>(null);
  // On a narrow column the side that's hidden stays laid out, so it's taken out of reach too.
  const narrow = useNarrow(root);
  const showing = Boolean(reading && note);

  // A new note starts in its title.
  useEffect(() => {
    if (fresh) title.current?.focus();
  }, [fresh]);

  const needle = query.trim().toLowerCase();
  const found = notes.filter((each) => matches(each, needle)).sort((a, b) => b.day.localeCompare(a.day) || b.at - a.at);
  const groups = [
    { name: "Pinned", list: found.filter(({ pinned }) => pinned) },
    { name: "Notes", list: found.filter(({ pinned }) => !pinned) },
  ].filter(({ list }) => list.length);

  const open = ({ id }: Note) => {
    setOpenId(id);
    setReading(true);
  };
  const change = (id: string, changes: Partial<Note>) =>
    setNotes((now) => now.map((each) => (each.id === id ? { ...each, ...changes } : each)));
  /** A change to what the note says, which makes it the latest. */
  const write = (id: string, changes: Partial<Note>) => change(id, { ...changes, day: TODAY, at: NOW });
  const add = () => {
    added.current += 1;
    const next = emptyNote(`added-${added.current}`);
    setNotes([next, ...notes]);
    setQuery("");
    setFresh(next.id);
    open(next);
  };
  const remove = (gone: Note) => {
    const at = found.indexOf(gone);
    const next = found[at + 1] ?? found[at - 1] ?? notes.find(({ id }) => id !== gone.id);
    setNotes(notes.filter(({ id }) => id !== gone.id));
    setOpenId(next?.id ?? "");
    setReading(false);
    undoToast(`${gone.title || "Untitled"} deleted`, undefined, () => {
      setNotes((now) => [...now, gone]);
      setOpenId(gone.id);
    });
  };

  return (
    <div ref={root} className="tpl-notes" data-reading={showing || undefined}>
      <PromptCornerBar>
        <h1 className="tpl-notes-name">Notebook</h1>
        <Button variant="primary" size="sm" icon={<Icon icon={PlusIcon} />} onClick={add}>
          New note
        </Button>
      </PromptCornerBar>
      <div className="tpl-notes-book">
        <aside className="tpl-notes-index tpl-slides" aria-label="Notes" inert={narrow && showing}>
          <TextField
            type="search"
            aria-label="Search the notes"
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            start={<Icon icon={SearchIcon} />}
          />
          {groups.map(({ name, list }) => (
            <section key={name}>
              <h2>{name}</h2>
              <ul>
                {list.map((each) => (
                  <ListItem
                    key={each.id}
                    as="li"
                    start={<Tab link={each.link} />}
                    title={each.title || "Untitled"}
                    description={gistOf(each)}
                    meta={whenOf(each)}
                    selected={each.id === openId}
                    onClick={() => open(each)}
                  />
                ))}
              </ul>
            </section>
          ))}
          {found.length === 0 ? (
            <EmptyState
              icon={<Icon icon={SearchIcon} />}
              title={needle ? `Nothing on “${query.trim()}”` : "No notes yet"}
              action={needle ? <Button onClick={() => setQuery("")}>Clear the search</Button> : null}
            />
          ) : null}
        </aside>

        {note ? (
          // Another note starts at its top.
          <div key={note.id} className="tpl-notes-open tpl-turn" inert={narrow && !showing}>
            <article className="tpl-notes-page" aria-label={note.title || "Untitled"}>
              <div className="tpl-notes-head">
                <IconButton
                  className="tpl-notes-back"
                  icon={<Icon icon={ArrowLeftIcon} />}
                  label="All notes"
                  onClick={() => setReading(false)}
                />
                {/* a TextArea, so a long title wraps instead of being cut off */}
                <div className="tpl-notes-line tpl-notes-title">
                  <div className="tpl-notes-grow">
                    <TextArea
                      ref={title}
                      rows={1}
                      maxRows={Number.POSITIVE_INFINITY}
                      resizable={false}
                      aria-label="Title"
                      placeholder="Title"
                      value={note.title}
                      onChange={(event) => write(note.id, { title: event.target.value.replace(/\n/g, " ") })}
                      onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
                    />
                  </div>
                </div>
                <IconButton
                  icon={<Icon icon={PinIcon} />}
                  label={note.pinned ? "Unpin" : "Pin"}
                  active={note.pinned}
                  onClick={() => change(note.id, { pinned: !note.pinned })}
                />
                <IconButton icon={<Icon icon={TrashIcon} />} label="Delete note" onClick={() => remove(note)} />
              </div>
              <div className="tpl-notes-link">
                <span aria-hidden="true">Linked to</span>
                <Select
                  size="sm"
                  aria-label="Linked to"
                  options={LINKS}
                  value={note.link || NOTHING}
                  onValueChange={(link) => change(note.id, { link: !link || link === NOTHING ? "" : link })}
                />
                <span>Changed {note.day === TODAY ? `today at ${clockOf(note.at)}` : shortDay(note.day)}</span>
              </div>
              <Editor blocks={note.blocks} onChange={(blocks) => write(note.id, { blocks })} />
            </article>
            <About
              note={note}
              notes={notes}
              moved={moved}
              onMarks={(scene, marks) =>
                setMoved((now) => {
                  const { [scene]: _, ...rest } = now;
                  return marks ? { ...rest, [scene]: marks } : rest;
                })
              }
              onOpen={open}
            />
          </div>
        ) : (
          <EmptyState
            className="tpl-notes-none"
            icon={<Icon icon={NotebookIcon} />}
            title="No notes left"
            action={<Button onClick={add}>New note</Button>}
          />
        )}
      </div>
      <Toaster />
    </div>
  );
}
