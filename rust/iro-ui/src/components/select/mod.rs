//! Select: a searchable dropdown that picks one option, the web `Select`. gpui-base's `Select` root gives it the
//! combobox role, its name and value, and Enter and Escape; iro-ui keeps the query, the highlight and the list
//! (ADR-0032).

mod list;

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;

use gpui_kit::base::input::{InputEvent, InputState, MoveDown, MoveUp};
use gpui_kit::base::{Popup, Select as Base, TestSupportExt};
use gpui_kit::prelude::*;
use gpui_kit::{
    Anchor, App, ElementId, Entity, Focusable, MouseButton, Pixels, Role, SharedString,
    StyleRefinement, Subscription, Window, canvas, div, px, rems,
};

use super::icon::Icon;
use super::shared::{
    FieldState, LIST_OFFSET, Toward, closing, closing_state, editor_focused, field_box, gap,
    opening, project, surface,
};
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;
pub use list::SelectOption;
use list::{Pick, Rows, rows, shown};

// ── Constants ─────────────────────────────
// Literals in select.css and popup.css rather than tokens.
/// The icons in the field: `1.1em`.
const ICON_EM: f32 = 1.1;
/// The narrowest field and list: `min-width: 10rem`.
const MIN_WIDTH: f32 = 10.;
/// The tallest list before it scrolls: `max-height: min(22rem, …)`.
const MAX_HEIGHT: f32 = 22.;
/// The field's two side edges, `border: 1px`, which a box inside it doesn't count.
const EDGES: f32 = 2.;

// ── Types ─────────────────────────────────
/// The field's height, padding and text size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
    Large,
}

/// What runs when an option is picked, with its value.
type ChangeHandler = Rc<dyn Fn(SharedString, &mut Window, &mut App)>;

/// What a Select keeps between frames.
#[derive(Default)]
struct Kept {
    open: bool,
    /// Opened by typing: the input keeps the typed text instead of emptying.
    typed: bool,
    /// The input had focus at the last frame.
    focused: bool,
    /// What the input was last set to show: open or not, the picked label and the placeholder.
    shown: Option<(bool, SharedString, SharedString)>,
}

/// A searchable dropdown: `Select::new("format").options(formats).value("webp").on_change(..)`.
#[derive(IntoElement)]
pub struct Select {
    id: ElementId,
    options: Vec<SelectOption>,
    value: Option<SharedString>,
    on_change: Option<ChangeHandler>,
    placeholder: SharedString,
    empty_text: SharedString,
    accessibility_label: Option<SharedString>,
    size: Size,
    invalid: bool,
    disabled: bool,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
/// The field's height, start padding, text size and corners.
fn metrics(size: Size, t: &Tokens) -> (Pixels, Pixels, Pixels, Pixels) {
    match size {
        Size::Small => (t.control_sm, t.space_2, t.text_xs, t.radius_sm),
        Size::Medium => (t.control_md, t.field_pad, t.text_sm, t.radius_md),
        Size::Large => (t.control_lg, t.space_3, t.text_base, t.radius_md),
    }
}

/// The next row that can be picked from `from` in `step` (+1 or -1), wrapping; from nothing, the first or the last.
fn next(
    options: &[SelectOption],
    shown: &[usize],
    from: Option<usize>,
    step: isize,
) -> Option<usize> {
    let count = shown.len() as isize;
    let start = from.map_or(if step > 0 { -1 } else { count }, |at| at as isize);
    (1..=count)
        .map(|offset| (start + step * offset).rem_euclid(count) as usize)
        .find(|&at| !options[shown[at]].disabled)
}

/// The highlighted row: the one the keys or pointer chose, else the picked option before any typing, else the first
/// that can be picked (`autoHighlight`).
fn lit(
    chosen: Option<usize>,
    options: &[SelectOption],
    shown: &[usize],
    picked: Option<&SharedString>,
    typing: bool,
) -> Option<usize> {
    chosen.filter(|&at| at < shown.len()).or_else(|| {
        let at_picked = shown
            .iter()
            .position(|&at| Some(&options[at].value) == picked)
            .filter(|_| !typing);
        at_picked.or_else(|| next(options, shown, None, 1))
    })
}

/// Opens or closes, and lets the highlight fall back to its default.
fn set_open(open: bool, kept: &Entity<Kept>, highlight: &Entity<Option<usize>>, cx: &mut App) {
    kept.update(cx, |kept, cx| (kept.open, _) = (open, cx.notify()));
    highlight.update(cx, |highlight, cx| (*highlight, _) = (None, cx.notify()));
}

// ── Public API ────────────────────────────
impl Select {
    /// An empty Select; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            options: Vec::new(),
            value: None,
            on_change: None,
            placeholder: SharedString::default(),
            empty_text: "No matches".into(),
            accessibility_label: None,
            size: Size::default(),
            invalid: false,
            disabled: false,
            style: StyleRefinement::default(),
        }
    }

    /// The choices, in order; options sharing a group are listed together under its heading.
    pub fn options(mut self, options: impl IntoIterator<Item = SelectOption>) -> Self {
        self.options = options.into_iter().collect();
        self
    }

    /// The picked option's value; nothing is picked when left out.
    pub fn value(mut self, value: impl Into<SharedString>) -> Self {
        self.value = Some(value.into());
        self
    }

    /// Runs with the value of the option picked; the app keeps it and passes it back to `value`.
    pub fn on_change(
        mut self,
        handler: impl Fn(SharedString, &mut Window, &mut App) + 'static,
    ) -> Self {
        self.on_change = Some(Rc::new(handler));
        self
    }

    /// Shown while nothing is picked.
    pub fn placeholder(mut self, placeholder: impl Into<SharedString>) -> Self {
        self.placeholder = placeholder.into();
        self
    }

    /// Shown in the list when typing matches nothing: "No matches" by default.
    pub fn empty_text(mut self, text: impl Into<SharedString>) -> Self {
        self.empty_text = text.into();
        self
    }

    /// Its name for screen readers; a `Field`'s label doesn't reach it.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// The height, padding and text size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// A red edge. A `Field`'s error doesn't set it.
    pub fn invalid(mut self, invalid: bool) -> Self {
        self.invalid = invalid;
        self
    }

    /// Faded, and takes no clicks, typing or focus.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

impl Styled for Select {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Select {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let id = self.id.clone();
        let key = |part: &str| ElementId::NamedChild(id.clone().into(), part.to_string().into());
        let input = window.use_keyed_state(key("input"), cx, InputState::new);
        let kept = window.use_keyed_state(key("kept"), cx, |_, _| Kept::default());
        let highlight = window.use_keyed_state(key("highlight"), cx, |_, _| None::<usize>);
        let width = window.use_keyed_state(key("width"), cx, |_, _| Rc::new(Cell::new(px(0.))));
        let width = width.read(cx).clone();
        // Typing opens the list and lets the highlight fall back to the first match; leaving the field closes it.
        window.use_keyed_state(key("events"), cx, |window, cx| {
            let (kept, highlight) = (kept.clone(), highlight.clone());
            cx.subscribe_in(
                &input,
                window,
                move |_: &mut Subscription, _, event, _, cx| match event {
                    InputEvent::Change => {
                        kept.update(cx, |kept, cx| {
                            if !kept.open {
                                (kept.open, kept.typed) = (true, true);
                            }
                            cx.notify();
                        });
                        highlight.update(cx, |highlight, cx| (*highlight, _) = (None, cx.notify()));
                    }
                    InputEvent::Blur if kept.read(cx).open => {
                        set_open(false, &kept, &highlight, cx)
                    }
                    _ => {}
                },
            )
        });

        let picked = self
            .options
            .iter()
            .find(|option| Some(&option.value) == self.value.as_ref())
            .cloned();
        let label = picked
            .as_ref()
            .map(|option| option.label.clone())
            .unwrap_or_default();
        let open = kept.read(cx).open && !self.disabled;

        // The input shows the picked label while closed; opening empties it (unless typing opened it) and shows the
        // label as its placeholder, as the web's `inputValue` and `placeholder` do.
        let want = (open, label.clone(), self.placeholder.clone());
        let previous = kept.read(cx).shown.clone();
        if previous.as_ref() != Some(&want) {
            let (typed, was_open) = (kept.read(cx).typed, previous.is_some_and(|shown| shown.0));
            let hint = if open && picked.is_some() {
                label.clone()
            } else {
                self.placeholder.clone()
            };
            input.update(cx, |input, cx| {
                if !open {
                    input.set_value(label.clone(), window, cx);
                    // Closed with focus kept (a pick, Escape): typing replaces the label, as after Tab.
                    if was_open {
                        input.select_all(window, cx);
                    }
                } else if !typed && !was_open {
                    input.set_value("", window, cx);
                }
                input.set_placeholder(hint, window, cx);
            });
            kept.update(cx, |kept, _| (kept.shown, kept.typed) = (Some(want), false));
        }
        project(&input, None, None, self.disabled, &t, cx);
        let editing = editor_focused(&input, window, cx);
        if editing != kept.read(cx).focused {
            // As a browser does when Tab reaches an input: typing then replaces the picked label.
            if editing && !open {
                input.update(cx, |input, cx| input.select_all(window, cx));
            }
            kept.update(cx, |kept, _| kept.focused = editing);
        }

        let query = if open {
            input.read(cx).value()
        } else {
            SharedString::default()
        };
        let shown = shown(&self.options, &query);
        let lit = lit(
            *highlight.read(cx),
            &self.options,
            &shown,
            self.value.as_ref(),
            !query.trim().is_empty(),
        );

        let on_change = self.on_change.clone();
        let pick: Pick = Rc::new({
            let (kept, highlight) = (kept.clone(), highlight.clone());
            move |option, window, cx| {
                if option.disabled {
                    return;
                }
                if let Some(on_change) = on_change.as_ref() {
                    on_change(option.value.clone(), window, cx);
                }
                set_open(false, &kept, &highlight, cx);
            }
        });

        let (height, pad, text, radius) = metrics(self.size, &t);
        let icon = text * ICON_EM;
        let focused = open || editing;
        let lead = picked.as_ref().and_then(|option| option.icon);
        let measured = width.clone();
        let field = field_box(
            div().id(key("field")),
            FieldState {
                focused,
                invalid: self.invalid,
                valid: false,
                disabled: self.disabled,
                fill_on_hover: true,
            },
            radius,
            &t,
        )
        .when(!self.disabled, |field| {
            field
                .when(focused, |field| {
                    field.shadow(if open {
                        t.field_focus_ring.clone()
                    } else {
                        t.select_focus_ring.clone()
                    })
                })
                .when(self.invalid, |field| {
                    field.border_color(t.field_invalid_edge)
                })
                .when(!open, |field| field.cursor_pointer())
        })
        // select.css keeps the edge color while disabled, where text fields fade it to a line.
        .when(self.disabled, |field| field.border_color(t.edge))
        .relative()
        .flex()
        .items_center()
        .gap(t.space_1)
        .w_full()
        .min_w(rems(MIN_WIDTH))
        .h(height)
        .pl(pad)
        .pr(t.space_1)
        .text_size(text)
        .children(lead.map(|name| {
            div()
                .flex()
                .flex_none()
                .when(open, |lead| lead.opacity(0.))
                .child(Icon::new(name).size(icon).color(t.fg_3))
        }))
        .when(open, |field| {
            // Laid over the field so nothing moves: over the picked icon, or in room the input makes for it.
            field.child(
                div()
                    .absolute()
                    .top_0()
                    .bottom_0()
                    .left(pad)
                    .flex()
                    .items_center()
                    .child(Icon::new(IconName::Search).size(icon).color(t.fg_3)),
            )
        })
        .child(
            div()
                .flex_1()
                .min_w_0()
                .when(open && lead.is_none(), |input| input.pl(icon + t.space_2))
                .child(input.clone()),
        )
        .child(
            div()
                .flex()
                .flex_none()
                .items_center()
                .justify_center()
                .size(t.control_md - t.space_2)
                .rounded(t.radius_sm)
                .child(
                    Icon::new(if open {
                        IconName::ChevronUp
                    } else {
                        IconName::ChevronDown
                    })
                    .size(icon)
                    .color(t.fg_3),
                ),
        )
        .child(
            // Pinned to the corner: an absolute box without insets sits where it would flow. It fills the box inside
            // the edges, so the edges are added back.
            canvas(
                move |bounds, _, _| measured.set(bounds.size.width + px(EDGES)),
                |_, _, _, _| {},
            )
            .absolute()
            .top_0()
            .left_0()
            .size_full(),
        )
        .when(!self.disabled, |field| {
            let (kept, highlight, focus) = (
                kept.clone(),
                highlight.clone(),
                input.read(cx).focus_handle(cx),
            );
            // Before the editor sees the press: a click anywhere on the field opens or closes the list.
            field.capture_any_mouse_down(move |event, window, cx| {
                if event.button != MouseButton::Left || kept.read(cx).open != open {
                    return;
                }
                window.focus(&focus, cx);
                set_open(!open, &kept, &highlight, cx);
            })
        });

        // The list while it's open, or a copy fading out where it was once it closes.
        let leave = closing_state(key("closing"), Some(open), window, cx);
        let placed = leave.read(cx).bounds.clone();
        let draw = |inert: bool, window: &mut Window, cx: &mut App| {
            let rem = window.rem_size();
            surface(cx)
                .id(key("list"))
                .min_w(width.get().max(rems(MIN_WIDTH).to_pixels(rem)))
                .max_h(rems(MAX_HEIGHT))
                .overflow_y_scroll()
                .p(t.space_1)
                .children(rows(
                    Rows {
                        id: &key("list"),
                        options: &self.options,
                        shown: &shown,
                        picked: self.value.as_ref(),
                        lit,
                        highlight: &highlight,
                        pick: pick.clone(),
                        empty: self.empty_text.clone(),
                        inert,
                    },
                    cx,
                ))
        };
        let list = open.then(|| {
            let close = (kept.clone(), highlight.clone());
            let list = draw(false, window, cx)
                .test_support()
                .role(Role::ListBox)
                .on_mouse_down_out(move |_, _, cx| set_open(false, &close.0, &close.1, cx));
            opening(key("opening"), Toward::Down, list, window, cx)
        });
        let state = leave.read(cx).clone();
        let copy = closing(
            &state,
            Toward::Down,
            |window, cx| draw(true, window, cx).into_any_element(),
            window,
            cx,
        );

        let focus = input.read(cx).focus_handle(cx);
        let base = Base::new(self.id)
            .open(open)
            .disabled(self.disabled)
            .content_focus_handle(&focus)
            .when_some(self.accessibility_label, |base, label| {
                base.accessibility_label(label)
            })
            .when(picked.is_some(), |base| {
                base.accessibility_value(label.clone())
            })
            .on_open_change({
                let (kept, highlight) = (kept.clone(), highlight.clone());
                move |now, _, cx| set_open(now, &kept, &highlight, cx)
            })
            .on_confirm({
                let (options, shown) = (self.options.clone(), shown.clone());
                move |window, cx| {
                    if let Some(at) = lit {
                        pick(&options[shown[at]], window, cx);
                    }
                }
            })
            .w_full()
            .child(
                Popup::new(key("popup"), field)
                    .anchor(Anchor::TopLeft)
                    .offset(gap(LIST_OFFSET, cx))
                    .on_position(move |position, _| placed.set(Some(position.bounds)))
                    .when_some(list, |popup, list| popup.content(list)),
            )
            .children(copy);

        // The input takes Up and Down for itself, so they're caught on the way down: they open the list, then move
        // the highlight.
        let arrows = |step: isize| {
            let (kept, highlight) = (kept.clone(), highlight.clone());
            let (options, shown) = (self.options.clone(), shown.clone());
            let disabled = self.disabled;
            move |cx: &mut App| {
                if disabled {
                    return;
                }
                cx.stop_propagation();
                if !open {
                    set_open(true, &kept, &highlight, cx);
                    return;
                }
                let at = next(&options, &shown, lit, step);
                highlight.update(cx, |highlight, cx| (*highlight, _) = (at, cx.notify()));
            }
        };
        let (down, up) = (arrows(1), arrows(-1));
        let mut root = div()
            .w_full()
            .capture_action(move |_: &MoveDown, _, cx| down(cx))
            .capture_action(move |_: &MoveUp, _, cx| up(cx))
            .child(base);
        root.style().refine(&self.style);
        root
    }
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// The highlight starts on the picked option, on the first match while typing, and skips what can't be picked.
    #[test]
    fn highlights_the_picked_option_then_the_first_match() {
        let options = [
            SelectOption::new("serif", "Serif").disabled(true),
            SelectOption::new("sans", "Sans serif"),
            SelectOption::new("mono", "Monospace"),
        ];
        let all = [0, 1, 2];
        let mono = SharedString::from("mono");
        assert_eq!(lit(None, &options, &all, Some(&mono), false), Some(2));
        assert_eq!(lit(None, &options, &all, Some(&mono), true), Some(1));
        assert_eq!(lit(None, &options, &all, None, false), Some(1));
        assert_eq!(next(&options, &all, Some(2), 1), Some(1));
        assert_eq!(next(&options, &all, Some(1), -1), Some(2));
    }
}
