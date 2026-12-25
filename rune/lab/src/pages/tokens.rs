//! Tokens page: every value in the contract, drawn in the picked style so styles can be compared at a glance
//! (`web/lab/pages/TokensPage.tsx`, `tokens.css`).

use iro_ui::Node;
use iro_ui::paint::{self, Looks, decorate};
use iro_ui::rune::{El, col, el, row};
use iro_ui::style::Look;

use super::display::{h3, words};
use super::foundations::figure;
use crate::Lab;
use crate::generated::CONTRACT;

const COLOR_GROUPS: [&str; 7] = ["surfaces", "text", "accent", "status", "palette", "chart", "syntax"];
const SAMPLE: &str = "Sphinx of black quartz, judge my vow";

/// A group's tokens, without `--iro-`, and what each is for.
fn group(name: &str) -> &'static [(&'static str, &'static str)] {
    CONTRACT.iter().find(|(g, _)| *g == name).map_or(&[], |(_, t)| t)
}

/// A sample `span` of `class` with `style` inline, painted as the web's CSS paints it.
fn part(look: &Look, class: &'static str, style: &[(&'static str, String)]) -> Looks {
    let node = style
        .iter()
        .fold(Node::new(&["span", class]), |n, (p, v)| n.style(p, v.clone()));
    Looks::of(look.root(), node)
}

/// A block of `class` (it fills its cell, as a block does), at its own opacity.
fn block(look: &Look, class: &'static str, style: &[(&'static str, String)]) -> El {
    let l = part(look, class, style);
    let fade = l.rest.number("opacity").unwrap_or(1.0);
    decorate(el().w_full(), &l).opacity(fade)
}

/// `lab-swatch`: a 48-point box filled with `background`.
fn swatch(look: &Look, background: String) -> El {
    block(look, "lab-swatch", &[("background-color", background)])
}

/// `lab-bar-sample`: an accent bar `width` wide and `height` tall, no wider than its cell.
fn bar(look: &Look, width: String, height: String) -> El {
    let l = part(look, "lab-bar-sample", &[("width", width), ("height", height)]);
    decorate(el(), &l).max_w_full()
}

/// `lab-shape`: a 72 × 48 card with `style` (its corners, its shadow).
fn shape(look: &Look, style: (&'static str, String)) -> El {
    decorate(el(), &part(look, "lab-shape", &[style]))
}

/// A section's note, under its `h3`: on the web the `h3`'s 8 below collapses into the note's 1em above, where here
/// they'd add up, so the note keeps only what its margin has over the 8.
fn note(look: &Look, words: &str) -> El {
    let above = look.root().length("--iro-text-2xs", 0.0).unwrap_or(11.0);
    super::display::note(look, words).mt((above - 8.0).max(0.0))
}

/// Text in `style`, inline.
fn sample(look: &Look, style: &[(&'static str, String)], words_: &str) -> El {
    let node = style.iter().fold(Node::new(&["p"]), |n, (p, v)| n.style(p, v.clone()));
    words(&look.root().child(node), words_).wrap()
}

/// Text at `size` in a `span`, on a line of the page's own text: the line is as tall as the page's line height at
/// least, the text on its baseline, as the browser draws a smaller `span` in a block.
fn inline_sample(look: &Look, size: String, words_: &str) -> El {
    let strut = words(look.root(), "\u{200b}");
    row()
        .items_baseline()
        .child(strut)
        .child(sample(look, &[("font-size", size)], words_).grow(1.0).min_w(0.0))
}

/// A grid of figures, one per token in the group, each drawn by `draw` from the token's `var()`.
fn grid(look: &Look, name: &str, draw: impl Fn(&str, String) -> El) -> El {
    el().w_full().auto_fill_columns(150.0).gap(12.0).children(
        group(name)
            .iter()
            .map(|(token, about)| figure(look, draw(token, format!("var(--iro-{token})")), token, about)),
    )
}

/// A motion track: pointed at, its dot crosses on the token's duration or easing (or as far as `travel` lets it).
fn track(s: &Lab, look: &Look, key: String, token: &str, value: String) -> El {
    let style = if token.contains("ease") {
        vec![("--lab-ease", value)]
    } else if token.contains("travel") {
        vec![]
    } else {
        vec![("--lab-dur", value)]
    };
    let t = part(look, "lab-track", &style);
    let dot = t.rest.child(Node::new(&["span", "lab-dot"]));
    let travel = match token.contains("travel") {
        true => look.root().number("--iro-travel").unwrap_or(1.0),
        false => 1.0,
    };
    let across = if s.foundations.hovered.as_deref() == Some(key.as_str()) {
        travel
    } else {
        0.0
    };
    let inset = dot.length("top", 0.0).unwrap_or(4.0);
    let size = dot.length("width", 0.0).unwrap_or(16.0);
    let round = dot.length("border-radius", size).unwrap_or(size / 2.0);
    let moves = paint::anim(paint::transition(&dot, "left"));
    let hover = key.clone();
    row()
        .w_full()
        .h(t.rest.length("height", 0.0).unwrap_or(24.0))
        .padding(inset)
        .items_center()
        .fill(paint::ink(&t.rest, "background-color"))
        .radius(t.rest.length("border-top-left-radius", 0.0).unwrap_or(6.0))
        .on_hover_change(move |s: &mut Lab, on, _| {
            s.foundations.hovered = on.then(|| hover.clone());
        })
        .child(el().key(format!("{key}-before")).grow(across).frame_motion(moves))
        .child(
            el().key(format!("{key}-dot"))
                .size(size, size)
                .radius(round)
                .fill(paint::ink(&dot, "background-color"))
                .frame_motion(moves),
        )
        .child(el().key(format!("{key}-after")).grow(1.0 - across).frame_motion(moves))
}

/// `lab-press`: an accent button that lifts under the pointer and gives under a press.
fn press(s: &Lab, look: &Look, key: String) -> El {
    let l = Looks::of(look.root(), Node::new(&["button", "lab-press"]));
    let lifted = s.foundations.hovered.as_deref() == Some(key.as_str());
    let lift = look.root().length("--iro-lift", 0.0).unwrap_or(0.0);
    let hover = key.clone();
    decorate(row().key(key).items_center(), &l)
        .child(words(&l.rest, "Press me"))
        .offset(0.0, if lifted { lift } else { 0.0 })
        .offset_motion(paint::anim(paint::transition(&l.rest, "transform")))
        .on_hover_change(move |s: &mut Lab, on, _| {
            s.foundations.hovered = on.then(|| hover.clone());
        })
}

pub fn page(s: &Lab, column: usize, look: &Look) -> El {
    let mut page = super::opens_with_margin(col().w_full());
    for name in COLOR_GROUPS {
        page = page.child(h3(look, name)).child(grid(look, name, |token, value| {
            // The one that isn't a color: the prompt editor's text size.
            match token.contains("-size") {
                true => inline_sample(look, value, SAMPLE),
                false => swatch(look, value),
            }
        }));
    }

    page = page
        .child(h3(look, "type"))
        .child(
            el().w_full()
                .auto_fill_columns(260.0)
                .gap(12.0)
                .children(group("type").iter().map(|(token, about)| {
                    let value = format!("var(--iro-{token})");
                    let visual = if token.starts_with("font-") {
                        sample(look, &[("font-family", value)], SAMPLE)
                    } else if token.starts_with("text-") {
                        sample(look, &[("font-size", value)], SAMPLE)
                    } else if token.starts_with("weight-") {
                        sample(look, &[("font-weight", value)], SAMPLE)
                    } else {
                        sample(look, &[("line-height", value)], &format!("{SAMPLE}. {SAMPLE}.")).max_w(220.0)
                    };
                    // The sample's `p` keeps 4 below, which collapses with the caption's 4 above on the web.
                    figure(look, visual, token, about)
                })),
        );

    page = page
        .child(h3(look, "shape"))
        .child(grid(look, "shape", |_, radius| shape(look, ("border-radius", radius))))
        .child(h3(look, "size"))
        .child(grid(look, "size", |token, size| {
            let height = if token.contains("control") {
                size.clone()
            } else {
                "12px".into()
            };
            bar(look, size, height)
        }))
        .child(h3(look, "controls"))
        .child(note(
            look,
            "Values one kind of control reads: fields, list rows, picks. Their pages show them at work.",
        ))
        .child(grid(look, "controls", |token, value| {
            let says = |words: &[&str]| words.iter().any(|w| token.contains(w));
            if token.contains("size") {
                inline_sample(look, value, "Aa")
            } else if says(&["pad", "gap", "min", "height", "indent", "rule", "label-width"]) {
                bar(look, value, "12px".into())
            } else if says(&["opacity", "order", "cursor"]) {
                let fade = if token.contains("opacity") { value } else { "1".into() };
                block(
                    look,
                    "lab-swatch",
                    &[("background-color", "var(--iro-fg)".into()), ("opacity", fade)],
                )
            } else {
                swatch(look, value)
            }
        }))
        .child(h3(look, "depth"))
        .child(grid(look, "depth", |_, shadow| shape(look, ("box-shadow", shadow))))
        .child(h3(look, "motion"))
        .child(note(
            look,
            "Hover a track to send its dot across; press the buttons. The Motion page shows them at work.",
        ))
        .child(grid(look, "motion", |token, value| {
            let key = format!("c{column}-token-{token}");
            match token.contains("press") || token.contains("lift") {
                true => row().child(press(s, look, key)),
                false => track(s, look, key, token, value),
            }
        }))
        .child(h3(look, "scroll"))
        .child(note(look, "The scrollbars these make are on the Base page."))
        .child(grid(look, "scroll", |token, value| {
            match token.contains("size") || token.contains("inset") {
                true => bar(look, value, "48px".into()),
                false => swatch(look, value),
            }
        }))
        .child(h3(look, "effects"))
        .child(note(
            look,
            "The backdrop, reveal and burst these color are on the Effects page.",
        ))
        .child(grid(look, "effects", |token, value| {
            if token.contains("strength") {
                swatch(
                    look,
                    format!("color-mix(in oklab, var(--iro-glow-1) {value}, transparent)"),
                )
            } else if token.contains("grain") {
                block(
                    look,
                    "lab-swatch",
                    &[("background-color", "var(--iro-fg)".into()), ("opacity", value)],
                )
            } else {
                swatch(look, value)
            }
        }));
    page
}
