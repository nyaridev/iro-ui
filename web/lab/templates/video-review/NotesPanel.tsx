// The review's notes: each on its moment, in the film's order. A press goes there and opens the note, with its replies,
// a line to answer on and the way to resolve it.

// ── Dependencies ──────────────────────────
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Avatar, Button, EmptyState, Icon, Segmented, TextField } from "../../../src";
import { ChatIcon, CheckIcon, PencilLineIcon, UndoIcon } from "../../../src/icons";
import { pace } from "../glide";
import { timecode } from "./film";
import { ME, type Note, PEOPLE, type Reply } from "./notes";

// ── Types ─────────────────────────────────
export type NoteFilter = "open" | "resolved";

interface NotesPanelProps {
  notes: Note[];
  filter: NoteFilter;
  onFilter: (filter: NoteFilter) => void;
  activeId: string | null;
  onPick: (note: Note) => void;
  onReply: (note: Note, text: string) => void;
  onResolve: (note: Note, resolved: boolean) => void;
}

// ── Private helpers ───────────────────────
function Said({ by, when, text }: Reply) {
  return (
    <>
      <span className="tpl-review-by">
        <strong>{by === ME ? "You" : PEOPLE[by].name}</strong> {when}
      </span>
      <span className="tpl-review-text">{text}</span>
    </>
  );
}

function Answer({ note, onReply, onResolve }: Pick<NotesPanelProps, "onReply" | "onResolve"> & { note: Note }) {
  const [text, setText] = useState("");
  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    onReply(note, text.trim());
    setText("");
  };
  return (
    <form className="tpl-review-answer" onSubmit={send}>
      <TextField
        size="sm"
        aria-label="Reply"
        placeholder="Reply"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      {text.trim() ? (
        <Button size="sm" type="submit" variant="primary">
          Reply
        </Button>
      ) : (
        <Button
          size="sm"
          icon={<Icon icon={note.resolved ? UndoIcon : CheckIcon} />}
          onClick={() => onResolve(note, !note.resolved)}
        >
          {note.resolved ? "Reopen" : "Resolve"}
        </Button>
      )}
    </form>
  );
}

// ── Public API ────────────────────────────
/** The cut's notes, open or resolved. */
export function NotesPanel({ notes, filter, onFilter, activeId, onPick, onReply, onResolve }: NotesPanelProps) {
  const count = (resolved: boolean) => notes.filter((note) => note.resolved === resolved).length;
  const shown = notes.filter((note) => note.resolved === (filter === "resolved")).sort((a, b) => a.at - b.at);
  const list = useRef<HTMLDivElement>(null);

  // Brings the open note into the list's own view; `scrollIntoView` would drag the page along on a phone.
  useEffect(() => {
    const box = list.current;
    const note = activeId ? box?.querySelector<HTMLElement>("li[data-active]") : null;
    if (!box || !note) return;
    const top = note.getBoundingClientRect().top - box.getBoundingClientRect().top;
    const room = box.clientHeight - note.offsetHeight;
    if (top < 60 || top > room) box.scrollBy({ top: top - Math.max(60, room / 2), behavior: pace(box) });
  }, [activeId]);

  return (
    <div ref={list} className="tpl-review-notes">
      <div className="tpl-review-notes-top">
        <h2>Notes</h2>
        <Segmented
          size="sm"
          aria-label="Notes shown"
          value={filter}
          onValueChange={onFilter}
          options={[
            { value: "open", label: `Open ${count(false)}` },
            { value: "resolved", label: `Resolved ${count(true)}` },
          ]}
        />
      </div>
      {shown.length ? (
        <ol>
          {shown.map((note) => {
            const active = note.id === activeId;
            return (
              <li key={note.id} data-active={active || undefined}>
                <button type="button" aria-expanded={active} onClick={() => onPick(note)}>
                  <Avatar name={PEOPLE[note.by].name} color={PEOPLE[note.by].color} size={24} />
                  <span className="tpl-review-said">
                    <Said {...note} />
                    <span className="tpl-review-when">
                      <time>{timecode(note.at)}</time>
                      {note.drawing ? (
                        <span>
                          <Icon icon={PencilLineIcon} size={14} /> Drawn on
                        </span>
                      ) : null}
                      {note.replies.length && !active ? (
                        <span>
                          {note.replies.length} {note.replies.length === 1 ? "reply" : "replies"}
                        </span>
                      ) : null}
                    </span>
                  </span>
                </button>
                {active ? (
                  <div className="tpl-review-thread">
                    {note.replies.map((reply) => (
                      <p key={`${reply.by} ${reply.when} ${reply.text}`}>
                        <Said {...reply} />
                      </p>
                    ))}
                    <Answer note={note} onReply={onReply} onResolve={onResolve} />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      ) : (
        <EmptyState
          icon={<Icon icon={filter === "open" ? CheckIcon : ChatIcon} />}
          title={filter === "open" ? "No open notes" : "Nothing resolved yet"}
        >
          {filter === "open" ? "Pause on a frame to add one" : "Notes move here once they're dealt with"}
        </EmptyState>
      )}
    </div>
  );
}
