//! Citation: a small numbered marker in an answer's text that links to its source and previews it on hover and
//! focus, matching the numbers in Sources. Mirrors `web/src/components/citation/Citation.tsx` (on HoverCard).
//! In a Prose it sits in the line (`Words::citation`); alone it's a box of its own.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, InlineBox, col, row, text};

use super::{ChatSource, HoverCard, HoverCardState};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// How far the digits' baseline sits below the tile's middle, in its font size, as the browser sets them.
/// shortcut: measured on clean's font (Geist); cobalt's system font has a taller ascent, so its tile sits about a
/// point low. Read the font's ascent and descent here once Rune gives them to a view.
const DIGIT_DROP: f32 = 0.24;

type CardWire<'a> = Box<dyn FnOnce(HoverCard<'a>) -> HoverCard<'a> + 'a>;

/// A numbered source marker with a preview: `Citation::new("c0-cite-1", 1, &source, state).on_change(…)`.
pub struct Citation<'a> {
    key: String,
    index: usize,
    source: &'a ChatSource,
    state: HoverCardState,
    wire: Option<CardWire<'a>>,
}

impl<'a> Citation<'a> {
    /// Its number, from 1, as in Sources. The app keeps whether its card is open.
    pub fn new(key: impl Into<String>, index: usize, source: &'a ChatSource, state: HoverCardState) -> Citation<'a> {
        Citation {
            key: key.into(),
            index,
            source,
            state,
            wire: None,
        }
    }

    /// Where its card's state lives in the app's state.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut HoverCardState + Clone + 'static,
    ) -> Citation<'a> {
        self.wire = Some(Box::new(move |h| h.on_change(state)));
        self
    }

    /// The marker as a box of its own; `layer` takes its card while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        self.inline(within.computed(), layer).0
    }

    /// The marker and the room it takes in a line of text: its tile and side margins, raised by `vertical-align`.
    pub(crate) fn inline(self, within: &Rc<Computed>, layer: &mut Vec<El>) -> (El, InlineBox) {
        let open = self.state.is_open();
        // Its `class` too, so a style's rules for a Prose's own links (`a:not([class])`) pass it by.
        let node = Node::new(&["a", "iro-citation"])
            .attr("class", Some("iro-citation"))
            .flag("data-popup-open", open);
        let l = Looks::of(within, node);
        let c = &l.rest;
        let style = font(c);
        let px = |p: &str| c.length(p, 0.0).unwrap_or(0.0);
        let digits = self.index.to_string();
        let inner = rune::text::measure(&digits, &[], style, None).0;
        let pads = px("padding-left") + px("padding-right");
        let border_box = c.is("box-sizing", "border-box");
        let least = px("min-width") + if border_box { 0.0 } else { pads };
        let (w, h) = ((inner + pads).max(least), px("height"));
        let tile = decorate(row(), &l)
            .w(w)
            .h(h)
            .child(
                text(digits)
                    .font(style)
                    .color(ink(c, "color"))
                    .group_color(ink(&l.hover, "color")),
            )
            .href(self.source.href.clone())
            .label(format!("Source {}: {}", self.index, self.source.title))
            .focusable(true)
            .key(format!("{}-link", self.key));
        let (left, right) = (px("margin-left"), px("margin-right"));
        let raise = c.length("vertical-align", 0.0).unwrap_or(0.0);
        let slot = InlineBox::new(w + left + right, h).baseline(h / 2.0 + DIGIT_DROP * style.size + raise);

        let source = self.source;
        let mut card = HoverCard::new(self.key, self.state, tile.ml(0.0).mr(0.0))
            .delay(0.3)
            .content(move |p| card_content(p, source));
        if let Some(wire) = self.wire {
            card = wire(card);
        }
        let marker = row().pl(left).pr(right).child(card.build(within, layer));
        (marker, slot)
    }
}

/// The card: the site, the title and a line about it (`iro-citation-card`).
fn card_content(card: &Rc<Computed>, source: &ChatSource) -> El {
    // The card's own class sits on the popup the HoverCard draws, so its gap is read from a popup with it.
    let parent = card.parent().unwrap_or(card);
    let with = parent.child(Node::new(&["div", "iro-popup", "iro-hover-card", "iro-citation-card"]));
    let gap = with.length("row-gap", 0.0).unwrap_or(0.0);
    let line = |class: &'static str, tag: &'static str, words: &str| {
        let c = with.child(Node::new(&[tag, class]));
        let l = Looks::of(&with, Node::new(&[tag, class]));
        decorate(row(), &l).child(text(words.to_string()).font(font(&c)).color(ink(&c, "color")).wrap())
    };
    let mut out = col().gap(gap);
    if let Some(site) = &source.site {
        out = out.child(line("iro-citation-site", "span", site));
    }
    out = out.child(line("iro-citation-title", "strong", &source.title));
    if let Some(d) = &source.description {
        out = out.child(line("iro-citation-description", "span", d));
    }
    out
}
