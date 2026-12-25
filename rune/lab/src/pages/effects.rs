//! Effects page (`web/lab/pages/EffectsPage.tsx`, `effects.css`): a small app window and the feedback that plays on
//! it, at a speed the slider sets, with the call that played it.
//!
//! shortcut: the web's backdrop layers, their tuner and the window effects aren't here yet; they come with ADR-0024's
//! R4, as Rune shaders.

use iro_ui::paint::{self, Looks, decorate};
use std::time::Duration;

use iro_ui::rune::{El, Live, Span, Tx, col, row, text};
use iro_ui::style::Look;
use iro_ui::{Avatar, AvatarColor, Badge, BadgeTone, Button, Feedback, Node, ProgressBar, Size, Slider};

use super::display::{h3, words};
use crate::Lab;

/// The window's size: as wide as the web's beside its controls, and as tall as its content.
const WINDOW: (f32, f32) = (334.0, 220.0);

/// One column's window: what played on it last, how many times anything has, and how fast; and for the parts a
/// shader draws, when it started, how long it plays and how far it has come.
pub struct State {
    pub played: Option<Feedback>,
    pub round: u32,
    pub speed: f32,
    pub started: Option<(f64, f64)>,
    pub progress: Live<f32>,
}

impl Default for State {
    fn default() -> State {
        State {
            played: None,
            round: 0,
            speed: 1.0,
            started: None,
            progress: Live::new(0.0),
        }
    }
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

pub fn page(s: &Lab, column: usize, look: &Look) -> El {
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
    let fx = me
        .played
        .unwrap_or(Feedback::Shake)
        .play(if me.played.is_some() { me.round } else { 0 })
        .speed(me.speed)
        .size(WINDOW.0, WINDOW.1)
        .radius(radius)
        .progress(&me.progress);
    let shown = fx.build(look, frame, workspace(&window));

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
                "use iro_ui::Feedback: feedback that plays on any element, in the look's motion mode. Give it a new \
                 round to play it again."
                    .to_string(),
                &["use iro_ui::Feedback"],
            )
            .my(space("--iro-text-2xs")),
        )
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
