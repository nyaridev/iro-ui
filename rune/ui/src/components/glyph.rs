//! Glyph: one icon, in the drawing the style shows or the one a variant picks (`web/src/components/icon/Icon.tsx`,
//! ADR-0008). Its color is the text color it sits in.

use rune::{El, Icon};

use super::glyph_of;
use crate::Within;
use crate::paint::Looks;
use iro_style::Node;

/// Which drawing and weight, whatever the style shows: the line drawing or the filled one, each normal or bold.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Drawing {
    Normal,
    Bold,
    Fill,
    FillBold,
}

impl Drawing {
    pub const ALL: [Drawing; 4] = [Drawing::Normal, Drawing::Bold, Drawing::Fill, Drawing::FillBold];

    /// The web's `variant` value.
    pub fn name(self) -> &'static str {
        match self {
            Drawing::Normal => "normal",
            Drawing::Bold => "bold",
            Drawing::Fill => "fill",
            Drawing::FillBold => "fill-bold",
        }
    }
}

pub struct Glyph {
    icon: &'static Icon,
    size: f32,
    variant: Option<Drawing>,
}

impl Glyph {
    /// `icon` at 16 points, in the style's drawing.
    pub fn new(icon: &'static Icon) -> Glyph {
        Glyph {
            icon,
            size: 16.0,
            variant: None,
        }
    }

    pub fn size(mut self, points: f32) -> Glyph {
        self.size = points;
        self
    }

    /// Draws this drawing and weight instead of the style's.
    pub fn variant(mut self, v: Drawing) -> Glyph {
        self.variant = Some(v);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let parent = Looks::of(within.computed(), Node::new(&["span"]));
        let svg = Node::new(&["svg", "iro-icon"]).attr("data-variant", self.variant.map(Drawing::name));
        glyph_of(&parent, svg, self.icon, self.size)
    }
}
