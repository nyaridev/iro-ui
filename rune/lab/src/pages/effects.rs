//! Effects page (`web/lab/pages/EffectsPage.tsx`, `effects.css`): small app windows, each with a backdrop behind
//! its content; a tuner for one layer's settings; and a window with the feedback that plays on it, at a speed the
//! slider sets, with the call that played it.
//!
//! shortcut: the web's window effects (the closes and opens) aren't here yet; they come with ADR-0024's R4.

use iro_ui::backdrop::{LIQUID, Layer, Pointer, Setting};
use iro_ui::headless::ComboboxState;
use iro_ui::paint::{self, Looks, decorate};
use std::time::Duration;

use iro_ui::rune::{El, Live, Span, Tx, col, row, text};
use iro_ui::style::Look;
use iro_ui::{
    Avatar, AvatarColor, Backdrop, Badge, BadgeTone, Button, Feedback, Field, Node, ProgressBar, SelectOption, Size,
    Slider, Switch,
};

use super::display::{h3, words};
use crate::Lab;

/// The window's size: as wide as the web's beside its controls, and as tall as its content.
const WINDOW: (f32, f32) = (334.0, 220.0);

/// The settings that take whole numbers only (the web's `WHOLE`).
const WHOLE: [&str; 3] = ["curtains", "gap", "reach"];

/// One column's Effects page: the pointers its windows follow, the layer the tuner shows and the settings it was
/// given; what played on the feedback window last, how many times anything has, and how fast; and for the parts a
/// shader draws, when it started, how long it plays and how far it has come.
pub struct State {
    pub spotlight: Pointer,
    pub grid: Pointer,
    pub tuned: Option<Layer>,
    pub tuned_open: ComboboxState,
    pub values: Vec<(&'static str, f32)>,
    pub tuner: Pointer,
    pub played: Option<Feedback>,
    pub round: u32,
    pub speed: f32,
    pub started: Option<(f64, f64)>,
    pub progress: Live<f32>,
}

impl Default for State {
    fn default() -> State {
        State {
            spotlight: Pointer::default(),
            grid: Pointer::default(),
            tuned: Some(Layer::Dust),
            tuned_open: ComboboxState::default(),
            values: Vec::new(),
            tuner: Pointer::default(),
            played: None,
            round: 0,
            speed: 1.0,
            started: None,
            progress: Live::new(0.0),
        }
    }
}

/// The tuner's layer by its web name: `liquid` is none.
fn tuned_name(layer: Option<Layer>) -> &'static str {
    layer.map_or("liquid", Layer::name)
}

/// A small app window (`lab-window`) of `width` by `height`, with `backdrop` behind its title and `content`.
fn window(look: &Look, key: String, size: (Option<f32>, f32), backdrop: Backdrop, title: &str, content: El) -> El {
    let root = look.root();
    let w = Looks::of(root, Node::new(&["div", "lab-window"]));
    let radius = w.rest.length("border-top-left-radius", 0.0).unwrap_or(12.0);
    let name = w.rest.child(
        Node::new(&["strong", "lab-window-title"])
            .style("font-family", "var(--iro-font-display)")
            .style("font-size", "var(--iro-text-lg)")
            .style("font-weight", "700"),
    );
    // The web's sizes are its content's (`box-sizing: content-box`): the padding and border come on top.
    let edge = |side: &str| {
        w.rest.length(&format!("padding-{side}"), 0.0).unwrap_or(0.0)
            + w.rest.length(&format!("border-{side}-width"), 0.0).unwrap_or(0.0)
    };
    let (across, down) = (edge("left") + edge("right"), edge("top") + edge("bottom"));
    let frame = decorate(col(), &w)
        .key(key)
        .h(size.1 + down)
        .gap(root.length("--iro-space-3", 0.0).unwrap_or(12.0))
        .clip_rounded(radius)
        .child(backdrop.build(look))
        .child(words(&name, title))
        .child(content);
    match size.0 {
        Some(width) => frame.w(width + across).max_w_full(),
        None => frame,
    }
}

/// The settings `code` shows: each one given, as the web writes it.
fn given(values: &[(&'static str, f32)]) -> String {
    values
        .iter()
        .map(|(k, v)| match *k {
            "animated" => format!("{k}: {}", *v == 1.0),
            _ => format!("{k}: {}", (v * 100.0).round() / 100.0),
        })
        .collect::<Vec<_>>()
        .join(", ")
}

/// The `backdrop` row: one window for each layer, and for the glows and the liquid.
fn backdrops(s: &Lab, column: usize, look: &Look) -> El {
    let me = &s.effects[column];
    let item = |title: &str, backdrop: Backdrop, code: &str, rest: &str, pointer: Option<&Pointer>| {
        let words = format!("{code}{rest}");
        let shown = window(
            look,
            format!("c{column}-backdrop-{title}"),
            (Some(340.0), 200.0),
            backdrop,
            title,
            hint(look, words, &[]),
        );
        match pointer {
            Some(p) => p.track(shown),
            None => shown,
        }
    };
    let one = |layer: Layer| Backdrop::new().layer(layer, &[]);
    let windows = vec![
        item("Glows and grain", Backdrop::new(), "Backdrop::new()", "", None),
        item("Liquid", Backdrop::new().liquid(&[]), ".liquid(&[])", "", None),
        item("Aurora", one(Layer::Aurora), ".layer(Layer::Aurora, &[])", "", None),
        item("Mesh gradient", one(Layer::Mesh), ".layer(Layer::Mesh, &[])", "", None),
        item(
            "Spotlight",
            one(Layer::Spotlight).pointer(&me.spotlight),
            ".layer(Layer::Spotlight, &[])",
            ": move the mouse over it.",
            Some(&me.spotlight),
        ),
        item(
            "Dot grid",
            one(Layer::Grid).pointer(&me.grid),
            ".layer(Layer::Grid, &[])",
            ": the dots light up around the mouse.",
            Some(&me.grid),
        ),
        item("Paper", one(Layer::Paper), ".layer(Layer::Paper, &[])", "", None),
        item("Dust", one(Layer::Dust), ".layer(Layer::Dust, &[])", "", None),
        item("Rain", one(Layer::Rain), ".layer(Layer::Rain, &[])", "", None),
        item(
            "Contour lines",
            one(Layer::Contours),
            ".layer(Layer::Contours, &[])",
            "",
            None,
        ),
        item("Ink wash", one(Layer::Ink), ".layer(Layer::Ink, &[])", "", None),
    ];
    row()
        .flex_wrap()
        .items_start()
        .gap(look.root().length("--iro-space-5", 0.0).unwrap_or(20.0))
        .children(windows)
}

/// The tuner: a window showing one layer, and a slider for each of its settings.
fn tuner(s: &Lab, column: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let me = &s.effects[column];
    let root = look.root();
    let name = tuned_name(me.tuned);
    let settings: Vec<Setting> = match me.tuned {
        Some(l) => l.settings(),
        None => LIQUID.to_vec(),
    };
    let backdrop = match me.tuned {
        Some(l) => Backdrop::new().layer(l, &me.values).pointer(&me.tuner),
        None => Backdrop::new().liquid(&me.values),
    };
    let code = match given(&me.values) {
        c if c.is_empty() => name.to_string(),
        c => format!("{name}={{{{ {c} }}}}"),
    };
    let shown = me.tuner.track(
        window(
            look,
            format!("c{column}-tuner-window"),
            (None, 300.0),
            backdrop,
            name,
            hint(look, code.clone(), &[&code]),
        )
        .flex_basis(340.0)
        .grow(1.0)
        .shrink()
        .max_w(560.0),
    );

    let options: Vec<SelectOption> = std::iter::once("liquid")
        .chain(Layer::ALL.map(Layer::name))
        .map(|n| SelectOption::new(n, n))
        .collect();
    let mut controls = vec![
        Field::new("Layer")
            .build(look, &["div", "iro-select"], |b, _| {
                iro_ui::Select::new(format!("c{column}-tuner-layer"), &options, &me.tuned_open)
                    .label("Layer")
                    .width(320.0)
                    .value(Some(name))
                    .on_choose(
                        move |s: &mut Lab| &mut s.effects[column].tuned_open,
                        move |s: &mut Lab, v: &str, _| {
                            let e = &mut s.effects[column];
                            e.tuned = Layer::ALL.into_iter().find(|l| l.name() == v);
                            e.values.clear();
                        },
                    )
                    .build(b, layer)
                    .max_w_full()
            })
            .w_full(),
    ];
    for (key, fallback, min, max) in settings {
        let value = me.values.iter().find(|(k, _)| *k == key).map_or(fallback, |(_, v)| *v);
        let set = move |s: &mut Lab, v: f32| {
            let values = &mut s.effects[column].values;
            values.retain(|(k, _)| *k != key);
            values.push((key, v));
        };
        let control = if key == "animated" {
            Switch::new(value == 1.0)
                .key(format!("c{column}-tuner-{key}"))
                .label("animated")
                .on_toggle(move |s: &mut Lab| set(s, if value == 1.0 { 0.0 } else { 1.0 }))
                .build(look)
        } else {
            let whole = WHOLE.contains(&key);
            Slider::new(format!("c{column}-tuner-{key}"), value)
                .label(key)
                .range(min, max)
                .step(if whole { 1.0 } else { 0.05 })
                .format(if whole {
                    |v| format!("{v:.0}")
                } else {
                    |v| format!("{v:.2}")
                })
                .on_change(set)
                .build(look)
                .w_full()
        };
        controls.push(control);
    }
    controls.push(
        Button::new("Reset")
            .on_press(move |s: &mut Lab, _: &mut Tx| s.effects[column].values.clear())
            .build(look)
            .key(format!("c{column}-tuner-reset")),
    );
    let gap = root.length("--iro-space-3", 0.0).unwrap_or(12.0);
    row()
        .flex_wrap()
        .items_start()
        .gap(root.length("--iro-space-5", 0.0).unwrap_or(20.0))
        .child(shown)
        .child(
            col()
                .items_start()
                .gap(gap)
                .flex_basis(240.0)
                .grow(1.0)
                .shrink()
                .max_w(320.0)
                .children(controls),
        )
}

/// For the Lab's `poll`: steps each playing feedback's progress; true when one has ended.
pub fn poll(states: &mut [State], clock: f64, tx: &mut Tx) -> bool {
    let mut ended = false;
    for s in states {
        let Some((from, seconds)) = s.started else { continue };
        let t = if seconds > 0.0 { (clock - from) / seconds } else { 1.0 };
        if t >= 1.0 {
            s.progress.set(1.0);
            s.started = None;
            ended = true;
        } else {
            s.progress.set(t.max(0.0) as f32);
            tx.wake_after(Duration::ZERO);
        }
    }
    ended
}

/// What each button says: what happened to the window, as the web's Lab names it.
fn label(f: Feedback) -> &'static str {
    match f {
        Feedback::Shake => "Error",
        Feedback::Pulse => "Attention",
        Feedback::Flash => "Changed",
        Feedback::Success => "Saved",
        Feedback::Bounce => "New",
        Feedback::Wiggle => "Hint",
        Feedback::Heartbeat => "Liked",
        Feedback::Tap => "Pressed",
        Feedback::Burst => "Reward",
        Feedback::Confetti => "Celebrate",
    }
}

/// `lab-hint` text with its code in mono.
fn hint(look: &Look, words: String, code: &[&str]) -> El {
    let c = look.root();
    let mut style = paint::font(c);
    style.size = c.length("--iro-text-2xs", 0.0).unwrap_or(11.0);
    let spans: Vec<Span> = code
        .iter()
        .filter_map(|w| words.find(w).map(|at| Span::new(at, at + w.len()).mono()))
        .collect();
    text(words)
        .font(style)
        .color(paint::ink(c, "--iro-fg-3"))
        .spans(spans)
        .wrap()
}

/// What fills the window: a title, people at work and a bar, so each effect shows what it does to them.
fn workspace(window: &Looks) -> Vec<El> {
    let title = window.rest.child(
        Node::new(&["strong", "lab-window-title"])
            .style("font-family", "var(--iro-font-display)")
            .style("font-size", "var(--iro-text-lg)")
            .style("font-weight", "700"),
    );
    let head = row()
        .items_center()
        .justify_between()
        .child(words(&title, "Workspace"))
        .child(Badge::new("Live").tone(BadgeTone::Success).build(&window.rest));
    let small = window
        .rest
        .child(Node::new(&["span"]).style("font-size", "var(--iro-text-sm)"));
    let muted = small.child(Node::new(&["span"]).style("color", "var(--iro-fg-2)"));
    // shortcut: plain rows stand in for ListItem, and the web's Sparkline isn't here; use both once they're in Rune.
    let line = paint::ink(&window.rest, "--iro-line");
    let person = |name: &str, color: AvatarColor, project: &str, doing: &str, meta: El| {
        row()
            .items_center()
            .gap(12.0)
            .py(10.0)
            .child(Avatar::new(name).color(color).size(28.0).build(&window.rest))
            .child(
                col()
                    .grow(1.0)
                    .child(words(&small, project))
                    .child(words(&muted, doing)),
            )
            .child(meta)
    };
    vec![
        head,
        col()
            .child(person(
                "Maya Chen",
                AvatarColor::Blue,
                "Harbor",
                "Maya is shipping 2.4",
                words(&muted, "72%"),
            ))
            .child(
                person(
                    "Theo Park",
                    AvatarColor::Pink,
                    "Lantern",
                    "Theo is drawing the icons",
                    Badge::new("Paused").tone(BadgeTone::Warning).build(&window.rest),
                )
                .border_sides([1.0, 0.0, 0.0, 0.0], line),
            ),
        ProgressBar::new(Some(0.72)).label("Harbor 2.4").build(&window.rest),
    ]
    .into_iter()
    .map(|e| e.w_full())
    .collect()
}

pub fn page(s: &Lab, column: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let me = &s.effects[column];
    let root = look.root();
    let space = |n: &str| root.length(n, 0.0).unwrap_or(0.0);
    let window = Looks::of(root, Node::new(&["div", "lab-window", "lab-workspace"]));
    let radius = window.rest.length("border-top-left-radius", 0.0).unwrap_or(12.0);
    let frame = decorate(col(), &window)
        .key(format!("c{column}-effects-window"))
        .w(WINDOW.0)
        .max_w_full()
        .gap(space("--iro-space-3"))
        .clip_rounded(radius);
    let mut content = vec![Backdrop::new().build(look)];
    content.extend(workspace(&window));
    let fx = me
        .played
        .unwrap_or(Feedback::Shake)
        .play(if me.played.is_some() { me.round } else { 0 })
        .speed(me.speed)
        .size(WINDOW.0, WINDOW.1)
        .radius(radius)
        .progress(&me.progress);
    let shown = fx.build(look, frame, content);

    let strong = root.child(
        Node::new(&["span", "lab-effect-label"])
            .style("font-size", "var(--iro-text-sm)")
            .style("font-weight", "600")
            .style("color", "var(--iro-fg-2)"),
    );
    let buttons = Feedback::ALL.map(|f| {
        let seconds = f.seconds(look, me.speed);
        Button::new(label(f))
            .size(Size::Sm)
            .on_press(move |s: &mut Lab, tx: &mut Tx| {
                let e = &mut s.effects[column];
                e.played = Some(f);
                e.round += 1;
                e.started = Some((tx.clock(), seconds));
                e.progress.set(0.0);
                tx.wake_after(Duration::ZERO);
            })
            .build(look)
            .key(format!("c{column}-feedback-{}", f.name()))
    });
    let state = match me.played {
        Some(f) => format!("Window: open · Feedback::{f:?}.play(round)"),
        None => "Window: open".to_string(),
    };
    let code = me.played.map(|f| format!("Feedback::{f:?}.play(round)"));
    let controls = col()
        .gap(12.0)
        .items_start()
        .grow(1.0)
        .min_w(320.0)
        .max_w(560.0)
        .child(
            Slider::new(format!("c{column}-effects-speed"), me.speed)
                .label("speed")
                .range(0.25, 4.0)
                .step(0.05)
                .format(|v| format!("{v:.2}"))
                .on_change(move |s: &mut Lab, v| s.effects[column].speed = v)
                .build(look)
                .w_full(),
        )
        .child(words(&strong, "Feedback, by what happened"))
        .child(row().flex_wrap().gap(12.0).children(buttons))
        .child(hint(look, state, &code.as_deref().into_iter().collect::<Vec<_>>()));

    col()
        .w_full()
        .child(
            hint(
                look,
                "use iro_ui::{Backdrop, Feedback}: the background behind a window's content, and feedback that plays \
                 on any element, both in the look's motion mode."
                    .to_string(),
                &["use iro_ui::{Backdrop, Feedback}"],
            )
            .my(space("--iro-text-2xs")),
        )
        .child(h3(look, "backdrop"))
        .child(backdrops(s, column, look))
        .child(h3(look, "tune a layer"))
        .child(
            hint(
                look,
                "Each layer takes settings, changed while it runs: Backdrop::new().layer(Layer::Dust, &[(\"count\", \
                 2.0)])."
                    .to_string(),
                &["Backdrop::new().layer(Layer::Dust, &[(\"count\", 2.0)])"],
            )
            .mb(space("--iro-space-3")),
        )
        .child(tuner(s, column, look, layer))
        .child(h3(look, "feedback"))
        .child(
            row()
                .flex_wrap()
                .items_start()
                .gap(space("--iro-space-5"))
                .child(shown)
                .child(controls),
        )
}
