//! The Dialog page: a form with a footer (BlomboUI's duplicate), a bare one with two panes, every size, and one with a
//! Select inside (its list opens above the window), as on the web Lab. Each opens from its button.

// ── Dependencies ──────────────────────────
use iro_ui::button::Variant;
use iro_ui::dialog::Size;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, SharedString, Window, div, px};
use iro_ui::{Button, Dialog, Field, IconName, IroExt, Select, SelectOption, TextField};

use super::kit::{input, kept, row};

// ── Constants ─────────────────────────────
/// The sizes, with their names.
const SIZES: [(Size, &str); 3] = [
    (Size::Small, "sm"),
    (Size::Medium, "md"),
    (Size::Large, "lg"),
];
/// The bare dialog's width, its rail's width and its height: `width={560}`, `160px`, `height: 320`.
const BARE: (f32, f32, f32) = (560., 160., 320.);
/// The bare dialog's panes' padding: `padding: 16`, `20`, and `12px 20px` for its footer.
const PANE_PAD: (f32, f32, f32) = (16., 20., 12.);

// ── Private helpers ───────────────────────
/// Sets `open` to `to`.
fn set(open: &Entity<bool>, to: bool) -> impl Fn(&mut App) + 'static {
    let open = open.clone();
    move |cx| open.update(cx, |open, cx| (*open, _) = (to, cx.notify()))
}

/// A dialog kept open in `open`, closed by Escape, the × or the backdrop.
fn dialog(id: &'static str, open: &Entity<bool>, cx: &App) -> Dialog {
    let close = set(open, false);
    Dialog::new(id)
        .open(*open.read(cx))
        .on_open_change(move |now, _, cx| {
            if !now {
                close(cx)
            }
        })
}

/// A button that opens `open`'s dialog.
fn opener(id: &'static str, label: impl Into<SharedString>, open: &Entity<bool>) -> Button {
    let show = set(open, true);
    Button::new(id, label).on_click(move |_, _, cx| show(cx))
}

/// A button that closes `open`'s dialog.
fn closer(id: &'static str, label: &'static str, open: &Entity<bool>) -> Button {
    let hide = set(open, false);
    Button::new(id, label).on_click(move |_, _, cx| hide(cx))
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let copy = kept("dialog-copy", false, window, cx);
    let bare = kept("dialog-bare", false, window, cx);
    let new = kept("dialog-new", false, window, cx);
    let export = kept("dialog-export", false, window, cx);
    let kind = kept("dialog-kind", SharedString::from("pdf"), window, cx);
    let copy_name = input("dialog-copy-name", "", "Portrait (copy)", window, cx);
    let project = input("dialog-project", "My project", "", window, cx);
    let t = cx.tokens().clone();

    let sizes = SIZES.map(|(size, name)| {
        let open = kept(format!("dialog-{name}"), false, window, cx);
        (size, name, open)
    });
    let set_kind = kind.clone();

    row()
        .child(opener("copy-trigger", "Open dialog", &copy))
        .child(
            dialog("copy", &copy, cx)
                .title("Duplicate workflow")
                .description(
                    "Same graph and settings under a new name. Changes only affect the copy.",
                )
                .child(
                    Field::new("Name")
                        .child(TextField::new(&copy_name).accessibility_label("Name")),
                )
                .footer(closer("copy-cancel", "Cancel", &copy).variant(Variant::Ghost))
                .footer(
                    closer("copy-done", "Duplicate", &copy)
                        .variant(Variant::Primary)
                        .icon(IconName::Duplicate),
                ),
        )
        .child(opener("bare-trigger", "Open bare dialog", &bare))
        .child(
            dialog("bare", &bare, cx)
                .bare(true)
                .width(px(BARE.0))
                .accessibility_label("Two panes")
                .child(
                    div()
                        .flex()
                        .h(px(BARE.2))
                        .child(
                            div()
                                .w(px(BARE.1))
                                .p(px(PANE_PAD.0))
                                .bg(t.surface)
                                .border_r_1()
                                .border_color(t.line)
                                .child("Rail"),
                        )
                        .child(
                            div()
                                .flex()
                                .flex_col()
                                .flex_1()
                                .child(
                                    div()
                                        .flex_1()
                                        .p(px(PANE_PAD.1))
                                        .text_color(t.fg_2)
                                        .child("Panes fill a bare dialog."),
                                )
                                .child(
                                    div()
                                        .flex()
                                        .justify_end()
                                        .py(px(PANE_PAD.2))
                                        .px(px(PANE_PAD.1))
                                        .bg(t.surface)
                                        .border_t_1()
                                        .border_color(t.line)
                                        .child(
                                            closer("bare-done", "Done", &bare)
                                                .variant(Variant::Primary),
                                        ),
                                ),
                        ),
                ),
        )
        .child(opener("new-trigger", "New project", &new).variant(Variant::Primary))
        .child(
            dialog("new", &new, cx)
                .title("New project")
                .description("A project keeps its own files, settings and history.")
                .child(
                    Field::new("Name").child(TextField::new(&project).accessibility_label("Name")),
                )
                .footer(closer("new-cancel", "Cancel", &new).variant(Variant::Ghost))
                .footer(closer("new-create", "Create", &new).variant(Variant::Primary)),
        )
        .children(sizes.into_iter().map(|(size, name, open)| {
            div()
                .child(opener(name, format!("Size {name}"), &open))
                .child(
                    dialog(name, &open, cx)
                        .title(format!("A {name} dialog"))
                        .size(size)
                        .child("The body scrolls when it's taller than the window."),
                )
        }))
        .child(opener(
            "export-trigger",
            "Controlled, with a Select",
            &export,
        ))
        .child(
            dialog("export", &export, cx)
                .title("Export")
                .child(
                    Field::new("Save as").child(
                        Select::new("kind")
                            .accessibility_label("Save as")
                            .options([
                                SelectOption::new("pdf", "PDF"),
                                SelectOption::new("docx", "Word document"),
                            ])
                            .value(kind.read(cx).clone())
                            .on_change(move |picked, _, cx| {
                                set_kind.update(cx, |kind, cx| (*kind, _) = (picked, cx.notify()))
                            }),
                    ),
                )
                .footer(closer("export-done", "Done", &export).variant(Variant::Primary)),
        )
        .into_any_element()
}
