//! Skeleton: a placeholder block while something loads, pulsing slowly. Mirrors
//! `web/src/components/skeleton/Skeleton.tsx`.

use iro_style::Node;
use rune::{El, LoopSpec, el};

use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// The shared pulse (`animations.css`): two seconds, after a wait that keeps quick answers from flashing one.
const PULSE: f64 = 2.0;
const WAIT: f64 = 0.3;

/// A placeholder the size of what's coming: the full row and one line of text by default.
pub struct Skeleton {
    width: Option<Result<f32, f32>>,
    height: Option<f32>,
    circle: bool,
}

impl Skeleton {
    pub fn new() -> Skeleton {
        Skeleton {
            width: None,
            height: None,
            circle: false,
        }
    }

    /// Width in points.
    pub fn width(mut self, w: f32) -> Skeleton {
        self.width = Some(Ok(w));
        self
    }

    /// Width as a share of the row (`0.6` for 60%).
    pub fn width_share(mut self, f: f32) -> Skeleton {
        self.width = Some(Err(f));
        self
    }

    pub fn height(mut self, h: f32) -> Skeleton {
        self.height = Some(h);
        self
    }

    /// Round, for avatars.
    pub fn circle(mut self, on: bool) -> Skeleton {
        self.circle = on;
        self
    }

    // shortcut: clean's slow light crossing every shape at once isn't drawn, and no shape waits 300 ms before it
    // shows; add them once Rune can lay a gradient on the window and hold an entrance.
    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["span", "iro-skeleton"])
            .attr("data-iro-animate", Some("pulse"))
            .attr("data-shape", Some(if self.circle { "circle" } else { "block" }));
        let l = Looks::shown(within.computed(), node);
        let mut e = decorate(el(), &l);
        e = match self.width {
            Some(Ok(w)) => e.w(w),
            Some(Err(f)) => e.w_frac(f),
            None => e.w_full(),
        };
        let h = self.height.unwrap_or_else(|| font(&l.rest).line_height);
        e = e.h(h);
        if self.circle {
            e = e.radius(self.width.and_then(Result::ok).unwrap_or(h).min(h) / 2.0);
        }
        // The style's base color: clean's `--skeleton`, else the field color its sheen starts from.
        let base = if l.rest.get("--skeleton").is_some() {
            ink(&l.rest, "--skeleton")
        } else {
            ink(&l.rest, "--iro-field")
        };
        e = e.fill(base);
        // The shared pulse, where the style keeps it (clean sweeps a light instead).
        if l.rest.get("animation").is_some_and(|a| a.contains("iro-pulse")) {
            // From full to half and back, as `iro-pulse` starts at full.
            e = e.looping(LoopSpec::opacity(PULSE, WAIT, 1.0, 0.5));
        }
        e.a11y_hidden()
    }
}

impl Default for Skeleton {
    fn default() -> Skeleton {
        Skeleton::new()
    }
}
