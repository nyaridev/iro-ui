//! A Select's options (`options.ts`) and its list (`popup.css`'s option rows): the filter by every typed word, the
//! groups under their headings, and each row with its check, icon, label and hint.

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::TestSupportExt;
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, Entity, FontWeight, IntoElement, Role, SharedString, Window, div,
};

use crate::components::Icon;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in popup.css rather than tokens.
/// The check and icon columns: `width: 1.1em`.
const SLOT_EM: f32 = 1.1;
/// A heading's weight: `font-weight: 600`.
const HEADING_WEIGHT: f32 = 600.;
/// How far a later group's rule sits under the one before: `margin-top: calc(var(--iro-group-gap) * 1.5)`.
const GROUP_MARGIN: f32 = 1.5;

// ── Types ─────────────────────────────────
/// One choice in a Select: `SelectOption::new("png", "PNG").group("Lossless")`.
#[derive(Clone)]
pub struct SelectOption {
    pub(crate) value: SharedString,
    pub(crate) label: SharedString,
    pub(crate) icon: Option<IconName>,
    pub(crate) hint: Option<SharedString>,
    pub(crate) group: Option<SharedString>,
    pub(crate) disabled: bool,
}

/// Picks an option by its value.
pub(crate) type Pick = Rc<dyn Fn(&SelectOption, &mut Window, &mut App)>;

/// What the rows need beyond the options.
pub(crate) struct Rows<'a> {
    pub(crate) id: &'a ElementId,
    pub(crate) options: &'a [SelectOption],
    /// The options left after the filter, as indexes into `options`, in order.
    pub(crate) shown: &'a [usize],
    pub(crate) picked: Option<&'a SharedString>,
    /// The highlighted row, an index into `shown`.
    pub(crate) lit: Option<usize>,
    pub(crate) highlight: &'a Entity<Option<usize>>,
    pub(crate) pick: Pick,
    pub(crate) empty: SharedString,
    /// A closing copy: no clicks or roles.
    pub(crate) inert: bool,
}

// ── Private helpers ───────────────────────
/// One option's row; with `rows.inert`, without clicks or roles.
fn row(rows: &Rows, at: usize, indent: bool, t: &Tokens) -> AnyElement {
    let option = rows.options[rows.shown[at]].clone();
    let lit = rows.lit == Some(at);
    let selected = rows.picked == Some(&option.value);
    let ink = match (option.disabled, lit || selected) {
        (true, _) => t.fg_4,
        (_, true) => t.fg,
        _ => t.option_ink,
    };
    let accent = if lit || selected {
        t.accent_ink
    } else {
        t.fg_3
    };
    let size = t.text_sm * SLOT_EM;
    let (hover, pick, chosen) = (rows.highlight.clone(), rows.pick.clone(), option.clone());
    let check = || {
        div()
            .flex()
            .flex_none()
            .items_center()
            .justify_center()
            .w(size)
            .when(selected, |slot| {
                slot.child(Icon::new(IconName::Check).size(size).color(t.accent_ink))
            })
    };
    let check_first = t.option_check_order == 0.;
    let row = div()
        .id(ElementId::NamedChild(
            rows.id.clone().into(),
            format!("option-{}", option.value).into(),
        ))
        .flex()
        .items_center()
        .gap(t.space_2)
        .min_h(t.option_height)
        .pl(if indent {
            t.space_2 + t.group_indent
        } else {
            t.space_2
        })
        .pr(t.space_2)
        .text_color(ink)
        .rounded(t.radius_sm)
        .when(lit, |row| row.bg(t.option_active))
        .when(option.disabled, |row| row.opacity(t.disabled_opacity))
        .when(check_first, |row| row.child(check()))
        .children(
            option
                .icon
                .map(|name| Icon::new(name).size(size).color(accent)),
        )
        .child(
            div()
                .flex_1()
                .min_w_0()
                .truncate()
                .child(option.label.clone()),
        )
        .children(option.hint.map(|hint| {
            div()
                .flex_none()
                .ml_auto()
                .pl(t.space_3)
                .text_color(t.fg_4)
                .text_size(t.option_hint_size)
                .child(hint)
        }))
        .when(!check_first, |row| row.child(check()));
    if rows.inert {
        return row.into_any_element();
    }

    row.test_support()
        .role(Role::ListBoxOption)
        .aria_label(option.label)
        .aria_selected(selected)
        .when(lit, |row| row.aria_active_descendant())
        .when(
            !option.disabled && t.option_cursor.as_ref() == "pointer",
            |row| row.cursor_pointer(),
        )
        .when(!option.disabled, |row| {
            row.on_mouse_move(move |_, _, cx| {
                if *hover.read(cx) != Some(at) {
                    hover.update(cx, |highlight, cx| {
                        (*highlight, _) = (Some(at), cx.notify())
                    });
                }
            })
            .on_mouse_down(gpui_kit::MouseButton::Left, move |_, window, cx| {
                cx.stop_propagation();
                pick(&chosen, window, cx);
            })
        })
        .into_any_element()
}

/// `.iro-popup-label` in a group: its heading in the group color.
fn heading(text: SharedString, t: &Tokens) -> AnyElement {
    div()
        .py(t.space_1)
        .px(t.space_2)
        .text_color(t.group_ink)
        .text_size(t.group_label_size)
        .font_weight(FontWeight(HEADING_WEIGHT))
        .child(text.to_uppercase())
        .into_any_element()
}

// ── Public API ────────────────────────────
impl SelectOption {
    /// A choice whose value is `value`, shown as `label` (typing matches the label).
    pub fn new(value: impl Into<SharedString>, label: impl Into<SharedString>) -> Self {
        Self {
            value: value.into(),
            label: label.into(),
            icon: None,
            hint: None,
            group: None,
            disabled: false,
        }
    }

    /// Drawn before the label, in the list and in the field once picked.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// A short note at the row's end: a size, a count. Typing doesn't match it.
    pub fn hint(mut self, hint: impl Into<SharedString>) -> Self {
        self.hint = Some(hint.into());
        self
    }

    /// A heading to list it under; options with the same group are shown together, in order of first appearance.
    pub fn group(mut self, group: impl Into<SharedString>) -> Self {
        self.group = Some(group.into());
        self
    }

    /// Can't be picked.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

/// Whether `label` holds every word of `query`, in any order and case: "wan 2.2" matches "Wan Video 2.2 T2V".
pub(crate) fn matches_all_words(label: &str, query: &str) -> bool {
    let text = label.to_lowercase();
    query
        .to_lowercase()
        .split_whitespace()
        .all(|word| text.contains(word))
}

/// The options that match `query`, as indexes, grouped: each group's options together, in order of first appearance.
pub(crate) fn shown(options: &[SelectOption], query: &str) -> Vec<usize> {
    let mut groups: Vec<Option<&SharedString>> = Vec::new();
    for option in options {
        if !groups.contains(&option.group.as_ref()) {
            groups.push(option.group.as_ref());
        }
    }
    groups
        .into_iter()
        .flat_map(|group| {
            options.iter().enumerate().filter(move |(_, option)| {
                option.group.as_ref() == group && matches_all_words(&option.label, query)
            })
        })
        .map(|(at, _)| at)
        .collect()
}

/// The list's rows: groups under their headings (a later group under a rule where the style draws one), or the
/// empty text.
pub(crate) fn rows(rows: Rows, cx: &App) -> Vec<AnyElement> {
    let t = cx.tokens();
    if rows.shown.is_empty() {
        return vec![
            div()
                .p(t.space_2)
                .text_color(t.fg_3)
                .child(rows.empty.clone())
                .into_any_element(),
        ];
    }
    let grouped = rows.options.iter().any(|option| option.group.is_some());
    let mut drawn = Vec::new();
    let mut group: Option<Option<&SharedString>> = None;
    let mut headed = false;
    for at in 0..rows.shown.len() {
        let this = rows.options[rows.shown[at]].group.as_ref();
        if grouped && group != Some(this) {
            if let Some(name) = this {
                let head = heading(name.clone(), t);
                drawn.push(if headed {
                    div()
                        .mt(t.group_gap * GROUP_MARGIN)
                        .pt(t.group_gap)
                        .border_t(t.group_rule)
                        .border_color(t.line)
                        .child(head)
                        .into_any_element()
                } else {
                    head
                });
                headed = true;
            }
            group = Some(this);
        }
        drawn.push(row(&rows, at, grouped && this.is_some(), t));
    }
    drawn
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// Every typed word must be in the label, in any order or case; groups stay together in order of first appearance.
    #[test]
    fn filters_by_words_and_keeps_groups_together() {
        assert!(matches_all_words("Wan Video 2.2 T2V", "wan 2.2"));
        assert!(matches_all_words("External drive", "DRIVE ext"));
        assert!(!matches_all_words("Cloud drive", "team"));
        assert!(matches_all_words("PNG", "  "));
        let options = [
            SelectOption::new("png", "PNG").group("Lossless"),
            SelectOption::new("jpeg", "JPEG").group("Lossy"),
            SelectOption::new("gif", "GIF").group("Lossless"),
            SelectOption::new("webp", "WebP").group("Lossy"),
        ];
        assert_eq!(shown(&options, ""), [0, 2, 1, 3]);
        assert_eq!(shown(&options, "p"), [0, 1, 3]);
    }
}
