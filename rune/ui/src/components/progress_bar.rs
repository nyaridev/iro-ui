//! ProgressBar: how far along something is, from 0 to 1, or unknown (a sliding bar). With segments it's a row of
//! ticks instead, filled up to the value (coverage, steps done). Mirrors
//! `web/src/components/progress-bar/ProgressBar.tsx`.

use std::f32::consts::FRAC_PI_2;

use iro_style::value::transitions;
use iro_style::{Computed, Node};
use rune::{El, LoopSpec, Spring, el, row};

use crate::Within;
use crate::paint::{Looks, decorate, easing, ink, transition};

/// The fill's color; `Accent` by default.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ProgressTone {
    #[default]
    Accent,
    Success,
    Danger,
}

/// A progress bar: `ProgressBar::new(Some(0.42)).label("Download")`.
pub struct ProgressBar {
    value: Option<f32>,
    tone: ProgressTone,
    small: bool,
    label: Option<String>,
    segments: Option<usize>,
}

impl ProgressBar {
    /// 0 to 1, or `None` while how far along isn't known.
    pub fn new(value: Option<f32>) -> ProgressBar {
        ProgressBar {
            value,
            tone: ProgressTone::default(),
            small: false,
            label: None,
            segments: None,
        }
    }

    pub fn tone(mut self, t: ProgressTone) -> ProgressBar {
        self.tone = t;
        self
    }

    /// The small size.
    pub fn small(mut self, on: bool) -> ProgressBar {
        self.small = on;
        self
    }

    /// What's in progress, for screen readers.
    pub fn label(mut self, l: impl Into<String>) -> ProgressBar {
        self.label = Some(l.into());
        self
    }

    /// Draws this many ticks, filled up to the value, instead of one bar.
    pub fn segments(mut self, n: usize) -> ProgressBar {
        self.segments = Some(n);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let share = self.value.map(|v| v.clamp(0.0, 1.0));
        let tone = match self.tone {
            ProgressTone::Accent => "accent",
            ProgressTone::Success => "success",
            ProgressTone::Danger => "danger",
        };
        let node = Node::new(&["div", "iro-progress"])
            .attr("data-tone", Some(tone))
            .attr("data-size", Some(if self.small { "sm" } else { "md" }))
            .flag("data-segments", self.segments.is_some());
        let l = Looks::shown(within.computed(), node);
        let t = l.part(Node::new(&["div", "iro-progress-track"]));
        let mut track = decorate(row(), &t);
        match self.segments {
            Some(n) => {
                if let Some(g) = capped_gap(&t.rest) {
                    track = track.gap(g);
                }
                let filled = (share.unwrap_or(0.0) * n as f32).round() as usize;
                for i in 0..n {
                    let s = t.part(Node::new(&["span", "iro-progress-segment"]).flag("data-filled", i < filled));
                    let mut tick = decorate(el(), &s).self_stretch().radius(999.0);
                    // Clean's ticks still to come stand lower (`scaleY(0.65)`), and stand up as they fill.
                    if let Some(y) = scale_y(&s.rest) {
                        tick = tick.scale_xy(1.0, y);
                    }
                    if let Some((d, _)) = transition(&s.rest, "transform") {
                        tick = tick.motion(Spring::new(d, 0.0));
                    }
                    track = track.child(tick);
                }
            }
            None => {
                let radius = t.rest.length("border-top-left-radius", 0.0).unwrap_or(999.0);
                track = track.clip_rounded(radius);
                let bar =
                    t.part(Node::new(&["div", "iro-progress-indicator"]).flag("data-indeterminate", share.is_none()));
                track = track.child(match share {
                    Some(v) => {
                        let mut fill = decorate(el(), &bar).w_frac(v).h_full().radius(radius);
                        if let Some((d, _)) = transition(&bar.rest, "width") {
                            fill = fill.motion(Spring::new(d, 0.0));
                        }
                        fill
                    }
                    None => sliding(&bar.rest, &l.rest, radius),
                });
            }
        }
        let mut e = decorate(row(), &l).child(track.grow(1.0)).role("progressbar");
        if let Some(name) = self.label {
            e = e.label(name);
        }
        if let Some(v) = share {
            e = e.a11y_value(format!("{}%", (v * 100.0).round()));
        }
        e
    }
}

/// Unknown progress: a short bar that slides across the track on the style's loop; when motion only fades, it fills
/// the track and pulses.
fn sliding(c: &Computed, root: &Computed, radius: f32) -> El {
    let fill = ink(root, "--progress-fill");
    let moves = c.number("--iro-move").unwrap_or(1.0);
    let width = match c.get("width").and_then(|w| iro_style::value::dim(&w)) {
        Some(d) if d.pct > 0.0 => d.pct / 100.0,
        _ => 0.35,
    };
    let anim = c.get("animation").map(|a| transitions(&a, None)).unwrap_or_default();
    let (period, curve) = anim
        .first()
        .map_or((1.1, None), |a| (f64::from(a.duration), Some(easing(&a.ease))));
    let mut e = el().w_frac(width).h_full().radius(radius);
    // Clean's streak comes out of nothing at its tail; the rest are one color.
    e = if c.get("background-image").is_some_and(|b| b.contains("gradient")) {
        let mut tail = fill;
        tail.a *= 1.0 - moves;
        e.linear_gradient(FRAC_PI_2, [(0.0, tail), (0.85, fill)])
    } else {
        e.fill(fill)
    };
    if moves == 0.0 {
        return e.w_full().looping(LoopSpec::opacity(period, 0.0, 0.5, 1.0));
    }
    // shortcut: how far each loop slides comes from its keyframes (`iro-progress-slide` to 300%, clean's
    // `clean-progress-pass` to 200%), which the cascade doesn't read; read them once it does.
    let to = if anim.first().is_some_and(|a| a.property.contains("pass")) {
        2.0
    } else {
        3.0
    };
    let mut slide = LoopSpec::slide(period, [-1.0, 0.0], [to, 0.0]);
    if let Some(c) = curve {
        slide = slide.easing(c);
    }
    e.looping(slide)
}

/// Clean's `gap: min(6px, 1.5%)`, which the cascade can't settle without the track's width: its fixed cap.
// shortcut: a track under 400 pt keeps the 6 pt gap where the web's narrows; resolve it against the laid-out width
// once Rune lays a gap out from a share.
fn capped_gap(c: &Computed) -> Option<f32> {
    let g = c.get("column-gap")?;
    let args = g.trim().strip_prefix("min(")?.strip_suffix(')')?;
    args.split(',')
        .filter_map(iro_style::value::dim)
        .find(|d| d.pct == 0.0)
        .map(|d| d.px(c.font_size(), 0.0))
}

/// `transform: scaleY(…)`.
fn scale_y(c: &Computed) -> Option<f32> {
    let t = c.get("transform")?;
    let inner = t.trim().strip_prefix("scaleY(")?.strip_suffix(')')?;
    iro_style::value::number(inner)
}
