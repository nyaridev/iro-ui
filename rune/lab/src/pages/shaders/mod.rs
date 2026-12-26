//! The Shaders view: a page for each kind of effect, with all of them one after another, each at work with everything
//! that can be set beside it. The settings are the same in every column; each column plays on clocks of its own.

mod backdrop;
mod motion;
mod pictures;
pub mod playback;

use iro_ui::backdrop::Pointer;
use iro_ui::paint::ink;
use iro_ui::rune::{Color, El, GrowthSpec, Pixels, SurfaceFit, Transition, col, el, row};
use iro_ui::{Button, Feedback, Layer, Look, Size, Slider, Switch, WindowEffect};

use super::lab_row;
use crate::header::{px, switch, words};
use crate::{Lab, MAX_COLUMNS, Page};
use playback::Playback;

/// What the page can show.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Effect {
    Screentone,
    Frost,
    FlutedGlass,
    /// The background with its glows and grain, under every other layer.
    Glows,
    Liquid,
    Layer(Layer),
    Window(WindowEffect),
    Feedback(Feedback),
}

/// The effects of each page, in the order it lists them.
const GROUPS: [(Page, &[Effect]); 4] = [
    (
        Page::Pictures,
        &[Effect::Screentone, Effect::Frost, Effect::FlutedGlass],
    ),
    (
        Page::Backgrounds,
        &[
            Effect::Liquid,
            Effect::Layer(Layer::Aurora),
            Effect::Layer(Layer::Mesh),
            Effect::Layer(Layer::Spotlight),
            Effect::Layer(Layer::Grid),
            Effect::Layer(Layer::Paper),
            Effect::Layer(Layer::Dust),
            Effect::Layer(Layer::Rain),
            Effect::Layer(Layer::Contours),
            Effect::Layer(Layer::Ink),
            Effect::Layer(Layer::Caustics),
            Effect::Glows,
        ],
    ),
    (
        Page::OpenAndClose,
        &[
            Effect::Window(WindowEffect::Reveal),
            Effect::Window(WindowEffect::BlackHole),
            Effect::Window(WindowEffect::Crt),
            Effect::Window(WindowEffect::Genie),
            Effect::Window(WindowEffect::Burn),
            Effect::Window(WindowEffect::Shatter),
            Effect::Window(WindowEffect::Ripple),
            Effect::Window(WindowEffect::InkBleed),
            Effect::Window(WindowEffect::Fold),
            Effect::Window(WindowEffect::Disperse),
            Effect::Window(WindowEffect::Peel),
            Effect::Window(WindowEffect::Shoji),
            Effect::Window(WindowEffect::Aperture),
            Effect::Window(WindowEffect::Blinds),
            Effect::Window(WindowEffect::Tiles),
            Effect::Window(WindowEffect::Glitch),
            Effect::Window(WindowEffect::Melt),
        ],
    ),
    (
        Page::Feedback,
        &[
            Effect::Feedback(Feedback::Shake),
            Effect::Feedback(Feedback::Pulse),
            Effect::Feedback(Feedback::Flash),
            Effect::Feedback(Feedback::Success),
            Effect::Feedback(Feedback::Bounce),
            Effect::Feedback(Feedback::Wiggle),
            Effect::Feedback(Feedback::Heartbeat),
            Effect::Feedback(Feedback::Tap),
            Effect::Feedback(Feedback::Burst),
            Effect::Feedback(Feedback::Confetti),
            Effect::Feedback(Feedback::Sakura),
            Effect::Feedback(Feedback::Trace),
            Effect::Feedback(Feedback::Echo),
            Effect::Feedback(Feedback::Scan),
            Effect::Feedback(Feedback::Freeze),
            Effect::Feedback(Feedback::Zap),
            Effect::Feedback(Feedback::Whoosh),
            Effect::Feedback(Feedback::Shred),
            Effect::Feedback(Feedback::Unlock),
            Effect::Feedback(Feedback::LevelUp),
        ],
    ),
];

/// The colors an effect can take in place of its own, as the look names them.
const COLORS: [(&str, &str); 8] = [
    ("Red", "--iro-red"),
    ("Orange", "--iro-orange"),
    ("Yellow", "--iro-yellow"),
    ("Green", "--iro-green"),
    ("Cyan", "--iro-cyan"),
    ("Blue", "--iro-blue"),
    ("Purple", "--iro-purple"),
    ("Pink", "--iro-pink"),
];

/// Every effect, page by page.
fn all() -> impl Iterator<Item = Effect> {
    GROUPS.into_iter().flat_map(|(_, all)| all.iter().copied())
}

impl Effect {
    /// The key of one of its parts in a column.
    fn key(self, id: usize, part: &str) -> String {
        format!("c{id}-{}-{part}", self.name())
    }

    pub fn name(self) -> &'static str {
        match self {
            Effect::Screentone => "Screentone",
            Effect::Frost => "Frost",
            Effect::FlutedGlass => "Fluted glass",
            Effect::Glows | Effect::Liquid | Effect::Layer(_) => backdrop::name(self),
            Effect::Window(effect) => effect.label(),
            Effect::Feedback(feedback) => motion::name(feedback),
        }
    }
}

/// What an effect keeps for one column.
#[derive(Default)]
struct Own {
    playback: Playback,
    /// Whether the picture shows as it was.
    original: bool,
    /// Where the pointer is over the backdrop, for the spotlight and the dot grid.
    pointer: Pointer,
}

pub struct State {
    /// The settings moved off their defaults, and the colors picked.
    moved: Vec<(Effect, &'static str, f32)>,
    colors: Vec<(Effect, &'static str)>,
    /// By effect, as `all` lists them, then by column.
    own: Vec<[Own; MAX_COLUMNS]>,
    /// The effect the page goes to next.
    go: Option<Effect>,
}

impl Default for State {
    fn default() -> Self {
        Self {
            moved: Vec::new(),
            colors: Vec::new(),
            own: all().map(|_| Default::default()).collect(),
            go: None,
        }
    }
}

/// A setting of `effect` among the `moved` ones, or its default.
fn value(moved: &[(Effect, &'static str, f32)], effect: Effect, key: &str, fallback: f32) -> f32 {
    moved
        .iter()
        .find(|(e, k, _)| *e == effect && *k == key)
        .map_or(fallback, |(.., v)| *v)
}

fn place(effect: Effect) -> usize {
    all().position(|e| e == effect).unwrap_or(0)
}

impl State {
    /// The page goes: nothing plays on.
    pub fn rest(&mut self) {
        self.own.iter_mut().flatten().for_each(|own| own.playback.leave());
    }

    fn own(&self, effect: Effect, id: usize) -> &Own {
        &self.own[place(effect)][id]
    }

    fn own_mut(&mut self, effect: Effect, id: usize) -> &mut Own {
        &mut self.own[place(effect)][id]
    }

    fn value(&self, effect: Effect, key: &str, fallback: f32) -> f32 {
        value(&self.moved, effect, key, fallback)
    }

    fn set(&mut self, effect: Effect, key: &'static str, v: f32) {
        self.moved.retain(|(e, k, _)| !(*e == effect && *k == key));
        self.moved.push((effect, key, v));
    }

    /// The color picked for `effect` as `look` has it, if one is.
    fn color(&self, effect: Effect, look: &Look) -> Option<Color> {
        let (_, name) = self.colors.iter().find(|(e, _)| *e == effect)?;
        Some(ink(look.root(), name))
    }

    fn reset(&mut self, effect: Effect) {
        self.moved.retain(|(e, ..)| *e != effect);
        self.colors.retain(|(e, _)| *e != effect);
    }
}

/// Opens `effect`'s page and scrolls to it.
pub fn show(s: &mut Lab, effect: Effect) {
    switch(s, "shaders");
    if let Some((page, _)) = GROUPS.iter().find(|(_, all)| all.contains(&effect)) {
        s.page = *page;
    }
    s.shaders.go = Some(effect);
}

// ── The page ──────────────────────────────

/// An effect at work: what it's shown on, what plays it, and what can be set.
struct Demo {
    hint: &'static str,
    stage: El,
    actions: Vec<El>,
    settings: Vec<El>,
}

/// How wide the settings are beside the stage, and how wide a column needs to be to have them there.
const PANEL: f32 = 272.0;
const BESIDE: f32 = 760.0;

/// About how high an effect is on the page, until it has been laid out.
const HEIGHT: f32 = 640.0;

pub fn page(page: Page, id: usize, look: &Look, width: f32) -> El {
    let look = iro_ui::look(look.style(), look.settings());
    let effects = GROUPS.iter().find(|(p, _)| *p == page).map_or(&[][..], |(_, all)| all);
    // Only the effects on screen and the next ones are built: all of them at once would draw twenty shaders a frame.
    col()
        .key(format!("c{id}-effects"))
        .w_full()
        .mt(px(look.root(), "--iro-space-3"))
        .growth(GrowthSpec::default())
        .virtual_rows(
            effects.len(),
            HEIGHT,
            move |_: &Lab, i| effects[i].name().into(),
            move |s: &Lab, i| {
                col()
                    .w_full()
                    .pb(2.0 * px(look.root(), "--iro-space-6"))
                    .child(section(s, id, &look, effects[i], width))
            },
        )
        .virtual_overscan(0.5, 0.25)
}

/// One effect: its name and what it does, then the effect at work with its settings.
fn section(s: &Lab, id: usize, look: &Look, effect: Effect, width: f32) -> El {
    let c = look.root();
    let gap = px(c, "--iro-space-6");
    let beside = width >= BESIDE;
    let room = if beside { width - PANEL - gap } else { width };
    let demo = match effect {
        Effect::Screentone => pictures::screentone(s, id, look),
        Effect::Frost => pictures::frost(s, id, look),
        Effect::FlutedGlass => pictures::fluted(s, id, look),
        Effect::Glows | Effect::Liquid | Effect::Layer(_) => backdrop::demo(s, id, look, effect),
        Effect::Window(e) => motion::window(s, id, look, room, e),
        Effect::Feedback(f) => motion::feedback(s, id, look, room, f),
    };
    let reset = Button::new("Reset")
        .size(Size::Sm)
        .key(effect.key(id, "reset"))
        .on_press(move |s: &mut Lab| {
            s.shaders.reset(effect);
            s.shaders.own_mut(effect, id).original = false;
        })
        .build(look);
    let head = row()
        .w_full()
        .items_center()
        .justify_between()
        .child(words(c, "Settings", "var(--iro-text-md)", "600", "--iro-fg"))
        .child(reset);
    let settings = if beside {
        col().w_full().gap(px(c, "--iro-space-4")).children(demo.settings)
    } else {
        lab_row(demo.settings.into_iter().map(|e| {
            row()
                .min_w(184.0)
                .max_w_full()
                .flex_basis(184.0)
                .grow(1.0)
                .child(e.w_full())
        }))
        .gap(px(c, "--iro-space-5"))
    };
    let panel = col().gap(px(c, "--iro-space-4")).child(head).child(settings);
    let shown = col()
        .gap(px(c, "--iro-space-4"))
        .child(demo.stage)
        .child(lab_row(demo.actions));
    let body = if beside {
        row().items_start().gap(gap).child(shown.w(room)).child(panel.w(PANEL))
    } else {
        col()
            .gap(px(c, "--iro-space-5"))
            .child(shown.w_full())
            .child(panel.w_full())
    };
    let name = col()
        .gap(px(c, "--iro-space-1"))
        .child(words(c, effect.name(), "var(--iro-text-lg)", "600", "--iro-fg"))
        .child(words(c, demo.hint, "var(--iro-text-sm)", "400", "--iro-fg-2").wrap());
    // What a setting adds or takes away is there at once, instead of gliding.
    col()
        .w_full()
        .gap(px(c, "--iro-space-4"))
        .child(name)
        .child(body.transition(Transition::none()).w_full())
}

// ── The settings ──────────────────────────

/// A setting with a range: its name in the state, what it's called, its default, lowest, highest and step, and how its
/// value reads.
#[derive(Clone, Copy)]
struct Knob {
    key: &'static str,
    label: &'static str,
    fallback: f32,
    range: (f32, f32),
    step: f32,
    reads: fn(f32) -> String,
}

/// How a value reads.
fn percent(v: f32) -> String {
    format!("{v:.0}%")
}
fn points(v: f32) -> String {
    format!("{v:.0} pt")
}
fn degrees(v: f32) -> String {
    format!("{v:.0}°")
}
fn times(v: f32) -> String {
    format!("{v:.2}×")
}
fn plain(v: f32) -> String {
    format!("{v:.2}")
}
fn whole(v: f32) -> String {
    format!("{v:.0}")
}

const fn knob(
    key: &'static str,
    label: &'static str,
    fallback: f32,
    range: (f32, f32),
    step: f32,
    reads: fn(f32) -> String,
) -> Knob {
    Knob {
        key,
        label,
        fallback,
        range,
        step,
        reads,
    }
}

impl Knob {
    fn value(&self, s: &Lab, effect: Effect) -> f32 {
        s.shaders.value(effect, self.key, self.fallback)
    }

    fn slider(&self, s: &Lab, id: usize, look: &Look, effect: Effect) -> El {
        let key = self.key;
        Slider::new(effect.key(id, key), self.value(s, effect))
            .label(self.label)
            .range(self.range.0, self.range.1)
            .step(self.step)
            .format(self.reads)
            .on_change(move |s: &mut Lab, v| s.shaders.set(effect, key, v))
            .build(look)
            .w_full()
    }
}

/// A line of settings with its name over it.
fn field(look: &Look, label: &str, held: El) -> El {
    let c = look.root();
    col()
        .w_full()
        .gap(px(c, "--iro-space-2"))
        .child(words(c, label, "var(--iro-text-sm)", "400", "--iro-fg-2"))
        .child(held)
}

/// The colors an effect can take: its own, then the look's.
fn colors(s: &Lab, id: usize, look: &Look, effect: Effect) -> El {
    let c = look.root();
    let picked = s.shaders.colors.iter().find(|(at, _)| *at == effect).map(|(_, n)| *n);
    let dot = |label: &'static str, name: Option<&'static str>| {
        let on = picked == name;
        let fill = match name {
            Some(name) => row().fill(ink(c, name)),
            // Its own colors: half of what's on the page, half of the ink.
            None => row()
                .fill(ink(c, "--iro-surface"))
                .border(1.0, ink(c, "--iro-fg-3"))
                .items_center()
                .justify_center()
                .child(el().w(6.0).h(6.0).radius(3.0).fill(ink(c, "--iro-fg-3"))),
        };
        row()
            .key(effect.key(id, label))
            .w(26.0)
            .h(26.0)
            .radius(13.0)
            .border(2.0, if on { ink(c, "--iro-fg") } else { Color::TRANSPARENT })
            .items_center()
            .justify_center()
            .focusable(true)
            .role("button")
            .label(label)
            .help(label)
            .on_press(move |s: &mut Lab| {
                s.shaders.colors.retain(|(at, _)| *at != effect);
                s.shaders.colors.extend(name.map(|n| (effect, n)));
            })
            .child(fill.w(18.0).h(18.0).radius(9.0))
    };
    let dots = std::iter::once(dot("Its own", None)).chain(COLORS.map(|(label, name)| dot(label, Some(name))));
    field(look, "Color", row().flex_wrap().gap(2.0).children(dots).ml(-4.0))
}

/// The picture as it was, to compare.
fn original(s: &Lab, id: usize, look: &Look, effect: Effect) -> El {
    Switch::new(s.shaders.own(effect, id).original)
        .key(effect.key(id, "original"))
        .label("Show original")
        .on_toggle(move |s: &mut Lab| s.shaders.own_mut(effect, id).original ^= true)
        .build(look)
}

// ── What the effects are shown on ─────────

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

fn landscape(look: &Look, picture: El) -> El {
    col()
        .w_full()
        .aspect_ratio(1200.0 / 540.0)
        .clip_rounded(px(look.root(), "--iro-radius-lg"))
        .child(picture)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn every_effect_is_on_the_page_once_under_a_name_of_its_own() {
        let on: Vec<Effect> = all().collect();
        for (i, e) in on.iter().enumerate() {
            assert!(!on[..i].iter().any(|o| o.name() == e.name()), "{}", e.name());
        }
        assert!(Layer::ALL.into_iter().all(|l| on.contains(&Effect::Layer(l))));
        assert!(WindowEffect::ALL.into_iter().all(|e| on.contains(&Effect::Window(e))));
        assert!(Feedback::ALL.into_iter().all(|f| on.contains(&Effect::Feedback(f))));
    }

    #[test]
    fn an_effect_keeps_its_settings_and_its_color_to_itself() {
        let (zap, shake) = (Effect::Feedback(Feedback::Zap), Effect::Feedback(Feedback::Shake));
        let look = iro_ui::look(iro_ui::Style::ALL[0], &iro_ui::Settings::default());
        let mut state = State::default();
        state.set(zap, "speed", 2.0);
        state.colors.push((zap, "--iro-red"));
        assert_eq!(state.value(zap, "speed", 1.0), 2.0);
        assert_eq!(state.value(shake, "speed", 1.0), 1.0);
        assert!(state.color(zap, &look).is_some() && state.color(shake, &look).is_none());
        state.reset(zap);
        assert_eq!(state.value(zap, "speed", 1.0), 1.0);
        assert_eq!(state.color(zap, &look), None);
    }
}
