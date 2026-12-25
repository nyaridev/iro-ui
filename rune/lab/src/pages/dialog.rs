//! Dialog's and AlertDialog's pages: a dialog with a field and its buttons; questions that need an answer
//! (`web/src/components/dialog/Dialog.lab.tsx`, `alert-dialog/AlertDialog.lab.tsx`).

use iro_ui::rune::{El, row};
use iro_ui::style::Look;
use iro_ui::{AlertDialog, Button, Dialog, Field, Variant, icons};

use super::text_field::field;
use super::{hint, lab_row, lab_stack};
use crate::Lab;

/// The dialog's name field's place in `Lab::fields`.
pub const NAME: usize = 16;

fn opener(c: usize, name: &'static str, label: &str, variant: Variant) -> Button {
    Button::new(label)
        .key(format!("c{c}-{name}-button"))
        .variant(variant)
        .on_press(move |s: &mut Lab| s.overlays[c] = Some(name.to_string()))
}

fn close(c: usize) -> impl Fn(&mut Lab) + Clone + 'static {
    move |s: &mut Lab| s.overlays[c] = None
}

pub fn dialog_page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    Dialog::new(format!("c{c}-copy"), s.overlays[c].as_deref() == Some("copy"))
        .title("Duplicate workflow")
        .description("Same graph and settings under a new name. Changes only affect the copy.")
        .on_close(close(c))
        .body(|b| {
            Field::new("Name").build(b, &["span", "iro-text-field"], |f, name| {
                field(s, c, NAME).label(name).build(f)
            })
        })
        .footer(|f| {
            row()
                .gap(8.0)
                .child(
                    Button::new("Cancel")
                        .key(format!("c{c}-copy-cancel"))
                        .variant(Variant::Ghost)
                        .on_press(close(c))
                        .build(f),
                )
                .child(
                    Button::new("Duplicate")
                        .key(format!("c{c}-copy-ok"))
                        .variant(Variant::Primary)
                        .icon(&icons::DUPLICATE)
                        .on_press(close(c))
                        .build(f),
                )
        })
        .build(look, layer);
    lab_row([opener(c, "copy", "Open dialog", Variant::Secondary).build(look)])
}

pub fn alert_page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let open = |name: &str| s.overlays[c].as_deref() == Some(name);
    AlertDialog::new(format!("c{c}-delete"), open("delete"), "Delete this project?", "Delete")
        .description("Its 48 files and their history go too. This can't be undone.")
        .on_answer(close(c), move |s: &mut Lab| {
            s.result = "Deleted.".into();
            s.overlays[c] = None;
        })
        .build(look, layer);
    AlertDialog::new(
        format!("c{c}-signout"),
        open("signout"),
        "Sign out on every device?",
        "Sign out",
    )
    .description("You'll need to sign in again on each one.")
    .cancel_label("Stay signed in")
    .accent()
    .on_answer(close(c), move |s: &mut Lab| {
        s.result = "Signed out everywhere.".into();
        s.overlays[c] = None;
    })
    .build(look, layer);
    lab_stack([
        lab_row([
            opener(c, "delete", "Delete project", Variant::Danger).build(look),
            opener(c, "signout", "Sign out everywhere", Variant::Secondary).build(look),
        ]),
        hint(look, &s.result),
    ])
}
