// iro-ui/editor (ADR-0021): the prompt editor on CodeMirror 6, apart from the main entry, so only apps that use it
// install CodeMirror (an optional peer dependency) and load it.

export {
  SyntaxEditor,
  type SyntaxEditorHandle,
  type SyntaxEditorProps,
} from "../components/syntax-editor/SyntaxEditor";
