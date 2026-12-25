//! EmptyState: what goes in an empty area. An icon tile, a title, one sentence on what will appear, and the action
//! that makes it appear. Mirrors `web/src/components/empty-state/EmptyState.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Align, El, Icon, Shape, col, el, row, text};

use super::glyph;
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// What builds the action row's buttons, in its look.
type Actions<'a> = Box<dyn FnOnce(&Rc<Computed>) -> Vec<El> + 'a>;

/// A centered placeholder for an empty list, gallery or panel: `EmptyState::new("No files yet")`.
pub struct EmptyState<'a> {
    title: String,
    text: Option<String>,
    icon: Option<&'static Icon>,
    warning: bool,
    action: Option<Actions<'a>>,
}

impl<'a> EmptyState<'a> {
    pub fn new(title: impl Into<String>) -> EmptyState<'a> {
        EmptyState {
            title: title.into(),
            text: None,
            icon: None,
            warning: false,
            action: None,
        }
    }

    /// One sentence on what will appear.
    pub fn text(mut self, t: impl Into<String>) -> EmptyState<'a> {
        self.text = Some(t.into());
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> EmptyState<'a> {
        self.icon = Some(i);
        self
    }

    /// The warning tone, when it's empty because something's wrong (a missing folder).
    pub fn warning(mut self, on: bool) -> EmptyState<'a> {
        self.warning = on;
        self
    }

    /// The button (or two) that fills the area, built in their row's look.
    pub fn action(mut self, f: impl FnOnce(&Rc<Computed>) -> Vec<El> + 'a) -> EmptyState<'a> {
        self.action = Some(Box::new(f));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let tile = Node::new(&["span", "iro-empty-icon"]);
        let mut node =
            Node::new(&["div", "iro-empty"]).attr("data-tone", Some(if self.warning { "warning" } else { "neutral" }));
        if self.icon.is_some() {
            node = node.has(tile.clone());
        }
        let l = Looks::of(within.computed(), node);
        let n = 2 + usize::from(self.text.is_some()) + usize::from(self.action.is_some())
            - usize::from(self.icon.is_none());
        let mut at = 0..n;
        let mut e = decorate(col(), &l);
        // `margin: 0 auto` under a `max-width`: centered in what holds it.
        if l.rest.is("margin-left", "auto") {
            e = e.self_center();
        }
        let before = Looks::of(&l.rest, l.rest.node().pseudo("before"));
        if before.rest.get("content").is_some() {
            e = e.child(dots(&l.rest));
        }
        if let Some(i) = self.icon {
            let t = l.part(tile.nth(at.next().unwrap_or(0), n));
            e = e.child(decorate(row(), &t).child(glyph(&t, &["svg", "iro-icon", "iro-glyph"], i, 20.0)));
        }
        let title = l.part(Node::new(&["strong", "iro-empty-title"]).nth(at.next().unwrap_or(0), n));
        e = e.child(prose(&title.rest, &self.title));
        if let Some(s) = &self.text {
            let p = l.part(Node::new(&["p", "iro-empty-text"]).nth(at.next().unwrap_or(0), n));
            e = e.child(decorate(col(), &p).child(prose(&p.rest, s)));
        }
        if let Some(f) = self.action {
            let a = l.part(Node::new(&["div", "iro-empty-action"]).nth(at.next().unwrap_or(0), n));
            e = e.child(decorate(row(), &a).flex_wrap().children(f(&a.rest)));
        }
        e
    }
}

/// Centered, wrapping text in its look's font and color.
fn prose(c: &Computed, s: &str) -> El {
    text(s.to_string())
        .font(font(c))
        .color(ink(c, "color"))
        .align(Align::Center)
        .wrap()
}

/// Clean's field of dots behind the tile: strongest around it, thinning out toward every side.
// shortcut: drawn from clean's recipe (`--clean-dots`: dots of 11% ink, 1.15 across, every `--clean-dots-step`; its
// mask's ellipse at 5rem and its 4rem–6rem band), as the cascade doesn't read gradients; read them once it does.
fn dots(c: &Computed) -> El {
    let step = c.length("--clean-dots-step", 0.0).unwrap_or(12.0);
    let rem = 16.0;
    let mut ink = ink(c, "--iro-fg");
    ink.a *= 0.11;
    el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
        .inert()
        .a11y_hidden()
        .paint_order(-1)
        .shape_with(move |[w, h], _| {
            let mut s = Shape::new();
            // `background-position: 50% 0`: a tile on the middle, the rest out from it.
            let x0 = ((w - step) / 2.0).rem_euclid(step);
            let (cx, cy, rx, ry) = (w / 2.0, 5.0 * rem, w / 2.0, h);
            let mut y = step / 2.0;
            while y < h {
                // The band: in from the top by 4rem, out to the bottom from 6rem.
                let band = if y < 4.0 * rem {
                    y / (4.0 * rem)
                } else if y <= 6.0 * rem {
                    1.0
                } else {
                    ((h - y) / (h - 6.0 * rem)).max(0.0)
                };
                let mut x = x0 + step / 2.0 - step;
                while x < w {
                    let d = (((x - cx) / rx).powi(2) + ((y - cy) / ry).powi(2)).sqrt();
                    let fade = ((1.0 - d) / 0.9).clamp(0.0, 1.0) * band;
                    if fade > 0.0 && x > 0.0 {
                        let mut dot = ink;
                        dot.a *= fade;
                        s = s.rounded_rect([x - 1.15, y - 1.15, 2.3, 2.3], 1.15, dot);
                    }
                    x += step;
                }
                y += step;
            }
            s
        })
}
