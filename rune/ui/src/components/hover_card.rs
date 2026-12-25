//! HoverCard: a preview that opens while the pointer rests on a link (a person, a page, an issue) or it has focus, and
//! stays while the pointer moves into it; Esc closes it. Mirrors `web/src/components/hover-card/HoverCard.tsx` (Base
//! UI's preview card). Its content is built inside it, so it takes its values.

use std::rc::Rc;
use std::time::Duration;

use iro_style::{Computed, Node};
use rune::{El, Tx, col};
use rune_headless::{FloatingPlacement, Placement};

use super::{Part, Wire};
use crate::paint::{Looks, decorate};
use crate::{Within, headless};

/// The card's distance from its link (`HoverCard.tsx`'s `OFFSET`).
const OFFSET: f32 = 8.0;

/// What keeps a hover card open: the pointer on its link or on the card, or the link's focus. The app keeps it.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct HoverCardState {
    pub link: bool,
    pub card: bool,
    pub focus: bool,
}

impl HoverCardState {
    pub fn is_open(&self) -> bool {
        self.link || self.card || self.focus
    }

    /// Closes it until the pointer comes back or the focus moves (Esc).
    pub fn close(&mut self) {
        *self = HoverCardState::default();
    }
}

/// A card that previews `link` on hover and focus.
pub struct HoverCard<'a> {
    key: String,
    state: HoverCardState,
    link: El,
    placement: Placement,
    delay: f32,
    close_delay: f32,
    content: Option<Part<'a>>,
    wire: Option<Wire<'a, headless::HoverCard, (El, El)>>,
}

impl<'a> HoverCard<'a> {
    pub fn new(key: impl Into<String>, state: HoverCardState, link: El) -> HoverCard<'a> {
        HoverCard {
            key: key.into(),
            state,
            link,
            placement: Placement::Bottom,
            delay: 0.6,
            close_delay: 0.3,
            content: None,
            wire: None,
        }
    }

    /// Where it opens (default: below, centered).
    pub fn placement(mut self, p: Placement) -> HoverCard<'a> {
        self.placement = p;
        self
    }

    /// Seconds of rest before it opens (default 0.6).
    pub fn delay(mut self, secs: f32) -> HoverCard<'a> {
        self.delay = secs;
        self
    }

    /// Seconds it stays after the pointer leaves the link and the card (default 0.3).
    pub fn close_delay(mut self, secs: f32) -> HoverCard<'a> {
        self.close_delay = secs;
        self
    }

    pub fn content(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> HoverCard<'a> {
        self.content = Some(Box::new(f));
        self
    }

    /// Where its state lives in the app's state.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut HoverCardState + Clone + 'static,
    ) -> HoverCard<'a> {
        self.wire = Some(Box::new(move |h, (link, card)| {
            let (on_link, on_card, on_focus, on_esc) = (state.clone(), state.clone(), state.clone(), state);
            let h = h
                .on_trigger_focus(move |s: &mut S, f| on_focus(s).focus = f)
                .on_escape(move |s: &mut S, _: &mut Tx| on_esc(s).close());
            let link = link.on_hover_change(move |s: &mut S, on, _: &mut Tx| on_link(s).link = on);
            let card = card.on_hover_change(move |s: &mut S, on, _: &mut Tx| on_card(s).card = on);
            (h, (link, card))
        }));
        self
    }

    /// The link in place, and the card in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let positioner = within.computed().child(Node::new(&["div", "iro-positioner"]));
        let l = Looks::of(&positioner, Node::new(&["div", "iro-popup", "iro-hover-card"]));
        let open = self.state.is_open();
        // `max-width: min(20rem, var(--available-width))`: the room left on screen isn't known here.
        // shortcut: capped at 20rem only; a card near the window's edge relies on the placement's shift instead.
        let cap = l.rest.length("max-width", 0.0).unwrap_or(320.0);
        let mut card = decorate(col(), &l).max_w(cap);
        if open && let Some(content) = self.content {
            card = card.child(content(&l.rest));
        }
        let secs = |s: f32| Duration::from_secs_f32(s.max(0.0));
        let link = self.link.hover_delays(secs(self.delay), secs(self.close_delay));
        let card = card.hover_delays(Duration::ZERO, secs(self.close_delay));
        let mut h = headless::HoverCard::new(self.key)
            .open(open)
            .floating(FloatingPlacement::new(self.placement).gap(OFFSET));
        let (mut link, mut card) = (link, card);
        if let Some(wire) = self.wire {
            (h, (link, card)) = wire(h, (link, card));
        }
        let h = if open { h.content(card) } else { h };
        h.trigger(link).build(layer)
    }
}
