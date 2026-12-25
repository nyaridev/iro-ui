//! The crop box's sums, in picture pixels: moving the box, dragging a handle or drawing a new one (a ratio kept, the
//! picture's edges and a smallest side respected). Everything works from where a drag started, so a long drag never
//! drifts, and `settle` rounds the box to whole pixels inside the picture (ADR-0017). Mirrors
//! `web/src/components/crop-box/geometry.ts`.

/// A crop in the picture's pixels.
#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct CropRect {
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
}

impl CropRect {
    pub fn new(x: f32, y: f32, w: f32, h: f32) -> CropRect {
        CropRect { x, y, w, h }
    }
}

/// A handle: the edges it moves (n, s, e, w, or a corner).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Handle {
    Nw,
    N,
    Ne,
    E,
    Se,
    S,
    Sw,
    W,
}

impl Handle {
    pub const ALL: [Handle; 8] = [
        Handle::Nw,
        Handle::N,
        Handle::Ne,
        Handle::E,
        Handle::Se,
        Handle::S,
        Handle::Sw,
        Handle::W,
    ];

    /// The web's `data-handle`.
    pub fn name(self) -> &'static str {
        match self {
            Handle::Nw => "nw",
            Handle::N => "n",
            Handle::Ne => "ne",
            Handle::E => "e",
            Handle::Se => "se",
            Handle::S => "s",
            Handle::Sw => "sw",
            Handle::W => "w",
        }
    }

    /// Where it sits on the box, as fractions of its width and height.
    pub(super) fn spot(self) -> [f32; 2] {
        match self {
            Handle::Nw => [0.0, 0.0],
            Handle::N => [0.5, 0.0],
            Handle::Ne => [1.0, 0.0],
            Handle::E => [1.0, 0.5],
            Handle::Se => [1.0, 1.0],
            Handle::S => [0.5, 1.0],
            Handle::Sw => [0.0, 1.0],
            Handle::W => [0.0, 0.5],
        }
    }
}

/// The smallest side a crop can have.
pub const MIN_CROP: f32 = 16.0;

fn clamp(n: f32, lo: f32, hi: f32) -> f32 {
    n.max(lo).min(hi)
}

/// The box moved by (dx, dy), kept inside the picture (`b`: width and height).
pub fn move_rect(r: CropRect, dx: f32, dy: f32, b: [f32; 2]) -> CropRect {
    CropRect {
        x: clamp(r.x + dx, 0.0, b[0] - r.w),
        y: clamp(r.y + dy, 0.0, b[1] - r.h),
        ..r
    }
}

/// A box from a fixed corner `a` to the point `p` (clamped to the picture), either way round. With a ratio (width /
/// height) the box is the largest of that shape inside that span.
pub fn span_rect(a: [f32; 2], p: [f32; 2], b: [f32; 2], ratio: Option<f32>, min: f32) -> CropRect {
    let px = clamp(p[0], 0.0, b[0]);
    let py = clamp(p[1], 0.0, b[1]);
    // The side of the corner the point is on; a side with no room for a smallest box flips.
    let left = if px < a[0] {
        a[0] >= min || b[0] - a[0] < min
    } else {
        b[0] - a[0] < min && a[0] >= min
    };
    let up = if py < a[1] {
        a[1] >= min || b[1] - a[1] < min
    } else {
        b[1] - a[1] < min && a[1] >= min
    };
    let room_w = if left { a[0] } else { b[0] - a[0] };
    let room_h = if up { a[1] } else { b[1] - a[1] };
    let mut w = (px - a[0]).abs();
    let mut h = (py - a[1]).abs();
    if let Some(ratio) = ratio.filter(|r| *r > 0.0) {
        // The largest box of the shape inside the span: its height follows from the width below.
        if w / ratio > h {
            w = h * ratio;
        }
        // At least `min` on both sides, then at most the room there is.
        if w < 1e-6 {
            w = min * ratio.max(1.0);
        }
        w = w.max(min).max(min * ratio);
        w = w.min(room_w).min(room_h * ratio);
        h = w / ratio;
    } else {
        w = w.max(min).min(room_w);
        h = h.max(min).min(room_h);
    }
    CropRect {
        x: if left { a[0] - w } else { a[0] },
        y: if up { a[1] - h } else { a[1] },
        w,
        h,
    }
}

/// The box after dragging `handle` by (dx, dy) from where it was (`r`).
pub fn resize_rect(
    r: CropRect,
    handle: Handle,
    dx: f32,
    dy: f32,
    b: [f32; 2],
    ratio: Option<f32>,
    min: f32,
) -> CropRect {
    let ratio = ratio.filter(|r| *r > 0.0);
    let (east, south) = match handle {
        Handle::Ne => (true, false),
        Handle::Nw => (false, false),
        Handle::Se => (true, true),
        Handle::Sw => (false, true),
        _ => return resize_edge(r, handle, dx, dy, b, ratio, min),
    };
    let anchor = [if east { r.x } else { r.x + r.w }, if south { r.y } else { r.y + r.h }];
    let point = [
        (if east { r.x + r.w } else { r.x }) + dx,
        (if south { r.y + r.h } else { r.y }) + dy,
    ];
    span_rect(anchor, point, b, ratio, min)
}

/// An edge: it moves (never past the other one); with a ratio the other side follows, centered, and slides to stay in
/// the picture.
fn resize_edge(r: CropRect, handle: Handle, dx: f32, dy: f32, b: [f32; 2], ratio: Option<f32>, min: f32) -> CropRect {
    let CropRect {
        mut x,
        mut y,
        mut w,
        mut h,
    } = r;
    // With a ratio, the side that follows stays at least `min` too.
    let min_w = ratio.map_or(min, |q| min.max(min * q));
    let min_h = ratio.map_or(min, |q| min.max(min / q));
    match handle {
        Handle::E => w = clamp(w + dx, min_w, b[0] - x),
        Handle::W => {
            let left = clamp(x + dx, 0.0, x + w - min_w);
            w += x - left;
            x = left;
        }
        Handle::S => h = clamp(h + dy, min_h, b[1] - y),
        Handle::N => {
            let top = clamp(y + dy, 0.0, y + h - min_h);
            h += y - top;
            y = top;
        }
        _ => {}
    }
    let Some(ratio) = ratio else {
        return CropRect { x, y, w, h };
    };
    if matches!(handle, Handle::E | Handle::W) {
        let mut nh = w / ratio;
        if nh > b[1] {
            nh = b[1];
            let nw = nh * ratio;
            if handle == Handle::W {
                x += w - nw;
            }
            w = nw;
        }
        return CropRect {
            x,
            y: clamp(r.y + r.h / 2.0 - nh / 2.0, 0.0, b[1] - nh),
            w,
            h: nh,
        };
    }
    let mut nw = h * ratio;
    if nw > b[0] {
        nw = b[0];
        let nh = nw / ratio;
        if handle == Handle::N {
            y += h - nh;
        }
        h = nh;
    }
    CropRect {
        x: clamp(r.x + r.w / 2.0 - nw / 2.0, 0.0, b[0] - nw),
        y,
        w: nw,
        h,
    }
}

/// Whole pixels, inside the picture.
pub fn settle(r: CropRect, b: [f32; 2]) -> CropRect {
    let w = clamp(r.w.round(), 1.0, b[0]);
    let h = clamp(r.h.round(), 1.0, b[1]);
    CropRect {
        x: clamp(r.x.round(), 0.0, b[0] - w),
        y: clamp(r.y.round(), 0.0, b[1] - h),
        w,
        h,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const B: [f32; 2] = [1000.0, 600.0];

    fn rect(x: f32, y: f32, w: f32, h: f32) -> CropRect {
        CropRect { x, y, w, h }
    }

    fn close(a: f32, b: f32) -> bool {
        (a - b).abs() < 1e-3
    }

    #[test]
    fn moves_the_box_only_inside_the_picture() {
        assert_eq!(
            move_rect(rect(100.0, 100.0, 200.0, 200.0), 900.0, -500.0, B),
            rect(800.0, 0.0, 200.0, 200.0)
        );
    }

    #[test]
    fn drags_a_corner_either_way_round_free_or_at_a_ratio() {
        let r = rect(100.0, 100.0, 200.0, 200.0);
        assert_eq!(
            resize_rect(r, Handle::Se, 100.0, 50.0, B, None, MIN_CROP),
            rect(100.0, 100.0, 300.0, 250.0)
        );
        // Past the fixed corner: the box flips over it.
        assert_eq!(
            resize_rect(r, Handle::Se, -300.0, 0.0, B, None, MIN_CROP),
            rect(0.0, 100.0, 100.0, 200.0)
        );
        // 1:1 keeps the smaller span.
        assert_eq!(
            resize_rect(r, Handle::Se, 100.0, 50.0, B, Some(1.0), MIN_CROP),
            rect(100.0, 100.0, 250.0, 250.0)
        );
        // Never past the picture: a 1:1 box from (100, 100) has at most 500 px down.
        assert_eq!(
            resize_rect(r, Handle::Se, 2000.0, 2000.0, B, Some(1.0), MIN_CROP),
            rect(100.0, 100.0, 500.0, 500.0)
        );
    }

    #[test]
    fn keeps_a_smallest_side() {
        let r = rect(100.0, 100.0, 200.0, 200.0);
        assert_eq!(resize_rect(r, Handle::E, -500.0, 0.0, B, None, 16.0).w, 16.0);
        let tiny = resize_rect(r, Handle::Se, -199.0, -199.0, B, Some(2.0), 16.0);
        assert!(close(tiny.h, 16.0) && close(tiny.w, 32.0), "{tiny:?}");
        // An edge at 16:9 stops where the other side is 16.
        let wide = resize_rect(
            rect(0.0, 0.0, 320.0, 180.0),
            Handle::E,
            -400.0,
            0.0,
            B,
            Some(16.0 / 9.0),
            16.0,
        );
        assert!(close(wide.h, 16.0), "{wide:?}");
    }

    #[test]
    fn drags_an_edge_at_a_ratio_the_other_side_centered_and_inside() {
        let r = rect(400.0, 200.0, 200.0, 200.0);
        assert_eq!(
            resize_rect(r, Handle::E, 200.0, 0.0, B, Some(1.0), MIN_CROP),
            rect(400.0, 100.0, 400.0, 400.0)
        );
        // Taller than the picture: it stops at its height.
        assert_eq!(
            resize_rect(r, Handle::E, 2000.0, 0.0, B, Some(1.0), MIN_CROP),
            rect(400.0, 0.0, 600.0, 600.0)
        );
    }

    #[test]
    fn draws_a_new_box_from_a_point() {
        assert_eq!(
            span_rect([500.0, 300.0], [300.0, 100.0], B, None, MIN_CROP),
            rect(300.0, 100.0, 200.0, 200.0)
        );
        // A click without a drag is the smallest box.
        assert_eq!(
            span_rect([500.0, 300.0], [500.0, 300.0], B, None, MIN_CROP),
            rect(500.0, 300.0, 16.0, 16.0)
        );
    }

    #[test]
    fn settles_on_whole_pixels_inside_the_picture() {
        assert_eq!(
            settle(rect(899.6, -0.2, 100.4, 599.9), B),
            rect(900.0, 0.0, 100.0, 600.0)
        );
    }
}
