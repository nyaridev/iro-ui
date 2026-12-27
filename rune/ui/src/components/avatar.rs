//! Avatar: a profile picture, or the name's initials on a palette color while there's none. A ring circles it in its
//! color, so profiles are told apart at a glance; as a card it fills its container edge to edge (a profile card).
//! Mirrors `web/src/components/avatar/Avatar.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, el, text};

use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A palette color for the initials and the ring.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum AvatarColor {
    Red,
    Orange,
    Yellow,
    Green,
    Cyan,
    #[default]
    Blue,
    Purple,
    Pink,
}

impl AvatarColor {
    fn name(self) -> &'static str {
        match self {
            AvatarColor::Red => "red",
            AvatarColor::Orange => "orange",
            AvatarColor::Yellow => "yellow",
            AvatarColor::Green => "green",
            AvatarColor::Cyan => "cyan",
            AvatarColor::Blue => "blue",
            AvatarColor::Purple => "purple",
            AvatarColor::Pink => "pink",
        }
    }
}

/// A round avatar with an initials fallback: `Avatar::new("Alex Kim")`.
pub struct Avatar {
    pub(crate) name: String,
    color: AvatarColor,
    size: f32,
    ring: bool,
    card: bool,
    picture: Option<El>,
    pub(crate) nth: Option<(usize, usize)>,
}

impl Avatar {
    /// Whose it is: the initials come from it, and screen readers hear it.
    pub fn new(name: impl Into<String>) -> Avatar {
        Avatar {
            name: name.into(),
            color: AvatarColor::default(),
            size: 32.0,
            ring: false,
            card: false,
            picture: None,
            nth: None,
        }
    }

    pub fn color(mut self, c: AvatarColor) -> Avatar {
        self.color = c;
        self
    }

    /// Width and height in points (default 32); as a card, only the initials' scale.
    pub fn size(mut self, s: f32) -> Avatar {
        self.size = s;
        self
    }

    /// Circle it in its color (circles only).
    pub fn ring(mut self, on: bool) -> Avatar {
        self.ring = on;
        self
    }

    /// Fill what holds it edge to edge, square-cornered (its container rounds it).
    pub fn card(mut self, on: bool) -> Avatar {
        self.card = on;
        self
    }

    /// The picture (an image element), cropped to fill it; the initials show without one.
    pub fn picture(mut self, p: El) -> Avatar {
        self.picture = Some(p);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        avatar(within.computed(), self)
    }
}

/// Up to two initials: "Alex Kim" → "AK".
fn initials(name: &str) -> String {
    let s: String = name
        .split_whitespace()
        .take(2)
        .filter_map(|w| w.chars().next())
        .flat_map(char::to_uppercase)
        .collect();
    if s.is_empty() { "?".into() } else { s }
}

pub(crate) fn avatar(parent: &Rc<Computed>, a: Avatar) -> El {
    let c = a.color.name();
    let mut node = Node::new(&["span", "iro-avatar"])
        .flag("data-ring", a.ring && !a.card)
        .attr("data-shape", Some(if a.card { "card" } else { "circle" }))
        .style("--avatar-size", format!("{}px", a.size))
        .style("--avatar-color", format!("var(--iro-{c})"))
        .style("--avatar-ink", format!("var(--iro-{c}-ink)"));
    if let Some((i, n)) = a.nth {
        node = node.nth(i, n);
    }
    let l = Looks::shown(parent, node);
    let i = l.part(Node::new(&["span", "iro-avatar-initials"]));
    let words = text(initials(&a.name)).font(font(&i.rest)).color(ink(&i.rest, "color"));
    let face = decorate(el(), &i)
        .w_full()
        .h_full()
        .items_center()
        .justify_center()
        .child(words);
    let radius = if a.card { 0.0 } else { a.size / 2.0 };
    // `overflow: hidden` on a box clips what's in it, not its own ring: the clip is a box inside.
    let mut inside = el().w_full().h_full().clip_rounded(radius).child(face);
    if let Some(p) = a.picture {
        inside = inside.child(p.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)));
    }
    let mut e = decorate(el(), &l).child(inside).role("img").label(a.name);
    if a.card {
        e = e.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0));
    }
    e
}

#[cfg(test)]
mod tests {
    #[test]
    fn initials_take_two_words() {
        assert_eq!(super::initials("Alex Kim"), "AK");
        assert_eq!(super::initials("design team lead"), "DT");
        assert_eq!(super::initials("Sam"), "S");
        assert_eq!(super::initials("  "), "?");
    }
}
