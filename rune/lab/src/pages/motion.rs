//! Motion page: every shared animation, a staggered list and the hover shine, each with a replay button
//! (`web/lab/pages/MotionPage.tsx`, `motion.css`). The column's Motion picker turns them down as an app's setting
//! would.

use iro_ui::rune::{El, col, el};
use iro_ui::style::Look;
use iro_ui::{Animate, Button, Computed, Node, Size, Variant, paint, shine};

use super::display::{h3, lab_card, lab_chip, words};
use super::lab_row;
use crate::Lab;

const ABOUT: [&str; 6] = [
    "Arrivals: popovers, cards, toasts",
    "Something good happened: a bigger bounce",
    "Large surfaces and views",
    "Leaving: quick, never bouncy; remove the element after it",
    "Something new behind the current view",
    "Skeleton placeholders, after 300 ms",
];
const ITEMS: [&str; 6] = ["Sync", "Build", "Lint", "Test", "Pack", "Ship"];

fn space(look: &Look, token: &str, fallback: f32) -> f32 {
    look.root().length(token, 0.0).unwrap_or(fallback)
}

/// A `figure.lab-token.lab-motion`: the demo on a stage at least 96 tall, its name and what it's for, and a button
/// that plays it again. `demo` draws it for a key that changes with every replay.
fn demo(s: &Lab, look: &Look, key: String, name: &str, about: &str, demo: impl FnOnce(String) -> El) -> El {
    let round = s.foundations.rounds.get(&key).copied().unwrap_or(0);
    let caption = look
        .root()
        .child(Node::new(&["figure", "lab-token"]))
        .child(Node::new(&["figcaption"]));
    let replay = key.clone();
    let (code, small) = (
        caption.child(Node::new(&["code"])),
        caption.child(Node::new(&["small"])),
    );
    let line = |c: &Computed| paint::font(c).line_height;
    // The figure is a grid stretched to its row's tallest, which adds what's over alike to its rows (the stage, the
    // caption and the button's), and the caption to its two lines. Each grows from its height on one line, as a grid
    // track grows from its content; a caption that wraps is the row's tallest, with nothing over.
    col()
        .min_w(0.0)
        .gap(space(look, "--iro-space-2", 8.0))
        .items_start()
        .child(
            col()
                .w_full()
                .grow(1.0)
                .flex_basis(96.0)
                .min_h(96.0)
                .justify_center()
                .child(demo(format!("{key}-{round}"))),
        )
        .child(
            col()
                .grow(1.0)
                .flex_basis(line(&code) + line(&small))
                .mt(caption.length("margin-top", 0.0).unwrap_or(0.0))
                .child(words(&code, name).wrap().grow(1.0).flex_basis(line(&code)))
                .child(words(&small, about).wrap().grow(1.0).flex_basis(line(&small))),
        )
        .child(
            col().grow(1.0).flex_basis(space(look, "--iro-control-sm", 28.0)).child(
                Button::new("Replay")
                    .key(format!("{key}-replay"))
                    .size(Size::Sm)
                    .variant(Variant::Ghost)
                    .on_press(move |s: &mut Lab| *s.foundations.rounds.entry(replay.clone()).or_default() += 1)
                    .build(look),
            ),
        )
}

/// `lab-motion-grid`: as many 240-point columns as fit.
fn grid(children: impl IntoIterator<Item = El>) -> El {
    el().w_full().auto_fill_columns(240.0).gap(12.0).children(children)
}

pub fn page(s: &Lab, column: usize, look: &Look) -> El {
    let radius = space(look, "--iro-radius-lg", 10.0);
    let animations = grid(Animate::ALL.iter().zip(ABOUT).map(|(&kind, about)| {
        let name = kind.name();
        demo(
            s,
            look,
            format!("c{column}-motion-{name}"),
            &format!("data-iro-animate=\"{name}\""),
            about,
            |key| {
                let card = lab_card(look.root()).key(key).child(words(look.root(), name));
                kind.index(0).radius(radius).build(look, card)
            },
        )
    }));

    let shine_key = format!("c{column}-motion-shine-card");
    let lit = s.foundations.hovered.as_deref() == Some(shine_key.as_str());
    let stagger = grid([
        demo(
            s,
            look,
            format!("c{column}-motion-stagger"),
            "--iro-index",
            "Each item waits its place times the style's stagger",
            |key| {
                lab_row(ITEMS.iter().enumerate().map(|(i, item)| {
                    let chip = lab_chip(look.root())
                        .key(format!("{key}-{i}"))
                        .child(words(look.root(), item));
                    Animate::Pop.index(i).build(look, chip)
                }))
            },
        ),
        demo(
            s,
            look,
            format!("c{column}-motion-shine"),
            "data-iro-shine",
            "A light sweeps across on hover",
            |key| {
                let hover = shine_key.clone();
                let card = lab_card(look.root())
                    .key(key)
                    .child(words(look.root(), "Point at me"))
                    .on_hover_change(move |s: &mut Lab, on, _| {
                        s.foundations.hovered = on.then(|| hover.clone());
                    });
                shine(look, card, lit, radius)
            },
        ),
    ]);

    super::opens_with_margin(col().w_full())
        .child(h3(look, "animations"))
        .child(animations)
        .child(h3(look, "stagger and shine"))
        .child(stagger)
}
