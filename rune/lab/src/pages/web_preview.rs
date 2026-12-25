//! The WebPreview page: a generated page, and a pretend browser whose address can be edited. Both pages are drawn
//! here, as the web Lab builds its HTML, so nothing waits on the network
//! (`web/src/components/web-preview/WebPreview.lab.tsx`).

use iro_ui::WebPreview;
use iro_ui::rune::{Color, El, TextStyle, col, el, text};
use iro_ui::style::Look;

use super::{hint, lab_stack, section};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let d = &s.developer;
    let address = d.previews[1].current().to_string();
    lab_stack([
        section(look, "HTML"),
        WebPreview::new(format!("c{c}-html"), "Generated page", &d.previews[0])
            .page(generated(
                "Hello",
                "A page built from HTML, in a sandbox.",
                0,
                d.preview_clicked[0],
            ))
            .height(240.0)
            .on_state(|s: &mut Lab| &mut s.developer.previews[0])
            .build(look)
            .self_stretch(),
        section(look, "Address"),
        WebPreview::new(format!("c{c}-site"), "Preview", &d.previews[1])
            .page(generated("You are here", &address, 1, d.preview_clicked[1]))
            .height(240.0)
            .on_navigate(
                |s: &mut Lab| &mut s.developer.previews[1],
                // A new address is a new page: its button starts over.
                |s: &mut Lab, _: &str| s.developer.preview_clicked[1] = false,
            )
            .build(look)
            .self_stretch(),
        hint(
            look,
            "Type an address and press Enter; back and forward step through the ones visited.",
        ),
    ])
    .w_full()
    .max_w(640.0)
}

/// The page the web Lab writes as HTML: a heading, a line and a button, in the page's own colors (black on white,
/// the browser's button), not the Lab's.
fn generated(title: &str, line: &str, at: usize, clicked: bool) -> El {
    let ink = Color::srgb_u8(0, 0, 0);
    let button = el()
        .px(14.0)
        .py(6.0)
        .radius(4.0)
        .fill(Color::srgb_u8(239, 239, 239))
        .border(1.0, Color::srgb_u8(118, 118, 118))
        .hover_fill(Color::srgb_u8(229, 229, 229))
        .child(
            text(if clicked { "Clicked" } else { "Click me" })
                .font(TextStyle::new(15.0, 400.0))
                .color(ink),
        )
        .role("button")
        .on_press(move |s: &mut Lab| s.developer.preview_clicked[at] = true);
    col()
        .items_center()
        .justify_center()
        .fill(Color::srgb_u8(255, 255, 255))
        .child(
            text(title.to_string())
                .font(TextStyle::new(22.0, 700.0))
                .color(ink)
                .mb(8.0),
        )
        .child(
            text(line.to_string())
                .font(TextStyle::new(15.0, 400.0))
                .color(ink)
                .opacity(0.7)
                .mb(16.0),
        )
        .child(button)
}
