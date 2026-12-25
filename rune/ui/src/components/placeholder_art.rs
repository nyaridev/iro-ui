//! PlaceholderArt: a made-up picture for previews, empty states and the Lab, seeded so each seed always looks the same.
//! What the caller adds as children sits on top of it. Mirrors `web/src/components/placeholder-art/PlaceholderArt.tsx`;
//! the picture is `art.ts`'s, drawn by `placeholder_art.wgsl`.

use iro_style::Node;
use iro_style::color::{Rgba, color};
use rune::{El, ElementShader, el};

use crate::Within;
use crate::paint::{Looks, decorate, shader};

/// Two hues each: dusk blue → amber, violet → pink, teal → green, ember, night sea, orchid, moss → gold.
const PALETTES: [(f32, f32); 7] = [
    (215.0, 28.0),
    (265.0, 330.0),
    (190.0, 150.0),
    (12.0, 40.0),
    (230.0, 200.0),
    (300.0, 260.0),
    (160.0, 50.0),
];

/// A seeded placeholder picture: `PlaceholderArt::new("lab-a").ratio(3.0 / 4.0).build(look)`. Give it a size or a
/// ratio; round its corners with `.radius(…)` on what `build` returns.
pub struct PlaceholderArt {
    seed: String,
    ratio: Option<f32>,
}

impl PlaceholderArt {
    /// The same seed, the same picture.
    pub fn new(seed: impl Into<String>) -> PlaceholderArt {
        PlaceholderArt {
            seed: seed.into(),
            ratio: None,
        }
    }

    /// Width over height (`832.0 / 1216.0`); leave it out and give it a size.
    pub fn ratio(mut self, r: f32) -> PlaceholderArt {
        self.ratio = Some(r);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-placeholder-art"]));
        let mut e = decorate(el(), &l).clip_rounded(0.0).child(
            picture(&self.seed)
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                .inert(),
        );
        if let Some(r) = self.ratio {
            e = e.aspect_ratio(r);
        }
        e
    }
}

/// The seed's picture, filling what holds it.
pub(crate) fn picture(seed: &str) -> El {
    let art = Art::of(seed);
    let mut s = ElementShader::new(shader(
        "iro-placeholder-art",
        concat!(include_str!("../noise.wgsl"), include_str!("placeholder_art.wgsl")),
    ))
    .uniform_vec4(art.from)
    .uniform_vec4(art.to)
    .uniform_vec4([art.angle.to_radians(), 0.0, 0.0, 0.0]);
    for spot in art.spots {
        s = s
            .uniform_vec4([spot.x, spot.y, spot.size, 0.0])
            .uniform_vec4(spot.color);
    }
    el().fill(rune::Color::TRANSPARENT).shader(s)
}

/// FNV-1a: a string's 32-bit hash.
fn hash_string(text: &str) -> u32 {
    // The web hashes UTF-16 code units.
    text.encode_utf16()
        .fold(0x811c_9dc5u32, |h, c| (h ^ u32::from(c)).wrapping_mul(0x0100_0193))
}

/// mulberry32: a small seeded generator of numbers in [0, 1), as the web's.
fn rng(seed: &str) -> impl FnMut() -> f64 {
    let mut a = hash_string(seed);
    move || {
        a = a.wrapping_add(0x6d2b_79f5);
        let mut t = (a ^ (a >> 15)).wrapping_mul(1 | a);
        t = t.wrapping_add((t ^ (t >> 7)).wrapping_mul(61 | t)) ^ t;
        f64::from(t ^ (t >> 14)) / 4_294_967_296.0
    }
}

/// One spot of light: where, how big (shares of the box) and its color, sRGB and straight.
#[derive(Debug, PartialEq)]
struct Spot {
    x: f32,
    y: f32,
    size: f32,
    color: [f32; 4],
}

/// A seed's picture, as `artStyle` draws it.
#[derive(Debug, PartialEq)]
struct Art {
    from: [f32; 4],
    to: [f32; 4],
    /// Degrees, CSS's: 0 points up, 90 right.
    angle: f32,
    /// Top first.
    spots: [Spot; 4],
}

impl Art {
    fn of(seed: &str) -> Art {
        let mut r = rng(seed);
        let (h1, h2) = PALETTES[((r() * PALETTES.len() as f64) as usize).min(PALETTES.len() - 1)];
        // Each draw takes the generator's next numbers, so the order (angle, then the spots) is the picture.
        let angle = (r() * 360.0).round() as f32;
        let mut spot = |h: f32, s: f32, l: f32, a: f32| {
            let x = (r() * 100.0).round() as f32;
            let y = (r() * 100.0).round() as f32;
            let size = (35.0 + r() * 45.0).round() as f32;
            Spot {
                x: x / 100.0,
                y: y / 100.0,
                size: size / 100.0,
                color: hsl(h, s, l, a),
            }
        };
        let spots = [
            spot(h2, 90.0, 62.0, 0.85),
            spot(h1, 80.0, 55.0, 0.75),
            spot((h1 + h2) / 2.0, 70.0, 70.0, 0.4),
            spot(h2 + 20.0, 85.0, 50.0, 0.5),
        ];
        Art {
            from: hsl(h1, 45.0, 12.0, 1.0),
            to: hsl(h2, 40.0, 18.0, 1.0),
            angle,
            spots,
        }
    }
}

/// `hsl(h s% l% / a)`, read as the web writes it.
fn hsl(h: f32, s: f32, l: f32, a: f32) -> [f32; 4] {
    let black = Rgba::new(0.0, 0.0, 0.0, 1.0);
    let c = color(&format!("hsl({h} {s}% {l}% / {a})"), black).unwrap_or(black);
    [c.r, c.g, c.b, c.a]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn hashes_and_draws_the_numbers_the_web_does() {
        assert_eq!(hash_string(""), 2_166_136_261);
        assert_eq!(hash_string("lab-a"), 441_072_270);
        let mut r = rng("lab-a");
        assert_eq!(
            [r(), r(), r()],
            [
                0.904_256_060_020_998_1,
                0.424_075_724_557_042_1,
                0.095_344_233_559_444_55
            ]
        );
    }

    #[test]
    fn a_seed_gives_its_own_picture() {
        let a = Art::of("lab-a");
        assert_eq!(a, Art::of("lab-a"));
        assert_ne!(a, Art::of("lab-b"));
        // `linear-gradient(153deg, hsl(160 45% 12%), hsl(50 40% 18%))`, as the web's test says.
        assert_eq!(a.angle, 153.0);
        assert_eq!(a.from, hsl(160.0, 45.0, 12.0, 1.0));
        assert_eq!(a.to, hsl(50.0, 40.0, 18.0, 1.0));
    }
}
