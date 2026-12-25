//! Drawer's page: a drawer with a form and its buttons, and one with a long list that scrolls
//! (`web/src/components/drawer/Drawer.lab.tsx`).

use iro_ui::rune::{El, col, el, row, text};
use iro_ui::style::Look;
use iro_ui::{Button, Drawer, DrawerState, Field, TextField, Variant, paint};

use super::lab_row;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let f = &s.floating;
    let close = move |s: &mut Lab| s.floating.share[c].close();
    Drawer::new(format!("c{c}-share"), f.share[c], "Share this project")
        .description("People you invite can view and comment. Drag the panel down to close it.")
        .on_change(move |s: &mut Lab| &mut s.floating.share[c])
        .body(|b| {
            Field::new("Email").build(b, &["span", "iro-text-field"], |field, name| {
                TextField::new(format!("c{c}-email"), &f.email[c])
                    .on_edit(move |s: &mut Lab| &mut s.floating.email[c])
                    .placeholder("name@example.com")
                    .label(name)
                    .build(field)
            })
        })
        .footer(|ft| {
            row()
                .gap(8.0)
                .child(
                    Button::new("Cancel")
                        .key(format!("c{c}-share-cancel"))
                        .on_press(close)
                        .build(ft),
                )
                .child(
                    Button::new("Send invite")
                        .key(format!("c{c}-share-send"))
                        .variant(Variant::Primary)
                        .on_press(close)
                        .build(ft),
                )
        })
        .build(look, layer);
    Drawer::new(format!("c{c}-recent"), f.recent[c], "Recent files")
        .on_change(move |s: &mut Lab| &mut s.floating.recent[c])
        .body(|b| {
            // A `<ul>` with an 18px indent and doubled lines: each item a disc and its name.
            // shortcut: the disc is drawn as a dot where the browser puts its marker.
            let line = 2.0 * b.font_size();
            let ink = paint::ink(b, "color");
            col().children((1..=30).map(|i| {
                row()
                    .h(line)
                    .items_center()
                    .gap(8.0)
                    .child(el().ml(5.0).w(5.0).h(5.0).radius(2.5).fill(ink))
                    .child(text(format!("Report {i}.pdf")).font(paint::font(b)).color(ink))
            }))
        })
        .build(look, layer);
    let open = |name: &'static str| {
        move |s: &mut Lab| {
            let d = if name == "share" {
                &mut s.floating.share[c]
            } else {
                &mut s.floating.recent[c]
            };
            *d = DrawerState { open: true, pull: 0.0 };
        }
    };
    lab_row([
        Button::new("Share")
            .key(format!("c{c}-share-button"))
            .variant(Variant::Primary)
            .on_press(open("share"))
            .build(look),
        Button::new("Long list")
            .key(format!("c{c}-recent-button"))
            .on_press(open("recent"))
            .build(look),
    ])
}
