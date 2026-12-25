//! Counter: a number that marks each change to it, so you notice. The first value shows at once; reduced and off
//! motion switch straight to the new number. Mirrors `web/src/components/counter/Counter.tsx`.

use iro_style::Node;
use iro_style::value::transitions;
use rune::{Anim, Effect, El, Transition, Vec2, text};

use crate::Within;
use crate::paint::{anim, font, ink};

/// A number with tabular digits: `Counter::new("lines", 1240.0)`.
pub struct Counter {
    key: String,
    value: f64,
    format: fn(f64) -> String,
}

impl Counter {
    /// `key` names it among the page's counters, so each new value replaces the last in place.
    pub fn new(key: impl Into<String>, value: f64) -> Counter {
        Counter {
            key: key.into(),
            value,
            format: rounded,
        }
    }

    /// How the number reads (default: rounded, with thousands separators).
    pub fn format(mut self, f: fn(f64) -> String) -> Counter {
        self.format = f;
        self
    }

    // shortcut: a new value lands with the style's bump instead of counting through the numbers between, as the
    // web's 700 ms count does; count once Rune can paint a number that tweens.
    pub fn build(self, within: &impl Within) -> El {
        let c = within
            .computed()
            .child(Node::new(&["span", "iro-counter"]).flag("data-bump", true));
        let shown = (self.format)(self.value);
        let size = c.font_size();
        // Clean settles out of a blur, a little low; the rest swell.
        let bump = c.get("animation").map(|a| transitions(&a, None)).unwrap_or_default();
        let settles = bump.first().is_some_and(|b| b.property.contains("settle"));
        let enter = if settles {
            Effect {
                opacity: 0.55,
                offset: Vec2::new(0.0, 0.12 * size),
                blur: 2.5,
                ..Effect::IDENTITY
            }
        } else {
            Effect::scale(1.32)
        };
        let t = Transition::asymmetric(Transition::identity(), Transition::none());
        text(shown.clone())
            .font(font(&c))
            .color(ink(&c, "color"))
            .key(format!("{}-{shown}", self.key))
            .transition(Transition { insertion: enter, ..t })
            .transition_motion(anim(bump.first().map(|b| (b.duration, b.ease.clone()))), Anim::INSTANT)
    }
}

/// Rounded, with a comma between each three digits.
fn rounded(v: f64) -> String {
    let n = v.round() as i64;
    let digits = n.unsigned_abs().to_string();
    let mut out = String::new();
    for (i, d) in digits.chars().enumerate() {
        if i > 0 && (digits.len() - i).is_multiple_of(3) {
            out.push(',');
        }
        out.push(d);
    }
    if n < 0 { format!("-{out}") } else { out }
}

#[cfg(test)]
mod tests {
    #[test]
    fn rounds_with_separators() {
        assert_eq!(super::rounded(1240.4), "1,240");
        assert_eq!(super::rounded(999.6), "1,000");
        assert_eq!(super::rounded(-1234567.0), "-1,234,567");
        assert_eq!(super::rounded(12.0), "12");
    }
}
