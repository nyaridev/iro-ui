//! The mask painter's pixels (ADR-0017). While painting, the mask is one alpha byte per picture pixel; shown, it's
//! white ink with that alpha; saved, it's an opaque black-and-white image (white = paint here), which image tools
//! read from the red channel. These turn one into the other and paint a stroke into it. Mirrors
//! `web/src/components/mask-painter/mask.ts`, with the stroke the web's canvas draws.

/// A saved mask (black and white RGBA) → alpha: the brightness (its red).
pub fn mask_to_alpha(rgba: &[u8]) -> Vec<u8> {
    rgba.as_chunks::<4>().0.iter().map(|px| px[0]).collect()
}

/// Alpha → the mask to save: the alpha as gray, fully opaque.
pub fn alpha_to_mask(alpha: &[u8]) -> Vec<u8> {
    alpha.iter().flat_map(|a| [*a, *a, *a, 255]).collect()
}

/// Alpha → painting ink: white, with the alpha.
pub fn alpha_to_ink(alpha: &[u8]) -> Vec<u8> {
    alpha.iter().flat_map(|a| [255, 255, 255, *a]).collect()
}

/// Every pixel's alpha flipped (what was masked is kept). In place.
pub fn invert(alpha: &mut [u8]) {
    for a in alpha {
        *a = 255 - *a;
    }
}

/// Whether any pixel is painted.
pub fn has_ink(alpha: &[u8]) -> bool {
    alpha.iter().any(|a| *a > 0)
}

/// A brush size that suits the image: 4% of its shorter side, at least 4 px.
pub fn default_brush(width: usize, height: usize) -> f32 {
    (width.min(height) as f32 * 0.04).round().max(4.0)
}

/// A round-capped line `width` px wide from `a` to `b` in the mask `w` pixels wide: painted, or with `erase`, taken
/// away. Its edge is a pixel's soft, as a canvas strokes.
pub fn stroke(alpha: &mut [u8], w: usize, a: [f32; 2], b: [f32; 2], width: f32, erase: bool) {
    let h = alpha.len() / w.max(1);
    let r = (width / 2.0).max(0.5);
    let lo = |v: f32| (v - r - 1.0).floor().max(0.0) as usize;
    let (x0, x1) = (lo(a[0].min(b[0])), ((a[0].max(b[0]) + r + 1.0).ceil() as usize).min(w));
    let (y0, y1) = (lo(a[1].min(b[1])), ((a[1].max(b[1]) + r + 1.0).ceil() as usize).min(h));
    let (dx, dy) = (b[0] - a[0], b[1] - a[1]);
    let len2 = dx * dx + dy * dy;
    for y in y0..y1 {
        for x in x0..x1 {
            // The pixel's center against the segment.
            let (px, py) = (x as f32 + 0.5, y as f32 + 0.5);
            let t = if len2 > 0.0 {
                (((px - a[0]) * dx + (py - a[1]) * dy) / len2).clamp(0.0, 1.0)
            } else {
                0.0
            };
            let d = (px - a[0] - t * dx).hypot(py - a[1] - t * dy);
            let cover = (r - d + 0.5).clamp(0.0, 1.0);
            if cover <= 0.0 {
                continue;
            }
            let i = y * w + x;
            let was = alpha[i] as f32 / 255.0;
            let now = if erase {
                was * (1.0 - cover)
            } else {
                was + (1.0 - was) * cover
            };
            alpha[i] = (now * 255.0).round() as u8;
        }
    }
}

/// A point on the shown picture (its top-left at `left`, `top`, shown `shown_w` wide) → picture pixels, for a
/// picture `width` px wide.
pub fn to_image_point(x: f32, y: f32, rect: [f32; 4], width: f32, height: f32) -> [f32; 2] {
    let [left, top, w, h] = rect;
    [(x - left) / w.max(1.0) * width, (y - top) / h.max(1.0) * height]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn turn_a_saved_mask_into_alpha_and_back() {
        let saved = [255, 255, 255, 255, 0, 0, 0, 255, 128, 128, 128, 255];
        let alpha = mask_to_alpha(&saved);
        assert_eq!(alpha, [255, 0, 128]);
        assert_eq!(alpha_to_mask(&alpha), saved);
        assert_eq!(alpha_to_ink(&alpha)[4..8], [255, 255, 255, 0]);
    }

    #[test]
    fn invert_and_tell_whether_anything_is_painted() {
        let mut alpha = [0, 200];
        assert!(has_ink(&alpha));
        invert(&mut alpha);
        assert_eq!(alpha, [255, 55]);
        assert!(!has_ink(&[0, 0]));
    }

    #[test]
    fn map_the_pointer_into_image_pixels_and_pick_a_brush_for_the_size() {
        assert_eq!(
            to_image_point(228.0, 242.0, [100.0, 50.0, 256.0, 384.0], 512.0, 768.0),
            [256.0, 384.0]
        );
        assert_eq!(default_brush(512, 768), 20.0);
        assert_eq!(default_brush(64, 64), 4.0);
    }

    #[test]
    fn a_stroke_paints_a_round_capped_line_and_the_eraser_takes_it_away() {
        let w = 32;
        let mut alpha = vec![0u8; w * w];
        stroke(&mut alpha, w, [8.0, 16.0], [24.0, 16.0], 6.0, false);
        let at = |a: &[u8], x: usize, y: usize| a[y * w + x];
        assert_eq!(at(&alpha, 16, 15), 255, "on the line");
        assert_eq!(at(&alpha, 16, 10), 0, "beyond its width");
        assert_eq!(at(&alpha, 6, 15), 255, "inside the round cap");
        assert_eq!(at(&alpha, 2, 15), 0, "past the cap");
        stroke(&mut alpha, w, [16.0, 16.0], [16.0, 16.0], 4.0, true);
        assert_eq!(at(&alpha, 16, 15), 0, "erased");
        assert_eq!(at(&alpha, 22, 15), 255, "the rest stays");
    }
}
