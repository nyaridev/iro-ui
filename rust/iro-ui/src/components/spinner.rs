//! Spinner: a turning arc in the surrounding text color, sized by the style (the web `Spinner`). With a label it's a
//! status that names what's loading.

// ── Dependencies ──────────────────────────
use std::time::Duration;

use gpui_kit::prelude::*;
use gpui_kit::{
    Animation, AnimationExt, App, ElementId, IntoElement, Refineable, Role, SharedString,
    StyleRefinement, Transformation, Window, div, percentage, svg,
};

use crate::icons::SPINNER_PATH;
use crate::root::{IroExt, Motion};

// ── Constants ─────────────────────────────
// Literals in spinner.css rather than tokens.
/// One turn: a fixed timing in every style.
const TURN: Duration = Duration::from_millis(800);
/// How far it fades halfway through a turn when motion only fades.
const DIM: f32 = 0.5;

// ── Types ─────────────────────────────────
/// A loading spinner: `Spinner::new()`, or `Spinner::new().label("Saving")` when nothing around it says so.
#[derive(IntoElement, Default)]
pub struct Spinner {
    label: Option<SharedString>,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
/// The opacity at `delta` of a turn: 1 at the ends, dimmest halfway, and not dimmed at all while it turns.
fn fade(delta: f32, travel: f32) -> f32 {
    1. - DIM * (1. - travel) * (1. - (2. * delta - 1.).abs())
}

// ── Public API ────────────────────────────
impl Spinner {
    /// A spinner that screen readers skip: the control around it already says what's loading.
    pub fn new() -> Self {
        Self::default()
    }

    /// What's loading, for screen readers; makes it a status.
    pub fn label(mut self, label: impl Into<SharedString>) -> Self {
        self.label = Some(label.into());
        self
    }
}

impl Styled for Spinner {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Spinner {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let inherited = window.text_style();
        let font_size = inherited.font_size.to_pixels(window.rem_size());
        let t = cx.tokens();
        let size = t.spinner_size.at(font_size);
        let travel = t.r#move;
        let still = cx.iro().look().motion == Motion::Off;
        let arc = svg()
            .path(SPINNER_PATH)
            .size_full()
            .text_color(inherited.color);
        let arc = if still {
            arc.into_any_element()
        } else {
            arc.with_animation(
                "iro-spinner",
                Animation::new(TURN).repeat(),
                move |arc, delta| {
                    arc.with_transformation(Transformation::rotate(percentage(delta * travel)))
                        .opacity(fade(delta, travel))
                },
            )
            .into_any_element()
        };
        let id = self
            .label
            .as_ref()
            .map(|label| ElementId::Name(format!("iro-spinner-{label}").into()));
        let mut spinner = div().flex().flex_none().size(size).child(arc);
        spinner.style().refine(&self.style);
        match (id, self.label) {
            (Some(id), Some(label)) => spinner
                .id(id)
                .role(Role::Status)
                .aria_label(label)
                .into_any_element(),
            _ => spinner.into_any_element(),
        }
    }
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// It dims only halfway through a turn, and only when motion fades instead of turning.
    #[test]
    fn fades_halfway_when_it_cannot_turn() {
        assert_eq!(fade(0.5, 1.), 1.);
        assert_eq!(fade(0.5, 0.), 0.5);
        assert_eq!(fade(0., 0.), 1.);
        assert_eq!(fade(1., 0.), 1.);
    }
}
