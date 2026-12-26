# Skills

Each skill sits directly in this folder. Not every agent lists them by itself: pick one from the table, then read
`<name>/SKILL.md` and follow it. `prototype` and `review-animations` run only when the user asks for them.

**This repo's rules win over every skill:** the tokens, motion modes and dependencies in
`.agents/rules/architecture/`. A plan that a skill would write to its own folder goes where `docs/adr/README.md` keeps
them, and what a skill would delete moves to `_dump/`.

## Which one

| For | Skill |
|---|---|
| Choosing, drawing or fixing an icon | `icon-design` |
| Building motion | `animate`; `choreograph` for several parts; `gestures` for drag and swipe |
| Judging motion | `review-animations` for a diff; `improve-animations` for the whole library, missing and excess motion included |
| Fixing motion | `animation-performance` for dropped frames; `interrupt-ui` for jumps and ignored clicks |
| Naming an effect someone describes | `animation-vocabulary` |
| Testing a component | `break-ui` with worst-case data; `mobile-native` on phones |
| A component's polish | `emil-design-eng`, `apple-design` |
| Exploring before building | `ui-research`, `prototype` |
| A Lab template that looks generic | `unslop` |

## Sources

| Skills | From | Version | License |
|---|---|---|---|
| `icon-design` | https://github.com/Jaksenc/icon-design | see `web/icons.md` → Updating the skill | MIT |
| `animate`, `animation-performance`, `animation-vocabulary`, `apple-design`, `break-ui`, `choreograph`, `emil-design-eng`, `gestures`, `improve-animations`, `interrupt-ui`, `mobile-native`, `prototype`, `review-animations`, `ui-research` | https://github.com/emilkowalski/skills | 1.0.0, `82d613b` | MIT |
| `unslop` | https://github.com/heydamir/unslop, by Damir Sokolovsky | `7b01aa9` | CC BY 4.0 |

The copies are never edited by hand: what's specific to iro-ui goes in this file or the rules. To update one, read the
new version, scripts included, replace its folder with the one from the repo's `skills/`, add the repo's `LICENSE` and
change its row. Left out:

- **From Emil's repo,** the skills that don't fit a component library with its own parts and rules: `animate-expo`,
  `ask-emil`, `ask-sonner`, `find-animation-opportunities`, `fix-layout-shift`, `learn-taste`, `pick-ui-library`,
  `remove-animations` and `write-swift`. The kept skills still mention some of them.
- **From `unslop`,** its Codex file (`agents/`).
