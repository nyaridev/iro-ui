//! The TextField page: every size, start and end content, invalid and disabled; then BlomboUI's rows in Fields: an
//! icon, invalid and valid paths, a token before the text, and a clear button, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::IroExt;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Div, Window, div, px};
use iro_ui::text_field::Size;
use iro_ui::{Chip, Field, Icon, IconName, TextField, chip};

use super::kit::{input, kept, row, stack};

// ── Constants ─────────────────────────────
/// The first group's box: `maxWidth: 360`.
const NARROW: f32 = 360.;
/// The grid's columns: two in `maxWidth: 720`, 12 px apart.
const COLUMN: f32 = 354.;
/// A slot icon's size: `1.15em` in text-field.css.
const SLOT_ICON_EM: f32 = 1.15;

// ── Private helpers ───────────────────────
/// One grid cell.
fn column(field: Field) -> Div {
    div().w(px(COLUMN)).child(field)
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let small = input("text-small", "Small", "", window, cx);
    let medium = input("text-medium", "Medium", "", window, cx);
    let large = input("text-large", "Large", "", window, cx);
    let search = input("text-search", "Search files", "", window, cx);
    let width = input("text-width", "", "1024", window, cx);
    let invalid = input("text-invalid", "", "Not a path", window, cx);
    let disabled = input("text-disabled", "", "Disabled", window, cx);
    let icon = input("text-icon", "Placeholder", "", window, cx);
    let nope = input("text-nope", "", "D:\\Nope", window, cx);
    let projects = input("text-projects", "", "D:\\Projects", window, cx);
    let token = input("text-token", "Search studio's files", "", window, cx);
    let query = input("text-query", "Search", "landscape", window, cx);
    for path in [&nope, &projects] {
        path.update(cx, |path, cx| path.set_readonly(true, cx));
    }
    let t = cx.tokens().clone();
    let owner = kept("text-owner", true, window, cx);
    let owned = *owner.read(cx);

    let chip = owned.then(|| {
        let (owner, token) = (owner.clone(), token.clone());
        Chip::new("text-owner-chip", "studio")
            .size(chip::Size::Small)
            .icon(IconName::User)
            .selected(true)
            .on_remove(move |_, window, cx| {
                owner.update(cx, |owner, cx| {
                    *owner = false;
                    cx.notify();
                });
                token.update(cx, |token, cx| {
                    token.set_placeholder("Search files", window, cx)
                });
            })
    });
    let clear = {
        let query = query.clone();
        move |window: &mut Window, cx: &mut App| {
            query.update(cx, |query, cx| query.set_value("", window, cx));
        }
    };

    stack()
        .child(
            stack().w_full().max_w(px(NARROW)).children(
                [
                    TextField::new(&small)
                        .size(Size::Small)
                        .accessibility_label("Small"),
                    TextField::new(&medium).accessibility_label("Medium"),
                    TextField::new(&large)
                        .size(Size::Large)
                        .accessibility_label("Large"),
                    TextField::new(&search)
                        .start_icon(IconName::Info)
                        .end_icon(IconName::Close)
                        .accessibility_label("Search"),
                    TextField::new(&width)
                        .end("px")
                        .accessibility_label("Width"),
                    TextField::new(&invalid)
                        .invalid(true)
                        .accessibility_label("Invalid"),
                    TextField::new(&disabled)
                        .disabled(true)
                        .accessibility_label("Disabled"),
                ]
                .map(|field| field.w_full()),
            ),
        )
        .child(
            row()
                .items_start()
                .max_w(px(2. * COLUMN + 12.))
                .child(column(
                    Field::new("Text field")
                        .hint("Hint text explains the value.")
                        .child(
                            TextField::new(&icon)
                                .start_icon(IconName::Search)
                                .accessibility_label("Text field"),
                        ),
                ))
                .child(column(
                    Field::new("Invalid")
                        .error("That folder doesn't exist.")
                        .child(
                            TextField::new(&nope)
                                .invalid(true)
                                .mono(true)
                                .accessibility_label("Invalid"),
                        ),
                ))
                .child(column(
                    Field::new("Valid").hint("A folder that exists.").child(
                        TextField::new(&projects)
                            .valid(true)
                            .mono(true)
                            .accessibility_label("Valid"),
                    ),
                ))
                .child(column(
                    Field::new("With a token")
                        .hint("Backspace at the start removes it.")
                        .child(
                            TextField::new(&token)
                                .start(
                                    // The web slot's icon rule reaches only its own children, so the icon is sized here.
                                    div()
                                        .flex()
                                        .items_center()
                                        .child(
                                            Icon::new(IconName::Search)
                                                .size(t.text_sm * SLOT_ICON_EM)
                                                .color(t.fg_3),
                                        )
                                        .children(chip),
                                )
                                .accessibility_label("With a token"),
                        ),
                ))
                .child(column(
                    Field::new("With a clear button").child(
                        TextField::new(&query)
                            .start_icon(IconName::Search)
                            .on_clear(clear)
                            .accessibility_label("With a clear button"),
                    ),
                )),
        )
        .into_any_element()
}
