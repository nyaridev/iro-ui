# ADR-0018: A rate field keeps its own input, a second exception to Base UI for behavior

**Status:** Accepted (adds an exception to ADR-0003, like ADR-0013)
**Date:** 2026-12-01

## Context

ADR-0003 says behavior comes from Base UI, and ADR-0013 made trees the one exception. BlomboUI's number field has a
rate mode (`exp`, ADR-0017): a learning rate like 0.0001 is written out in full with "1e-4" beside it, people type
e-notation ("1.5e-5"), and the steppers move the leading digit (2e-4 → 3e-4) instead of adding a step.

Base UI's number input can't do it: it strips the letter "e" while typing, so e-notation never reaches its parser, and
its steppers add `step`. Its keyboard and wheel handlers can be stepped around, but the typed text can't.

## Decision

`NumberField` with `exp` renders `ExpField`: a plain input with `role="spinbutton"` and its `aria-value*`, linked to
a `Field` through `Field.Control`, keeping its own text. It handles Enter and blur (commit), Escape (put the value
back), the arrow keys and the wheel (the leading digit, Shift ×10), and selects the number when Tab reaches it. Its
parsing and stepping live in `number-field/exp.ts`, with tests. Without `exp`, `NumberField` stays on Base UI.

## Options considered

- **Base UI with its handlers stepped around:** keys and the wheel work, but typed e-notation is lost. Rejected.
- **A separate `RateField` component:** the same input under another name; BlomboUI and its users know it as a
  NumberField mode. Rejected.
- **An input of its own for `exp` only** (chosen): the smallest hand-built part, behind the same props and look.

## Consequences

- `exp` follows its own keyboard rules; a change to NumberField's keys updates `ExpField.tsx` too.
- `components.md` lists it next to the tree as an exception.
