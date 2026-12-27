//! Print and glass effects for pictures. Put labels and controls above the shaded image.

mod fluted;

pub use fluted::FlutedGlass;
use rune::{Color, El, ElementShader};

use crate::paint::shader;
use iro_style::Look;

/// A progressively frosted surface for labels or controls at the foot of a picture.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Frost {
    height: f32,
    blur: f32,
    tint: f32,
    softness: f32,
    color: Option<Color>,
}

impl Default for Frost {
    fn default() -> Self {
        Self {
            height: 0.55,
            blur: 28.0,
            tint: 0.78,
            softness: 1.0,
            color: None,
        }
    }
}

impl Frost {
    pub fn new() -> Self {
        Self::default()
    }

    /// Fraction of the image covered, measured up from the bottom.
    pub fn height(mut self, fraction: f32) -> Self {
        self.height = fraction.clamp(0.0, 1.0);
        self
    }

    /// Maximum blur radius, in points.
    pub fn blur(mut self, points: f32) -> Self {
        self.blur = points.clamp(0.0, 48.0);
        self
    }

    /// How much of the look's surface color shows through, from 0 to 1.
    pub fn tint(mut self, amount: f32) -> Self {
        self.tint = amount.clamp(0.0, 1.0);
        self
    }

    /// How gradually it sets in, from 0 (a clean line) to 1 (over all of its height).
    pub fn softness(mut self, amount: f32) -> Self {
        self.softness = amount.clamp(0.0, 1.0);
        self
    }

    /// The tint's color, in place of the look's surface.
    pub fn color(mut self, color: Color) -> Self {
        self.color = Some(color);
        self
    }

    /// Apply to the picture below the content. The original alpha mask stays in place.
    pub fn build(self, look: &Look, image: El) -> El {
        if self.height == 0.0 || (self.blur == 0.0 && self.tint == 0.0) {
            return image;
        }
        let spec = frost();
        image.shader(
            ElementShader::new(spec)
                .uniform_color(
                    self.color
                        .unwrap_or_else(|| crate::paint::ink(look.root(), "--iro-surface")),
                )
                .uniform_vec2([self.height, self.blur])
                .uniform_vec2([self.tint, self.softness]),
        )
    }
}

/// Which pigments can take ink. Near-neutral colors pass through the warm and cool screens.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ScreenColors {
    /// Include every hue below the brightness threshold.
    All,
    /// More blue than red, as in the sky.
    #[default]
    Cool,
    /// More red than blue, as in sunlit foliage.
    Warm,
}

/// A halftone screen with a transparent lower edge for a page background.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Screentone {
    pitch: f32,
    strength: f32,
    fade: f32,
    colors: ScreenColors,
    threshold: f32,
    angle: f32,
    softness: f32,
    ink: Option<Color>,
}

impl Default for Screentone {
    fn default() -> Self {
        Self {
            pitch: 6.0,
            strength: 0.82,
            fade: 0.0,
            colors: ScreenColors::default(),
            threshold: 0.78,
            angle: 45.0,
            softness: 0.0,
            ink: None,
        }
    }
}

impl Screentone {
    pub fn new() -> Self {
        Self::default()
    }

    /// Distance between dots on a row in points, from 3 to 24.
    pub fn pitch(mut self, points: f32) -> Self {
        self.pitch = points.clamp(3.0, 24.0);
        self
    }

    /// Strength of the ink, from 0 to 1.
    pub fn strength(mut self, amount: f32) -> Self {
        self.strength = amount.clamp(0.0, 1.0);
        self
    }

    /// Fraction of the image that fades to transparent at the bottom, from 0 to 1.
    pub fn fade(mut self, fraction: f32) -> Self {
        self.fade = fraction.clamp(0.0, 1.0);
        self
    }

    /// Restrict ink to a color range, below this brightness from 0 to 1.
    pub fn mask(mut self, colors: ScreenColors, threshold: f32) -> Self {
        self.colors = colors;
        self.threshold = threshold.clamp(0.0, 1.0);
        self
    }

    /// How far the rows of dots are turned, in degrees.
    pub fn angle(mut self, degrees: f32) -> Self {
        self.angle = degrees;
        self
    }

    /// How soft the dots' edges are, from 0 (crisp) to 1.
    pub fn softness(mut self, amount: f32) -> Self {
        self.softness = amount.clamp(0.0, 1.0);
        self
    }

    /// One ink for every dot, in place of the picture's own darkened color.
    pub fn ink(mut self, color: Color) -> Self {
        self.ink = Some(color);
        self
    }

    /// Shade a Rune image or a container with a picture inside it.
    pub fn build(self, image: El) -> El {
        if (self.strength == 0.0 || self.threshold == 0.0) && self.fade == 0.0 {
            return image;
        }
        let spec = screentone();
        let ink = self.ink.map_or([0.0; 4], |c| [c.r, c.g, c.b, 1.0]);
        image.shader(
            ElementShader::new(spec)
                .uniform_vec2([self.pitch, self.strength])
                .uniform_f32(self.fade)
                .uniform_f32(self.threshold)
                .uniform_f32(match self.colors {
                    ScreenColors::Cool => 1.0,
                    ScreenColors::Warm => -1.0,
                    ScreenColors::All => 0.0,
                })
                .uniform_f32(self.angle.to_radians())
                .uniform_f32(self.softness)
                .uniform_f32(0.0)
                .uniform_vec4(ink),
        )
    }
}

/// Every shader the picture effects and the dots draw with, for [`crate::shader_specs`].
pub(crate) fn specs() -> [rune::ShaderSpec; 4] {
    [frost(), screentone(), fluted::spec(), dots()]
}

/// Clean's dots over the element's whole box, `step` points apart, faded in from `clear` of the way to its corners.
pub(crate) fn dot_field(ink: Color, step: f32, clear: f32) -> ElementShader {
    ElementShader::new(dots())
        .uniform_color(ink)
        .uniform_vec2([step, clear])
}

fn dots() -> rune::ShaderSpec {
    shader("iro-dots", include_str!("dots.wgsl"))
}

fn frost() -> rune::ShaderSpec {
    shader("iro-frost", include_str!("frost.wgsl"))
}

fn screentone() -> rune::ShaderSpec {
    shader("iro-screentone", include_str!("screentone.wgsl"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn frost_stays_inside_the_image() {
        let frost = Frost::new().height(2.0).blur(-1.0).tint(1.1).softness(-0.3);
        assert_eq!(
            (frost.height, frost.blur, frost.tint, frost.softness),
            (1.0, 0.0, 1.0, 0.0)
        );
    }

    #[test]
    fn screen_spacing_and_opacity_stay_in_range() {
        let print = Screentone::new().pitch(0.0).strength(1.5).fade(-0.2);
        assert_eq!((print.colors, print.threshold), (ScreenColors::Cool, 0.78));
        assert_eq!((print.pitch, print.strength, print.fade), (3.0, 1.0, 0.0));
        assert_eq!(print.pitch(52.0).pitch, 24.0);
        assert_eq!(print.mask(ScreenColors::Warm, -0.5).threshold, 0.0);
    }
}
