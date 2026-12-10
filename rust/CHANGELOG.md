# Changelog

The Rust library's changes. The web library has its own `web/CHANGELOG.md`.

## Unreleased

## 2.2.0 (2026-12-10)

- Popover, Menu, ContextMenu and Select open as the web's popups do: they fade in over `dur-fast` with `ease` and
  slide 4 px out from their trigger over `dur` with `ease-pop`. GPUI can't scale a box, so the slide stands for the
  web's `scale(0.96)`. As one closes, a copy that takes no clicks fades out where it was over `dur-fast`, sliding
  back toward the trigger. At reduced motion they only fade; at `Motion::Off` nothing moves.

## 2.1.0 (2026-12-10)

- `Toaster::offset`: how much further in the toasts sit from the window's bottom and their corner's side, for a
  window that draws its body inside a see-through margin (the web `offset`).

## 2.0.0 (2026-12-06)

- The first release is `2.0.0`: the Rust library shares the web library's version and its `vX.Y.Z` tags
  (ADR-0033). Apps install it with `iro-ui = { git = "https://github.com/nyaridev/iro-ui", tag = "v2.0.0" }`.
- The `iro-ui` crate: `init` and `iro_ui::gpui` (gpui-kit 0.12, `gpui-pre`), so apps take GPUI from iro-ui (ADR-0024).
- The `iro-lab` app, with a `capture` feature that draws every page to a PNG without showing a window.
- `Tokens`: every design token of a look, typed (`Hsla`, `Pixels`, `Vec<BoxShadow>`, `Duration`, `EmLength`,
  `Measure`, `Paint`, `Easing`…), read from the web library's CSS by `pnpm export:design` (ADR-0025);
  `Tokens::each` lists them with their contract entries.
- Looks: `Look`, `Motion`, `Contrast`, `set_look`, the `Iro` global and `cx.tokens()` (through `IroExt`);
  `styles()` lists each style's themes and accents. `init` starts in kami.
- Fonts: Geist, Geist Mono, JetBrains Mono, Nunito Sans and Cinzel are built in and registered by `init`;
  `cx.iro().fonts()` gives the look's families (`Fonts`: `ui`, `mono`, `display`) (ADR-0027).
- Icons: `Icon` and `IconName` (the web set's 193 icons), drawn in the style's drawing; `ICON_CATEGORIES`;
  `iro_ui::Assets`, the asset source that serves them (`application().with_assets(iro_ui::Assets::default())`, or
  `Assets::with(app_assets)`).
- `Button` (`iro_ui::button::{Variant, Size, Tone}`), `IconButton` (`iro_ui::icon_button::{Variant, Size}`),
  `Badge` (`iro_ui::badge::Tone`) and `Chip` (`iro_ui::chip::Size`), drawn from the tokens over gpui-base's
  Button, with the style's keyboard focus ring.
- `Spinner`, `Kbd`, `Divider` (`iro_ui::divider::Orientation`), `SectionTitle`, `Panel` (`iro_ui::panel::Tone`),
  `Notice` (`iro_ui::notice::Tone`), `EmptyState` (`iro_ui::empty_state::Tone`) and `Tooltip`
  (`iro_ui::tooltip::Side`); `init` gives every gpui-base `Root` a tooltip layer.
- `Button::loading` and `IconButton::loading`; IconButton shows its label as a tooltip (`tooltip(false)` turns it
  off) with an optional `shortcut`.
- `Checkbox`, `Switch` (`iro_ui::switch::{Size, Tone}`), `RadioGroup` with `RadioOption`
  (`iro_ui::radio_group::Orientation`), `Segmented` with `SegmentedOption` (`iro_ui::segmented::Size`) and `Slider`
  (`iro_ui::slider::{Size, Tone}`, over the app's `SliderState`; `SliderState`, `SliderEvent` and `SliderValue` are
  re-exported from `iro_ui::slider`), with `reset_value` on a double-click (ADR-0030). Its value can be clicked and
  typed, and `field` shows a number box (ADR-0031).
- `Field` (`iro_ui::field::Layout`: on top or as a settings row, a hint, an error, an action, `label_width`),
  `TextField` (`iro_ui::text_field::Size`, start and end content or icons, `invalid`, `valid`, `mono`, a clear
  button), `TextArea` (growing up to `max_rows`, `mono`, `invalid`) and `NumberField` (`iro_ui::number_field::Size`,
  a unit, the style's steppers), over the app's `InputState` or `TextareaState`, re-exported with `InputEvent` from
  `iro_ui::text_field`, `iro_ui::text_area` and `iro_ui::number_field`.
- `Popover` (`iro_ui::popover::{Side, Align}`, a title, open by itself or by the app), `Menu` with `MenuItem`
  (icons, shortcuts, hints, headings, separators, danger, disabled and checked items, a header, `width`) and
  `ContextMenu` (the same items at the pointer, or Shift+F10), over gpui-base's Popover; the menus' keys are
  iro-ui's (ADR-0032).
- `Select` with `SelectOption` (`iro_ui::select::Size`): a searchable dropdown over gpui-base's Select root; typing
  filters by every word, options can have groups, icons and hints (ADR-0032).
- `Dialog` (`iro_ui::dialog::Size`): a modal window the app opens, with a title and ×, a description, a body that
  scrolls, footer actions, `width` and `bare`, over gpui-base's Dialog; it moves focus in and back (ADR-0032).
- Toasts: `toast(Toast, cx)` and `dismiss_toast`, drawn by a `Toaster` in each window (`iro_ui::toast::Tone`, an
  action, a description, `timeout`); they close after 3.8 s (errors 7 s), wait while the pointer is on them, and
  show four at a time, kept by gpui-base's ToastManager (ADR-0032).
- The Lab: a sidebar of pages and style, theme and accent pickers; pages for Tokens, Icons, Button, IconButton,
  Badge, Chip, Spinner, Kbd, Divider, SectionTitle, Panel, Notice, EmptyState, Tooltip, Checkbox, Switch,
  RadioGroup, Segmented, Slider, Field, NumberField, TextArea, TextField, Popover, Menu, ContextMenu, Select,
  Dialog and Toaster, captured in each style.
