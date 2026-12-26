//! Confetti: two poppers go off at the element's lower corners. Foil, paper and a few ribbons fan out over it, flip and
//! sway as they come down, and fade before they land.

use rune::{Color, ShaderSpec};

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays, in milliseconds: it's decoration, so in full motion only.
pub(in crate::feedback) const MS: f32 = 2400.0;

/// A piece's size, and how far it sways, past where it was fired to.
const PAST: f32 = 34.0;
/// How far the light of a popper going off reaches.
const POP: f32 = 78.0;
/// Steps a pixel takes over the pieces: four cells in each of three depths, for each popper.
const STEPS: f32 = 24.0;
const RIBBONS: f32 = 6.0;

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-confetti", "confetti.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, _full: bool) -> Drawn {
    let c = look.root();
    let fired = fired(p.size);
    let far = fired[0].hypot(fired[1]);
    // How large everything is: the Lab's card is 1.
    let big = (far / 500.0).clamp(0.6, 1.3);
    let mut own = vec![far, fired[0] / far, fired[1] / far, big, STEPS, RIBBONS];
    for (name, shade) in [
        ("--iro-pink", 0.0),
        ("--iro-yellow", 0.14),
        ("--iro-cyan", -0.1),
        ("--iro-purple", 0.07),
        ("--iro-success", -0.18),
    ] {
        // Five shades of a color of the app's own, or five of the look's colors.
        let color = p
            .color
            .map_or_else(|| lively(ink(c, name)), |color| lighter(color, shade));
        own.extend([color.r, color.g, color.b].map(|part| part.clamp(0.0, 1.0)));
    }
    let side = 0.4 * far + PAST;
    Drawn {
        spec: spec(),
        room: [side, far - p.size.1 + PAST, side, POP * big],
        tint: ink(c, "--iro-spark"),
        own,
    }
}

/// How far inward and up the farthest pieces are fired: past the element's top, toward the middle of it.
fn fired((w, h): (f32, f32)) -> [f32; 2] {
    let up = 160.0 + h;
    [(0.32 * w).min(0.8 * up), up]
}

fn lighter(color: Color, by: f32) -> Color {
    let mut lab = color.to_oklab();
    lab[0] += by;
    Color::from_oklab(lab)
}

/// The look's color, bright and full enough for paper: some of its colors are made for text.
fn lively(color: Color) -> Color {
    let mut lab = color.to_oklab();
    lab[0] = lab[0].max(0.72);
    lab[1] *= 1.25;
    lab[2] *= 1.25;
    Color::from_oklab(lab)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_is_fired_past_the_top() {
        for (w, h) in [(110.0, 36.0), (480.0, 320.0), (900.0, 600.0)] {
            let [inward, up] = fired((w, h));
            assert!(up > h + 60.0 && inward < up, "{w} by {h}: {inward}, {up}");
        }
    }
}
