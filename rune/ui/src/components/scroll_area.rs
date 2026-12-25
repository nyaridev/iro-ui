//! ScrollArea: a box that scrolls, down, sideways or both, up to a height, optionally fading its content into the edge
//! it continues past. Mirrors `web/src/components/scroll-area/ScrollArea.tsx` (Base UI's scroll area).

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, ScrollSpec, col};

use crate::Within;
use crate::paint::{Looks, decorate, own_focus_ring};

/// Which ways it scrolls.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ScrollDirection {
    #[default]
    Vertical,
    Horizontal,
    Both,
}

impl ScrollDirection {
    fn name(self) -> &'static str {
        match self {
            ScrollDirection::Vertical => "vertical",
            ScrollDirection::Horizontal => "horizontal",
            ScrollDirection::Both => "both",
        }
    }
}

/// How far the fade reaches into the edge at most (`min(…, 2rem)`).
const FADE: f32 = 32.0;

/// A scrolling box: `ScrollArea::new("lines").max_height(200.0).fade(true).build(look, |c| …)`.
pub struct ScrollArea {
    key: String,
    direction: ScrollDirection,
    max_height: Option<f32>,
    fade: bool,
    label: Option<String>,
}

impl ScrollArea {
    pub fn new(key: impl Into<String>) -> ScrollArea {
        ScrollArea {
            key: key.into(),
            direction: ScrollDirection::default(),
            max_height: None,
            fade: false,
            label: None,
        }
    }

    pub fn direction(mut self, d: ScrollDirection) -> ScrollArea {
        self.direction = d;
        self
    }

    /// The most it grows before it scrolls, in points.
    pub fn max_height(mut self, h: f32) -> ScrollArea {
        self.max_height = Some(h);
        self
    }

    /// Fades the content into the edge it continues past.
    pub fn fade(mut self, on: bool) -> ScrollArea {
        self.fade = on;
        self
    }

    /// Names the area for keyboard users, who can focus it to scroll.
    pub fn label(mut self, l: impl Into<String>) -> ScrollArea {
        self.label = Some(l.into());
        self
    }

    // shortcut: the bars are Rune's own, not the style's thin thumb (`--iro-scrollbar-thumb`, its inset and its grab
    // color), and the fade is Rune's edge fade; draw the style's bars once Rune lets a viewport's bars be styled.
    pub fn build(self, within: &impl Within, content: impl FnOnce(&Rc<Computed>) -> El) -> El {
        let mut node = Node::new(&["div", "iro-scroll-area"]).flag("data-fade", self.fade);
        if let Some(h) = self.max_height {
            node = node.style("--scroll-area-max", format!("{h}px"));
        }
        let l = Looks::of(within.computed(), node);
        let viewport = Node::new(&["div", "iro-scroll-area-viewport"]);
        let v = l.part(viewport.clone());
        let c =
            v.part(Node::new(&["div", "iro-scroll-area-content"]).attr("data-direction", Some(self.direction.name())));
        let inside = decorate(col(), &c).child(content(&c.rest));
        let mut view = match self.direction {
            ScrollDirection::Vertical => col().scroll(ScrollSpec::default()),
            ScrollDirection::Horizontal => col().scroll_x(),
            ScrollDirection::Both => col().scroll_xy(),
        }
        .key(format!("{}-viewport", self.key))
        .focusable(true)
        .child(inside);
        view = own_focus_ring(view, &l.rest, viewport);
        if let Some(h) = self.max_height {
            view = view.max_h(h);
        }
        if self.fade {
            view = view.scroll_edge_fade(FADE);
        }
        if let Some(name) = self.label {
            view = view.label(name);
        }
        decorate(col(), &l).child(view.w_full()).key(self.key)
    }
}
