//! FallbackFace: what a picture slot shows while there's no picture: a checkerboard tinted in a palette color with an
//! icon on a tile of that color, so a wall of cards without pictures still reads by kind (clean: a quiet gray slot with
//! the icon in a clearing of dots). It fills what holds it. Mirrors `web/src/components/fallback-face/FallbackFace.tsx`.

use iro_style::color::color;
use iro_style::value::{call, length, split};
use iro_style::{Computed, Node, Rgba};
use rune::{El, Icon, Shape, el, row};

use super::AvatarColor;
use super::glyph;
use super::image::dots_at;
use crate::Within;
use crate::paint::{Looks, decorate};

/// A tinted checkerboard with an icon: `FallbackFace::new(&icons::LAYERS).color(AvatarColor::Purple).build(look)`.
pub struct FallbackFace {
    icon: &'static Icon,
    color: AvatarColor,
}

impl FallbackFace {
    /// The icon on the tile.
    pub fn new(icon: &'static Icon) -> FallbackFace {
        FallbackFace {
            icon,
            color: AvatarColor::default(),
        }
    }

    /// A palette color for the squares and the tile (default blue).
    pub fn color(mut self, c: AvatarColor) -> FallbackFace {
        self.color = c;
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let c = name(self.color);
        let node = Node::new(&["div", "iro-fallback-face"])
            .style("--face-color", format!("var(--iro-{c})"))
            .style("--face-ink", format!("var(--iro-{c}-ink)"));
        let l = Looks::of(within.computed(), node.clone());
        let mut face = decorate(el(), &l)
            .w_full()
            .h_full()
            .items_center()
            .justify_center()
            .clip_rounded(0.0)
            .a11y_hidden();
        if let Some(e) = checks(&l.rest) {
            face = face.child(e);
        }
        // Clean's clearing of dots, `::before`: clear around the icon, densest a little out, gone at the edges.
        let before = l.rest.child(node.pseudo("before"));
        let middle = l
            .rest
            .get("--face-middle")
            .and_then(|m| iro_style::value::dim(&m))
            .map_or(0.5, |d| d.pct / 100.0);
        if before.get("content").is_some() {
            face = face.child(
                dots_at(&before, middle, |d| {
                    if d < 0.32 {
                        0.0
                    } else if d < 0.6 {
                        (d - 0.32) / 0.28
                    } else {
                        (1.0 - d) / 0.4
                    }
                })
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)),
            );
        }
        let tile = l.part(Node::new(&["span", "iro-fallback-face-tile"]));
        let mut t = decorate(row(), &tile).items_center().justify_center().child(glyph(
            &tile,
            &["svg", "iro-icon"],
            self.icon,
            24.0,
        ));
        // Clean lifts the tile out of the flow, its middle on `--face-middle` (`translate(-50%, -50%)`).
        if tile.rest.is("position", "absolute") {
            let w = tile.rest.length("width", 0.0).unwrap_or(48.0);
            let h = tile.rest.length("height", 0.0).unwrap_or(48.0);
            t = t.absolute_frac(0.5, middle).offset(-w / 2.0, -h / 2.0);
        }
        face.child(t)
    }
}

/// The palette color's name in the tokens (`--iro-blue`).
// shortcut: `AvatarColor`'s own `name` is private to avatar.rs; use it once it's `pub(crate)`.
fn name(c: AvatarColor) -> &'static str {
    match c {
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

/// The base style's `repeating-conic-gradient(A 0 25%, B 0 50%) 0 0 / 28px 28px`, which the cascade keeps as one value:
/// squares half a tile wide, B on the top-left and bottom-right of each tile, over A.
// shortcut: a style's own `background` (clean's sunken one) comes through as a `background-color` beside the kept
// value instead of replacing it, so a set color means the checks are gone; drop this once the cascade expands it.
fn checks(c: &Computed) -> Option<El> {
    if c.get("background-color").is_some() {
        return None;
    }
    let (a, b, tile) = conic_checks(&c.get("background")?, c.current())?;
    let (a, b) = (crate::paint::color(a), crate::paint::color(b));
    let half = tile / 2.0;
    Some(
        el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .fill(a)
            .inert()
            .shape_with(move |[w, h], _| {
                let mut s = Shape::new();
                let mut y = 0.0;
                let mut row = 0;
                while y < h {
                    let mut x = if row % 2 == 0 { 0.0 } else { half };
                    while x < w {
                        s = s.rect([x, y, half, half], b);
                        x += tile;
                    }
                    y += half;
                    row += 1;
                }
                s
            }),
    )
}

/// The two colors and the tile's side of `repeating-conic-gradient(A 0 25%, B 0 50%) 0 0 / <tile> <tile>`.
fn conic_checks(v: &str, current: Rgba) -> Option<(Rgba, Rgba, f32)> {
    let parts = split(v, None);
    let (name, args) = call(parts.first()?)?;
    if name != "repeating-conic-gradient" {
        return None;
    }
    let stops = split(args, Some(','));
    let stop = |i: usize| color(split(stops.get(i)?, None).first()?, current);
    let tile = parts.iter().rev().find_map(|p| length(p, 16.0, 0.0)).unwrap_or(28.0);
    Some((stop(0)?, stop(1)?, tile))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_the_checkerboard() {
        let black = Rgba::new(0.0, 0.0, 0.0, 1.0);
        let (a, b, tile) = conic_checks(
            "repeating-conic-gradient(#ff0000 0 25%, #00ff00 0 50%) 0 0 / 28px 28px",
            black,
        )
        .unwrap();
        assert_eq!((a.r, b.g, tile), (1.0, 1.0, 28.0));
        assert!(conic_checks("linear-gradient(red, blue)", black).is_none());
    }
}
