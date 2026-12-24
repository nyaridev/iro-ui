# ADR-0019: The prompt editor runs on CodeMirror, in its own entry

**Status:** Accepted
**Date:** 2026-12-24

## Context

The reference's prompt editor colors the image-generation prompt syntax as you type (weights, LoRAs, wildcards, choices,
BREAK, escapes) and explains an error on hover (ADR-0015). It is CodeMirror 6 with marks from a tokenizer, so long
prompts stay fast. The app adds its own CodeMirror extensions: autocomplete from its server and Ctrl+↑/↓ to change a
weight.

A textarea with a colored copy behind it can't take those extensions and drifts on long prompts. Base UI has no text
editor. CodeMirror is about 150 kB, which apps that never edit a prompt shouldn't load or install.

## Decision

- `SyntaxText` (main entry) draws a prompt read-only, from `syntax-text/tokenize.ts`, with its tests. Its
  `iro-syntax-*` classes and the `--iro-syntax-*` tokens color both it and the editor.
- `SyntaxEditor` lives in `src/components/syntax-editor/` and is exported only from `src/editor/index.ts`, published as
  `iro-ui/editor`, a fourth entry beside the main one, `iro-ui/effects` (ADR-0007) and `iro-ui/icons` (ADR-0008). Its
  CSS is in `components.css` like any component's.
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
- **Keep the editor in the reference:** the app's Design Lab would no longer match iro-ui's. Rejected (Nari chose to
  bring every app-bound piece in).

## Consequences

- `web/modules.md` lists the entry and the module's dependency on CodeMirror; `components.md` lists the exception.
- Moving the peer range to a new CodeMirror major is a `Breaking:` minor (ADR-0004): apps update CodeMirror with it.
- The autocomplete, the weight keys and the token counter stay in the reference, which passes them as `extensions`.
