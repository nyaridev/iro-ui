//! The Lab window's root: draws one page in the app's look. The sidebar and look pickers arrive with the first
//! controls they're built from (R4).

// ── Dependencies ──────────────────────────
use iro_ui::IroExt;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{Context, IntoElement, Render, Window, div, px};

use crate::pages::Page;

// ── Types ─────────────────────────────────
/// A window showing one Lab page.
pub struct Lab {
    pub page: &'static Page,
}

// ── Public API ────────────────────────────
impl Render for Lab {
    fn render(&mut self, window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let tokens = cx.tokens();
        div()
            .size_full()
            .p(px(24.))
            .bg(tokens.bg)
            .text_color(tokens.fg)
            .text_size(tokens.text_base)
            .font_family(cx.iro().fonts().ui.clone())
            .child((self.page.render)(window, cx))
    }
}
