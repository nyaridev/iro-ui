//! The motion demos play on real content: a window for each open/close effect, and a control for each feedback.

use iro_ui::paint::{Looks, decorate, ink};
use iro_ui::rune::{El, Tx, col, row};
use iro_ui::{Button, Feedback, Look, Node, Slider, Variant, WindowEffect, icons};

use super::{lab_row, lake, landscape, px, snippet, words};
use crate::Lab;

use super::playback::{self, Shown};

/// The open/close pages share one window, so it stays closed across them and opens with the next page's effect.
const WINDOW: usize = 0;
const FEEDBACK: usize = 1;
const SAKURA: usize = 2;
const TRACE: usize = 3;

/// What each open/close page says it does.
fn hint(effect: WindowEffect) -> &'static str {
    match effect {
        WindowEffect::Reveal => "The window opens from its center like a drop of liquid glass spreading out.",
        WindowEffect::BlackHole => "The window falls into a hole at its center, winding into a spiral as it goes.",
        WindowEffect::Crt => "The window switches off like an old tube screen, collapsing into a line, then a dot.",
        WindowEffect::Genie => "The window pours down into a target below it, like a genie into its lamp.",
        WindowEffect::Burn => "The window catches fire at its bottom edge and burns away upward.",
        WindowEffect::Shatter => "The window breaks like a pane of glass struck at its center.",
        WindowEffect::Ripple => "A drop falls on the window and rings of water carry it away.",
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

fn speed(s: &Lab, id: usize, look: &Look, track: usize) -> El {
    let me = &s.shaders.playback[track][id];
    Slider::new(format!("c{id}-shader-speed"), me.speed)
        .disabled(me.started.is_some() || me.shown_started.is_some())
        .label("Speed")
        .range(0.25, 2.0)
        .step(0.05)
        .format(|v| format!("{v:.2}×"))
        .on_change(move |s: &mut Lab, v| s.shaders.playback[track][id].speed = v)
        .build(look)
        .w(208.0)
        .max_w_full()
}

/// The picture card the effects play on, as wide as `width` leaves room for, without its content; then the content,
/// for feedback to play under; its height and corner radius.
fn card(look: &Look, id: usize, width: f32, track: usize) -> (El, Vec<El>, f32, f32) {
    let c = look.root();
    let radius = px(c, "--iro-radius-lg");
    let window = Looks::of(c, Node::new(&["div", "lab-window"]));
    // The effect's holder measures the card before clipping. Give it the available width up front.
    let width = (width - 2.0 * px(c, "--iro-space-3")).min(484.0);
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
    let frame = decorate(col(), &window)
        .key(format!("c{id}-photo"))
        .w(width)
        .h(height)
        .fill(ink(c, "--iro-surface"))
        .gap(px(c, "--iro-space-3"))
        .clip_rounded(radius)
        .on_layout(move |s: &mut Lab, rect| s.shaders.playback[track][id].rect = rect);
    (frame, vec![landscape(look, lake()), caption], height, radius)
}

/// The tinted stage a card plays on.
fn stage(look: &Look, height: f32, shown: El) -> El {
    let c = look.root();
    col()
        .w_full()
        .h(height + 96.0)
        .items_center()
        .justify_center()
        .radius(px(c, "--iro-radius-lg"))
        .fill(ink(c, "--iro-field-hover"))
        .child(shown)
}

pub fn window(s: &Lab, id: usize, look: &Look, width: f32, effect: WindowEffect) -> El {
    let (track, key, hint) = (WINDOW, "play", hint(effect));
    let c = look.root();
    let me = &s.shaders.playback[track][id];
    let (frame, content, height, radius) = card(look, id, width, track);
    let mut card = frame.children(content);
    // Ripple and Shatter start where the card is clicked.
    if matches!(effect, WindowEffect::Ripple | WindowEffect::Shatter) {
        let (x, y) = me.at.clone();
        let seconds = effect.seconds(look, false, me.speed);
        card = card
            .on_pointer_move_any(move |p, tx| {
                x.set(p.x);
                y.set(p.y);
                tx.live_only();
            })
            .on_press({
                let (x, y) = me.at.clone();
                move |s: &mut Lab, tx: &mut Tx| {
                    let e = &mut s.shaders.playback[track][id];
                    if e.shown == Shown::Open {
                        playback::play_shown(e, effect, false, Some([x.get(), y.get()]), seconds, tx);
                    }
                }
            });
    }
    let opening = matches!(me.shown, Shown::Closed | Shown::Closing(..));
    let seconds = effect.seconds(look, opening, me.speed);
    let toggle = Button::new(if opening { "Open" } else { "Close" })
        .variant(Variant::Primary)
        .key(format!("c{id}-{key}"))
        .on_press(move |s: &mut Lab, tx: &mut Tx| {
            playback::play_shown(&mut s.shaders.playback[track][id], effect, opening, None, seconds, tx);
        })
        .build(look)
        .w(96.0);
    let mut stage = stage(look, height, playback::show(look, me, card, radius));
    if me.shown == Shown::Closed {
        stage = stage.child(
            row()
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                .items_center()
                .justify_center()
                .child(words(c, "Window closed", "var(--iro-text-sm)", "400", "--iro-fg-2")),
        );
    }
    let way = if opening { "open" } else { "close" };
    col()
        .w_full()
        .gap(px(c, "--iro-space-5"))
        .child(words(c, hint, "var(--iro-text-sm)", "400", "--iro-fg-2").wrap())
        .child(stage)
        .child(lab_row([toggle, speed(s, id, look, track)]).justify_between())
        .child(snippet(
            s,
            id,
            look,
            format!(
                "WindowEffect::{effect:?}.{way}(round).speed({:.2}).size(w, h).progress(&progress).build(look, window)",
                me.speed
            ),
        ))
}

/// What the button that plays each feedback says: what happened, as the web's Lab names it.
fn happened(f: Feedback) -> &'static str {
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
        Feedback::Sakura => "Save",
        Feedback::Trace => "Verify",
    }
}

/// What each feedback page says it does.
fn feedback_hint(f: Feedback) -> &'static str {
    match f {
        Feedback::Shake => "For an error: the card knocks side to side and flares red where it hits.",
        Feedback::Pulse => "For attention: two waves of light leave the card's edge.",
        Feedback::Flash => "For a change: a stroke of marker crosses the card, rests and dries.",
        Feedback::Success => "For a save: two lights run down the card's edge, meet at the bottom and close it.",
        Feedback::Bounce => "For something new: the card hops and lands with its weight, over its shadow.",
        Feedback::Wiggle => "For a hint: the card tilts like a sign on a spring, and a glint crosses it.",
        Feedback::Heartbeat => "For a like: the card beats twice, and hearts rise from it.",
        Feedback::Tap => "For a press: the card dips and a glassy ring runs out from its middle.",
        Feedback::Burst => "For a reward: the card lights up, and sparks and stars fly from its edge.",
        Feedback::Confetti => "For a celebration: two poppers throw confetti over the card.",
        Feedback::Sakura | Feedback::Trace => "",
    }
}

/// A feedback played on the picture card, by a button named for what happened.
pub fn feedback(s: &Lab, id: usize, look: &Look, width: f32, f: Feedback) -> El {
    match f {
        Feedback::Sakura => return sakura(s, id, look),
        Feedback::Trace => return trace(s, id, look),
        _ => {}
    }
    let track = FEEDBACK;
    let c = look.root();
    let me = &s.shaders.playback[track][id];
    let (frame, content, height, radius) = card(look, id, width, track);
    let round = if me.played == Some(f) { me.round } else { 0 };
    let [_, _, w, h] = me.rect;
    let shown = f
        .play(round)
        .speed(me.speed)
        .size(w, h)
        .radius(radius)
        .progress(&me.progress)
        .build(look, frame, content);
    let seconds = f.seconds(look, me.speed);
    let button = Button::new(happened(f))
        .variant(Variant::Primary)
        .key(format!("c{id}-play"))
        .on_press(move |s: &mut Lab, tx: &mut Tx| {
            playback::play_feedback(&mut s.shaders.playback[track][id], f, seconds, tx)
        })
        .build(look);
    col()
        .w_full()
        .gap(px(c, "--iro-space-5"))
        .child(words(c, feedback_hint(f), "var(--iro-text-sm)", "400", "--iro-fg-2").wrap())
        // Clipped, so confetti and sparks stay off the page's text. The window's stage stays open: Melt and Genie play
        // below it.
        .child(stage(look, height, shown).clip_rounded(px(c, "--iro-radius-lg")))
        .child(lab_row([button, speed(s, id, look, track)]).justify_between())
        .child(snippet(
            s,
            id,
            look,
            format!(
                "Feedback::{f:?}.play(round).speed({:.2}).size(w, h).progress(&progress).build(look, card, content)",
                me.speed
            ),
        ))
}

pub fn sakura(s: &Lab, id: usize, look: &Look) -> El {
    let track = SAKURA;
    let c = look.root();
    let me = &s.shaders.playback[track][id];
    let saved = s.shaders.saved[id];
    let seconds = Feedback::Sakura.seconds(look, me.speed);
    let button = Button::new(if saved { "Saved" } else { "Save" })
        .icon(if saved { &icons::CHECK_CIRCLE } else { &icons::HEART })
        .variant(Variant::Primary)
        .key(format!("c{id}-save"))
        .on_press(move |s: &mut Lab, tx: &mut Tx| {
            s.shaders.saved[id] = !saved;
            let me = &mut s.shaders.playback[track][id];
            if !saved {
                playback::play_feedback(me, Feedback::Sakura, seconds, tx);
            } else {
                me.played = None;
                me.started = None;
            }
        })
        .build(look)
        .w(112.0)
        .on_layout(move |s: &mut Lab, rect| s.shaders.playback[track][id].rect = rect);
    let [_, _, w, h] = me.rect;
    let round = if me.played.is_some() { me.round } else { 0 };
    let button = Feedback::Sakura
        .play(round)
        .speed(me.speed)
        .size(w, h)
        .radius(button_radius(look, h))
        .progress(&me.progress)
        .build(look, button, []);
    let picture = landscape(look, lake()).child(
        row()
            .pin(Some(0.0), None, Some(0.0), Some(0.0))
            .h_frac(0.50)
            .items_center()
            .justify_center()
            .child(button),
    );
    col()
        .w_full()
        .gap(px(c, "--iro-space-5"))
        .child(
            words(
                c,
                "Save the picture to send cherry petals into the air.",
                "var(--iro-text-sm)",
                "400",
                "--iro-fg-2",
            )
            .wrap(),
        )
        .child(picture)
        .child(lab_row([speed(s, id, look, track)]).justify_between())
        .child(snippet(
            s,
            id,
            look,
            format!(
                "Feedback::Sakura.play(round).speed({:.2}).size(w, h).progress(&progress).build(look, button, [])",
                me.speed
            ),
        ))
}

fn button_radius(look: &Look, h: f32) -> f32 {
    let button = look.root().child(
        Node::new(&["button", "iro-button"])
            .attr("data-variant", Some("primary"))
            .attr("data-size", Some("md")),
    );
    button
        .length("border-top-left-radius", h)
        .unwrap_or_default()
        .min(h * 0.5)
}

pub fn trace(s: &Lab, id: usize, look: &Look) -> El {
    let c = look.root();
    let me = &s.shaders.playback[TRACE][id];
    let seconds = Feedback::Trace.seconds(look, me.speed);
    let active = me.played.is_some();
    let button = Button::new(if active { "Verified" } else { "Verify" })
        .icon(if active { &icons::CHECK_CIRCLE } else { &icons::SPARKLES })
        .variant(Variant::Primary)
        .key(format!("c{id}-trace"))
        .on_press(move |s: &mut Lab, tx: &mut Tx| {
            playback::play_feedback(&mut s.shaders.playback[TRACE][id], Feedback::Trace, seconds, tx);
        })
        .build(look)
        .w(148.0)
        .on_layout(move |s: &mut Lab, rect| s.shaders.playback[TRACE][id].rect = rect);
    let [_, _, w, h] = me.rect;
    let radius = button_radius(look, h);
    let round = if active { me.round } else { 0 };
    let shown = Feedback::Trace
        .play(round)
        .speed(me.speed)
        .size(w, h)
        .radius(radius)
        .progress(&me.progress)
        .build(look, button, []);
    let stage = col()
        .w_full()
        .h(312.0)
        .items_center()
        .justify_center()
        .radius(px(c, "--iro-radius-lg"))
        .fill(ink(c, "--iro-field-hover"))
        .child(shown);
    col().w_full().gap(px(c,"--iro-space-5"))
        .child(words(c, "Press Verify to send a thread of light around the button.", "var(--iro-text-sm)", "400", "--iro-fg-2").wrap())
        .child(stage)
        .child(speed(s,id,look,TRACE))
        .child(snippet(s,id,look,format!("Feedback::Trace.play(round).speed({:.2}).size(w, h).radius({radius:.1}).progress(&progress).build(look, button, [])",me.speed)))
}
