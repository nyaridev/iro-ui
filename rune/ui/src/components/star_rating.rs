//! StarRating: 0–5 stars. Press a star to set it, the same star again to clear; ← → move one star (a radio group), 0–5
//! set it, Delete clears. `read_only()` shows the stars only (gallery tiles). Mirrors
//! `web/src/components/star-rating/StarRating.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, Key, KeyEvent, Tx, row};
use rune_headless::{RadioGroup as Group, RadioItem};

use super::glyph;
use crate::paint::{Looks, decorate};
use crate::{Within, icons};

/// What a press on star `n` makes the rating, given the one it is: the same star clears it.
pub fn pressed(value: u8, n: u8) -> u8 {
    if value == n { 0 } else { n }
}

/// The rating a key sets: a digit 0–5, or Delete and Backspace for none.
fn typed(k: &KeyEvent) -> Option<u8> {
    match &k.key {
        Key::Text(t) => t.parse::<u8>().ok().filter(|n| *n <= 5),
        Key::Delete | Key::Backspace => Some(0),
        _ => None,
    }
}

/// Five stars: `StarRating::new("rating", s.rating).on_change(|s: &mut App, v| s.rating = v).build(look)`.
pub struct StarRating {
    key: String,
    value: u8,
    read_only: bool,
    small: bool,
    scrim: bool,
    label: String,
    item: Option<Rc<dyn Fn(RadioItem, u8) -> RadioItem>>,
    keys: Option<Box<dyn FnOnce(El) -> El>>,
}

impl StarRating {
    pub fn new(key: impl Into<String>, value: u8) -> StarRating {
        StarRating {
            key: key.into(),
            value: value.min(5),
            read_only: false,
            small: false,
            scrim: false,
            label: "Rating".into(),
            item: None,
            keys: None,
        }
    }

    /// The stars only, to show a rating.
    pub fn read_only(mut self) -> StarRating {
        self.read_only = true;
        self
    }

    pub fn small(mut self) -> StarRating {
        self.small = true;
        self
    }

    /// On a dark picture (a lightbox): the empty stars in white.
    pub fn scrim(mut self) -> StarRating {
        self.scrim = true;
        self
    }

    /// What's rated, for screen readers (default "Rating").
    pub fn label(mut self, l: impl Into<String>) -> StarRating {
        self.label = l.into();
        self
    }

    pub fn on_change<S: 'static>(mut self, f: impl Fn(&mut S, u8) + 'static) -> StarRating {
        let f = Rc::new(f);
        let value = self.value;
        let on_item = f.clone();
        self.item = Some(Rc::new(move |item: RadioItem, n: u8| {
            let f = on_item.clone();
            item.on_select(move |s: &mut S| f(s, pressed(value, n)))
        }));
        self.keys = Some(Box::new(move |e: El| {
            e.chain_on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| match typed(k) {
                Some(v) => {
                    f(s, v);
                    true
                }
                None => false,
            })
        }));
        self
    }

    // shortcut: hovering doesn't preview a rating, and clean's star doesn't grow under the pointer or give when
    // pressed; add them once the stars keep a hover of their own.
    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["span", "iro-stars"])
            .attr("data-size", Some(if self.small { "sm" } else { "md" }))
            .attr("data-tone", Some(if self.scrim { "scrim" } else { "default" }))
            .attr("role", Some(if self.read_only { "img" } else { "radiogroup" }));
        let group = Looks::of(within.computed(), node);
        let star = |n: u8| {
            let on = n <= self.value;
            let s = Looks::of(&group.rest, Node::new(&["span", "iro-star"]).flag("data-on", on));
            let i = if on { &icons::solid::STAR } else { &icons::STAR };
            decorate(row(), &s)
                .items_center()
                .justify_center()
                .child(glyph(&s, &["svg", "iro-icon", "iro-glyph"], i, 16.0).a11y_hidden())
        };
        if self.read_only {
            return decorate(row(), &group)
                .children((1..=5).map(star))
                .role("img")
                .label(format!("{} of 5 stars", self.value));
        }
        let mut g = Group::new(self.key)
            .items_container(decorate(row(), &group))
            .label(self.label)
            .selected_id(None);
        if self.value > 0 {
            g = g.selected(usize::from(self.value - 1));
        }
        for n in 1..=5u8 {
            let mut item =
                RadioItem::new(n.to_string(), format!("{n} star{}", if n == 1 { "" } else { "s" })).visual(star(n));
            if let Some(wire) = &self.item {
                item = wire(item, n);
            }
            g = g.item(item);
        }
        let e = g.build();
        match self.keys {
            Some(keys) => keys(e),
            None => e,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_same_star_clears_and_another_sets() {
        assert_eq!(pressed(3, 3), 0);
        assert_eq!(pressed(3, 5), 5);
        assert_eq!(pressed(0, 1), 1);
    }
}
