// Template: Chinagraph, where a team reviews a cut of its short film. The frame with the timeline of shots under it,
// notes tied to a moment or drawn on the frame in grease pencil, replies and resolving, the last cut beside this one by
// time or by shot, and the director's approval. Nothing is a video: a timer moves the drawn film while it plays.

// ── Dependencies ──────────────────────────
import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertDialog,
  Avatar,
  Badge,
  Button,
  Icon,
  IconButton,
  Popover,
  Segmented,
  Select,
  Switch,
  TextField,
  Toaster,
  toast,
} from "../../../src";
import {
  CheckBadgeIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CompareIcon,
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
  UndoIcon,
} from "../../../src/icons";
import { useNarrow } from "../calendar/useNarrow";
import { CUTS, type Cut, FPS, sameShot, shotAt, timecode, toFrame } from "./film";
import { type NoteFilter, NotesPanel } from "./NotesPanel";
import { APPROVALS, ME, NOTES, type Note, PEOPLE, type Stroke } from "./notes";
import { Stage } from "./Stage";
import { Timeline } from "./Timeline";

// ── Constants ─────────────────────────────
/** How long a note's drawing stays on the frame once the film runs on. */
const LINGER = 1.5;

// ── Public API ────────────────────────────
/** The review of one film. */
export default function VideoReview() {
  const root = useRef<HTMLDivElement>(null);
  // The width where the pins become marks too close to press (video-review.css).
  const narrow = useNarrow(root, 30);
  const [cutId, setCutId] = useState<Cut["id"]>("cut-4");
  const [time, setTime] = useState(36.25);
  const [playing, setPlaying] = useState(false);
  const [notes, setNotes] = useState(NOTES);
  const [filter, setFilter] = useState<NoteFilter>("open");
  const [activeId, setActiveId] = useState<string | null>("n4");
  const [comparing, setComparing] = useState(false);
  const [byShot, setByShot] = useState(true);
  const [drawing, setDrawing] = useState(false);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [text, setText] = useState("");
  const [approvals, setApprovals] = useState(APPROVALS);
  const [asking, setAsking] = useState(false);

  const cut = CUTS[cutId];
  const latest = cutId === "cut-4";
  const shot = shotAt(cut, time);
  const own = notes.filter((note) => note.cut === cutId);
  const open = own.filter(({ resolved }) => !resolved).length;
  const active = own.find(({ id }) => id === activeId);
  const mine = approvals.find(({ by }) => by === ME);
  const given = approvals.filter(({ when }) => when).length;

  const before = CUTS[latest ? "cut-3" : "cut-4"];
  const other = comparing
    ? { cut: before, time: byShot ? sameShot(cut, time, before) : Math.min(time, before.seconds - 1 / FPS) }
    : null;

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const passed = (now - last) / 1000;
      last = now;
      setTime((at) => Math.min(at + passed, cut.seconds - 1 / FPS));
    }, 1000 / FPS);
    return () => clearInterval(timer);
  }, [playing, cut]);

  // The last frame ends the show.
  const over = time >= cut.seconds - 1 / FPS;
  if (playing && over) setPlaying(false);

  const seek = (to: number) => {
    setPlaying(false);
    setTime(toFrame(to, cut));
    setStrokes([]);
  };
  const toggle = () => {
    if (over) setTime(0);
    setPlaying(!playing);
    setDrawing(false);
    setStrokes([]);
  };
  const jump = (way: 1 | -1) => {
    const at = cut.shots.indexOf(shot);
    // Back goes to the start of this shot first, as an editor's keys do.
    const target = way === 1 ? cut.shots[at + 1] : time - shot.start > 0.5 ? shot : cut.shots[at - 1];
    seek(target ? target.start : way === 1 ? cut.seconds : 0);
  };
  const pick = (note: Note) => {
    seek(note.at);
    setDrawing(false);
    setComparing(false);
    setActiveId(note.id === activeId && Math.abs(time - note.at) < 1 / FPS ? null : note.id);
    setFilter(note.resolved ? "resolved" : "open");
  };
  const showCut = (id: Cut["id"]) => {
    // The same frame in the other cut, so changing it doesn't lose the place.
    const twin = sameShot(cut, time, CUTS[id]);
    setPlaying(false);
    setCutId(id);
    setTime(toFrame(twin ?? time, CUTS[id]));
    setActiveId(null);
    setFilter(id === "cut-4" ? "open" : "resolved");
    setDrawing(false);
    setStrokes([]);
  };

  // From the latest notes: Undo may come after others were written.
  const change = (note: Note, patch: Partial<Note>) =>
    setNotes((all) => all.map((each) => (each.id === note.id ? { ...each, ...patch } : each)));
  const add = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    const note: Note = {
      id: `mine-${notes.length}`,
      cut: cutId,
      at: toFrame(time, cut),
      by: ME,
      when: "just now",
      text: text.trim(),
      drawing: strokes.length ? strokes : undefined,
      replies: [],
      resolved: false,
    };
    setNotes([...notes, note]);
    setActiveId(note.id);
    setFilter("open");
    setText("");
    setStrokes([]);
    setDrawing(false);
  };
  const resolve = (note: Note, resolved: boolean) => {
    change(note, { resolved });
    setActiveId(null);
    toast({
      title: resolved ? "Note resolved" : "Note opened again",
      tone: "success",
      action: { label: "Undo", onClick: () => change(note, { resolved: note.resolved }) },
    });
  };
  const approve = (when: string | null) =>
    setApprovals(approvals.map((each) => (each.by === ME ? { ...each, when } : each)));

  const near = active && time >= active.at - 0.5 / FPS && time <= active.at + LINGER ? active.drawing : undefined;
  const marks = drawing || strokes.length ? strokes : (near ?? []);

  return (
    <div ref={root} className="tpl-review">
      <header className="tpl-review-top">
        <span className="tpl-review-brand">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4.500 17.500C8 9 12 5.500 15.500 5c3-.4 4 2 2 5-2.400 3.600-7 6.500-9.500 6.500 3.500-1.500 9-1.500 11.500 2.500" />
          </svg>
          Chinagraph
        </span>
        <div className="tpl-review-title">
          <h1>First Batch</h1>
          <Select
            size="sm"
            aria-label="Cut"
            options={Object.values(CUTS).map(({ id, name, sent }) => ({ value: id, label: `${name}, ${sent}` }))}
            value={cutId}
            onValueChange={(id) => id && showCut(id)}
          />
          <p>{cut.about}</p>
        </div>
        {latest ? (
          <div className="tpl-review-approval">
            <Popover
              title={`Who approves ${cut.name.toLowerCase()}`}
              align="end"
              trigger={
                <Button size="sm" variant="ghost" data-lab-state="click">
                  {given} of {approvals.length} approved
                </Button>
              }
            >
              <ul className="tpl-review-people">
                {approvals.map(({ by, when }) => (
                  <li key={by}>
                    <Avatar name={PEOPLE[by].name} color={PEOPLE[by].color} size={28} />
                    <span>
                      <strong>{by === ME ? "You" : PEOPLE[by].name}</strong>
                      {PEOPLE[by].role}
                    </span>
                    {when ? (
                      <Badge tone="success" icon={<Icon icon={CheckIcon} size={12} />}>
                        {when}
                      </Badge>
                    ) : (
                      <Badge>Waiting</Badge>
                    )}
                  </li>
                ))}
              </ul>
            </Popover>
            {mine?.when ? (
              <Button size="sm" icon={<Icon icon={UndoIcon} />} onClick={() => approve(null)}>
                Withdraw approval
              </Button>
            ) : (
              <Button
                size="sm"
                variant="primary"
                icon={<Icon icon={CheckBadgeIcon} />}
                onClick={() => (open ? setAsking(true) : approve("just now"))}
                data-lab-state={open ? "click" : undefined}
              >
                Approve cut
              </Button>
            )}
          </div>
        ) : (
          <span className="tpl-review-old">Replaced by cut 4</span>
        )}
      </header>

      <div className="tpl-review-body">
        <div className="tpl-review-main">
          <Stage
            cut={cut}
            time={time}
            other={other}
            strokes={marks}
            onStroke={drawing ? (stroke) => setStrokes([...strokes, stroke]) : undefined}
          />
          <div className="tpl-review-transport">
            <div className="tpl-review-keys">
              <IconButton
                icon={<Icon icon={SkipBackIcon} variant="fill" />}
                label="Previous shot"
                onClick={() => jump(-1)}
              />
              <IconButton
                icon={<Icon icon={ChevronLeftIcon} />}
                label="Back one frame"
                onClick={() => seek(time - 1 / FPS)}
              />
              <IconButton
                variant="primary"
                icon={<Icon icon={playing ? PauseIcon : PlayIcon} variant="fill" />}
                label={playing ? "Pause" : "Play"}
                onClick={toggle}
              />
              <IconButton
                icon={<Icon icon={ChevronRightIcon} />}
                label="On one frame"
                onClick={() => seek(time + 1 / FPS)}
              />
              <IconButton
                icon={<Icon icon={SkipForwardIcon} variant="fill" />}
                label="Next shot"
                onClick={() => jump(1)}
              />
            </div>
            <p className="tpl-review-now">
              <span className="tpl-review-code">{timecode(time)}</span>
              <span>{shot.name}</span>
            </p>
            <div className="tpl-review-compare">
              {comparing ? (
                <Segmented
                  size="sm"
                  aria-label="Line the cuts up by"
                  value={byShot ? "shot" : "time"}
                  onValueChange={(next) => setByShot(next === "shot")}
                  options={[
                    { value: "shot", label: "Same shot" },
                    { value: "time", label: "Same time" },
                  ]}
                />
              ) : null}
              <Button
                size="sm"
                icon={<Icon icon={CompareIcon} />}
                pressed={comparing}
                onClick={() => {
                  setComparing(!comparing);
                  setDrawing(false);
                  setStrokes([]);
                }}
              >
                Compare with {before.name.toLowerCase()}
              </Button>
            </div>
          </div>
        </div>

        <aside className="tpl-review-side" aria-label="Notes">
          <NotesPanel
            notes={own}
            filter={filter}
            onFilter={setFilter}
            activeId={activeId}
            onPick={pick}
            onReply={(note, reply) =>
              change(note, { replies: [...note.replies, { by: ME, when: "just now", text: reply }] })
            }
            onResolve={resolve}
          />
          {latest ? (
            <form className="tpl-review-write" onSubmit={add}>
              <TextField
                aria-label={`Note at ${timecode(time)}`}
                placeholder={`Note at ${timecode(time)}`}
                value={text}
                onFocus={() => setPlaying(false)}
                onChange={(event) => setText(event.target.value)}
              />
              <div>
                <Switch
                  label="Draw on the frame"
                  checked={drawing}
                  disabled={comparing}
                  onCheckedChange={(on) => {
                    setPlaying(false);
                    setDrawing(on);
                    if (!on) setStrokes([]);
                  }}
                />
                {strokes.length ? (
                  <IconButton
                    size="sm"
                    icon={<Icon icon={UndoIcon} />}
                    label="Take back the last line"
                    onClick={() => setStrokes(strokes.slice(0, -1))}
                  />
                ) : null}
                <Button size="sm" type="submit" variant="primary" disabled={!text.trim()}>
                  Add note
                </Button>
              </div>
            </form>
          ) : null}
        </aside>

        <Timeline
          cut={cut}
          other={other}
          time={time}
          notes={own}
          activeId={activeId}
          onSeek={seek}
          onPick={pick}
          narrow={narrow}
        />
      </div>

      <AlertDialog
        tone="accent"
        open={asking}
        onOpenChange={setAsking}
        title={`Approve cut 4 with ${open} open ${open === 1 ? "note" : "notes"}?`}
        description="The notes stay open for Tobias. The cut is locked once all three of you have said yes."
        confirmLabel="Approve"
        onConfirm={() => approve("just now")}
      />
      <Toaster />
    </div>
  );
}
