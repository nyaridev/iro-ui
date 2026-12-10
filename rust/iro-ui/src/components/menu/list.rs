//! A menu's list (`MenuEntries.tsx` and the menu rows in `popup.css`), shared by Menu and ContextMenu. iro-ui keeps
//! its highlight and keys (ADR-0032): Up and Down move it, wrapping past disabled items; Home and End go to the ends;
//! Enter or Space runs the item and closes the menu; a letter jumps to the next item starting with it.

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::TestSupportExt;
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, Entity, FocusHandle, FontWeight, IntoElement, KeyDownEvent, Pixels,
    Role, SharedString, Toggled, Window, div, px, rems,
};

use super::{MenuEntry, MenuItem};
use crate::components::Icon;
use crate::components::kbd::Kbd;
use crate::components::shared::surface;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::{Measure, Tokens};

// ── Constants ─────────────────────────────
// Literals in popup.css rather than tokens.
/// The narrowest list: `min-width: max(var(--anchor-width), 10rem)`.
const MIN_WIDTH: f32 = 10.;
/// The tallest list before it scrolls: `max-height: min(22rem, …)`.
const MAX_HEIGHT: f32 = 22.;
/// A heading's weight: `font-weight: 600`.
const HEADING_WEIGHT: f32 = 600.;

// ── Types ─────────────────────────────────
/// What an item runs, and what closes the menu.
pub(crate) type Run = Rc<dyn Fn(&mut Window, &mut App)>;

/// What the keys need of each item: its first letter and whether it can run.
#[derive(Clone)]
struct Pick {
    label: SharedString,
    disabled: bool,
    on_select: Run,
}

/// A menu's list: its entries, what sits above them, and its width.
pub(crate) struct List {
    pub(crate) id: ElementId,
    pub(crate) entries: Vec<MenuEntry>,
    pub(crate) header: Option<AnyElement>,
    pub(crate) width: Option<Pixels>,
    /// Opened at the pointer: the style's context-menu width.
    pub(crate) context: bool,
    /// A closing copy: no keys, clicks, focus or roles.
    pub(crate) inert: bool,
}

// ── Private helpers ───────────────────────
/// The next item that can run from `from` in `step` (+1 or -1), wrapping; from nothing, the first or the last.
fn next(picks: &[Pick], from: Option<usize>, step: isize) -> Option<usize> {
    let count = picks.len() as isize;
    let start = from.map_or(if step > 0 { -1 } else { count }, |at| at as isize);
    (1..=count)
        .map(|offset| (start + step * offset).rem_euclid(count) as usize)
        .find(|&at| !picks[at].disabled)
}

/// The next item after `from` whose label starts with `letter`, wrapping.
fn starting_with(picks: &[Pick], from: Option<usize>, letter: &str) -> Option<usize> {
    let count = picks.len();
    let start = from.map_or(0, |at| at + 1);
    (0..count)
        .map(|offset| (start + offset) % count)
        .find(|&at| !picks[at].disabled && picks[at].label.to_lowercase().starts_with(letter))
}

/// Moves the highlight on a key; true when the key was the menu's.
fn on_key(
    event: &KeyDownEvent,
    picks: &[Pick],
    highlight: &Entity<Option<usize>>,
    dismiss: &Run,
    window: &mut Window,
    cx: &mut App,
) -> bool {
    let current = *highlight.read(cx);
    let key = event.keystroke.key.as_str();
    let modifiers = &event.keystroke.modifiers;
    let moved = match key {
        "down" => next(picks, current, 1),
        "up" => next(picks, current, -1),
        "home" => next(picks, None, 1),
        "end" => next(picks, None, -1),
        "enter" | "space" => {
            if let Some(pick) = current.and_then(|at| picks.get(at)) {
                (pick.on_select)(window, cx);
                dismiss(window, cx);
            }
            return true;
        }
        _ if key.chars().count() == 1
            && !(modifiers.control || modifiers.alt || modifiers.platform) =>
        {
            starting_with(picks, current, &key.to_lowercase())
        }
        _ => return false,
    };
    if moved.is_some() && moved != current {
        highlight.update(cx, |highlight, cx| {
            *highlight = moved;
            cx.notify();
        });
    }
    true
}

/// `.iro-popup-label`: a small heading over the items after it (no letter spacing: GPUI has none).
fn heading(text: SharedString, t: &Tokens) -> AnyElement {
    div()
        .py(t.space_1)
        .px(t.space_2)
        .text_color(t.fg_3)
        .text_size(t.group_label_size)
        .font_weight(FontWeight(HEADING_WEIGHT))
        .child(text.to_uppercase())
        .into_any_element()
}

/// `.iro-popup-separator`, inset as the style's menus inset it.
fn separator(t: &Tokens) -> AnyElement {
    div()
        .h(px(1.))
        .my(t.space_1)
        .mx(t.menu_rule_inset)
        .bg(t.line)
        .into_any_element()
}

/// One item's row: its icon column, label, hint, shortcut and check. `live` holds the highlight and what closes the
/// menu; without it the row takes no input and has no role.
fn row(
    id: ElementId,
    item: MenuItem,
    at: usize,
    with_icons: bool,
    lit: bool,
    live: Option<(&Entity<Option<usize>>, &Run)>,
    t: &Tokens,
) -> AnyElement {
    let MenuItem {
        label,
        on_select,
        icon,
        shortcut,
        hint,
        danger,
        disabled,
        checked,
    } = item;
    let ink = match (disabled, danger, lit) {
        (true, ..) => t.fg_4,
        (_, true, _) => t.danger,
        (_, _, true) => t.fg,
        _ => t.option_ink,
    };
    let fill = match (lit, danger) {
        (true, true) => Some(t.danger_soft),
        (true, false) => Some(t.option_active),
        _ => None,
    };
    let lead = if danger { ink } else { t.menu_icon_ink };
    let icon_size = t.menu_icon.at(t.text_sm);
    let row = div()
        .id(id)
        .flex()
        .items_center()
        .gap(t.menu_item_gap)
        .min_h(t.option_height)
        .px(t.menu_item_pad)
        .text_color(ink)
        .rounded(t.radius_sm)
        .when_some(fill, |row, fill| row.bg(fill))
        .when(disabled, |row| row.opacity(t.disabled_opacity))
        .when(with_icons, |row| {
            row.child(
                div()
                    .flex()
                    .flex_none()
                    .items_center()
                    .justify_center()
                    .w(icon_size)
                    .children(icon.map(|name| Icon::new(name).size(icon_size).color(lead))),
            )
        })
        .child(div().flex_1().min_w_0().truncate().child(label.clone()))
        .children(hint)
        .when_some(shortcut, |row, keys| {
            row.child(
                div()
                    .flex()
                    .flex_none()
                    .ml_auto()
                    .pl(t.space_3)
                    .text_color(t.fg_4)
                    .text_size(t.option_hint_size)
                    .when(t.shortcut_text.as_ref() != "none", |end| {
                        end.child(keys.clone())
                    })
                    .when(t.shortcut_key.as_ref() != "none", |end| {
                        end.child(Kbd::new(keys))
                    }),
            )
        })
        .when(checked == Some(true), |row| {
            let size = t.control_icon_sm.at(t.text_sm);
            row.child(Icon::new(IconName::Check).size(size).color(t.accent_ink))
        });
    let Some((highlight, dismiss)) = live else {
        return row.into_any_element();
    };

    let (hover, run) = (highlight.clone(), dismiss.clone());
    row.test_support()
        .role(if checked.is_some() {
            Role::MenuItemRadio
        } else {
            Role::MenuItem
        })
        .aria_label(label)
        .when_some(checked, |row, checked| {
            row.aria_toggled(if checked {
                Toggled::True
            } else {
                Toggled::False
            })
        })
        .when(lit, |row| row.aria_active_descendant())
        .when(!disabled && t.option_cursor.as_ref() == "pointer", |row| {
            row.cursor_pointer()
        })
        .when(!disabled, |row| {
            row.on_mouse_move(move |_, _, cx| {
                if *hover.read(cx) != Some(at) {
                    hover.update(cx, |highlight, cx| {
                        *highlight = Some(at);
                        cx.notify();
                    });
                }
            })
            .on_click(move |_, window, cx| {
                on_select(window, cx);
                run(window, cx);
            })
        })
        .into_any_element()
}

// ── Public API ────────────────────────────
/// The id of a list's `at`th item (headings and separators aside).
pub(crate) fn item_id(list: &ElementId, at: usize) -> ElementId {
    ElementId::NamedChild(list.clone().into(), format!("item-{at}").into())
}

/// The list drawn on the popup surface, taking keys while `focus` has focus (unless it's `inert`).
pub(crate) fn render_list(
    list: List,
    focus: &FocusHandle,
    dismiss: Run,
    window: &mut Window,
    cx: &mut App,
) -> AnyElement {
    let t = cx.tokens().clone();
    let List {
        id,
        entries,
        header,
        width,
        context,
        inert,
    } = list;
    let highlight = window.use_keyed_state(
        ElementId::NamedChild(id.clone().into(), "highlight".into()),
        cx,
        |_, _| None::<usize>,
    );
    let lit = *highlight.read(cx);
    let with_icons = entries
        .iter()
        .any(|entry| matches!(entry, MenuEntry::Item(item) if item.icon.is_some()));
    let picks: Rc<[Pick]> = entries
        .iter()
        .filter_map(|entry| match entry {
            MenuEntry::Item(item) => Some(Pick {
                label: item.label.clone(),
                disabled: item.disabled,
                on_select: item.on_select.clone(),
            }),
            _ => None,
        })
        .collect();
    let style_width = if context {
        &t.context_menu_width
    } else {
        &t.menu_width
    };
    let width = width.or(match style_width {
        Measure::Length(length) => Some(length.at(t.text_sm)),
        _ => None,
    });

    let mut at = 0;
    let rows: Vec<AnyElement> = entries
        .into_iter()
        .map(|entry| match entry {
            MenuEntry::Heading(text) => heading(text, &t),
            MenuEntry::Separator => separator(&t),
            MenuEntry::Item(item) => {
                let drawn = row(
                    item_id(&id, at),
                    item,
                    at,
                    with_icons,
                    lit == Some(at),
                    (!inert).then_some((&highlight, &dismiss)),
                    &t,
                );
                at += 1;
                drawn
            }
        })
        .collect();

    let panel = surface(cx)
        .id(id)
        .flex()
        .flex_col()
        .min_w(rems(MIN_WIDTH))
        .when_some(width, |list, width| list.w(width))
        .max_h(rems(MAX_HEIGHT))
        .overflow_y_scroll()
        .p(t.space_1)
        .children(header)
        .children(rows);
    if inert {
        return panel.into_any_element();
    }

    let keys = highlight.clone();
    panel
        .test_support()
        .role(Role::Menu)
        .track_focus(focus)
        .on_key_down(move |event, window, cx| {
            if on_key(event, &picks, &keys, &dismiss, window, cx) {
                cx.stop_propagation();
            }
        })
        .into_any_element()
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    fn picks(items: &[(&'static str, bool)]) -> Vec<Pick> {
        items
            .iter()
            .map(|&(label, disabled)| Pick {
                label: label.into(),
                disabled,
                on_select: Rc::new(|_, _| {}),
            })
            .collect()
    }

    /// The arrows wrap and skip disabled items; a letter finds the next item starting with it.
    #[test]
    fn moves_past_disabled_items_and_finds_letters() {
        let list = picks(&[("Duplicate", false), ("Export", true), ("Delete", false)]);
        assert_eq!(next(&list, None, 1), Some(0));
        assert_eq!(next(&list, None, -1), Some(2));
        assert_eq!(next(&list, Some(0), 1), Some(2));
        assert_eq!(next(&list, Some(2), 1), Some(0));
        assert_eq!(next(&list, Some(0), -1), Some(2));
        assert_eq!(starting_with(&list, None, "d"), Some(0));
        assert_eq!(starting_with(&list, Some(0), "d"), Some(2));
        assert_eq!(starting_with(&list, Some(0), "e"), None);
    }
}
