//! IconWell: the tile a big icon sits in (a project's folder, a service, an empty list). Lit, it glows in the accent:
//! something's going on there. Mirrors `web/src/components/icon-well/IconWell.tsx`.

use iro_style::Node;
use rune::{Color, El, Icon, el, row};

use super::glyph;
use crate::Within;
use crate::paint::{Looks, decorate, ink};

/// A tile around a big icon: `IconWell::new(&icons::FOLDER).size(64.0).lit(true).build(look)`.
pub struct IconWell {
    icon: &'static Icon,
    size: f32,
    lit: bool,
}

impl IconWell {
    pub fn new(icon: &'static Icon) -> IconWell {
        IconWell {
            icon,
            size: 42.0,
            lit: false,
        }
    }

    /// Width and height in points (default 42); the icon is half of it.
    pub fn size(mut self, s: f32) -> IconWell {
        self.size = s;
        self
    }

    /// Glows in the accent: what it stands for is at work. Say it in text too.
    pub fn lit(mut self, on: bool) -> IconWell {
        self.lit = on;
        self
    }

    // shortcut: clean's dot of what's live holds still instead of breathing; add the breath with the other loops.
    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(
            within.computed(),
            Node::new(&["span", "iro-icon-well"])
                .flag("data-lit", self.lit)
                .style("--well-size", format!("{}px", self.size)),
        );
        let c = &l.rest;
        let mut well = decorate(row(), &l).items_center().justify_center();
        // The style's shading: light in the top left over a fall from top to bottom (160deg).
        if c.get("background-image").is_some_and(|b| b.contains("gradient")) {
            let top = ink(c, "--iro-well-top");
            let bottom = ink(c, "--iro-well-bottom");
            well = well.linear_gradient(160f32.to_radians(), [(0.0, top), (1.0, bottom)]);
            let light = ink(c, "--iro-well-light");
            let clear = Color { a: 0.0, ..light };
            let radius = c.length("border-top-left-radius", 0.0).unwrap_or(0.0);
            well = well.child(
                el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                    .radius(radius)
                    .radial_gradient(
                        [0.3, 0.15],
                        [1.2 * self.size, 0.9 * self.size],
                        [(0.0, light), (0.6, clear)],
                    ),
            );
        }
        well = well.child(glyph(&l, &["svg", "iro-icon", "iro-glyph"], self.icon, self.size / 2.0).a11y_hidden());
        // Clean's dot of what's live, cut out of the corner by a ring of the surface.
        let after = Looks::of(c, c.node().pseudo("after"));
        if after.rest.get("content").is_some() && self.lit {
            well = well.child(decorate(el(), &after).pin(None, Some(0.0), Some(0.0), None));
        }
        well
    }
}
