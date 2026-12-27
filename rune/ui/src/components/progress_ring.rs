//! ProgressRing: a small circular progress (0–1) in the current text color, for header chips and buttons. With a
//! label it's a progress bar for screen readers; without one it's decoration next to text that says the same.
//! Mirrors `web/src/components/progress-ring/ProgressRing.tsx`.

use std::f32::consts::{FRAC_PI_2, TAU};

use iro_style::Node;
use rune::{El, LineCap, Path, Shape, el};

use crate::Within;
use crate::paint::{Looks, ink};

/// The web's drawing: a ring of radius 8 in a 20-unit box.
const VIEW: f32 = 20.0;
const RADIUS: f32 = 8.0;

/// A ring that fills clockwise from the top: `ProgressRing::new(0.45)`.
pub struct ProgressRing {
    value: f32,
    size: f32,
    label: Option<String>,
}

impl ProgressRing {
    pub fn new(value: f32) -> ProgressRing {
        ProgressRing {
            value,
            size: 20.0,
            label: None,
        }
    }

    /// Width and height in points (default 20).
    pub fn size(mut self, s: f32) -> ProgressRing {
        self.size = s;
        self
    }

    /// What's in progress, for screen readers.
    pub fn label(mut self, l: impl Into<String>) -> ProgressRing {
        self.label = Some(l.into());
        self
    }

    // shortcut: the ring shows its value at once, without the web's draw from the top on arrival and glide to each
    // new value; animate the sweep once Rune can tween a shape's length.
    pub fn build(self, within: &impl Within) -> El {
        let done = self.value.clamp(0.0, 1.0);
        let l = Looks::shown(within.computed(), Node::new(&["span", "iro-progress-ring"]));
        let ring = |names| l.rest.child(Node::new(&["svg"])).child(Node::new(names));
        let (track, fill) = (
            ring(&["circle", "iro-progress-ring-track"]),
            ring(&["circle", "iro-progress-ring-fill"]),
        );
        let width = fill.number("stroke-width").unwrap_or(2.5);
        let faint = track.number("stroke-opacity").unwrap_or(0.2);
        let ink = ink(&l.rest, "color");
        let size = self.size;
        let e = el().w(size).h(size).shape_with(move |_, _| {
            let k = size / VIEW;
            let (center, r, w) = ([size / 2.0; 2], RADIUS * k, width * k);
            let mut under = ink;
            under.a *= faint;
            let s = Shape::new().stroke_path(&Path::arc(center, r, 0.0, TAU), w, LineCap::Butt, under);
            if done > 0.0 {
                s.stroke_path(
                    &Path::arc(center, r, -FRAC_PI_2, -FRAC_PI_2 + TAU * done),
                    w,
                    LineCap::Round,
                    ink,
                )
            } else {
                s
            }
        });
        match self.label {
            Some(name) => e
                .role("progressbar")
                .label(name)
                .a11y_value(format!("{}%", (done * 100.0).round())),
            None => e.a11y_hidden(),
        }
    }
}
