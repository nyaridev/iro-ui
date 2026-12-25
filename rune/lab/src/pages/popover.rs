//! Popover's page: a note, and a small form under a title (`web/src/components/popover/Popover.lab.tsx`).

use iro_ui::rune::{El, col, text};
use iro_ui::style::Look;
use iro_ui::{Button, Field, Popover, Switch, paint};

use super::lab_row;
use super::text_field::field;
use crate::Lab;

/// The rename field's place in `Lab::fields`.
pub const NAME: usize = 15;

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let open = |name: &str| s.overlays[c].as_deref() == Some(name);
    let toggle = |name: &'static str| move |s: &mut Lab, on: bool| s.overlays[c] = on.then(|| name.to_string());
    let note = Popover::new(
        format!("c{c}-note"),
        open("note"),
        Button::new("Open popover").key(format!("c{c}-note-button")).build(look),
    )
    .on_toggle(toggle("note"))
    .content(|p| {
        let words = "Popovers hold small forms and details. Esc or click outside closes them.";
        col().w(230.0).child(
            text(words)
                .font(paint::font(p))
                .color(paint::ink(p, "--iro-fg-2"))
                .wrap(),
        )
    })
    .build(look, layer);
    let rename = Popover::new(
        format!("c{c}-rename"),
        open("rename"),
        Button::new("Rename").key(format!("c{c}-rename-button")).build(look),
    )
    .title("Rename project")
    .on_toggle(toggle("rename"))
    .content(|p| {
        col()
            .gap(8.0)
            .child(Field::new("Name").build(p, &["span", "iro-text-field"], |b, name| {
                field(s, c, NAME).label(name).build(b)
            }))
            .child(
                Switch::new(s.alias)
                    .key(format!("c{c}-alias"))
                    .label("Keep the old name as an alias")
                    .on_toggle(|s: &mut Lab| s.alias = !s.alias)
                    .build(p),
            )
    })
    .build(look, layer);
    lab_row([note, rename])
}
