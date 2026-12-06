# ADR-0032: iro-ui adds what gpui-base's overlays leave out

**Status:** Accepted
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
  option, and draws the list in gpui-base's `Popup`.
  - The field's text input is the tab stop, as on the web. Tab into it, a pick or Escape selects the picked label,
    so typing replaces it; typing opens the list and filters it as the web's `matchesAllWords` does: every word typed, in any order.
  - The input keeps Up and Down for itself, so iro-ui catches them on the way down: they open the list, then move
    the highlight past disabled options. Enter picks through the root's confirm; Escape closes through its cancel.
  - A press anywhere on the field opens or closes the list; leaving the field closes it.
- **Dialog** is gpui-base's `Dialog`, opened by the app (`open` and `on_open_change`): gpui-base's `DialogTrigger`
  answers only the pointer, so there's no trigger prop.
  - When it opens, iro-ui focuses the window and sends it a Tab, which gpui-base's `Root` moves to the first control
    inside its trap (Root's Tab action isn't public, so the key goes through its binding). When it closes, iro-ui
    gives focus back to what had it.
  - Enter doesn't close it, as on the web: it belongs to the controls inside.
- **Toasts** are one gpui-base `ToastManager` per app, kept by iro-ui on gpui's clock.
  - `toast(Toast, cx)` adds one from anywhere; `dismiss_toast` closes one. A `Toaster` in each window draws them.
  - While toasts show, the clock is checked every quarter second, so a toast closes up to that late. The manager
    doesn't say when its next deadline is.
  - The column is drawn by iro-ui: each toast is gpui-base's `Toast`, laid out as the web's toaster. The pointer on
    the column holds the timeouts.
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
  clock until gpui-base has them. The Dialog's focus leans on Root's Tab binding, so a change there breaks it; the
  overlays test catches that.
- **Rules:** `.claude/rules/architecture/rust/components.md`.
