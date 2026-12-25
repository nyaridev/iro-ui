//! Collapsible's page: as a stage header (icon, summary, switch, a slider and a number inside), switched off, inset,
//! on the base surface and tinted; then plain, with a summary and a switch, and inset
//! (`web/src/components/collapsible/Collapsible.lab.tsx`).

use iro_ui::rune::{El, col};
use std::rc::Rc;

use iro_ui::style::{Computed, Look, Node};
use iro_ui::{Collapsible, CollapsibleTone, Field, FieldLayout, InheritField, NumberField, Panel, Slider, icons};

use super::display::words;
use super::lab_stack;
use crate::Lab;

/// The section `i` of the page, opened and shut by its header.
fn fold<'a>(s: &Lab, c: usize, i: usize, title: &str) -> Collapsible<'a> {
    Collapsible::new(format!("c{c}-fold-{i}"), title, s.display.folds[i])
        .on_toggle(move |s: &mut Lab| s.display.folds[i] = !s.display.folds[i])
}

/// A `<p>` in the second text color, without margins: what most sections hold here.
fn say(c: &Rc<Computed>, text: &str) -> El {
    let p = c.child(Node::new(&["p"]).style("color", "var(--iro-fg-2)"));
    words(&p, text)
}

/// Steps (0) or Minutes (1), bound to column `c`'s typing.
fn number(s: &Lab, c: usize, i: usize, max: f64) -> NumberField<'_> {
    let t = c * 2 + i;
    NumberField::new(format!("c{c}-number-{i}"), &s.display.typing[t])
        .value(s.display.numbers[i])
        .min(1.0)
        .max(max)
        .on_change(
            move |s: &mut Lab| &mut s.display.typing[t],
            move |s: &mut Lab, v| s.display.numbers[i] = v,
        )
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let d = &s.display;
    let stage = fold(s, c, 0, "Hires fix")
        .icon(&icons::SCALE_UP)
        .summary("1.5× → 1248×1824 · 4x-UltraSharp · denoise 0.38")
        .enabled(d.stage, "Enable Hires fix", |s: &mut Lab| {
            s.display.stage = !s.display.stage
        })
        .body(|b| {
            col()
                .gap(12.0)
                .child(
                    Slider::new(format!("c{c}-denoise"), d.denoise)
                        .label("Denoise")
                        .range(0.0, 1.0)
                        .step(0.01)
                        .on_change(|s: &mut Lab, v| s.display.denoise = v)
                        .build(b),
                )
                .child(
                    InheritField::new(format!("c{c}-steps-link"), Field::new("Steps"), "28", d.own_steps)
                        .on_toggle(|s: &mut Lab| s.display.own_steps = !s.display.own_steps)
                        .build(b, &["span", "iro-number-field"], |f, name| {
                            number(s, c, 0, 100.0).label(name).build(f)
                        }),
                )
        })
        .build(look);
    let side = col()
        .gap(12.0)
        .child(
            fold(s, c, 1, "ADetailer")
                .icon(&icons::FACE_SCAN)
                .summary("2 units · Face, Hands")
                .enabled(d.adetailer, "Enable ADetailer", |s: &mut Lab| {
                    s.display.adetailer = !s.display.adetailer
                })
                .body(|b| say(b, "Body"))
                .build(look),
        )
        .child(
            fold(s, c, 2, "Plain collapsible")
                .icon(&icons::FLOW)
                .summary("No switch")
                .tone(CollapsibleTone::Inset)
                .body(|b| say(b, "Body"))
                .build(look),
        )
        .child(
            fold(s, c, 3, "Base tone")
                .icon(&icons::SLIDERS)
                .summary("The darker panel, so fields stand out")
                .tone(CollapsibleTone::Base)
                .body(|b| say(b, "Body"))
                .build(look),
        )
        .child(Panel::new().build(look, |p| say(p, "A panel: border, hairline highlight, large corners")))
        .child(
            Panel::new()
                .info(true)
                .build(look, |p| say(p, "Panel tone=\"info\": what came from somewhere else")),
        )
        .child(
            fold(s, c, 4, "Info tone")
                .icon(&icons::GLOBE)
                .summary("About this model")
                .tone(CollapsibleTone::Info)
                .body(|b| say(b, "Body"))
                .build(look),
        );
    let minutes = d.numbers[1].map_or("?".to_string(), |m| m.to_string());
    let plain = lab_stack([
        fold(s, c, 5, "Advanced")
            .body(|b| words(b, "Anything that most people never need to touch.").wrap())
            .build(look),
        fold(s, c, 6, "Auto-save")
            .summary(if d.autosave {
                format!("every {minutes} min · 10 versions")
            } else {
                "off".into()
            })
            .enabled(d.autosave, "Save automatically", |s: &mut Lab| {
                s.display.autosave = !s.display.autosave
            })
            .body(|b| {
                Field::new("Minutes")
                    .layout(FieldLayout::Left)
                    .build(b, &["span", "iro-number-field"], |f, name| {
                        number(s, c, 1, 60.0).label(name).build(f)
                    })
            })
            .build(look),
        fold(s, c, 7, "Inset section")
            .tone(CollapsibleTone::Inset)
            .body(|b| words(b, "Sits inside a card without stacking a second raised surface.").wrap())
            .build(look),
    ])
    .items_stretch()
    .w_full()
    .max_w(480.0);
    // The web's grid of two columns wraps to one here: the page's column is narrower than 2 × 20rem.
    lab_stack([col().gap(16.0).items_stretch().w_full().child(stage).child(side), plain]).w_full()
}
