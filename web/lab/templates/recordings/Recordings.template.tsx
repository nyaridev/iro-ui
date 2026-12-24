// Template: a museum's interview archive. The recordings beside the picked one: its waveform and player, which stay in
// view, a transcript that follows along (a time jumps there, the search narrows it, a bookmark marks a line) and the
// marked moments. On a narrow column the recordings move into a sheet and the marks go under the transcript.

// ── Dependencies ──────────────────────────
import { useEffect, useRef, useState } from "react";
import {
  Button,
  EmptyState,
  Icon,
  IconButton,
  ListItem,
  SectionTitle,
  Sheet,
  TextField,
  Toaster,
  Transcription,
  toast,
} from "../../../src";
import { BookmarkIcon, CloseIcon, MenuIcon, SearchIcon } from "../../../src/icons";
import { clock, lengthOf, RECORDINGS, soundOf } from "./data";
import { Player } from "./Player";

// ── Constants ─────────────────────────────
/** The moments marked at first, as the start of a line, by recording. */
const MARKED: Record<string, number[]> = { slipway: [38, 66], light: [13], market: [] };

// ── Public API ────────────────────────────
/** The interview archive. */
export default function Recordings() {
  const [pickedId, setPickedId] = useState(RECORDINGS[0].id);
  const [listOpen, setListOpen] = useState(false);
  const [time, setTime] = useState(0);
  const [query, setQuery] = useState("");
  const [marks, setMarks] = useState(MARKED);
  const [sound, setSound] = useState("");
  const audio = useRef<HTMLAudioElement>(null);
  const recording = RECORDINGS.find(({ id }) => id === pickedId) ?? RECORDINGS[0];
  const marked = marks[recording.id];
  const needle = query.trim().toLowerCase();
  const lines = recording.lines.filter(({ text }) => text.toLowerCase().includes(needle));

  useEffect(() => {
    const url = soundOf(recording);
    setSound(url);
    return () => URL.revokeObjectURL(url);
  }, [recording]);

  const pick = (id: string) => {
    setPickedId(id);
    setTime(0);
    setQuery("");
    setListOpen(false);
  };
  const seek = (seconds: number) => {
    if (audio.current) audio.current.currentTime = seconds;
    setTime(seconds);
  };
  const { id } = recording;
  const mark = (start: number) => setMarks((now) => ({ ...now, [id]: [...now[id], start].sort((a, b) => a - b) }));
  const unmark = (start: number) => {
    setMarks((now) => ({ ...now, [id]: now[id].filter((each) => each !== start) }));
    toast({ title: `Mark at ${clock(start)} removed`, action: { label: "Undo", onClick: () => mark(start) } });
  };

  const list = (
    <ul className="tpl-recordings-items tpl-slides" aria-label="Recordings">
      {RECORDINGS.map((each) => (
        <ListItem
          key={each.id}
          as="li"
          title={each.title}
          description={`${each.guest} · ${each.recorded}`}
          meta={clock(lengthOf(each))}
          selected={each.id === recording.id}
          onClick={() => pick(each.id)}
        />
      ))}
    </ul>
  );

  return (
    <div className="tpl-recordings">
      <aside className="tpl-recordings-list">
        <h2>Voices of the harbor</h2>
        {list}
      </aside>

      <div className="tpl-recordings-main">
        <header className="tpl-recordings-top">
          <Sheet
            side="left"
            title="Voices of the harbor"
            open={listOpen}
            onOpenChange={setListOpen}
            trigger={
              <IconButton
                className="tpl-recordings-menu"
                icon={<Icon icon={MenuIcon} />}
                label="Recordings"
                data-lab-state="click"
              />
            }
          >
            {list}
          </Sheet>
          <div>
            <h1>{recording.title}</h1>
            <span>
              {recording.guest}, {recording.about.toLowerCase()} · {recording.place}
            </span>
          </div>
        </header>

        <Player
          key={recording.id}
          recording={recording}
          src={sound}
          audio={audio}
          time={time}
          marks={marked}
          onTime={setTime}
          onSeek={seek}
        />

        <div key={`${recording.id} text`} className="tpl-recordings-body tpl-turn">
          <section className="tpl-recordings-text">
            <SectionTitle
              level={2}
              actions={
                <TextField
                  size="sm"
                  type="search"
                  aria-label="Search the transcript"
                  placeholder="Search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  start={<Icon icon={SearchIcon} />}
                />
              }
            >
              Transcript
            </SectionTitle>
            {lines.length ? (
              <Transcription
                segments={lines.map((line) => {
                  const on = marked.includes(line.start);
                  return {
                    ...line,
                    text: (
                      <>
                        {line.text}
                        <IconButton
                          size="sm"
                          className="tpl-recordings-mark"
                          icon={<Icon icon={BookmarkIcon} variant={on ? "fill" : "normal"} />}
                          label={on ? `Remove the mark at ${clock(line.start)}` : `Mark ${clock(line.start)}`}
                          active={on}
                          onClick={() => (on ? unmark(line.start) : mark(line.start))}
                        />
                      </>
                    ),
                  };
                })}
                currentTime={time}
                onSeek={seek}
              />
            ) : (
              <EmptyState
                icon={<Icon icon={SearchIcon} />}
                title={`Nobody says “${query.trim()}”`}
                action={<Button onClick={() => setQuery("")}>Clear the search</Button>}
              />
            )}
          </section>

          <aside className="tpl-recordings-marks">
            <SectionTitle level={2}>Marked moments</SectionTitle>
            {marked.length ? (
              <ul>
                {marked.map((start) => (
                  <li key={start}>
                    <button type="button" onClick={() => seek(start)}>
                      <time>{clock(start)}</time>
                      {recording.lines.find((line) => line.start === start)?.text}
                    </button>
                    <IconButton
                      size="sm"
                      icon={<Icon icon={CloseIcon} />}
                      label={`Remove the mark at ${clock(start)}`}
                      onClick={() => unmark(start)}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p>Mark a line in the transcript to find it again</p>
            )}
          </aside>
        </div>
      </div>
      <Toaster />
    </div>
  );
}
