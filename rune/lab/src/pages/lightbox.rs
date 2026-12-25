//! Lightbox's page: opened from a gallery at the picture pressed, from a button, with a video, and as a viewer: three
//! tall pictures (wheel on one to zoom, drag it, wheel beside it to step), and the 4:5 samples with an action
//! (`web/src/components/lightbox/Lightbox.lab.tsx`).
//! shortcut: the pictures are drawn here as plain stand-ins (a sky's gradient over a band of land, the samples'
//! washes), not Image's pictures; switch to Image once the media group's port is in.

use std::f32::consts::PI;

use iro_ui::paint::{color, ink};
use iro_ui::rune::{El, col, el, row};
use iro_ui::style::color::color as parse;
use iro_ui::style::{Look, Rgba};
use iro_ui::{
    Button, IconButton, IconSize, IconVariant, Lightbox, LightboxImage, LightboxState, Variant, headless, icons,
};

use super::{lab_row, lab_stack, section};
use crate::Lab;

/// The gallery's pictures: (sky hue, land hue, name, caption), as the web Lab's `scene()`s.
const SCENES: [(f32, f32, &str, Option<&str>); 4] = [
    (
        205.0,
        140.0,
        "Green hills under a blue sky",
        Some("Morning over the hills."),
    ),
    (20.0, 90.0, "Olive hills at sunset", None),
    (260.0, 300.0, "Purple hills at dusk", Some("Dusk, an hour later.")),
    (40.0, 30.0, "Desert dunes at noon", None),
];

/// The viewer's tall samples' colors (data, not UI color), 832 × 1216.
const TALL: [&str; 3] = ["#3b82f6", "#a855f7", "#f97316"];

/// The 4:5 samples' washes, in the look's own colors.
const WASHES: [[&str; 2]; 4] = [
    ["--iro-blue", "--iro-purple"],
    ["--iro-orange", "--iro-pink"],
    ["--iro-green", "--iro-cyan"],
    ["--iro-yellow", "--iro-red"],
];

/// The column's lightboxes, by place in `boxes`.
const GALLERY: usize = 0;
const DUSK: usize = 1;
const SUNRISE: usize = 2;
const VIEWER: usize = 3;

fn hsl(s: &str) -> iro_ui::rune::Color {
    color(parse(s, Rgba::default()).unwrap_or_default())
}

/// A scene's stand-in: its sky's gradient over a band of land.
fn scene(sky: f32, land: f32) -> El {
    col()
        .w_full()
        .h_full()
        .justify_end()
        .linear_gradient(
            PI,
            [
                (0.0, hsl(&format!("hsl({sky} 70% 78%)"))),
                (1.0, hsl(&format!("hsl({} 75% 90%)", sky + 30.0))),
            ],
        )
        .child(el().w_full().h_frac(0.3).fill(hsl(&format!("hsl({land} 35% 52%)"))))
}

fn scenes() -> Vec<LightboxImage> {
    SCENES
        .iter()
        .map(|&(_, _, alt, caption)| {
            // The web's scenes are drawings with no pixels of their own, so they grow to the frame: a size past any
            // window's, at their 16:10.
            let image = LightboxImage::new(alt, 6400.0, 4000.0);
            match caption {
                Some(c) => image.caption(c),
                None => image,
            }
        })
        .collect()
}

/// The sunrise: the sun crosses the sky over its eight seconds.
fn sunrise(at: f32, sun: iro_ui::rune::Color) -> El {
    let done = (at / 8.0).clamp(0.0, 1.0);
    scene(205.0, 140.0).child(
        row()
            .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .items_center()
            .child(el().w_frac(0.9 * done))
            .child(el().size(40.0, 40.0).radius(20.0).fill(sun)),
    )
}

fn viewer(previews: bool) -> Vec<LightboxImage> {
    if previews {
        (1..=WASHES.len())
            .map(|i| LightboxImage::new(format!("Sample {i}"), 480.0, 600.0))
            .collect()
    } else {
        (1..=TALL.len())
            .map(|i| LightboxImage::new(format!("Sample {i}"), 832.0, 1216.0))
            .collect()
    }
}

fn opener(c: usize, which: usize, at: usize, images: Vec<LightboxImage>) -> impl Fn(&mut Lab) + 'static {
    move |s: &mut Lab| s.playback.boxes[c][which].show(at, &images)
}

fn lens(c: usize, which: usize) -> impl for<'b> Fn(&'b mut Lab) -> &'b mut LightboxState + 'static {
    move |s: &mut Lab| &mut s.playback.boxes[c][which]
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let root = look.root();
    let boxes = &s.playback.boxes[c];
    let pictures = scenes();

    // The gallery: a square of each, opening at the one pressed.
    let radius = root.length("--iro-radius-md", 0.0).unwrap_or(8.0);
    let thumbs = SCENES.iter().enumerate().map(|(at, &(sky, land, alt, _))| {
        let thumb = col()
            .key(format!("c{c}-thumb-{at}"))
            .size(120.0, 120.0)
            .clip_rounded(radius)
            .child(scene(sky, land))
            .label(format!("Open {alt}"));
        headless::Button::new(thumb)
            .on_press(opener(c, GALLERY, at, pictures.clone()))
            .build()
    });
    Lightbox::new(format!("c{c}-gallery"), &boxes[GALLERY], &pictures)
        .picture(|i| scene(SCENES[i].0, SCENES[i].1))
        .on_change(lens(c, GALLERY))
        .build(look, layer);

    let dusk = pictures[2..].to_vec();
    Lightbox::new(format!("c{c}-dusk"), &boxes[DUSK], &dusk)
        .picture(|i| scene(SCENES[i + 2].0, SCENES[i + 2].1))
        .on_change(lens(c, DUSK))
        .build(look, layer);

    let clips = vec![
        LightboxImage::new("The sun crosses the sky", 640.0, 360.0)
            .caption("Eight seconds, looped.")
            .video(s.playback.sunrise.clone()),
        pictures[1].clone(),
    ];
    let sun = hsl("hsl(245 95% 96%)");
    let at = boxes[SUNRISE].video().time();
    Lightbox::new(format!("c{c}-sunrise"), &boxes[SUNRISE], &clips)
        .picture(|i| {
            if i == 0 {
                sunrise(at, sun)
            } else {
                scene(SCENES[1].0, SCENES[1].1)
            }
        })
        .on_change(lens(c, SUNRISE))
        .build(look, layer);

    let previews = s.playback.previews;
    let samples = viewer(previews);
    Lightbox::new(format!("c{c}-viewer"), &boxes[VIEWER], &samples)
        .picture(|i| {
            if previews {
                let [a, b] = WASHES[i];
                el().linear_gradient(0.75 * PI, [(0.0, ink(root, a)), (1.0, ink(root, b))])
            } else {
                el().fill(hsl(TALL[i]))
            }
        })
        .actions(|_, tools| {
            vec![
                IconButton::new(&icons::DOWNLOAD, "An action (Add to gallery)")
                    .key(format!("c{c}-viewer-action"))
                    .size(IconSize::Sm)
                    .variant(IconVariant::Overlay)
                    .build(&tools.rest),
            ]
        })
        .on_change(lens(c, VIEWER))
        .build(look, layer);
    let show = move |with: bool| {
        move |s: &mut Lab| {
            s.playback.previews = with;
            s.playback.boxes[c][VIEWER].show(0, &viewer(with));
        }
    };

    lab_stack([
        section(look, "Gallery"),
        lab_row(thumbs),
        section(look, "From a button"),
        Button::new("Open the dusk pictures")
            .key(format!("c{c}-dusk-button"))
            .on_press(opener(c, DUSK, 0, dusk.clone()))
            .build(look),
        section(look, "A video"),
        Button::new("Play the sunrise")
            .key(format!("c{c}-sunrise-button"))
            .on_press(opener(c, SUNRISE, 0, clips.clone()))
            .build(look),
        section(look, "Viewer"),
        lab_row([
            Button::new("Open the viewer")
                .key(format!("c{c}-viewer-button"))
                .icon(&icons::EXPAND)
                .on_press(show(false))
                .build(look),
            Button::new("With previews")
                .key(format!("c{c}-previews-button"))
                .variant(Variant::Ghost)
                .on_press(show(true))
                .build(look),
        ]),
    ])
    .w_full()
    .max_w(560.0)
}
