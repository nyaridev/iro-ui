//! Base page: what every root gets from `base.css`: scrollbars (plain and quiet), the selection color and the focus
//! ring, on elements no component styles (`web/lab/pages/BasePage.tsx`, `base.css`).
//!
//! shortcut: the scroll boxes scroll but draw no thumb, since Rune's core has no scrollbars (its kit crate does);
//! draw the `--iro-scrollbar-*` thumb when iro-ui takes one on.

use iro_ui::paint::{self, Looks, decorate};
use iro_ui::rune::{El, col, row, text, text_input};
use iro_ui::style::Look;
use iro_ui::{Computed, Node};
use std::rc::Rc;

use super::display::{h3, note, words};
use super::foundations::figure;
use super::hover_card::link;
use super::lab_row;
use crate::Lab;

const LINE: &str = "the quick brown fox jumps over the lazy dog";

/// `[data-iro-style] :focus-visible`: the style's ring, 2 out from the element.
fn ring(look: &Look, el: El) -> El {
    let c = look.root();
    let width = c.length("outline-width", 0.0).filter(|w| *w > 0.0).unwrap_or(2.0);
    el.focus_ring(width, 2.0, paint::ink(c, "--iro-focus"))
}

/// A `lab-scroll` box: more lines than fit, scrolling both ways.
fn scroll_box(look: &Look, key: String, quiet: bool) -> El {
    let node = Node::new(&["div", "lab-scroll"]).attr("data-iro-scroll", quiet.then_some("quiet"));
    let l = Looks::of(look.root(), node);
    let p = l.rest.child(Node::new(&["p"]));
    let lines = col().children((1..=24).map(|i| {
        let line = format!("Line {i}: {LINE}");
        words(&p, &format!("{line}. {line}."))
    }));
    let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    let view = decorate(col(), &l)
        .key(key)
        .w(l.rest.length("width", 0.0).unwrap_or(280.0))
        .max_w_full()
        .h(l.rest.length("height", 0.0).unwrap_or(160.0))
        .scroll_xy()
        .clip_rounded(corner)
        .focusable(true)
        .child(lines);
    ring(look, view)
}

/// A `<button>` no style touches: the browser's own, in the page's color scheme.
fn plain_button(look: &Look, key: String, dark: bool) -> El {
    let ua = ua(look, "button");
    let (fill, edge, ink) = if dark {
        (0x6b6b6b, 0x858585, 0xffffff)
    } else {
        (0xf0f0f0, 0x767676, 0x000000)
    };
    ring(
        look,
        row()
            .key(key)
            .focusable(true)
            .items_center()
            .h(21.0)
            // Chrome lays it out with a 2 point border and paints 1: the text starts 6 + 2 in.
            .px(8.0)
            .fill(hex(fill))
            .border(1.0, hex(edge))
            .child(text("A plain button").font(paint::font(&ua)).color(hex(ink))),
    )
}

/// An `<input>` no style touches, with the page's placeholder color.
fn plain_input(s: &Lab, look: &Look, column: usize, dark: bool) -> El {
    let ua = ua(look, "input");
    let (fill, edge, ink) = if dark {
        (0x3b3b3b, 0x858585, 0xffffff)
    } else {
        (0xffffff, 0x767676, 0x000000)
    };
    let placeholder = paint::ink(look.root(), "--iro-fg-4");
    let input = text_input(&s.foundations.plain[column], paint::font(&ua))
        .key(format!("c{column}-base-input"))
        .single_line()
        .grow(1.0)
        .color(hex(ink))
        .placeholder("A plain input", placeholder)
        .label("A plain input")
        .selection_color(paint::ink(look.root(), "--iro-selection"))
        .no_focus_ring()
        .on_edit(move |s: &mut Lab| &mut s.foundations.plain[column]);
    // The ring goes round the box the text field sits in.
    row()
        .items_center()
        .w(177.0)
        .h(21.0)
        .px(3.0)
        .fill(hex(fill))
        .border(1.0, hex(edge))
        .focus_within_ring(2.0, 2.0, paint::ink(look.root(), "--iro-focus"))
        .child(input)
}

/// The browser's own font for a form control: 13.33 points of Arial.
fn ua(look: &Look, tag: &'static str) -> Rc<Computed> {
    look.root().child(
        Node::new(&[tag])
            .style("font-family", "Arial")
            .style("font-size", "13.3333px")
            .style("line-height", "normal"),
    )
}

fn hex(rgb: u32) -> iro_ui::rune::Color {
    paint::color(iro_ui::style::Rgba {
        r: ((rgb >> 16) & 0xff) as f32 / 255.0,
        g: ((rgb >> 8) & 0xff) as f32 / 255.0,
        b: (rgb & 0xff) as f32 / 255.0,
        a: 1.0,
    })
}

pub fn page(s: &Lab, column: usize, look: &Look) -> El {
    let c = look.root();
    let dark = c.get("color-scheme").is_some_and(|v| v.contains("dark"));
    let selection = paint::ink(c, "--iro-selection");
    let body = paint::font(c);
    super::opens_with_margin(col().w_full())
        .child(h3(look, "scrollbars"))
        .child(
            row()
                .flex_wrap()
                .gap(12.0)
                .items_start()
                .child(figure(
                    look,
                    scroll_box(look, format!("c{column}-base-scroll"), false),
                    "default",
                    "Point at the area to see the thumb in every style; point at the thumb to grab it.",
                ))
                .child(figure(
                    look,
                    scroll_box(look, format!("c{column}-base-quiet"), true),
                    "data-iro-scroll=\"quiet\"",
                    "The thumb hides until the pointer is over the area.",
                )),
        )
        .child(h3(look, "selection and focus"))
        .child(
            col()
                .gap(12.0)
                .items_start()
                .child(
                    text("Select some of this text to see the selection color.")
                        .font(body)
                        .color(paint::ink(c, "--iro-fg"))
                        .selectable(true)
                        .selection_color(selection)
                        .my(body.size),
                )
                .child(lab_row([
                    plain_button(look, format!("c{column}-base-button"), dark),
                    ring(look, link(look, format!("c{column}-base-link"), "A plain link", body)),
                    plain_input(s, look, column, dark),
                ]))
                .child(note(
                    look,
                    "Press Tab to move the focus ring across these unstyled elements.",
                )),
        )
}
