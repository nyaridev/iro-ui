//! Veil: blurs sensitive content (an NSFW image) until it's pressed. While veiled, the first press only reveals; it
//! never reaches what's underneath. Mirrors `web/src/components/veil/Veil.tsx`; the app holds whether it's revealed,
//! so it veils it again by forgetting that.

use std::rc::Rc;

use iro_style::value::{call, length, number, split};
use iro_style::{Computed, Node};
use rune::{El, IntoPressHandler, col, el, row};

use super::glyph;
use super::section_title::words;
use crate::paint::{Looks, anim, decorate, transition};
use crate::{Within, headless, icons};

/// Content under a veil: `Veil::new(s.nsfw && !s.revealed).on_reveal(|s: &mut App| s.revealed = true)
/// .build(look, |c| picture(c))`.
pub struct Veil {
    veiled: bool,
    label: String,
    compact: bool,
    reveal: Option<Box<dyn FnOnce(headless::Button) -> headless::Button>>,
}

impl Veil {
    pub fn new(veiled: bool) -> Veil {
        Veil {
            veiled,
            label: "NSFW".into(),
            compact: false,
            reveal: None,
        }
    }

    /// The tag on the veil (default "NSFW").
    pub fn label(mut self, l: impl Into<String>) -> Veil {
        self.label = l.into();
        self
    }

    /// Only the tag, without "Click to reveal": for small tiles.
    pub fn compact(mut self) -> Veil {
        self.compact = true;
        self
    }

    /// When it's pressed open.
    pub fn on_reveal<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> Veil {
        self.reveal = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    // shortcut: clean's words don't give when pressed and its cover doesn't fade in; add them with the other press
    // and entrance motion.
    pub fn build(self, within: &impl Within, content: impl FnOnce(&Rc<Computed>) -> El) -> El {
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-veil"]).flag("data-veiled", self.veiled),
        );
        let c = &l.rest;
        let inner = l.part(Node::new(&["div", "iro-veil-content"]));
        let ic = &inner.rest;
        let filter = ic.get("filter").unwrap_or_default();
        let blur = filter_of(&filter, "blur")
            .and_then(|b| length(b, 0.0, 0.0))
            .unwrap_or(0.0);
        let saturate = filter_of(&filter, "saturate").and_then(number).unwrap_or(1.0);
        let body = col()
            .w_full()
            .h_full()
            .child(content(ic))
            .blur(blur)
            .blur_motion(anim(transition(ic, "filter")))
            .saturate(saturate)
            .scale(ic.number("scale").unwrap_or(1.0))
            .scale_motion(anim(transition(ic, "scale")));
        let body = if self.veiled { body.a11y_hidden() } else { body };
        let mut veil = decorate(el(), &l).w_full().h_full().clip_rounded(0.0).child(body);

        // Clean's frost, a layer of its own that fades after the cover is gone.
        let frost = Looks::of(c, c.node().pseudo("after"));
        if frost.rest.get("content").is_some() {
            let f = &frost.rest;
            let o = f.number("opacity").unwrap_or(1.0);
            veil = veil.child(
                decorate(el(), &frost)
                    .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                    .opacity(o)
                    .opacity_motion(anim(transition(f, "opacity")))
                    .inert(),
            );
        }

        if self.veiled {
            let cover = l.part(Node::new(&["button", "iro-veil-cover"]));
            let tag = cover.part(Node::new(&["span", "iro-veil-tag"]));
            let mut t = decorate(row(), &tag);
            let icon = tag.part(Node::new(&["svg", "iro-glyph"]));
            if !icon.rest.is("display", "none") {
                t = t.child(glyph(&tag, &["svg", "iro-glyph"], &icons::EYE_OFF, 12.0).a11y_hidden());
            }
            t = t.child(words(&tag.rest, &self.label));
            let mut face = decorate(col(), &cover)
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                .child(t);
            if self.compact {
                face = face.label(format!("{}: click to reveal", self.label));
            } else {
                let hint = cover.part(Node::new(&["span", "iro-veil-hint"]));
                face = face.child(decorate(row(), &hint).child(words(&hint.rest, "Click to reveal")));
            }
            let mut b = headless::Button::new(face);
            if let Some(reveal) = self.reveal {
                b = reveal(b);
            }
            veil = veil.child(b.build());
        }
        veil
    }
}

/// The argument of one function in a CSS `filter` list: `blur` in `blur(24px) saturate(0.5)` is `24px`.
fn filter_of<'a>(filter: &'a str, name: &str) -> Option<&'a str> {
    split(filter, None).into_iter().find_map(|f| match call(f)? {
        (n, a) if n == name => Some(a),
        _ => None,
    })
}
