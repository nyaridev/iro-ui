//! Reasoning: what the assistant thought before answering, folded under one line. While it streams the line shimmers
//! "Thinking…" and the body is open; once done it says how long it took and folds, unless the reader opened or closed
//! it themselves. Mirrors `web/src/components/reasoning/Reasoning.tsx` (Base UI's collapsible).

use iro_style::Node;
use rune::{El, col, row, text};

use super::collapsible::unfold;
use super::glyph_of;
use super::shimmer::shimmer;
use crate::paint::{Looks, anim, decorate, font, ink, transition};
use crate::{Within, headless, icons};

type Toggle = Box<dyn FnOnce(headless::Disclosure) -> headless::Disclosure>;

/// A folding block of the assistant's reasoning: `Reasoning::new("think", THOUGHT).streaming(true)`.
pub struct Reasoning {
    key: String,
    body: String,
    streaming: bool,
    duration: Option<f64>,
    label: Option<String>,
    open: Option<bool>,
    toggle: Option<Toggle>,
}

impl Reasoning {
    /// `body` is the thinking.
    pub fn new(key: impl Into<String>, body: impl Into<String>) -> Reasoning {
        Reasoning {
            key: key.into(),
            body: body.into(),
            streaming: false,
            duration: None,
            label: None,
            open: None,
            toggle: None,
        }
    }

    /// Still thinking: the line shimmers and the body stays open.
    pub fn streaming(mut self, on: bool) -> Reasoning {
        self.streaming = on;
        self
    }

    /// How long it took, in seconds, for the line once done.
    pub fn duration(mut self, seconds: f64) -> Reasoning {
        self.duration = Some(seconds);
        self
    }

    /// The line's words, in place of "Thinking…" and "Thought for 12 s".
    pub fn label(mut self, l: impl Into<String>) -> Reasoning {
        self.label = Some(l.into());
        self
    }

    /// The reader's choice once they've opened or closed it; `None` follows the stream (open while thinking).
    pub fn open(mut self, open: Option<bool>) -> Reasoning {
        self.open = open;
        self
    }

    /// Called with the new open state when the reader flips it; keep it and pass it to [`Self::open`].
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S, bool) + 'static) -> Reasoning {
        let next = !self.open.unwrap_or(self.streaming);
        self.toggle = Some(Box::new(move |d: headless::Disclosure| {
            d.on_toggle(move |s: &mut S| f(s, next))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let open = self.open.unwrap_or(self.streaming);
        let words = self
            .label
            .clone()
            .unwrap_or_else(|| label(self.streaming, self.duration));
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-reasoning"]));
        let t = Looks::of(
            &l.rest,
            Node::new(&["button", "iro-reasoning-trigger"]).flag("data-panel-open", open),
        );
        let svg = Node::new(&["svg", "iro-icon", "iro-glyph"]);
        let line = if self.streaming {
            shimmer(&t.rest.slot(1, 3, None), Node::new(&["span", "iro-shimmer"]), &words)
        } else {
            let span = t.rest.slot(1, 3, None).child(Node::new(&["span"]));
            text(words.clone()).font(font(&span)).color(ink(&span, "color"))
        };
        let mut face = decorate(row(), &t)
            .child(glyph_of(&t, svg.clone().nth(0, 3), &icons::LIGHTBULB, 16.0))
            .child(line)
            .child(turned(
                &t,
                glyph_of(&t, svg.clone().nth(2, 3), &icons::CHEVRON_DOWN, 16.0),
                svg.nth(2, 3),
            ));
        if t.rest.is("display", "inline-flex") {
            face = face.self_start();
        }
        let mut d = headless::Disclosure::new(self.key.clone(), open)
            .label(words)
            .trigger(face);
        if let Some(f) = self.toggle {
            d = f(d);
        }
        if open {
            let p = l.part(Node::new(&["div", "iro-reasoning-panel"]).flag("data-open", true));
            let b = p.part(Node::new(&["div", "iro-reasoning-body"]));
            let body = text(self.body).font(font(&b.rest)).color(ink(&b.rest, "color")).wrap();
            d = d.content(unfold(
                decorate(col(), &p),
                &p.rest,
                decorate(col(), &b).child(body),
                &b.rest,
            ));
        }
        let (trigger, panel) = d.build_parts();
        decorate(col(), &l).child(trigger).children(panel).key(self.key)
    }
}

/// The line's words by default.
fn label(streaming: bool, duration: Option<f64>) -> String {
    match (streaming, duration) {
        (true, _) => "Thinking…".into(),
        (false, Some(d)) => format!("Thought for {} s", d.round()),
        (false, None) => "Thought".into(),
    }
}

/// A trigger's last glyph, turned as its `transform` says (`rotate(-90deg)` while shut), turning as that changes.
pub(crate) fn turned(trigger: &Looks, mark: El, node: Node) -> El {
    let c = trigger.rest.child(node);
    let turn = c.get("transform").and_then(|t| degrees(&t)).unwrap_or(0.0);
    row()
        .child(mark)
        .rotate(turn.to_radians())
        .rotate_motion(anim(transition(&c, "transform")))
        .a11y_hidden()
}

/// `rotate(-90deg)`.
fn degrees(t: &str) -> Option<f32> {
    let inner = t.trim().strip_prefix("rotate(")?.strip_suffix(')')?.trim();
    inner.strip_suffix("deg")?.trim().parse().ok()
}

#[cfg(test)]
mod tests {
    #[test]
    fn says_how_long_it_thought() {
        assert_eq!(super::label(true, Some(8.0)), "Thinking…");
        assert_eq!(super::label(false, Some(8.4)), "Thought for 8 s");
        assert_eq!(super::label(false, None), "Thought");
        assert_eq!(super::degrees("rotate(-90deg)"), Some(-90.0));
        assert_eq!(super::degrees("none"), None);
    }
}
