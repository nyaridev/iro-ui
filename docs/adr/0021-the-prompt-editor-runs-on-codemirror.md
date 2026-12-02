# ADR-0021: The prompt editor runs on CodeMirror, in its own entry

**Status:** Accepted (adds an entry like ADR-0008 and ADR-0009, and an exception to ADR-0003)
**Date:** 2026-12-02

## Context

BlomboUI's prompt editor colors the image-generation prompt syntax as you type (weights, LoRAs, wildcards, choices,
BREAK, escapes) and explains an error on hover (ADR-0017, M44). It is CodeMirror 6 with marks from a tokenizer, so
long prompts stay fast. The app adds its own CodeMirror extensions: autocomplete from its server and Ctrl+↑/↓ to
change a weight.

A textarea with a colored copy behind it can't take those extensions and drifts on long prompts. Base UI has no text
editor. CodeMirror is about 150 kB, which apps that never edit a prompt shouldn't load or install.

## Decision

- `SyntaxText` (main entry) draws a prompt read-only, from `syntax-text/tokenize.ts` (ported with its tests). Its
  `iro-syntax-*` classes and the `--iro-syntax-*` tokens color both it and the editor.
- `SyntaxEditor` lives in `src/components/syntax-editor/` and is exported only from `src/editor/index.ts`, published as
  `iro-ui/editor`. Its CSS is in `components.css` like any component's.
- `@codemirror/state`, `@codemirror/view` and `@codemirror/commands` are optional peer dependencies, so an app that
  uses the editor installs them once and shares them with its own extensions (CodeMirror breaks with two copies of
  `@codemirror/state`). The build keeps them as imports.
- The editor's keyboard and focus are CodeMirror's: an exception to ADR-0003, like the trees, rates and picture tools.
- `extensions` takes CodeMirror's `Extension` type, the one place a dependency's type appears in public props: an app's
  autocomplete is built for CodeMirror. Apps never need CodeMirror for anything else iro-ui offers.
- CodeMirror's own theme loads outside the cascade layers, so the rules it sets (font, padding, caret, selection,
  placeholder) are overridden in the component's `EditorView.theme`, in tokens; everything else is in its CSS file.

## Options considered

- **A textarea with a highlighted copy behind it:** no extensions, no hover reasons, and slow on long prompts.
  Rejected.
- **The editor in the main entry, CodeMirror a dependency:** every app would install it. Rejected.
- **Keep the editor in BlomboUI:** the app's Design Lab would no longer match iro-ui's. Rejected (Nari chose to bring
  every app-bound piece in).

## Consequences

- `overview.md` gains the entry and the module's dependency on CodeMirror; `components.md` lists the exception.
- A CodeMirror major version is a major version of the editor entry.
- The autocomplete, the weight keys and the token counter stay in BlomboUI, which passes them as `extensions`.
