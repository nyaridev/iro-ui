//! The Shaders view: the backdrops, the picture effects, the open/close effects and the feedback, each on a page of
//! its own, most of them on the same lake so the effects compare.

mod backdrop;
mod fluted;
mod motion;
pub mod playback;
pub use backdrop::{Shown as Backdrop, name as backdrop_name, page as backdrop};
pub use fluted::fluted;

use iro_ui::backdrop::Pointer;
use iro_ui::rune::{El, Pixels, SurfaceFit, col, el, row};
use iro_ui::{
    Button, CopyState, Frost, Look, ScreenColors, Screentone, Segmented, SegmentedOption, Slider, Snippet, Switch,
};

use super::lab_row;
use crate::header::{px, words};
use crate::{Lab, MAX_COLUMNS, Page};
pub use motion::{feedback, window};
use playback::Playback;

pub struct State {
    pitch: f32,
    strength: f32,
    fade: f32,
    threshold: f32,
    colors: ScreenColors,
    frost: [f32; 3],
    fluted: [f32; 3],
    /// The backdrop settings moved off their defaults, by page.
    backdrop: Vec<(Backdrop, &'static str, f32)>,
    /// Where the pointer is over each column's backdrop, for the spotlight and the dot grid.
    pointers: [Pointer; MAX_COLUMNS],
    pub copy: CopyState,
    copied: Option<(Page, usize)>,
    originals: [[bool; MAX_COLUMNS]; 3],
    /// The clocks of the window, the feedback card, the Save button and the Verify button.
    pub playback: [[Playback; MAX_COLUMNS]; 4],
    saved: [bool; MAX_COLUMNS],
}

impl Default for State {
    fn default() -> Self {
        Self {
            pitch: 6.0,
            strength: 82.0,
            fade: 58.0,
            threshold: 78.0,
            colors: ScreenColors::Cool,
            frost: [55.0, 28.0, 78.0],
            fluted: [24.0, 62.0, 34.0],
            backdrop: Vec::new(),
            pointers: Default::default(),
            copy: Default::default(),
            copied: None,
            originals: Default::default(),
            playback: std::array::from_fn(|_| std::array::from_fn(|_| Playback::default())),
            saved: Default::default(),
        }
    }
}

fn lake() -> El {
    thread_local! {
        static FUJI: Pixels = {
            let (w, h, bytes) = iro_ui::rune::image::png_rgba_bytes(include_bytes!("fuji.png"))
                .expect("bundled Fuji painting");
            Pixels::from_rgba(w, h, bytes)
        };
    }
    FUJI.with(|image| {
        el().w_full()
            .h_full()
            .pixels_fit(image, SurfaceFit::Fill)
            .role("img")
            .label("Mount Fuji and a vermilion gate across the lake")
    })
}

fn original(s: &State, effect: usize, id: usize, look: &Look) -> El {
    Switch::new(s.originals[effect][id])
        .key(format!("c{id}-original"))
        .label("Show original")
        .on_toggle(move |s: &mut Lab| s.shaders.originals[effect][id] ^= true)
        .build(look)
}

fn landscape(look: &Look, picture: El) -> El {
    col()
        .w_full()
        .aspect_ratio(1200.0 / 540.0)
        .clip_rounded(px(look.root(), "--iro-radius-lg"))
        .child(picture)
}

fn slider(el: El) -> El {
    row()
        .min_w(184.0)
        .max_w_full()
        .flex_basis(184.0)
        .grow(1.0)
        .child(el.w_full())
}

pub fn screen(s: &Lab, id: usize, look: &Look) -> El {
    let state = &s.shaders;
    let c = look.root();
    let strength = state.strength / 100.0;
    let fade = state.fade / 100.0;
    let threshold = state.threshold / 100.0;
    let colors = state.colors;
    let picture = if state.originals[0][id] {
        lake()
    } else {
        Screentone::new()
            .pitch(state.pitch)
            .strength(strength)
            .fade(fade)
            .mask(colors, threshold)
            .build(lake())
    };
    let ranges = [
        SegmentedOption::new("Cool", "Cool"),
        SegmentedOption::new("Warm", "Warm"),
        SegmentedOption::new("All", "All colors"),
    ];
    let range = Segmented::new(format!("c{id}-colors"), &ranges, &format!("{colors:?}"))
        .label("Colors to print")
        .on_pick(|s: &mut Lab, v| {
            s.shaders.colors = match v {
                "Cool" => ScreenColors::Cool,
                "Warm" => ScreenColors::Warm,
                _ => ScreenColors::All,
            }
        })
        .build(look);
    let limit = Slider::new(format!("c{id}-threshold"), state.threshold)
        .label("Brightness threshold")
        .unit("%")
        .on_change(|s: &mut Lab, v| s.shaders.threshold = v)
        .build(look);
    let pitch = Slider::new(format!("c{id}-pitch"), state.pitch)
        .label("Dot spacing")
        .range(3.0, 24.0)
        .unit("pt")
        .on_change(|s: &mut Lab, v| s.shaders.pitch = v)
        .build(look);
    let ink = Slider::new(format!("c{id}-ink"), state.strength)
        .label("Ink")
        .unit("%")
        .on_change(|s: &mut Lab, v| s.shaders.strength = v)
        .build(look);
    let edge = Slider::new(format!("c{id}-fade"), state.fade)
        .label("Bottom fade")
        .unit("%")
        .on_change(|s: &mut Lab, v| s.shaders.fade = v)
        .build(look);
    let reset = Button::new("Reset")
        .key(format!("c{id}-reset-print"))
        .on_press(move |s: &mut Lab| {
            s.shaders.originals[0][id] = false;
            let defaults = State::default();
            s.shaders.pitch = defaults.pitch;
            s.shaders.strength = defaults.strength;
            s.shaders.fade = defaults.fade;
            s.shaders.threshold = defaults.threshold;
            s.shaders.colors = defaults.colors;
        })
        .build(look);
    col().w_full().gap(px(c, "--iro-space-5"))
        .child(words(c, "Dots appear below the brightness threshold in the colors you pick.", "var(--iro-text-sm)", "400", "--iro-fg-2").wrap())
        .child(landscape(look, picture))
        .child(lab_row([range, lab_row([original(state, 0, id, look), reset])]).justify_between())
        .child(lab_row([slider(limit), slider(pitch), slider(ink), slider(edge)]).gap(px(c, "--iro-space-5")))
        .child(snippet(s, id, look, format!("Screentone::new().mask(ScreenColors::{colors:?}, {threshold:.2}).pitch({:.1}).strength({strength:.2}).fade({fade:.2}).build(image)", state.pitch)))
}

pub fn frost(s: &Lab, id: usize, look: &Look) -> El {
    let c = look.root();
    let state = &s.shaders;
    let [height, blur, tint] = state.frost;
    let (height, tint) = (height / 100.0, tint / 100.0);
    let picture = if state.originals[1][id] {
        lake()
    } else {
        Frost::new().height(height).blur(blur).tint(tint).build(look, lake())
    };
    let mut controls = Vec::new();
    for (i, label, max, unit) in [
        (0, "Glass height", 100.0, "%"),
        (1, "Blur", 48.0, "pt"),
        (2, "Tint", 100.0, "%"),
    ] {
        controls.push(slider(
            Slider::new(format!("c{id}-frost-{i}"), state.frost[i])
                .label(label)
                .unit(unit)
                .range(0.0, max)
                .on_change(move |s: &mut Lab, v| s.shaders.frost[i] = v)
                .build(look),
        ));
    }
    controls.push(lab_row([
        original(state, 1, id, look),
        Button::new("Reset")
            .key(format!("c{id}-reset-frost"))
            .on_press(move |s: &mut Lab| {
                s.shaders.frost = State::default().frost;
                s.shaders.originals[1][id] = false;
            })
            .build(look),
    ]));
    col()
        .w_full()
        .gap(px(c, "--iro-space-5"))
        .child(
            words(
                c,
                "The glass softens the bottom of the picture and takes its tint from the theme.",
                "var(--iro-text-sm)",
                "400",
                "--iro-fg-2",
            )
            .wrap(),
        )
        .child(landscape(look, picture))
        .child(lab_row(controls).gap(px(c, "--iro-space-5")))
        .child(snippet(
            s,
            id,
            look,
            format!("Frost::new().height({height:.2}).blur({blur:.1}).tint({tint:.2}).build(look, image)"),
        ))
}

fn snippet(s: &Lab, id: usize, look: &Look, code: String) -> El {
    let here = (s.page, id);
    let copy = if s.shaders.copied == Some(here) {
        s.shaders.copy
    } else {
        CopyState::default()
    };
    Snippet::new(format!("c{id}-shader-code"), code, &copy)
        .prompt(false)
        .copy_label("Copy Rust example")
        .on_copy(move |s: &mut Lab| {
            s.shaders.copied = Some(here);
            &mut s.shaders.copy
        })
        .build(look)
        .w_full()
}
