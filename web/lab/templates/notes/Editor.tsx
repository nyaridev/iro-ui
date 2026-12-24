// Notes' editor: a note as lines of text, headings, checks and cues, each a TextArea that looks like plain text. Enter
// starts a line, Backspace at a line's start joins it to the one above, the arrows walk between lines, and "# " or "[] "
// at the start of a line turns it into a heading or a check.

// ── Dependencies ──────────────────────────
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { Checkbox, Icon, InlineInput, TextArea, Toolbar, ToolbarButton } from "../../../src";
import { HeadingIcon, LampCeilingIcon, ListChecksIcon, PilcrowIcon } from "../../../src/icons";
import { type Block, type BlockKind, lineOf } from "./data";

// ── Constants ─────────────────────────────
const KINDS: { kind: BlockKind; label: string; icon: typeof HeadingIcon }[] = [
  { kind: "text", label: "Text", icon: PilcrowIcon },
  { kind: "heading", label: "Heading", icon: HeadingIcon },
  { kind: "check", label: "Checklist", icon: ListChecksIcon },
  { kind: "cue", label: "Cue", icon: LampCeilingIcon },
];
const NAMES: Record<BlockKind, string> = { text: "Text", heading: "Heading", check: "To do", cue: "Cue" };
/** What typing these at the start of a line turns it into. */
const SHORTCUTS: [string, BlockKind][] = [
  ["# ", "heading"],
  ["[] ", "check"],
  ["[ ] ", "check"],
];

// ── Types ─────────────────────────────────
interface EditorProps {
  blocks: Block[];
  onChange: (blocks: Block[]) => void;
}

// ── Public API ────────────────────────────
/** A note's text. Give it a new `key` for each note. */
export function Editor({ blocks, onChange }: EditorProps) {
  const root = useRef<HTMLDivElement>(null);
  const [currentId, setCurrentId] = useState(blocks[0].id);
  /** Where the caret goes once the change is drawn. */
  const caret = useRef<{ id: string; at: number } | null>(null);
  const current = blocks.find(({ id }) => id === currentId) ?? blocks[0];

  useEffect(() => {
    if (!caret.current) return;
    const { id, at } = caret.current;
    caret.current = null;
    const line = root.current?.querySelector<HTMLTextAreaElement>(`[data-line="${id}"]`);
    line?.focus();
    line?.setSelectionRange(at, at);
  });

  const goTo = (id: string, at: number) => {
    caret.current = { id, at };
    setCurrentId(id);
  };
  const set = (id: string, change: Partial<Block>) =>
    onChange(blocks.map((block) => (block.id === id ? { ...block, ...change } : block)));
  /** Changes a line's kind, with what the new kind needs. */
  const turn = (block: Block, kind: BlockKind, words = block.text) =>
    set(block.id, { ...lineOf(block.id, kind, words) });

  const type = (block: Block, words: string, at: number) => {
    const [typed, kind] = SHORTCUTS.find(([start]) => block.kind === "text" && words.startsWith(start)) ?? [];
    if (!typed || !kind) return set(block.id, { text: words });
    turn(block, kind, words.slice(typed.length));
    goTo(block.id, Math.max(0, at - typed.length));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>, block: Block) => {
    const { selectionStart: from, selectionEnd: to, value } = event.currentTarget;
    const index = blocks.indexOf(block);
    const above = blocks[index - 1];
    const below = blocks[index + 1];

    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      // Enter on an empty check ends the list.
      if (!value && block.kind !== "text") {
        turn(block, "text");
        return goTo(block.id, 0);
      }
      let count = 1;
      while (blocks.some(({ id }) => id === `${block.id}-${count}`)) count++;
      const next = lineOf(`${block.id}-${count}`, block.kind === "check" ? "check" : "text", value.slice(to));
      onChange([...blocks.slice(0, index), { ...block, text: value.slice(0, from) }, next, ...blocks.slice(index + 1)]);
      return goTo(next.id, 0);
    }
    if (event.key === "Backspace" && from === 0 && to === 0) {
      if (block.kind !== "text") {
        event.preventDefault();
        turn(block, "text");
        return goTo(block.id, 0);
      }
      if (!above) return;
      event.preventDefault();
      onChange(
        blocks
          .filter(({ id }) => id !== block.id)
          .map((each) => (each.id === above.id ? { ...above, text: above.text + value } : each)),
      );
      return goTo(above.id, above.text.length);
    }
    if (event.key === "ArrowUp" && above && from === 0 && to === 0) {
      event.preventDefault();
      goTo(above.id, above.text.length);
    }
    if (event.key === "ArrowDown" && below && from === value.length) {
      event.preventDefault();
      goTo(below.id, 0);
    }
  };

  return (
    <div className="tpl-notes-editor">
      <Toolbar aria-label="This line is" className="tpl-notes-tools">
        {KINDS.map(({ kind, label, icon }) => (
          <ToolbarButton
            key={kind}
            label={label}
            icon={<Icon icon={icon} />}
            active={current.kind === kind}
            onClick={() => {
              if (current.kind !== kind) turn(current, kind);
              goTo(current.id, current.text.length);
            }}
          >
            {label}
          </ToolbarButton>
        ))}
      </Toolbar>
      <div ref={root} className="tpl-notes-lines">
        {blocks.map((block, index) => (
          <div key={block.id} className="tpl-notes-line" data-kind={block.kind} data-done={block.done || undefined}>
            {block.kind === "check" ? (
              <Checkbox
                checked={block.done ?? false}
                onCheckedChange={(done) => set(block.id, { done })}
                aria-label={block.text || "To do"}
              />
            ) : null}
            {block.kind === "cue" ? (
              <InlineInput
                mono
                aria-label="Cue number"
                value={block.cue ?? ""}
                onChange={(event) => set(block.id, { cue: event.target.value })}
              />
            ) : null}
            <div className="tpl-notes-grow">
              <TextArea
                rows={1}
                maxRows={Number.POSITIVE_INFINITY}
                resizable={false}
                data-line={block.id}
                aria-label={NAMES[block.kind]}
                placeholder={
                  blocks.length === 1 && block.kind === "text"
                    ? "Write here. # starts a heading, [ ] a checklist"
                    : index === blocks.indexOf(current)
                      ? NAMES[block.kind]
                      : undefined
                }
                value={block.text}
                onFocus={() => setCurrentId(block.id)}
                onChange={(event) => type(block, event.target.value, event.target.selectionStart)}
                onKeyDown={(event) => onKeyDown(event, block)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
