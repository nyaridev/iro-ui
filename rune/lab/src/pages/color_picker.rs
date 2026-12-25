//! ColorPicker's page: with presets, small in a Field, and turned off
//! (`web/src/components/color-picker/ColorPicker.lab.tsx`).

use iro_ui::rune::{El, el, text};
use iro_ui::style::Look;
use iro_ui::{ColorPicker, Field, Size, paint};

use super::{lab_row, lab_stack, section};
use crate::Lab;

const PRESETS: [&str; 8] = [
    "#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948",
];

/// `lab-chip`: a small tile with a 1px edge, here in the picked color.
fn chip(look: &Look, words: &str, edge: &str) -> El {
    let root = look.root();
    let px = |name: &str, fallback: f32| root.length(name, 0.0).unwrap_or(fallback);
    let edge = iro_ui::style::Node::new(&["span"]).style("border-top-color", edge);
    let edge = root.child(edge);
    el().pl(px("--iro-space-3", 12.0))
        .pr(px("--iro-space-3", 12.0))
        .pt(px("--iro-space-1", 4.0))
        .pb(px("--iro-space-1", 4.0))
        .fill(paint::ink(root, "--iro-surface-2"))
        .border(1.0, paint::ink(&edge, "border-top-color"))
        .radius(px("--iro-radius-md", 6.0))
        .child(
            text(words.to_string())
                .font(paint::font(root))
                .color(paint::ink(root, "color")),
        )
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let i = &s.inputs;
    let key = |name: &str| format!("c{c}-{name}");
    let label = ColorPicker::new(key("color-label"), &i.label_color, &i.colors[c][0])
        .label("Label color")
        .swatches(&PRESETS)
        .on_change(
            move |s: &mut Lab| &mut s.inputs.colors[c][0],
            |s: &mut Lab, v| s.inputs.label_color = v,
        )
        .build(look, layer);
    let accent = Field::new("Accent").build(look, &["button", "iro-select", "iro-color-picker"], |f, name| {
        ColorPicker::new(key("color-accent"), &i.accent_color, &i.colors[c][1])
            .size(Size::Sm)
            .label(name)
            .on_change(
                move |s: &mut Lab| &mut s.inputs.colors[c][1],
                |s: &mut Lab, v| s.inputs.accent_color = v,
            )
            .build(f, layer)
    });
    let locked = ColorPicker::new(key("color-locked"), "#1baf7a", &i.colors[c][2])
        .label("Locked color")
        .disabled(true)
        .build(look, layer);
    lab_stack([
        section(look, "With presets (click to open)"),
        lab_row([label, chip(look, "Label", &i.label_color)]),
        section(look, "In a Field, small"),
        accent,
        section(look, "Turned off"),
        locked,
    ])
}
