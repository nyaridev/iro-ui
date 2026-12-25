//! Popover: a small panel that opens from a trigger, with an optional title; Esc and a press outside close it.
//! Mirrors `web/src/components/popover/Popover.tsx` (Base UI's popover). Its content is built inside it, so it takes
//! its values.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Tx, col, row, text};
use rune_headless::{FloatingPlacement, Placement};

use super::{Part, Wire};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless};

/// The panel's distance from its trigger (`Popover.tsx`'s `OFFSET`).
const OFFSET: f32 = 6.0;

/// A popover that opens from `trigger`. The app keeps whether it's open.
pub struct Popover<'a> {
    key: String,
    open: bool,
    trigger: El,
    title: Option<String>,
    placement: Placement,
    content: Option<Part<'a>>,
    class: Option<&'static str>,
    wire: Option<Wire<'a, headless::Popover, El>>,
}

impl<'a> Popover<'a> {
    pub fn new(key: impl Into<String>, open: bool, trigger: El) -> Popover<'a> {
        Popover {
            key: key.into(),
            open,
            trigger,
            title: None,
            placement: Placement::Bottom,
            content: None,
            class: None,
            wire: None,
        }
    }

    pub fn title(mut self, t: impl Into<String>) -> Popover<'a> {
        self.title = Some(t.into());
        self
    }

    /// Where it opens (default: below, centered).
    pub fn placement(mut self, p: Placement) -> Popover<'a> {
        self.placement = p;
        self
    }

    /// A class a component built on it adds to the panel (`iro-color-picker-popup`).
    pub(crate) fn class(mut self, c: &'static str) -> Popover<'a> {
        self.class = Some(c);
        self
    }

    pub fn content(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Popover<'a> {
        self.content = Some(Box::new(f));
        self
    }

    /// `toggle` opens and closes it: the trigger's press, Esc, a press outside.
    pub fn on_toggle<S: 'static>(mut self, toggle: impl Fn(&mut S, bool) + Clone + 'static) -> Popover<'a> {
        let open = self.open;
        self.wire = Some(Box::new(move |p, trigger| {
            let close = toggle.clone();
            (
                p.on_close(move |s: &mut S| close(s, false)),
                trigger.chain_on_press(move |s: &mut S, _: &mut Tx| toggle(s, !open)),
            )
        }));
        self
    }

    /// The trigger in place, and the panel in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let positioner = within
            .computed()
            .child(Node::new(&["div", "iro-positioner", "iro-positioner-gap"]));
        let names = ["div", "iro-popup", "iro-popover", self.class.unwrap_or("")];
        let l = Looks::of(
            &positioner,
            Node::new(&names[..if self.class.is_some() { 4 } else { 3 }]),
        );
        let mut panel = decorate(col(), &l);
        if let Some(title) = &self.title {
            let t = l.part(Node::new(&["h2", "iro-popover-title"]));
            panel = panel
                .child(decorate(row(), &t).child(text(title.clone()).font(font(&t.rest)).color(ink(&t.rest, "color"))));
        }
        if let Some(content) = self.content {
            panel = panel.child(content(&l.rest));
        }
        let mut p = headless::Popover::new(self.key)
            .open(self.open)
            .floating(FloatingPlacement::new(self.placement).gap(OFFSET));
        if let Some(t) = &self.title {
            p = p.label(t.clone());
        }
        let mut trigger = self.trigger;
        if let Some(wire) = self.wire {
            (p, trigger) = wire(p, trigger);
        }
        let p = if self.open { p.content(panel) } else { p };
        p.trigger(trigger).build(layer)
    }
}
