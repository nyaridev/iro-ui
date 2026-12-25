//! Tour's page: a Tour over three parts of the page, whose last step has no target and sits in the middle, and a
//! short sample tour over a button and a line of text (`web/src/components/tour/Tour.lab.tsx`).

use iro_ui::rune::{El, Tx};
use iro_ui::style::Look;
use iro_ui::{Button, Tour, TourPlacement, TourState, TourStep, Variant, icons};

use super::floating::{State, lab_card, words};
use super::{hint, lab_row, lab_stack};
use crate::Lab;

fn steps(c: usize) -> [TourStep; 4] {
    [
        TourStep::new(
            format!("c{c}-tour-start"),
            "Start here",
            "This button starts the tour again any time.",
        ),
        TourStep::new(
            format!("c{c}-tour-editor"),
            "Write something",
            "Start with a title; you can change it any time.",
        ),
        TourStep::new(
            format!("c{c}-tour-publish"),
            "Publish",
            "Share it. Readers see it right away.",
        )
        .placement(TourPlacement::Right),
        TourStep::new(
            format!("c{c}-tour-nowhere"),
            "That's it",
            "Steps without a target show here, in the middle.",
        ),
    ]
}

fn sample(c: usize) -> [TourStep; 2] {
    [
        TourStep::new(
            format!("c{c}-tour-sample"),
            "This button",
            "Each step highlights one part and says what it does.",
        ),
        TourStep::new(
            format!("c{c}-tour-sample-2"),
            "And this text",
            "Arrow keys move, Escape skips, Done finishes.",
        ),
    ]
}

/// A column's tour in the page's state, as a lens the handlers can copy.
fn lens(
    c: usize,
    pick: fn(&mut State, usize) -> &mut TourState,
) -> impl for<'b> Fn(&'b mut Lab) -> &'b mut TourState + Copy {
    move |s: &mut Lab| pick(&mut s.floating, c)
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let main = lens(c, |f, c| &mut f.tour[c]);
    let short = lens(c, |f, c| &mut f.sample_tour[c]);
    let (key, sample_key) = (format!("c{c}-tour"), format!("c{c}-sample-tour"));
    Tour::new(key.clone(), &s.floating.tour[c], &steps(c))
        .on_change(main, |s: &mut Lab, finished| {
            s.floating.tour_result = if finished { "finished" } else { "skipped" }
        })
        .build(look, layer);
    Tour::new(sample_key.clone(), &s.floating.sample_tour[c], &sample(c))
        .on_change(short, |_: &mut Lab, _| {})
        .build(look, layer);

    let start = Button::new("Start a sample tour")
        .icon(&icons::PLAY)
        .on_press(move |s: &mut Lab, tx: &mut Tx| s.floating.sample_tour[c].open(&sample_key, tx))
        .build(look);
    let line = words(
        look,
        "Highlights a part of the page with a card next to it.",
        "--iro-text-xs",
        "--iro-fg-3",
    );
    let take = Button::new("Take the tour")
        .on_press(move |s: &mut Lab, tx: &mut Tx| s.floating.tour[c].open(&key, tx))
        .build(look);
    lab_stack([
        lab_row([
            Tour::target(start, format!("c{c}-tour-sample"), short),
            Tour::target(line, format!("c{c}-tour-sample-2"), short),
        ]),
        Tour::target(take, format!("c{c}-tour-start"), main),
        Tour::target(
            lab_card(look, "Quarterly plan: goals, owners and dates").max_w(320.0),
            format!("c{c}-tour-editor"),
            main,
        ),
        Tour::target(
            Button::new("Publish").variant(Variant::Primary).build(look),
            format!("c{c}-tour-publish"),
            main,
        ),
        hint(
            look,
            &format!(
                "Tour: {}. → or Enter go on, ← goes back, Escape skips.",
                s.floating.tour_result
            ),
        ),
    ])
}
