//! MaskPainter's page: paint, erase, undo, invert and clear on the crop box's sample, and Save shows the
//! black-and-white mask it gives (`web/src/components/mask-painter/MaskPainter.lab.tsx`).

use iro_ui::rune::{El, Pixels, col, el, row, text};
use iro_ui::style::Look;
use iro_ui::{Button, MaskPainter, Size, icons, paint};

use super::editing::sample;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let e = &s.editing;
    let painter = MaskPainter::new(format!("c{c}-mask"), sample(), &e.mask)
        .max_height(420.0)
        .palette(true)
        .on_change(
            |s: &mut Lab| &mut s.editing.mask,
            |s: &mut Lab, painted| s.editing.painted = painted,
        )
        .build(look, layer);
    let save = Button::new("Save")
        .key(format!("c{c}-mask-save"))
        .size(Size::Sm)
        .icon(&icons::CHECK)
        .disabled(!e.painted)
        .on_press(|s: &mut Lab| {
            let m = &s.editing.mask;
            let [w, h] = m.size();
            s.editing.saved = Some(Pixels::from_rgba(w as u32, h as u32, m.mask()));
        })
        .build(look);
    let root = look.root();
    let mut hint = paint::font(root);
    hint.size = root.length("--iro-text-xs", 0.0).unwrap_or(12.0);
    let words = if e.painted { "Painted" } else { "Nothing painted yet" };
    let mut side = col()
        .w(160.0)
        .gap(8.0)
        .child(save)
        .child(text(words).font(hint).color(paint::ink(root, "--iro-fg-3")));
    if let Some(saved) = &e.saved {
        let radius = root.length("--iro-radius-md", 0.0).unwrap_or(6.0);
        side = side.child(
            el().w_full()
                .pixels(saved)
                .border(1.0, paint::ink(root, "--iro-line"))
                .radius(radius)
                .role("img")
                .label("The saved mask"),
        );
    }
    // `flex: 1 1 24rem; min-width: 0` beside a column 160 wide that doesn't shrink.
    let cell = col().w(384.0).min_w(0.0).grow(1.0).shrink().child(painter);
    row()
        .flex_wrap()
        .items_start()
        .gap(16.0)
        .w_full()
        .max_w(768.0)
        .child(cell)
        .child(side)
}
