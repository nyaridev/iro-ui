//! The feedbacks a shader draws over the element itself, one file each: its `.rs` says how long it plays and how far
//! past the element it reaches; its `.wgsl` gives `fn effect(px) -> vec4<f32>`, as a window
//! effect does (`window_effect/head.wgsl` lists what it can read). `edge.wgsl` is for what follows the edge or stands
//! behind it, `shine.wgsl` for light.

use rune::{Color, ShaderSpec};

use super::{Feedback, Played};
use iro_style::Look;

pub(super) mod bounce;
pub(super) mod burst;
pub(super) mod confetti;
pub(super) mod echo;
pub(super) mod flash;
pub(super) mod freeze;
pub(super) mod heartbeat;
pub(super) mod level_up;
pub(super) mod pulse;
pub(super) mod sakura;
pub(super) mod scan;
pub(super) mod shake;
pub(super) mod shred;
pub(super) mod success;
pub(super) mod tap;
pub(super) mod trace;
pub(super) mod unlock;
pub(super) mod whoosh;
pub(super) mod wiggle;
pub(super) mod zap;

/// A feedback set to play on one element.
pub(super) struct Drawn {
    pub spec: ShaderSpec,
    /// How far past the element it draws: left, top, right and bottom.
    pub room: [f32; 4],
    /// Its own color, `tinted()` in the shader.
    pub tint: Color,
    /// Its own params, `own(k)` in the shader: 28 at most.
    pub own: Vec<f32>,
}

/// `$file`s as a whole shader: the noise, the window effects' head, the effect after what it shares, and what draws it.
macro_rules! spec {
    ($name:literal, $($file:literal),+) => {
        crate::paint::shader(
            $name,
            concat!(
                include_str!("../../noise.wgsl"),
                include_str!("../../window_effect/head.wgsl"),
                $(include_str!($file),)+
                include_str!("../../window_effect/main.wgsl")
            ),
        )
    };
}
use spec;

/// `p` as its shader draws it.
pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    match p.kind {
        Feedback::Success => success::drawn(p, look, full),
        Feedback::Pulse => pulse::drawn(p, look, full),
        Feedback::Trace => trace::drawn(p, look, full),
        Feedback::Bounce => bounce::drawn(p, look, full),
        Feedback::Shake => shake::drawn(p, look, full),
        Feedback::Wiggle => wiggle::drawn(p, look, full),
        Feedback::Tap => tap::drawn(p, look, full),
        Feedback::Flash => flash::drawn(p, look, full),
        Feedback::Heartbeat => heartbeat::drawn(p, look, full),
        Feedback::Burst => burst::drawn(p, look, full),
        Feedback::Confetti => confetti::drawn(p, look, full),
        Feedback::Sakura => sakura::drawn(p, look, full),
        Feedback::Echo => echo::drawn(p, look, full),
        Feedback::Scan => scan::drawn(p, look, full),
        Feedback::Freeze => freeze::drawn(p, look, full),
        Feedback::Zap => zap::drawn(p, look, full),
        Feedback::Whoosh => whoosh::drawn(p, look, full),
        Feedback::Shred => shred::drawn(p, look, full),
        Feedback::Unlock => unlock::drawn(p, look, full),
        Feedback::LevelUp => level_up::drawn(p, look, full),
    }
}

pub(super) fn specs() -> [ShaderSpec; 20] {
    [
        success::spec(),
        pulse::spec(),
        trace::spec(),
        bounce::spec(),
        shake::spec(),
        wiggle::spec(),
        tap::spec(),
        flash::spec(),
        heartbeat::spec(),
        burst::spec(),
        confetti::spec(),
        sakura::spec(),
        echo::spec(),
        scan::spec(),
        freeze::spec(),
        zap::spec(),
        whoosh::spec(),
        shred::spec(),
        unlock::spec(),
        level_up::spec(),
    ]
}

#[cfg(test)]
mod tests {
    use iro_style::{Settings, Style};
    use rune::Live;

    use super::*;

    /// The head's params come first, and Rune ignores what's past the 64 a shader takes.
    #[test]
    fn every_feedback_has_room_and_params_a_shader_can_take_at_any_size() {
        for &style in Style::ALL {
            let look = Look::new(style, Settings::default());
            for feedback in Feedback::ALL {
                for (w, h) in [(1.0, 1.0), (110.0, 36.0), (484.0, 320.0), (1600.0, 1000.0)] {
                    let p = feedback.play(1).size(w, h).radius(12.0).progress(&Live::new(0.5));
                    for full in [true, false] {
                        let d = drawn(&p, &look, full);
                        assert!(d.own.len() <= 28, "{feedback:?}: {} params", d.own.len());
                        assert!(d.own.iter().all(|v| v.is_finite()), "{feedback:?} at {w} by {h}");
                        assert!(
                            d.room.iter().all(|r| r.is_finite() && *r >= 0.0),
                            "{feedback:?} at {w} by {h}"
                        );
                    }
                }
            }
        }
    }
}
