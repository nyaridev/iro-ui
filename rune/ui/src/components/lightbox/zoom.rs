//! The viewer's sums: a wheel turn's zoom around the pointer, and a wheel turn beside the picture as a step through
//! the pictures (ADR-0017). Mirrors `web/src/components/lightbox/zoom.ts`.

pub const MAX_ZOOM: f32 = 8.0;
/// Trackpads send small pixel steps: they add up to one picture per this many points.
pub const TRACKPAD_STEP: f32 = 100.0;

/// How far the picture is zoomed and moved from its place, in points.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct ZoomView {
    pub scale: f32,
    pub x: f32,
    pub y: f32,
}

/// Fitted: the picture at its place and size.
pub const FIT: ZoomView = ZoomView {
    scale: 1.0,
    x: 0.0,
    y: 0.0,
};

impl Default for ZoomView {
    fn default() -> ZoomView {
        FIT
    }
}

/// The view after a wheel turn of `delta_y` (the web's `deltaY`) at a point `dx`, `dy` from the picture's center
/// (1× to 8×).
pub fn zoom_at(view: ZoomView, delta_y: f32, dx: f32, dy: f32) -> ZoomView {
    let scale = (view.scale * (-delta_y * 0.002).exp()).clamp(1.0, MAX_ZOOM);
    if scale == 1.0 {
        return FIT;
    }
    // Keep the point under the pointer still.
    ZoomView {
        scale,
        x: dx - (dx - view.x) * scale / view.scale,
        y: dy - (dy - view.y) * scale / view.scale,
    }
}

/// A wheel turn beside the picture: a mouse notch (lines, or 50 points and more) is one picture however fast it
/// turns; a trackpad's small steps add up in `carry`. The step is 0 while they haven't reached one.
pub fn wheel_step(delta: f32, lines: bool, carry: f32) -> (i32, f32) {
    if delta == 0.0 {
        return (0, carry);
    }
    let notch = lines || delta.abs() >= 50.0;
    if !notch && (carry + delta).abs() < TRACKPAD_STEP {
        return (0, carry + delta);
    }
    let toward = if notch { delta } else { carry + delta };
    (if toward > 0.0 { 1 } else { -1 }, 0.0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn zooms_in_around_the_pointer_keeping_that_point_still() {
        let view = zoom_at(FIT, -347.0, 100.0, 50.0); // exp(0.694) ≈ 2×
        assert!((view.scale - 2.0).abs() < 0.005);
        assert!(((100.0 - view.x) / view.scale - 100.0).abs() < 1e-4);
        assert!(((50.0 - view.y) / view.scale - 50.0).abs() < 1e-4);
    }

    #[test]
    fn stops_at_8x_and_snaps_back_to_fit_at_1x() {
        let seven = ZoomView { scale: 7.0, ..FIT };
        assert_eq!(zoom_at(seven, -5000.0, 0.0, 0.0).scale, MAX_ZOOM);
        let near = ZoomView {
            scale: 1.2,
            x: 30.0,
            y: -10.0,
        };
        assert_eq!(zoom_at(near, 5000.0, 0.0, 0.0), FIT);
    }

    #[test]
    fn steps_one_picture_per_mouse_notch_however_big() {
        assert_eq!(wheel_step(120.0, false, 0.0), (1, 0.0));
        assert_eq!(wheel_step(-900.0, false, 40.0), (-1, 0.0));
        assert_eq!(wheel_step(3.0, true, 0.0), (1, 0.0));
    }

    #[test]
    fn adds_a_trackpads_small_steps_up_to_one_picture_per_100_points() {
        let (dir, carry) = wheel_step(30.0, false, 0.0);
        assert_eq!((dir, carry), (0, 30.0));
        let (dir, carry) = wheel_step(40.0, false, carry);
        assert_eq!((dir, carry), (0, 70.0));
        assert_eq!(wheel_step(40.0, false, carry), (1, 0.0));
    }

    #[test]
    fn ignores_a_turn_with_no_movement() {
        assert_eq!(wheel_step(0.0, false, 20.0), (0, 20.0));
    }
}
