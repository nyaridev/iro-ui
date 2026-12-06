//! The Lab window's root: draws one page. The sidebar and look pickers arrive with the tokens (R2).

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{Context, IntoElement, Render, Window, div, px, rgb};

use crate::pages::Page;

// ── Types ─────────────────────────────────
/// A window showing one Lab page.
pub struct Lab {
    pub page: &'static Page,
}

// ── Public API ────────────────────────────
impl Render for Lab {
    fn render(&mut self, window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        // shortcut: plain colors until R2 brings the tokens.
        div()
            .size_full()
            .p(px(24.))
            .bg(rgb(0xffffff))
            .text_color(rgb(0x15181c))
            .text_size(px(14.))
            .child((self.page.render)(window, cx))
    }
}
