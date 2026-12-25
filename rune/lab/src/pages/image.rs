//! Image's page (`web/src/components/image/Image.lab.tsx`): loaded in a ratio, contained, with a caption, without a
//! ratio, failed, waiting to load, and small first. The pictures are drawn here, as the web's are (an SVG and a
//! canvas), so the page needs no files; ImageStrip's and ImageCarousel's pages take the samples too.

use std::cell::RefCell;
use std::collections::HashMap;

use iro_ui::rune::{El, Pixels, SvgRasterOptions, svg_rgba_with_options};
use iro_ui::style::Look;
use iro_ui::{Button, Image};

use super::display::h3;
use super::{lab_row, lab_stack};
use crate::Lab;

thread_local! {
    /// The drawn pictures, by what drew them: made once, so a view that runs every change uploads none again.
    static DRAWN: RefCell<HashMap<String, Pixels>> = RefCell::default();
}

fn kept(key: String, draw: impl FnOnce() -> Pixels) -> Pixels {
    if let Some(p) = DRAWN.with_borrow(|d| d.get(&key).cloned()) {
        return p;
    }
    let p = draw();
    DRAWN.with_borrow_mut(|d| d.insert(key, p.clone()));
    p
}

/// An SVG drawn to pixels, `side` across its longer side.
pub fn svg(source: &str, side: u32) -> Pixels {
    kept(format!("{side}:{source}"), || {
        match svg_rgba_with_options(source.as_bytes(), &SvgRasterOptions::new(side)) {
            Ok((w, h, rgba)) => Pixels::from_rgba(w, h, rgba),
            Err(_) => Pixels::new(),
        }
    })
}

/// A small landscape: sky, sun and hills in two hues. Lightbox's page uses it too.
pub fn scene(sky: f32, land: f32, width: f32, height: f32) -> Pixels {
    let (w, h) = (width, height);
    let source = format!(
        r#"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">
    <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl({sky} 70% 78%)"/><stop offset="1" stop-color="hsl({sky30} 75% 90%)"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#s)"/>
    <circle cx="{sx}" cy="{sy}" r="{sr}" fill="hsl({sky40} 95% 96%)"/>
    <path d="M0 {a} Q{b} {c} {d} {e} T{w} {f} V{h} H0Z" fill="hsl({land} 35% 52%)"/>
    <path d="M0 {g} Q{i} {j} {k} {m} T{w} {n} V{h} H0Z" fill="hsl({land} 40% 36%)"/>
  </svg>"#,
        sky30 = sky + 30.0,
        sky40 = sky + 40.0,
        sx = w * 0.72,
        sy = h * 0.32,
        sr = h * 0.11,
        a = h * 0.7,
        b = w * 0.25,
        c = h * 0.45,
        d = w * 0.5,
        e = h * 0.66,
        f = h * 0.58,
        g = h * 0.85,
        i = w * 0.35,
        j = h * 0.68,
        k = w * 0.7,
        m = h * 0.84,
        n = h * 0.8,
    );
    svg(&source, w.max(h) as u32)
}

/// A Lab picture: a small and a large copy, with its flags.
pub struct Sample {
    pub thumb: Pixels,
    pub full: Pixels,
    pub nsfw: bool,
    pub video: bool,
}

/// The Lab's pictures: four gradients in the look's own colors, each 80 px wide (small) and 480 px (large), 4:5.
pub fn samples(look: &Look) -> Vec<Sample> {
    let pairs = [
        ("blue", "purple", false, false),
        ("orange", "pink", false, true),
        ("green", "cyan", true, false),
        ("yellow", "red", false, false),
    ];
    pairs
        .into_iter()
        .map(|(from, to, nsfw, video)| Sample {
            thumb: gradient(look, from, to, 80),
            full: gradient(look, from, to, 480),
            nsfw,
            video,
        })
        .collect()
}

/// A canvas's `createLinearGradient(0, 0, width, height)` from `--iro-<from>` to `--iro-<to>`, 1.25 times as tall.
fn gradient(look: &Look, from: &str, to: &str, width: u32) -> Pixels {
    let black = iro_ui::style::Rgba::new(0.0, 0.0, 0.0, 1.0);
    let a = look.root().color(&format!("--iro-{from}")).unwrap_or(black);
    let b = look.root().color(&format!("--iro-{to}")).unwrap_or(black);
    let key = format!("{width}:{}:{}", a.hex(), b.hex());
    kept(key, || {
        let height = (width as f32 * 1.25).round() as u32;
        let (w, h) = (width as f32, height as f32);
        let mut rgba = Vec::with_capacity((width * height * 4) as usize);
        for y in 0..height {
            for x in 0..width {
                let (px, py) = (x as f32 + 0.5, y as f32 + 0.5);
                let t = ((px * w + py * h) / (w * w + h * h)).clamp(0.0, 1.0);
                for (p, q) in [(a.r, b.r), (a.g, b.g), (a.b, b.b)] {
                    rgba.push(((p + (q - p) * t) * 255.0).round() as u8);
                }
                rgba.push(255);
            }
        }
        Pixels::from_rgba(width, height, rgba)
    })
}

pub fn page(s: &Lab, column: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let samples = samples(look);
    let load = s.media.load;
    let framed = |e: El| {
        let line = iro_ui::paint::ink(look.root(), "--iro-line");
        let radius = look.root().length("--iro-radius-md", 0.0).unwrap_or(6.0);
        e.border(1.0, line).radius(radius).clip_rounded(radius)
    };
    let mut waiting = Image::new("Desert dunes").ratio(4.0 / 3.0);
    if load {
        waiting = waiting.src(&scene(40.0, 30.0, 640.0, 400.0));
    }
    lab_stack([
        h3(look, "Ratio and fit"),
        lab_row([
            Image::new("Green hills under a blue sky")
                .src(&scene(205.0, 140.0, 640.0, 400.0))
                .ratio(16.0 / 9.0)
                .build(look)
                .w(240.0),
            Image::new("Olive hills at sunset")
                .src(&scene(20.0, 90.0, 640.0, 400.0))
                .ratio(1.0)
                .fit(iro_ui::ImageFit::Contain)
                .build(look)
                .w(140.0),
            Image::new("Purple hills at dusk")
                .src(&scene(260.0, 300.0, 300.0, 400.0))
                .ratio(3.0 / 4.0)
                .build(look)
                .w(120.0),
        ])
        .items_start(),
        h3(look, "Caption, no ratio"),
        Image::new("A wide valley")
            .src(&scene(190.0, 160.0, 640.0, 240.0))
            .caption("The valley in spring, drawn as an SVG.")
            .build(look)
            .w_full()
            .max_w(360.0),
        h3(look, "Failed and loading"),
        lab_row([
            Image::new("Team photo")
                .ratio(4.0 / 3.0)
                .failed(true)
                .build(look)
                .w(200.0),
            waiting.build(look).w(200.0),
            Button::new(if load { "Unload" } else { "Load" })
                .key(format!("c{column}-image-load"))
                .on_press(|s: &mut Lab| s.media.load = !s.media.load)
                .build(look),
        ])
        .items_start(),
        h3(look, "Small first, large when ready"),
        lab_row([
            framed(
                Image::new("Blue to purple")
                    .src(&samples[0].full)
                    .preview(&samples[0].thumb)
                    .ratio(126.0 / 158.0)
                    .build(look),
            )
            .w(126.0),
            framed(
                Image::new("Orange to pink")
                    .src(&samples[1].full)
                    .preview(&samples[1].thumb)
                    .build(look),
            )
            .w(158.0),
        ])
        .items_start(),
    ])
    .w_full()
    .max_w(640.0)
}
