//! Burst: a small firework goes off behind the element. Light swells around it, sparks shoot out from its outline in
//! uneven clusters, slow in the air, fall and burn out one by one, and a few four-pointed glints twinkle on after them.

use rune::{Color, ShaderSpec};

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays, in milliseconds: it's decoration, so in full motion only.
pub(in crate::feedback) const MS: f32 = 1100.0;

/// How far the farthest spark has fallen by the end, against how far it flies.
const FALL: f32 = 0.7;
/// A glint's arms, and the soft light around a spark, past where it is.
const PAST: f32 = 18.0;
/// Points of outline to each spark, and the most sparks one pixel looks at.
const APART: f32 = 11.0;
const MOST: f32 = 37.0;
/// How many sparks' stretches one can leave from its own, to leave in a cluster.
const STRAY: f32 = 4.0;
/// Glints that twinkle on as the sparks go out.
const GLINTS: f32 = 6.0;

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-burst", "burst.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, _full: bool) -> Drawn {
    let reach = reach(p.size);
    let (apart, looks) = spacing(reach);
    let c = look.root();
    let mut own = vec![reach, reach * FALL, apart, looks];
    // Two more colors beside the spark's: the look's own where they have some color, else its blue and yellow.
    for (name, plain) in [("--iro-glow-2", "--iro-blue"), ("--iro-accent", "--iro-yellow")] {
        let color = ink(c, name);
        let color = if colorful(color) { color } else { ink(c, plain) };
        let color = p.color.unwrap_or(color);
        own.extend([color.r, color.g, color.b]);
    }
    own.push(GLINTS);
    let side = reach + PAST;
    Drawn {
        spec: spec(),
        room: [side, side, side, side + reach * FALL],
        tint: ink(c, "--iro-spark"),
        own,
    }
}

/// How far the farthest spark flies: more off a window than off a button, but not in proportion.
fn reach((w, h): (f32, f32)) -> f32 {
    (36.0 + 0.15 * w.min(h)).min(110.0)
}

/// Points of outline to each spark, and how many of them can be seen from one place: those that left the outline
/// within reach of it, both ways. A spark ends up at most 1.45 times its reach along the outline from where it left,
/// falling down a side; its glow takes the rest.
fn spacing(reach: f32) -> (f32, f32) {
    let near = 1.5 * reach + 12.0;
    let apart = APART.max(2.0 * near / (MOST - 1.0 - 2.0 * STRAY));
    (apart, 2.0 * ((near / apart).ceil() + STRAY) + 1.0)
}

fn colorful(c: Color) -> bool {
    let lab = c.to_oklab();
    lab[1].hypot(lab[2]) > 0.05
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_pixel_looks_at_every_spark_near_it_and_few_more() {
        for size in [(110.0, 36.0), (480.0, 317.0), (900.0, 600.0), (3000.0, 2000.0)] {
            let reach = reach(size);
            let (apart, looks) = spacing(reach);
            assert!(looks <= MOST, "{size:?}: {looks}");
            let seen = ((looks - 1.0) / 2.0 - STRAY) * apart;
            assert!(seen >= reach * 1.45, "{size:?}: {seen}");
        }
    }
}
