//! The effects that play: a window for each open/close effect, and a card, a button or an icon for each feedback.

use iro_ui::paint::{Looks, decorate, ink};
use iro_ui::rune::{El, Icon, Tx, col, row};
use iro_ui::window_effect::{self, Played};
use iro_ui::{
    Button, Feedback, IconButton, IconVariant, Look, Node, Segmented, SegmentedOption, Slider, Switch, Variant,
    WindowEffect, icons,
};

use super::playback::{Playback, Shown};
use super::{Demo, Effect, Knob, colors, field, knob, lake, landscape, percent, points, px, times, words};
use crate::Lab;

const SPEED: Knob = knob("speed", "Speed", 1.0, (0.25, 4.0), 0.05, times);
const WIDTH: Knob = knob("width", "Width", 484.0, (120.0, 640.0), 1.0, points);
/// Where the blow lands or the drop falls, across the window and down it.
const ORIGIN: [Knob; 2] = [
    knob("across", "Starts from the left", 50.0, (0.0, 100.0), 1.0, percent),
    knob("down", "Starts from the top", 50.0, (0.0, 100.0), 1.0, percent),
];
/// Where the genie's lamp is: across the window, how far under it, and how wide it is.
const TARGET: [Knob; 3] = [
    knob("target", "Target from the left", 50.0, (0.0, 100.0), 1.0, percent),
    knob("distance", "Target below", 40.0, (10.0, 120.0), 1.0, points),
    knob("lamp", "Target width", 48.0, (12.0, 240.0), 1.0, points),
];

/// What feedback plays on.
const TARGETS: [&str; 3] = ["Card", "Button", "Icon"];
const CARD: usize = 0;
const BUTTON: usize = 1;

fn window_hint(effect: WindowEffect) -> &'static str {
    match effect {
        WindowEffect::Reveal => "The window opens from its center like a drop of liquid glass spreading out.",
        WindowEffect::BlackHole => "The window falls into a hole at its center, winding into a spiral as it goes.",
        WindowEffect::Crt => "The window switches off like an old tube screen, collapsing into a line, then a dot.",
        WindowEffect::Genie => "The window pours down into a target below it, like a genie into its lamp.",
        WindowEffect::Burn => "The window catches fire at its bottom edge and burns away upward.",
        WindowEffect::Shatter => "The window breaks like a pane of glass. Click it to choose where it's struck.",
        WindowEffect::Ripple => {
            "A drop falls on the window and rings of water carry it away. Click it to choose where."
        }
        WindowEffect::InkBleed => "Water lands on the window as on a print, and its colors run.",
        WindowEffect::Fold => "The window folds up like a letter, in an accordion.",
        WindowEffect::Disperse => "A gust takes the window apart into grains of its own colors.",
        WindowEffect::Peel => "The window comes off like a sticker, rolling up from its corner.",
        WindowEffect::Shoji => "Two paper screens slide apart. Switch direction at any point.",
        WindowEffect::Aperture => "Eight curved blades close like a camera iris. Switch direction at any point.",
        WindowEffect::Blinds => "The window turns shut in slats, like blinds. Switch direction at any point.",
        WindowEffect::Tiles => "A wall of tiles flips over in a wave. Switch direction at any point.",
        WindowEffect::Glitch => "Slices of the window jump and split, then cut out. Switch direction at any point.",
        WindowEffect::Melt => "The window softens and runs down in drips. Switch direction at any point.",
    }
}

/// The open/close effects that throw light or ink, which can take a color.
fn window_shines(effect: WindowEffect) -> bool {
    matches!(
        effect,
        WindowEffect::Reveal
            | WindowEffect::BlackHole
            | WindowEffect::Crt
            | WindowEffect::Ripple
            | WindowEffect::InkBleed
            | WindowEffect::Disperse
            | WindowEffect::Aperture
            | WindowEffect::Glitch
    )
}

pub fn name(f: Feedback) -> &'static str {
    match f {
        Feedback::Shake => "Shake",
        Feedback::Pulse => "Pulse",
        Feedback::Flash => "Flash",
        Feedback::Success => "Success",
        Feedback::Bounce => "Bounce",
        Feedback::Wiggle => "Wiggle",
        Feedback::Heartbeat => "Heartbeat",
        Feedback::Tap => "Tap",
        Feedback::Burst => "Burst",
        Feedback::Confetti => "Confetti",
        Feedback::Sakura => "Sakura",
        Feedback::Trace => "Trace",
        Feedback::Echo => "Echo",
        Feedback::Scan => "Scan",
        Feedback::Freeze => "Freeze",
        Feedback::Zap => "Zap",
        Feedback::Whoosh => "Whoosh",
        Feedback::Shred => "Shred",
        Feedback::Unlock => "Unlock",
        Feedback::LevelUp => "Level up",
    }
}

fn feedback_hint(f: Feedback) -> &'static str {
    match f {
        Feedback::Shake => "For an error: it knocks side to side and flares red where it hits.",
        Feedback::Pulse => "For attention: two waves of light leave the edge.",
        Feedback::Flash => "For a change: a stroke of marker crosses it, rests and dries.",
        Feedback::Success => "For a save: two lights run down the edge, meet at the bottom and close it.",
        Feedback::Bounce => "For something new: it hops and lands with its weight, over its shadow.",
        Feedback::Wiggle => "For a hint: it tilts like a sign on a spring, and a glint crosses it.",
        Feedback::Heartbeat => "For a like: it beats twice, and hearts rise from it.",
        Feedback::Tap => "For a press: it dips and a glassy ring runs out from its middle.",
        Feedback::Burst => "For a reward: it lights up, and sparks and stars fly from its edge.",
        Feedback::Confetti => "For a celebration: two poppers throw confetti over it.",
        Feedback::Sakura => "For a save: cherry petals drift off into the air.",
        Feedback::Trace => "For a confirmation: a comet of light runs around the edge.",
        Feedback::Echo => "For a copy: sheets fan out from behind it and slide home again.",
        Feedback::Scan => "For a check: a bar of light passes down it and picks out its outlines.",
        Feedback::Freeze => "For a lock: ice grows in from the edges, holds, and thaws.",
        Feedback::Zap => "For a boost: lightning jumps around the edge.",
        Feedback::Whoosh => "For something sent: it flicks off a paper plane.",
        Feedback::Shred => "For something deleted: a copy runs out of its bottom edge in strips.",
        Feedback::Unlock => "For something unlocked: it turns into a padlock and pops open.",
        Feedback::LevelUp => "For a new level: light climbs it, and chevrons pop out on top.",
    }
}

/// What a button that plays `f` says, and its icon: before, while it plays, and once it has.
fn says(f: Feedback, me: &Playback) -> (&'static str, &'static Icon) {
    let (before, after, icon) = match f {
        Feedback::Shake => ("Submit", "Try again", &icons::ALERT_CIRCLE),
        Feedback::Pulse => ("Remind me", "Remind me", &icons::BELL),
        Feedback::Flash => ("Update", "Updated", &icons::REFRESH),
        Feedback::Success => ("Save", "Saved", &icons::CHECK_CIRCLE),
        Feedback::Bounce => ("Add", "Added", &icons::PLUS),
        Feedback::Wiggle => ("Hint", "Hint", &icons::LIGHTBULB),
        Feedback::Heartbeat => ("Like", "Liked", &icons::HEART),
        Feedback::Tap => ("Press", "Press", &icons::TAP),
        Feedback::Burst => ("Claim", "Claimed", &icons::GIFT),
        Feedback::Confetti => ("Finish", "Finished", &icons::TROPHY),
        Feedback::Sakura => ("Save", "Saved", &icons::HEART),
        Feedback::Trace => ("Verify", "Verified", &icons::SPARKLES),
        Feedback::Echo => ("Copy", "Copied", &icons::COPY),
        Feedback::Scan => ("Check", "Checked", &icons::SCAN),
        Feedback::Freeze => ("Lock", "Locked", &icons::LOCK),
        Feedback::Zap => ("Boost", "Boosted", &icons::BOLT),
        Feedback::Whoosh => ("Send", "Sent", &icons::SEND),
        Feedback::Shred => ("Delete", "Deleted", &icons::TRASH),
        Feedback::Unlock => ("Unlock", "Unlocked", &icons::UNLOCK),
        Feedback::LevelUp => ("Level up", "Level up", &icons::STAR),
    };
    // A trace is the check itself, so it's done when the light is home.
    if f == Feedback::Trace && me.started.is_some() {
        return ("Verifying", icon);
    }
    (if me.done { after } else { before }, icon)
}

// ── Shared parts ──────────────────────────

/// The picture card the effects play on, without its content; then the content, for feedback to play under. `width` is
/// held to the room there is.
fn card(look: &Look, id: usize, width: f32, radius: f32, effect: Effect) -> (El, Vec<El>) {
    let c = look.root();
    let window = Looks::of(c, Node::new(&["div", "lab-window"]));
    let height = 320.0 - (484.0 - width) * (540.0 / 1200.0);
    let caption = col()
        .w_full()
        .gap(px(c, "--iro-space-1"))
        .child(words(c, "Mount Fuji", "var(--iro-text-lg)", "600", "--iro-fg"))
        .child(words(
            c,
            "Lake Kawaguchi, Japan",
            "var(--iro-text-sm)",
            "400",
            "--iro-fg-2",
        ));
    // The effect's holder measures the card before clipping, so it has its size up front.
    let frame = decorate(col(), &window)
        .key(effect.key(id, "photo"))
        .w(width)
        .h(height)
        .fill(ink(c, "--iro-surface"))
        .gap(px(c, "--iro-space-3"))
        .clip_rounded(radius)
        .on_layout(move |s: &mut Lab, rect| s.shaders.own_mut(effect, id).playback.rect = rect);
    (frame, vec![landscape(look, lake()), caption])
}

/// The tinted stage it all plays on, as high at any size. Scrolled to, it plays by itself for `turns` that take
/// `seconds`.
fn stage(look: &Look, id: usize, effect: Effect, turns: u8, seconds: [f64; 2], shown: El) -> El {
    let c = look.root();
    col()
        .w_full()
        .h(448.0)
        .items_center()
        .justify_center()
        .radius(px(c, "--iro-radius-lg"))
        .fill(ink(c, "--iro-field-hover"))
        // What plays past its edge goes over the buttons under it.
        .paint_order(1)
        .on_visible(move |s: &mut Lab, on, tx| {
            s.shaders.own_mut(effect, id).playback.see(on, turns, seconds, tx);
        })
        .child(shown)
}

/// The corners, which start at the look's own.
fn corners(look: &Look) -> Knob {
    let own = px(look.root(), "--iro-radius-lg");
    knob("corners", "Corners", own, (0.0, 64.0), 1.0, points)
}

/// Whether the look's motion leaves nothing to hold: reduced fades, and off has no time.
fn still(look: &Look) -> bool {
    let settings = look.settings();
    match settings.motion.as_deref() {
        Some(motion) => matches!(motion, "reduced" | "off"),
        None => settings.env.reduced_motion,
    }
}

/// The slider that holds an effect at any moment of it.
fn moment(id: usize, look: &Look, effect: Effect, held: f32, hold: fn(&mut Playback, f32)) -> El {
    Slider::new(effect.key(id, "moment"), held * 100.0)
        .label("Hold at a moment")
        .format(percent)
        .disabled(still(look))
        .on_change(move |s: &mut Lab, v| hold(&mut s.shaders.own_mut(effect, id).playback, v / 100.0))
        .build(look)
        .w_full()
}

/// The loop switch; turned on, it starts playing. A turn takes `seconds`.
fn repeat(s: &Lab, id: usize, look: &Look, effect: Effect, seconds: [f64; 2]) -> El {
    let on = s.shaders.value(effect, "loop", 0.0) == 1.0;
    Switch::new(on)
        .key(effect.key(id, "loop"))
        .label("Loop")
        .on_toggle(move |s: &mut Lab| {
            s.shaders.set(effect, "loop", if on { 0.0 } else { 1.0 });
            if !on {
                s.shaders.own_mut(effect, id).playback.next(seconds);
            }
        })
        .build(look)
}

// ── Open and close ────────────────────────

pub fn window(s: &Lab, id: usize, look: &Look, room: f32, effect: WindowEffect) -> Demo {
    let c = look.root();
    let own = Effect::Window(effect);
    let me = &s.shaders.own(own, id).playback;
    let corners = corners(look);
    let radius = corners.value(s, own);
    let speed = SPEED.value(s, own);
    let width = WIDTH.value(s, own).min(room - 2.0 * px(c, "--iro-space-3"));
    // At speed 1; the clock divides by the speed.
    let seconds = [false, true].map(|opening| effect.seconds(look, opening, 1.0));
    let (frame, content) = card(look, id, width, radius, own);
    let mut card = frame.children(content);
    let struck = matches!(effect, WindowEffect::Ripple | WindowEffect::Shatter);
    if struck {
        let (x, y) = me.at.clone();
        card = card
            .on_pointer_move_any(move |p, tx| {
                x.set(p.x);
                y.set(p.y);
                tx.live_only();
            })
            .on_press({
                let (x, y) = me.at.clone();
                move |s: &mut Lab, tx: &mut Tx| {
                    let e = &mut s.shaders.own_mut(own, id).playback;
                    if e.shown == Shown::Open {
                        e.play_window(effect, false, Some([x.get(), y.get()]), seconds, speed, tx);
                    }
                }
            });
    }
    let play = move |s: &mut Lab, tx: &mut Tx| {
        let e = &mut s.shaders.own_mut(own, id).playback;
        e.play_window(effect, e.opens(), None, seconds, speed, tx);
    };
    let toggle = Button::new(if me.opens() { "Open" } else { "Close" })
        .variant(Variant::Primary)
        .key(own.key(id, "play"))
        .on_press(play)
        .build(look)
        .w(96.0);

    let [_, _, w, h] = me.rect;
    let playing = |p: Played, from: Option<[f32; 2]>| {
        let [across, down] = ORIGIN.map(|k| k.value(s, own) / 100.0);
        let [x, y] = from.unwrap_or([w * across, h * down]);
        let [at, distance, wide] = TARGET.map(|k| k.value(s, own));
        let p = p
            .speed(speed)
            .size(w, h)
            .radius(radius)
            .progress(&me.progress)
            .from(x, y)
            .target(w * at / 100.0 - wide / 2.0, h + distance, wide, 8.0);
        match s.shaders.color(own, look) {
            Some(color) if window_shines(effect) => p.color(color),
            _ => p,
        }
    };
    let shown = match me.shown {
        Shown::Open => window_effect::shown(card),
        Shown::Closed => window_effect::hidden(card),
        Shown::Closing(from) => playing(effect.close(me.round), from).build(look, card),
        Shown::Opening => playing(effect.open(me.round), None).build(look, card),
    };
    // It closes, then opens again.
    let mut stage = stage(look, id, own, 2, seconds, shown);
    if me.shown == Shown::Closed {
        stage = stage.child(
            row()
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                .items_center()
                .justify_center()
                .child(words(c, "Window closed", "var(--iro-text-sm)", "400", "--iro-fg-2")),
        );
    }
    let mut knobs = vec![SPEED];
    if struck {
        knobs.extend(ORIGIN);
    }
    if effect == WindowEffect::Genie {
        knobs.extend(TARGET);
    }
    knobs.extend([WIDTH, corners]);
    let mut settings = vec![moment(id, look, own, me.held, Playback::hold_window)];
    settings.extend(knobs.iter().map(|k| k.slider(s, id, look, own)));
    if window_shines(effect) {
        settings.push(colors(s, id, look, own));
    }
    Demo {
        hint: window_hint(effect),
        stage,
        actions: vec![toggle, repeat(s, id, look, own, seconds)],
        settings,
    }
}

// ── Feedback ──────────────────────────────

/// The corner radius of a control drawn with these classes, `h` high.
fn control_radius(look: &Look, class: &'static str, h: f32) -> f32 {
    let control = look.root().child(
        Node::new(&["button", class])
            .attr("data-variant", Some("primary"))
            .attr("data-size", Some("md")),
    );
    control
        .length("border-top-left-radius", h)
        .unwrap_or_default()
        .min(h * 0.5)
}

pub fn feedback(s: &Lab, id: usize, look: &Look, room: f32, f: Feedback) -> Demo {
    let c = look.root();
    let own = Effect::Feedback(f);
    let me = &s.shaders.own(own, id).playback;
    let speed = SPEED.value(s, own);
    let seconds = f.seconds(look, 1.0);
    let play = move |s: &mut Lab, tx: &mut Tx| s.shaders.own_mut(own, id).playback.play(seconds, speed, tx);
    // Petals and the comet were drawn for a button; the rest start on the card.
    let usual = if matches!(f, Feedback::Sakura | Feedback::Trace) {
        BUTTON
    } else {
        CARD
    };
    let on = s.shaders.value(own, "on", usual as f32) as usize;
    let corners = corners(look);
    let [_, _, w, h] = me.rect;
    let (word, icon) = says(f, me);
    let measured = move |e: El| e.on_layout(move |s: &mut Lab, rect| s.shaders.own_mut(own, id).playback.rect = rect);
    let (frame, content, radius) = match on {
        CARD => {
            let radius = corners.value(s, own);
            let width = WIDTH.value(s, own).min(room - 2.0 * px(c, "--iro-space-3"));
            let (frame, content) = card(look, id, width, radius, own);
            (frame, content, radius)
        }
        BUTTON => {
            let button = Button::new(word)
                .icon(icon)
                .variant(Variant::Primary)
                .key(own.key(id, "target"))
                .on_press(play)
                .build(look)
                .min_w(148.0);
            (measured(button), Vec::new(), control_radius(look, "iro-button", h))
        }
        _ => {
            let button = IconButton::new(icon, word)
                .variant(IconVariant::Primary)
                .key(own.key(id, "target"))
                .on_press(play)
                .build(look);
            (measured(button), Vec::new(), control_radius(look, "iro-icon-button", h))
        }
    };
    let mut played = f
        .play(if me.playing { me.round } else { 0 })
        .speed(speed)
        .size(w, h)
        .radius(radius)
        .progress(&me.progress);
    if let Some(color) = s.shaders.color(own, look) {
        played = played.color(color);
    }
    // Clipped, so confetti and sparks stay off the page's text. The window's stage stays open: Melt and Genie play
    // below it.
    let stage = stage(look, id, own, 1, [seconds; 2], played.build(look, frame, content))
        .clip_rounded(px(c, "--iro-radius-lg"));
    let button = Button::new("Play")
        .variant(Variant::Primary)
        .key(own.key(id, "play"))
        .on_press(play)
        .build(look)
        .w(96.0);

    let options = TARGETS.map(|name| SegmentedOption::new(name, name));
    let targets = Segmented::new(own.key(id, "on"), &options, TARGETS[on])
        .label("What it plays on")
        .full(true)
        .on_pick(move |s: &mut Lab, v| {
            let i = TARGETS.iter().position(|name| *name == v).unwrap_or(CARD);
            s.shaders.set(own, "on", i as f32);
            s.shaders.own_mut(own, id).playback.rest();
        })
        .build(look);
    let mut settings = vec![
        field(look, "Plays on", targets),
        moment(id, look, own, me.held, Playback::hold),
        SPEED.slider(s, id, look, own),
    ];
    if on == CARD {
        settings.extend([WIDTH, corners].map(|k| k.slider(s, id, look, own)));
    }
    if !matches!(f, Feedback::Bounce | Feedback::Tap) {
        settings.push(colors(s, id, look, own));
    }
    Demo {
        hint: feedback_hint(f),
        stage,
        actions: vec![button, repeat(s, id, look, own, [seconds; 2])],
        settings,
    }
}
