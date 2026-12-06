//! The Lab's pages, in sidebar order. Each page draws one component's rows, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::{AnyElement, App, Window};

mod badge;
mod button;
mod chip;
mod icon_button;
mod icons;
mod kit;
mod tokens;

// ── Types ─────────────────────────────────
/// One Lab page: its name and how it draws.
pub struct Page {
    pub name: &'static str,
    pub render: fn(&mut Window, &mut App) -> AnyElement,
}

// ── Public API ────────────────────────────
/// Every page, in order.
pub const PAGES: &[Page] = &[
    Page {
        name: "Tokens",
        render: tokens::render,
    },
    Page {
        name: "Icons",
        render: icons::render,
    },
    Page {
        name: "Button",
        render: button::render,
    },
    Page {
        name: "IconButton",
        render: icon_button::render,
    },
    Page {
        name: "Badge",
        render: badge::render,
    },
    Page {
        name: "Chip",
        render: chip::render,
    },
];
