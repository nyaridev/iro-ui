//! A row of cylindrical glass lenses over a picture.

use rune::{El, ElementShader};

use crate::paint::shader;

/// Fluted glass refracts a cover or background through ribs, vertical unless they're turned. The picture keeps its alpha mask.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct FlutedGlass {
    width: f32,
    refraction: f32,
    dispersion: f32,
    angle: f32,
    shine: f32,
}

impl Default for FlutedGlass {
    fn default() -> Self {
        Self {
            width: 24.0,
            refraction: 0.62,
            dispersion: 0.34,
            angle: 0.0,
            shine: 1.0,
        }
    }
}

impl FlutedGlass {
    pub fn new() -> Self {
        Self::default()
    }

    /// Width of one rib in points, from 8 to 80.
    pub fn width(mut self, points: f32) -> Self {
        self.width = points.clamp(8.0, 80.0);
        self
    }

    /// How strongly the glass bends the light, from 0 (the original picture) to 1.
    pub fn refraction(mut self, amount: f32) -> Self {
        self.refraction = amount.clamp(0.0, 1.0);
        self
    }

    /// How far the colors separate near the sides of each rib, from 0 to 1.
    pub fn dispersion(mut self, amount: f32) -> Self {
        self.dispersion = amount.clamp(0.0, 1.0);
        self
    }

    /// How far the ribs are turned from upright, in degrees.
    pub fn angle(mut self, degrees: f32) -> Self {
        self.angle = degrees;
        self
    }

    /// How strongly the ribs catch the light, from 0 to 2.
    pub fn shine(mut self, amount: f32) -> Self {
        self.shine = amount.clamp(0.0, 2.0);
        self
    }

    /// Apply to a Rune image. Keep labels and controls above the glass.
    pub fn build(self, image: El) -> El {
        if self.refraction == 0.0 {
            return image;
        }
        let spec = spec();
        image.shader(
            ElementShader::new(spec)
                .uniform_f32(self.width)
                .uniform_f32(self.refraction)
                .uniform_f32(self.dispersion)
                .uniform_f32(self.angle.to_radians())
                .uniform_f32(self.shine),
        )
    }
}

pub(super) fn spec() -> rune::ShaderSpec {
    shader("iro-fluted-glass", include_str!("fluted.wgsl"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn flutes_keep_a_positive_period_and_bounded_color_offsets() {
        let glass = FlutedGlass::new().width(0.0).refraction(-0.2).dispersion(1.3);
        assert_eq!((glass.width, glass.refraction, glass.dispersion), (8.0, 0.0, 1.0));
        assert_eq!(glass.width(90.0).width, 80.0);
        assert_eq!(glass.shine(3.0).shine, 2.0);
    }
}
