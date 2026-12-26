//! Trace: one bright point runs a lap of the edge, drawing a line of light that shifts from cyan through purple to pink,
//! and the closed line catches the light like a hologram seal.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (950.0, 720.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-trace", "trace.wgsl")
}

pub(super) fn drawn(_p: &Played, look: &Look, _full: bool) -> Drawn {
    let c = look.root();
    let own = ["--iro-cyan", "--iro-purple", "--iro-pink"]
        .into_iter()
        .map(|name| ink(c, name))
        .flat_map(|color| [color.r, color.g, color.b])
        .collect();
    Drawn {
        spec: spec(),
        room: [32.0; 4],
        tint: ink(c, "--iro-cyan"),
        own,
    }
}
