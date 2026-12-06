//! The Lab's pages, in sidebar order. Each page draws one component's rows, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::{AnyElement, App, Window};

mod badge;
mod button;
mod checkbox;
mod chip;
mod context_menu;
mod dialog;
mod divider;
mod empty_state;
mod field;
mod icon_button;
mod icons;
mod kbd;
mod kit;
mod menu;
mod notice;
mod number_field;
mod panel;
mod popover;
mod radio_group;
mod section_title;
mod segmented;
mod select;
mod slider;
mod spinner;
mod switch;
mod text_area;
mod text_field;
mod toaster;
mod tokens;
mod tooltip;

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
    Page {
        name: "Spinner",
        render: spinner::render,
    },
    Page {
        name: "Kbd",
        render: kbd::render,
    },
    Page {
        name: "Divider",
        render: divider::render,
    },
    Page {
        name: "SectionTitle",
        render: section_title::render,
    },
    Page {
        name: "Panel",
        render: panel::render,
    },
    Page {
        name: "Notice",
        render: notice::render,
    },
    Page {
        name: "EmptyState",
        render: empty_state::render,
    },
    Page {
        name: "Tooltip",
        render: tooltip::render,
    },
    Page {
        name: "Checkbox",
        render: checkbox::render,
    },
    Page {
        name: "Switch",
        render: switch::render,
    },
    Page {
        name: "RadioGroup",
        render: radio_group::render,
    },
    Page {
        name: "Segmented",
        render: segmented::render,
    },
    Page {
        name: "Slider",
        render: slider::render,
    },
    Page {
        name: "Field",
        render: field::render,
    },
    Page {
        name: "NumberField",
        render: number_field::render,
    },
    Page {
        name: "TextArea",
        render: text_area::render,
    },
    Page {
        name: "TextField",
        render: text_field::render,
    },
    Page {
        name: "Popover",
        render: popover::render,
    },
    Page {
        name: "Menu",
        render: menu::render,
    },
    Page {
        name: "ContextMenu",
        render: context_menu::render,
    },
    Page {
        name: "Select",
        render: select::render,
    },
    Page {
        name: "Dialog",
        render: dialog::render,
    },
    Page {
        name: "Toaster",
        render: toaster::render,
    },
];
