// SyntaxEditor: a prompt editor on CodeMirror 6 that colors the prompt syntax as you type (SyntaxText's classes, from
// the same tokenizer) and gives an error's reason on hover. Marks instead of an overlay, so long prompts stay fast.
// Ctrl+Enter submits; the app adds its own CodeMirror extensions (autocomplete, keys) through `extensions` (ADR-0021).

// ── Dependencies ──────────────────────────
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { EditorState, type Extension, Transaction } from "@codemirror/state";
import {
  placeholder as cmPlaceholder,
  Decoration,
  type DecorationSet,
  EditorView,
  keymap,
  ViewPlugin,
  type ViewUpdate,
} from "@codemirror/view";
import { type ComponentProps, type CSSProperties, type RefObject, useEffect, useRef } from "react";
import { ResizeGrip } from "../resize-grip/ResizeGrip";
import { cx } from "../shared/cx";
import { syntaxClasses } from "../syntax-text/classes";
import { tokenizePrompt } from "../syntax-text/tokenize";
import { joinAtCursor } from "./join";

// ── Types ─────────────────────────────────
/** What the app can do with an editor (a snippet inserts at the cursor). */
export interface SyntaxEditorHandle {
  /** Inserts at the cursor, with ", " between it and the text around it. */
  insert: (text: string) => void;
  focus: () => void;
}

export interface SyntaxEditorProps extends Omit<ComponentProps<"div">, "children" | "onChange" | "onSubmit"> {
  value: string;
  onChange: (value: string) => void;
  /** The editor's accessible name. */
  label: string;
  placeholder?: string;
  /** The height it starts at, in rows of text (default 3); the grip resizes it. */
  minRows?: number;
  /** Ctrl+Enter (⌘ Enter on a Mac). */
  onSubmit?: () => void;
  editorRef?: RefObject<SyntaxEditorHandle | null>;
  /** The app's CodeMirror extensions (autocomplete, more keys), read once when the editor is made. */
  extensions?: Extension[];
}

// ── Constants ─────────────────────────────
/** A row's height at the theme's line height, plus the text's padding, for `minRows`. */
const ROW = 22;
const PAD = 20;

/** CodeMirror's own theme loads outside the cascade layers, so what it sets is overridden here, in tokens. */
const theme = EditorView.theme({
  "&": {
    color: "var(--iro-fg)",
    backgroundColor: "transparent",
    height: "100%",
    fontSize: "var(--iro-syntax-editor-size)",
  },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "var(--iro-font-ui)", lineHeight: "1.65", overflow: "auto" },
  ".cm-content": { padding: "calc(var(--iro-space-1) * 2.5) 0", caretColor: "var(--iro-accent-ink)" },
  ".cm-line": { padding: "0 calc(var(--iro-space-1) * 3)" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--iro-accent-ink)", borderLeftWidth: "2px" },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground": {
    backgroundColor: "var(--iro-selection)",
  },
  ".cm-placeholder": { color: "var(--iro-fg-4)" },
});

// ── Private helpers ───────────────────────
/** The prompt's tokens as marks, with an error's reason as its title. */
function decorate(state: EditorState): DecorationSet {
  const marks = tokenizePrompt(state.doc.toString())
    .filter((token) => token.to > token.from)
    .map((token) =>
      Decoration.mark({
        class: syntaxClasses(token),
        attributes: token.message ? { title: token.message } : undefined,
      }).range(token.from, token.to),
    );
  return Decoration.set(marks, true);
}

const highlight = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;
    constructor(view: EditorView) {
      this.decorations = decorate(view.state);
    }
    update(update: ViewUpdate) {
      if (update.docChanged) this.decorations = decorate(update.state);
    }
  },
  { decorations: (plugin) => plugin.decorations },
);

// ── Public API ────────────────────────────
/** A prompt editor with the syntax's colors, error reasons on hover, and a resize grip. */
export function SyntaxEditor({
  value,
  onChange,
  label,
  placeholder,
  minRows = 3,
  onSubmit,
  editorRef,
  extensions,
  className,
  style,
  ...rest
}: SyntaxEditorProps) {
  const box = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const onSubmitRef = useRef(onSubmit);
  /** True while the editor is set from `value`, so that isn't reported as an edit. */
  const syncing = useRef(false);
  onChangeRef.current = onChange;
  onSubmitRef.current = onSubmit;

  // biome-ignore lint/correctness/useExhaustiveDependencies: the editor is made once; `value` syncs below.
  useEffect(() => {
    if (!host.current) return;
    const editor = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          history(),
          keymap.of([
            {
              key: "Mod-Enter",
              run: () => {
                onSubmitRef.current?.();
                return true;
              },
            },
            ...defaultKeymap,
            ...historyKeymap,
          ]),
          EditorView.lineWrapping,
          EditorView.contentAttributes.of({ "aria-label": label, "aria-multiline": "true", spellcheck: "false" }),
          cmPlaceholder(placeholder ?? ""),
          highlight,
          theme,
          ...(extensions ?? []),
          EditorView.updateListener.of((update) => {
            if (update.docChanged && !syncing.current) onChangeRef.current(update.state.doc.toString());
          }),
        ],
      }),
    });
    view.current = editor;
    if (editorRef)
      editorRef.current = {
        insert: (text) => {
          const { from, to } = editor.state.selection.main;
          const doc = editor.state.doc.toString();
          const insert = joinAtCursor(doc.slice(0, from), text, doc.slice(to));
          editor.dispatch({ changes: { from, to, insert }, selection: { anchor: from + insert.length } });
          editor.focus();
        },
        focus: () => editor.focus(),
      };
    return () => {
      editor.destroy();
      view.current = null;
      if (editorRef) editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const editor = view.current;
    if (!editor) return;
    const current = editor.state.doc.toString();
    if (current === value) return;
    syncing.current = true;
    try {
      // Not the user's edit: kept out of undo, so Ctrl+Z can't bring back text the app replaced.
      editor.dispatch({
        changes: { from: 0, to: current.length, insert: value },
        annotations: Transaction.addToHistory.of(false),
      });
    } finally {
      syncing.current = false;
    }
  }, [value]);

  return (
    <div
      ref={box}
      className={cx("iro-syntax-editor", className)}
      style={{ minHeight: `${minRows * ROW + PAD}px`, ...style } as CSSProperties}
      {...rest}
    >
      <div ref={host} className="iro-syntax-editor-host" />
      <ResizeGrip
        target={box}
        label={`Resize ${label.toLowerCase()}`}
        // The text's height plus the box's top and bottom border.
        fitSize={() => ({ height: (view.current?.contentHeight ?? 0) + 2 })}
      />
    </div>
  );
}
