# ADR-0032: iro-ui adds what gpui-base's overlays leave out

**Status:** Proposed
**Date:** 2026-12-06

## Context

The rules keep behavior in gpui-base (ADR-0024), so hand-built behavior needs an ADR. R8 draws the web's overlays:
Popover, Menu, ContextMenu, Select, Dialog and the toasts. gpui-base 0.12 has most of what they need:

- **`Popover`** opens from a trigger, closes on Escape or a press outside, and moves focus in and back.
- **`Popup` and `Positioner`** place a surface beside its trigger, flip it when it doesn't fit, and keep it in the
  window.
- **`Select` and `Combobox`** are roots with the combobox role and the keys that open, confirm and close. The caller
  draws the list and keeps its highlight and filter.
- **`Dialog`** is a modal host: it keeps Tab inside, and closes on Escape or a backdrop press.
- **`ToastManager` and `Toast`** keep the toasts in order, time them out, and give each the alert role. The caller
  advances the manager's clock.

Five things are missing:

- there's no menu or context menu;
- the Select's list is the caller's;
- the Dialog doesn't move focus in when it opens, or back when it closes;
- nothing drives the toasts' clock;
- gpui-base's `ToastStack` is a Sonner pile, where the web draws a column.

## Decision

iro-ui adds those five, each on gpui-base's parts:

- **Menu** is a `Popover` whose content is iro-ui's list.
  - The popover opens and closes it and moves focus in and back. The list has its own focus handle, given to the
    popover, and keeps the highlighted item.
  - Up and Down move the highlight, wrapping and skipping disabled items; Home and End go to the ends.
  - Enter or Space runs the item and closes the menu. A letter jumps to the next item starting with it.
  - The list is a menu: plain items are menu items, and an item with `checked` is a radio item.
- **ContextMenu** draws the same list in a controlled `Popover`, anchored to a point at the pointer. It opens on a
  right-click, or on Shift+F10 at the area's corner. Dismissing it and moving focus stay gpui-base's.
- **Select** is gpui-base's `Select` root around iro-ui's field. iro-ui keeps the typed query and the highlighted
  option, and draws the list in gpui-base's `Popup`. The list is filtered as the web's `matchesAllWords` does:
  every word typed, in any order.
- **Dialog** is gpui-base's `Dialog`. When it opens, iro-ui focuses its first control; when it closes, iro-ui gives
  focus back to what had it. Enter doesn't close it, as on the web.
- **Toasts** are one gpui-base `ToastManager` per app, kept by iro-ui.
  - `toast(cx, ..)` adds one from anywhere. A timer wakes at the next deadline, not every frame, to advance the
    clock.
  - The column is drawn by iro-ui: each toast is gpui-base's `Toast`, laid out as the web's toaster.
- **When gpui-base adds a menu, a list for its select, dialog focus or a toast column, iro-ui switches to it** and
  drops its own.

## Options considered

- **Leave the missing parts to apps:** iro-ui stays thin, but every app writes the same menu, list and focus code.
  The web library needs none of that. Rejected.
- **Draw menus with gpui-base's `Select`:** its roles and keys are a combobox's, not a menu's. Screen readers would
  announce a picker. Rejected.
- **Use `ToastStack`:** its toasts pile up and fan out on hover, which none of the three styles does. Rejected.

## Consequences

- **Easier:** the Rust overlays match the web ones from the keyboard, the mouse and a screen reader, and apps write
  no glue.
- **Harder:** iro-ui maintains a menu's keys, a list's highlight and filter, the dialog's focus and the toasts'
  clock until gpui-base has them.
- **Rules:** `.claude/rules/architecture/rust/components.md`.
