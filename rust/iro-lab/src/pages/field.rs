//! The Field page: on top and as a settings row (the style's label column, or one set with `label_width`), with a
//! hint, an error, an action beside the label, and disabled, as on the web Lab. The error follows the name: it shows
//! while the name is empty.

// ── Dependencies ──────────────────────────
use iro_ui::button::{Size, Variant};
use iro_ui::field::Layout;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, px};
use iro_ui::{Button, Field, NumberField, TextArea, TextField};

use super::kit::{area, input, number, stack};

// ── Constants ─────────────────────────────
/// The page's box: `maxWidth: 560`.
const WIDTH: f32 = 560.;
/// The set label column: `labelWidth={120}`.
const LABEL: f32 = 120.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let name = input("field-name", "My project", "", window, cx);
    let notes = area("field-notes", "Anything to remember…", "", window, cx);
    let rows = number("field-rows", 25., (Some(5.), Some(100.), 1.), window, cx);
    let export = input("field-export", "", "Documents/Exports", window, cx);
    let settings = input(
        "field-settings",
        "Left-aligned label layout",
        "",
        window,
        cx,
    );
    let output = input("field-output", "", "Documents/Exports", window, cx);
    let locked = input("field-locked", "", "Can't change this", window, cx);
    let missing = name.read(cx).value().trim().is_empty();

    stack()
        .w_full()
        .max_w(px(WIDTH))
        .children(
            [
                Field::new("Project name")
                    .hint("Shown on the project card.")
                    .when(missing, |field| field.error("A name is needed."))
                    .child(
                        TextField::new(&name)
                            .invalid(missing)
                            .accessibility_label("Project name"),
                    ),
                Field::new("Notes")
                    .hint("Only you see these.")
                    .child(TextArea::new(&notes).accessibility_label("Notes")),
                Field::new("Rows per page")
                    .layout(Layout::Left)
                    .hint("How many rows a table shows.")
                    .child(NumberField::new(&rows).accessibility_label("Rows per page")),
                Field::new("Export folder")
                    .layout(Layout::Left)
                    .child(TextField::new(&export).accessibility_label("Export folder")),
                Field::new("Settings row")
                    .layout(Layout::Left)
                    .label_width(px(LABEL))
                    .child(TextField::new(&settings).accessibility_label("Settings row")),
                Field::new("Output folder")
                    .action(
                        Button::new("field-reset", "Reset")
                            .variant(Variant::Ghost)
                            .size(Size::Small),
                    )
                    .child(TextField::new(&output).accessibility_label("Output folder")),
                Field::new("Locked")
                    .layout(Layout::Left)
                    .disabled(true)
                    .hint("Disabled fields dim their label.")
                    .child(
                        TextField::new(&locked)
                            .disabled(true)
                            .accessibility_label("Locked"),
                    ),
            ]
            .map(|field| field.w_full()),
        )
        .into_any_element()
}
