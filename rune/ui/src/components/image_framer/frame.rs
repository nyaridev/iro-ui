//! How a picture meets a canvas of another size: cropped to fill it, fitted inside it (the rest filled) or stretched
//! to it, with a zoom and a position. The frame is kept as fractions, never pixels, so it holds when either size
//! changes. Mirrors `web/src/components/image-framer/frame.ts`.

/// How the picture covers the canvas.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum FrameResize {
    /// Cropped to fill it.
    #[default]
    Crop,
    /// Fitted inside it, the rest filled.
    Fit,
    /// Stretched to it.
    Stretch,
}

/// A picture's frame on a canvas.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct ImageFrame {
    pub resize: FrameResize,
    /// On top of the scale that fills (crop) or fits (fit) the canvas, 1 to 4; stretch ignores it.
    pub zoom: f32,
    /// Where the picture sits in the room it has to move: -1 is one edge, 0 centered, 1 the other.
    pub x: f32,
    pub y: f32,
}

impl Default for ImageFrame {
    fn default() -> ImageFrame {
        ImageFrame {
            resize: FrameResize::Crop,
            zoom: 1.0,
            x: 0.0,
            y: 0.0,
        }
    }
}

pub const MAX_ZOOM: f32 = 4.0;

/// Where the scaled picture sits on the canvas, in canvas pixels (it may reach past the edges): left, top, width,
/// height.
pub fn frame_placement(image: [f32; 2], canvas: [f32; 2], frame: ImageFrame) -> [f32; 4] {
    let [cw, ch] = canvas;
    let (sx, sy) = (cw / image[0], ch / image[1]);
    let scale = match frame.resize {
        FrameResize::Stretch => return [0.0, 0.0, cw, ch],
        FrameResize::Fit => sx.min(sy),
        FrameResize::Crop => sx.max(sy),
    } * frame.zoom;
    let (w, h) = (image[0] * scale, image[1] * scale);
    [
        (cw - w) / 2.0 + frame.x * (cw - w).abs() / 2.0,
        (ch - h) / 2.0 + frame.y * (ch - h).abs() / 2.0,
        w,
        h,
    ]
}

/// The room the picture has to move, in canvas pixels per axis (0: it can't move that way).
pub fn frame_room(image: [f32; 2], canvas: [f32; 2], frame: ImageFrame) -> [f32; 2] {
    let [_, _, w, h] = frame_placement(image, canvas, frame);
    [(canvas[0] - w).abs() / 2.0, (canvas[1] - h).abs() / 2.0]
}

#[cfg(test)]
mod tests {
    use super::*;

    const SQUARE: [f32; 2] = [1000.0, 1000.0];
    const TALL: [f32; 2] = [832.0, 1216.0];

    fn frame(resize: FrameResize, zoom: f32, x: f32, y: f32) -> ImageFrame {
        ImageFrame { resize, zoom, x, y }
    }

    #[test]
    fn crops_to_fill_centered_by_default() {
        let f = ImageFrame::default();
        assert_eq!(frame_placement(SQUARE, TALL, f), [-192.0, 0.0, 1216.0, 1216.0]);
        assert_eq!(frame_room(SQUARE, TALL, f), [192.0, 0.0]);
    }

    #[test]
    fn moves_within_the_room_it_has_and_zooms_in() {
        // x -1 moves the picture left: its right side shows.
        assert_eq!(
            frame_placement(SQUARE, TALL, frame(FrameResize::Crop, 1.0, -1.0, 0.0))[0],
            -384.0
        );
        assert_eq!(
            frame_placement(SQUARE, TALL, frame(FrameResize::Crop, 1.0, 1.0, 0.0))[0],
            0.0
        );
        let zoomed = frame(FrameResize::Crop, 2.0, 0.0, 0.0);
        assert_eq!(frame_placement(SQUARE, TALL, zoomed)[2], 2432.0);
        assert_eq!(frame_room(SQUARE, TALL, zoomed), [800.0, 608.0]);
    }

    #[test]
    fn fits_inside_leaving_the_rest_to_the_canvas() {
        let fit = frame(FrameResize::Fit, 1.0, 0.0, 0.0);
        assert_eq!(frame_placement(SQUARE, TALL, fit), [0.0, 192.0, 832.0, 832.0]);
        assert_eq!(frame_placement(SQUARE, TALL, ImageFrame { y: -1.0, ..fit })[1], 0.0);
    }

    #[test]
    fn stretches_to_the_canvas_whatever_the_zoom_and_position() {
        let f = frame(FrameResize::Stretch, 3.0, 1.0, 0.0);
        assert_eq!(frame_placement(SQUARE, TALL, f), [0.0, 0.0, 832.0, 1216.0]);
        assert_eq!(frame_room(SQUARE, TALL, f), [0.0, 0.0]);
    }
}
