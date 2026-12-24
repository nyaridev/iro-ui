// Notes' facing page: what the open note is about. A scene shows its stage plan, who is in it and when it's next called;
// a person shows their parts, their next calls and the other notes on them. A plain note has none.

// ── Dependencies ──────────────────────────
import { Avatar, Button, CopyButton } from "../../../src";
import {
  callsAhead,
  dayName,
  ENTRIES,
  type Entry,
  PEOPLE,
  partsIn,
  personOf,
  SCENES,
  sceneName,
  spanOf,
} from "../calendar/company";
import { type Mark, type Note, PLANS } from "./data";
import { StagePlan } from "./StagePlan";

// ── Types ─────────────────────────────────
interface AboutProps {
  note: Note;
  notes: Note[];
  /** Marks someone has moved, by scene. */
  moved: Record<string, Mark[]>;
  onMarks: (scene: string, marks: Mark[] | null) => void;
  onOpen: (note: Note) => void;
}

// ── Private helpers ───────────────────────
function Calls({ entries }: { entries: Entry[] }) {
  return (
    <ul className="tpl-notes-calls">
      {entries.map((entry) => (
        <li key={entry.id}>
          <strong>{entry.title}</strong>
          <span>
            {dayName(entry.day)}, {spanOf(entry)}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A scene's next call, or the next run of the whole play. */
const nextOf = (scene: string) => {
  const ahead = callsAhead(ENTRIES, "hana");
  return ahead.find((entry) => entry.scene === scene) ?? ahead.find((entry) => entry.title.startsWith("Run-through"));
};

// ── Public API ────────────────────────────
/** What the note is about. */
export function About({ note, notes, moved, onMarks, onOpen }: AboutProps) {
  const [kind, id] = note.link.split(" ");
  const others = notes.filter((each) => each.link === note.link && each.id !== note.id);
  const more = others.length ? (
    <section>
      <h3>Other notes on this</h3>
      <ul className="tpl-notes-others">
        {others.map((each) => (
          <li key={each.id}>
            <Button size="sm" variant="ghost" onClick={() => onOpen(each)}>
              {each.title || "Untitled"}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  ) : null;

  if (kind === "scene") {
    const plan = PLANS[id];
    const marks = moved[id] ?? plan.marks;
    const next = nextOf(id);
    const parts = SCENES.find((scene) => scene.id === id)?.parts ?? [];
    return (
      <div className="tpl-notes-about">
        <header>
          <h2>{sceneName(id)}</h2>
          {moved[id] ? (
            <Button size="sm" onClick={() => onMarks(id, null)}>
              Put marks back
            </Button>
          ) : null}
        </header>
        <figure>
          <StagePlan
            scene={sceneName(id)}
            plan={plan}
            marks={marks}
            onMove={(part, x, y) =>
              onMarks(
                id,
                marks.map((mark) => (mark.part === part ? { part, x, y } : mark)),
              )
            }
          />
          <figcaption>
            <span>Stage right</span>
            <span>Audience</span>
            <span>Stage left</span>
          </figcaption>
        </figure>
        <p>Drag a mark, or focus it and use the arrow keys</p>
        <section>
          <h3>In this scene</h3>
          <dl>
            {parts.map((part) => (
              <div key={part}>
                <dt>{part}</dt>
                <dd>{PEOPLE.find((person) => partsIn(person, id).includes(part))?.name}</dd>
              </div>
            ))}
          </dl>
        </section>
        {next ? (
          <section>
            <h3>{next.scene === id ? "Next called" : "Next in the full run"}</h3>
            <Calls entries={[next]} />
          </section>
        ) : null}
        {more}
      </div>
    );
  }

  if (kind === "person") {
    const person = personOf(id);
    return (
      <div className="tpl-notes-about">
        <header>
          <Avatar name={person.name} color={person.color} size={44} />
          <div>
            <h2>{person.name}</h2>
            <span>{person.role}</span>
          </div>
        </header>
        <div className="tpl-notes-phone">
          {person.phone}
          <CopyButton text={person.phone} label="Copy the number" size="xs" />
        </div>
        {person.parts.length ? (
          <section>
            <h3>Scenes</h3>
            <dl>
              {SCENES.filter((scene) => partsIn(person, scene.id).length).map((scene) => (
                <div key={scene.id}>
                  <dt>{sceneName(scene.id)}</dt>
                  <dd>{partsIn(person, scene.id).join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
        <section>
          <h3>Next calls</h3>
          <Calls entries={callsAhead(ENTRIES, id).slice(0, 4)} />
        </section>
        {more}
      </div>
    );
  }

  return null;
}
