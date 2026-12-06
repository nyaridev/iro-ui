//! Field: a label above (or beside) a control, with a hint or an error under it. The web `Field`. It only lays out:
//! the control's name and invalid look are the control's own builders.

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{
    AbsoluteLength, AnyElement, App, Div, FontWeight, IntoElement, Pixels, Refineable,
    SharedString, StyleRefinement, Window, div, px, relative, rems,
};

use super::icon::Icon;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::{Measure, Tokens};

// ── Constants ─────────────────────────────
// Literals in field.css rather than tokens.
/// The label's weight on top: `font-weight: 500`.
const LABEL_WEIGHT: f32 = 500.;
/// The label's weight beside the control: `font-weight: 400`.
const ROW_LABEL_WEIGHT: f32 = 400.;
/// The error's icon: `1.1em`.
const ERROR_ICON_EM: f32 = 1.1;
/// The control's share of a settings row: `minmax(0, 2fr)` beside the label's `1fr`.
const CONTROL_SHARE: f32 = 2.;

// ── Types ─────────────────────────────────
/// Where the label sits.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Layout {
    /// Above the control.
    #[default]
    Top,
    /// Beside it, in the style's label column: a settings row.
    Left,
}

/// A labelled control: `Field::new("Project name").hint("Shown on the card.").child(TextField::new(&name))`.
#[derive(IntoElement)]
pub struct Field {
    label: SharedString,
    hint: Option<SharedString>,
    error: Option<SharedString>,
    layout: Layout,
    label_width: Option<Pixels>,
    action: Option<AnyElement>,
    disabled: bool,
    children: Vec<AnyElement>,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
/// The least width of a label column written `minmax(<min>, 1fr)`, in `rem` or `px`.
fn column_min(track: &str) -> Option<AbsoluteLength> {
    let min = track.strip_prefix("minmax(")?.split(',').next()?.trim();
    if let Some(n) = min.strip_suffix("rem") {
        return n.parse().ok().map(|n| rems(n).into());
    }
    min.strip_suffix("px")?.parse().ok().map(|n| px(n).into())
}

/// The label column of a settings row: a set width, or a third of the row no narrower than the track's least.
fn label_column(label: Div, width: Option<Pixels>, t: &Tokens) -> Div {
    let width = width.or(match &t.field_label_width {
        Measure::Length(length) => Some(length.at(t.text_sm)),
        _ => None,
    });
    match (width, &t.field_label_width) {
        (Some(width), _) => label.flex_none().w(width),
        (None, Measure::Keyword(track)) => label
            .flex_basis(relative(0.))
            .flex_grow(1.)
            .when_some(column_min(track), |label, min| label.min_w(min)),
        (None, _) => label.flex_basis(relative(0.)).flex_grow(1.),
    }
}

// ── Public API ────────────────────────────
impl Field {
    /// A field labelled `label`, above its control.
    pub fn new(label: impl Into<SharedString>) -> Self {
        Self {
            label: label.into(),
            hint: None,
            error: None,
            layout: Layout::default(),
            label_width: None,
            action: None,
            disabled: false,
            children: Vec::new(),
            style: StyleRefinement::default(),
        }
    }

    /// A muted line under the control.
    pub fn hint(mut self, hint: impl Into<SharedString>) -> Self {
        self.hint = Some(hint.into());
        self
    }

    /// A red line with an icon under the control, shown instead of the hint.
    pub fn error(mut self, error: impl Into<SharedString>) -> Self {
        self.error = Some(error.into());
        self
    }

    /// Where the label sits.
    pub fn layout(mut self, layout: Layout) -> Self {
        self.layout = layout;
        self
    }

    /// The label column's width in a settings row, instead of the style's.
    pub fn label_width(mut self, width: Pixels) -> Self {
        self.label_width = Some(width);
        self
    }

    /// A control at the end of the label's line: a "Reset" button.
    pub fn action(mut self, action: impl IntoElement) -> Self {
        self.action = Some(action.into_any_element());
        self
    }

    /// Dims the label; disable the control itself too.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

impl ParentElement for Field {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.children.extend(elements);
    }
}

impl Styled for Field {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Field {
    fn render(self, _: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let left = self.layout == Layout::Left;
        let label = div()
            .text_color(if self.disabled { t.fg_4 } else { t.fg_2 })
            .line_height(relative(t.field_label_leading))
            .map(|label| match left {
                // Lined up with the control's text: `calc((var(--iro-control-md) - 1lh) / 2)`.
                true => label
                    .pt((t.control_md - t.text_sm * t.field_label_leading) / 2.)
                    .text_size(t.text_sm)
                    .font_weight(FontWeight(ROW_LABEL_WEIGHT)),
                false => label
                    .text_size(t.text_xs)
                    .font_weight(FontWeight(LABEL_WEIGHT)),
            })
            .child(self.label);
        let head = match self.action {
            Some(action) => div()
                .flex()
                .gap(t.space_2)
                .items_center()
                .justify_between()
                .min_w_0()
                .child(label)
                .child(action),
            None => label,
        };
        let message = match (self.error, self.hint) {
            (Some(error), _) => Some(
                div()
                    .flex()
                    .gap(t.space_1)
                    .items_center()
                    .text_color(t.danger)
                    .child(
                        Icon::new(IconName::AlertCircle)
                            .size(t.text_xs * ERROR_ICON_EM)
                            .color(t.danger),
                    )
                    .child(error),
            ),
            (None, Some(hint)) => Some(div().text_color(t.fg_3).child(hint)),
            (None, None) => None,
        }
        .map(|message| {
            message
                .text_size(t.text_xs)
                .line_height(relative(t.leading))
        });
        let body = div()
            .flex()
            .flex_col()
            .gap(t.field_gap)
            .min_w_0()
            .children(self.children)
            .children(message);

        let mut field = match left {
            true => div()
                .flex()
                .items_start()
                .gap(t.field_label_gap)
                .child(label_column(head, self.label_width, &t))
                .child(body.flex_basis(relative(0.)).flex_grow(CONTROL_SHARE)),
            false => div()
                .flex()
                .flex_col()
                .gap(t.field_gap)
                .min_w_0()
                .child(head)
                .child(body),
        };
        field.style().refine(&self.style);
        field
    }
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// The least width comes from the track's first argument, in rem or px.
    #[test]
    fn reads_a_columns_least_width() {
        assert_eq!(
            column_min("minmax(8rem, 1fr)"),
            Some(AbsoluteLength::from(rems(8.)))
        );
        assert_eq!(
            column_min("minmax(120px, 1fr)"),
            Some(AbsoluteLength::from(px(120.)))
        );
        assert_eq!(column_min("180px"), None);
    }
}
