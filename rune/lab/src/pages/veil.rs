//! Veil's page: over placeholder pictures and colorful tiles, full, compact and off, then larger; press one to reveal
//! it, and the button veils them again (`web/src/components/veil/Veil.lab.tsx`).

use std::f32::consts::PI;

use iro_ui::paint::ink;
use iro_ui::rune::{El, col, el};
use iro_ui::style::{Computed, Look};
use iro_ui::{Button, Size, Veil};

use super::{lab_row, lab_stack};
use crate::Lab;

/// The tiles' colorful art: `linear-gradient(135deg, pink, orange 50%, cyan)`.
fn art(c: &Computed) -> El {
    el().w_full().h_full().linear_gradient(
        0.75 * PI,
        [
            (0.0, ink(c, "--iro-pink")),
            (0.5, ink(c, "--iro-orange")),
            (1.0, ink(c, "--iro-cyan")),
        ],
    )
}

// shortcut: drawn inline until PlaceholderArt is here (a two-color wash, not its seeded picture); switch to it after
// the merge.
fn picture(c: &Computed, seed: usize) -> El {
    let [a, b] = [
        ["--iro-blue", "--iro-pink"],
        ["--iro-green", "--iro-yellow"],
        ["--iro-purple", "--iro-cyan"],
    ][seed];
    el().w_full()
        .h_full()
        .linear_gradient(0.75 * PI, [(0.0, ink(c, a)), (1.0, ink(c, b))])
}

fn tile(look: &Look, w: f32, h: f32, radius: &str, veil: El) -> El {
    let r = look.root().length(radius, 0.0).unwrap_or(8.0);
    col().size(w, h).clip_rounded(r).child(veil)
}

pub fn page(s: &Lab, look: &Look) -> El {
    let on = s.display.veiled;
    // Veil `i`, veiled while the veils are on and it isn't revealed.
    let veil = |i: usize, off: bool| {
        Veil::new(on && !off && !s.display.revealed[i]).on_reveal(move |s: &mut Lab| s.display.revealed[i] = true)
    };
    let small = [(false, false), (true, false), (false, true)]
        .into_iter()
        .enumerate()
        .map(|(i, (compact, off))| {
            let v = if compact { veil(i, off).compact() } else { veil(i, off) };
            tile(
                look,
                112.0,
                128.0,
                "--iro-radius-md",
                v.build(look, move |c| picture(c, i)),
            )
        });
    lab_stack([
        lab_row(small),
        lab_row([
            tile(
                look,
                180.0,
                120.0,
                "--iro-radius-lg",
                veil(3, false).build(look, |c| art(c)),
            ),
            tile(
                look,
                90.0,
                90.0,
                "--iro-radius-lg",
                veil(4, false).compact().build(look, |c| art(c)),
            ),
        ]),
        Button::new(if on { "Turn the veil off" } else { "Turn the veil on" })
            .size(Size::Sm)
            .on_press(|s: &mut Lab| {
                // Turning it off and on again veils them again.
                s.display.veiled = !s.display.veiled;
                s.display.revealed = [false; 5];
            })
            .build(look),
    ])
}
