import { type Extension } from "@codemirror/state";
import { type ComponentProps, type RefObject } from "react";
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
/** A prompt editor with the syntax's colors, error reasons on hover, and a resize grip. */
export declare function SyntaxEditor({ value, onChange, label, placeholder, minRows, onSubmit, editorRef, extensions, className, style, ...rest }: SyntaxEditorProps): import("react").JSX.Element;
