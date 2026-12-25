//! Sheet's page: bare sheets from either side (a narrow screen's sidebars), a resizable sheet from the right with
//! header actions, keeping its width between openings, and one from the left (`web/src/components/sheet/Sheet.lab.tsx`).

use iro_ui::rune::{El, col, el, row};
use iro_ui::style::Look;
use iro_ui::{Button, Checkbox, IconButton, IconSize, Sheet, SheetSide, icons, paint};

use super::floating::{token, words};
use super::lab_row;
use crate::Lab;

const LIBRARIES: [&str; 3] = ["Documents", "Favorites", "Shared with me"];

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let f = &s.floating;
    let open = |name: &str| f.sheet[c] == Some(name);
    let close = move |s: &mut Lab| s.floating.sheet[c] = None;
    for (name, side) in [("left", SheetSide::Left), ("right", SheetSide::Right)] {
        Sheet::new(format!("c{c}-{name}"), open(name))
            .side(side)
            .bare()
            .label("Example sheet")
            .on_close(close)
            .body(|b| {
                col()
                    .grow(1.0)
                    .pt(16.0)
                    .pb(16.0)
                    .pl(16.0)
                    .pr(16.0)
                    .gap(8.0)
                    .child(
                        row().child(
                            words(
                                look,
                                "A sidebar on narrow screens (libraries, details).",
                                "--iro-text-sm",
                                "--iro-fg-2",
                            )
                            .wrap(),
                        ),
                    )
                    .child(el().grow(1.0))
                    .child(
                        Button::new("Close")
                            .key(format!("c{c}-{name}-close"))
                            .on_press(close)
                            .build(b)
                            .w_full(),
                    )
            })
            .build(look, layer);
    }
    Sheet::new(format!("c{c}-details"), open("details"))
        .title("annual-report.pdf")
        .width(f.sheet_width)
        .on_resize(|s: &mut Lab, w| s.floating.sheet_width = w)
        .on_close(close)
        .actions(|a| {
            row()
                .gap(token(look, "--iro-space-1", 4.0))
                .child(
                    IconButton::new(&icons::DOWNLOAD, "Download")
                        .size(IconSize::Sm)
                        .build(a),
                )
                .child(
                    IconButton::new(&icons::EXTERNAL_LINK, "Open in a new tab")
                        .size(IconSize::Sm)
                        .build(a),
                )
        })
        .body(|b| {
            // A `<p>`: the browser's 1em above and below.
            let em = b.font_size();
            row().mt(em).mb(em).child(
                iro_ui::rune::text("2.4 MB · 12 pages · edited yesterday.")
                    .font(paint::font(b))
                    .color(paint::ink(b, "color")),
            )
        })
        .build(look, layer);
    Sheet::new(format!("c{c}-libraries"), open("libraries"))
        .title("Libraries")
        .side(SheetSide::Left)
        .on_close(close)
        .body(|b| {
            col()
                .gap(12.0)
                .items_start()
                .children(LIBRARIES.iter().enumerate().map(|(i, name)| {
                    Checkbox::new(f.libraries[i])
                        .key(format!("c{c}-library-{i}"))
                        .label(*name)
                        .on_toggle(move |s: &mut Lab| s.floating.libraries[i] ^= true)
                        .build(b)
                }))
        })
        .build(look, layer);
    let opener = |name: &'static str, label: &str| {
        Button::new(label)
            .key(format!("c{c}-{name}-button"))
            .on_press(move |s: &mut Lab| s.floating.sheet[c] = Some(name))
            .build(look)
    };
    lab_row([
        opener("left", "Open from the left"),
        opener("right", "Open from the right"),
        opener("details", "File details"),
        opener("libraries", "Libraries"),
    ])
}
