# Architecture overview

iro-ui is a React component library with swappable styles in **`web/`**. Read `docs/adr/README.md` first; the reasons
are in `docs/adr/`.

## Where things live

| Folder | Holds | Rules |
|---|---|---|
| `web/` | the React package: everything that builds, runs or tests it, its `CHANGELOG.md` | `architecture/web/` (paths there are inside `web/`) |
| `docs/` | `adr/`, `adopting-web.md` | — |
| `assets/brand/` | the README plaque and the app icon | — |

- The root holds one launcher, `start-web.bat`, which opens the Design Lab. Commands run from `web/`.

## Changing or adding a component

1. The component, its Lab page, `pnpm check`.
2. Look at it in every style, then offer `UI_PAGE=<Name> pnpm check:ui` (Playwright: only on the user's yes, `AGENTS.md` →
   Rules).

- An app's differences from a style are tuned tokens, not a new style (ADR-0002).
- A component keeps the props, states, keys and accessible names it has: apps rely on them, and changing one is a
  `Breaking:` change (ADR-0004).

## Versions

- Releases are `vX.Y.Z` in `web/package.json`, with `web/CHANGELOG.md`. The major stays 1 (ADR-0004).
- Releasing is in `AGENTS.md` → Releasing. Pushing and tagging wait for the user's yes.

## Changing the architecture

A change to modules, dependencies, the public surface or how styles work needs a new ADR in `docs/adr/` (supersede,
never rewrite), then an update to `docs/adr/README.md` and these rules.
