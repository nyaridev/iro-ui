//! ResizeGrip's page: three boxes (height, width, both; a double-click fits the text), then grips on a panel's right
//! edge, its left edge and its corner; a double-click there gives the default size back
//! (`web/src/components/resize-grip/ResizeGrip.lab.tsx`).

use iro_ui::rune::{El, col, el};
use iro_ui::style::{Look, Node};
use iro_ui::{Resize, ResizeAxis, ResizeGrip, ResizeSide};

use super::display::{lab_card, words};
use super::lab_row;
use crate::Lab;

const TEXT: [&str; 3] = [
    "Height only: the grip sits bottom center.",
    "Width only: the grip sits on the right edge.",
    "Both ways: the grip sits in the corner.",
];
const AXES: [ResizeAxis; 3] = [ResizeAxis::Y, ResizeAxis::X, ResizeAxis::Both];
/// A box's own size, border included: 176 × 80 inside it.
const BOX: [f32; 2] = [178.0, 82.0];

/// What the grip of box `i` says, kept in the page's sizes.
fn resize(s: &mut Lab, i: usize, r: Resize) {
    let size = &mut s.display.sizes[i];
    match r {
        Resize::To { width, height } => {
            size[0] = width.or(size[0]);
            size[1] = height.or(size[1]);
        }
        Resize::Fit { width, height } => *size = [width, height],
    }
}

/// A box with a grip, fitting its text on a double-click.
fn grip_box(s: &Lab, c: usize, i: usize, look: &Look) -> El {
    let d = &s.display;
    let key = format!("c{c}-grip-box-{i}");
    let small = look.root().child(
        Node::new(&["div"])
            .style("color", "var(--iro-fg-2)")
            .style("font-size", "var(--iro-text-xs)"),
    );
    // The text keeps its own width, up to 320, whatever the box's (`width: max-content`): it's measured to fit the box
    // to it. A strip wider than any text holds it, so the box's width doesn't wrap it.
    let text = col()
        .max_w(320.0)
        .padding(10.0)
        .child(words(&small, TEXT[i]).wrap())
        .child(words(&small, "Double-click it to fit this text, or back to the default size.").wrap())
        .on_layout(move |s: &mut Lab, r| s.display.texts[i] = [r[2], r[3]]);
    let text = col()
        .pin(Some(0.0), Some(0.0), Some(-1000.0), None)
        .items_start()
        .child(text);
    let [w, h] = d.sizes[i];
    let fit = d.texts[i].map(|v| v + 2.0);
    lab_card(look)
        .key(key.clone())
        .padding(0.0)
        .w(w.unwrap_or(BOX[0]))
        .h(h.unwrap_or(BOX[1]))
        .clip_rounded(look.root().length("--iro-radius-lg", 0.0).unwrap_or(10.0))
        .child(text)
        .child(
            ResizeGrip::new(key, AXES[i])
                .label("Box size")
                .fit(fit, BOX)
                .on_resize(move |s: &mut Lab, r| resize(s, i, r))
                .build(look),
        )
}

/// A dashed panel 220 wide inside its padding, with a grip on one edge.
fn panel(s: &Lab, c: usize, i: usize, look: &Look, words_: &str, grip: ResizeGrip) -> El {
    let key = format!("c{c}-grip-panel-{i}");
    let [w, h] = s.display.sizes[3 + i];
    let mut p = lab_card(look).key(key).w(w.unwrap_or(220.0 + 66.0));
    let fixed = (i == 2).then_some(120.0 + 50.0);
    if let Some(h) = h.or(fixed) {
        p = p.h(h);
    }
    let text = look.root().child(Node::new(&["div"]).style("color", "var(--iro-fg-2)"));
    p.child(words(&text, words_).wrap())
        .child(grip.on_resize(move |s: &mut Lab, r| resize(s, 3 + i, r)).build(look))
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let boxes = lab_row((0..3).map(|i| grip_box(s, c, i, look))).items_start();
    let key = |i: usize| format!("c{c}-grip-panel-{i}");
    let panels = lab_row([
        panel(
            s,
            c,
            0,
            look,
            "Drag the right edge",
            ResizeGrip::new(key(0), ResizeAxis::X).label("Panel width"),
        ),
        // `margin-left: auto`: the left-edge panel keeps to the end of its line.
        el().grow(1.0),
        panel(
            s,
            c,
            1,
            look,
            "Drag the left edge",
            ResizeGrip::new(key(1), ResizeAxis::X)
                .side(ResizeSide::Start)
                .label("Side panel width"),
        ),
        panel(
            s,
            c,
            2,
            look,
            "Drag the corner; double-click it to reset",
            ResizeGrip::new(key(2), ResizeAxis::Both).label("Panel size"),
        ),
    ])
    .items_start()
    .w_full();
    col().gap(12.0).w_full().child(boxes).child(panels)
}
