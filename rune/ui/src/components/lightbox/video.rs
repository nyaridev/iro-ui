//! Lightbox's video: the picture the app draws for each moment, with controls in the style's look (play, the time, a
//! seek bar, mute) on a bar over its foot. Mirrors `web/src/components/lightbox/LightboxVideo.tsx`. The bar goes
//! away while it plays and the pointer rests, and a press on the picture plays and pauses.
//! shortcut: no full screen button, and the bar goes away even with the keyboard on it (no `:has(:focus-visible)`);
//! add them when Rune's windows go full screen from a view and its focus can be read in a build.

use iro_style::Node;
use rune::{El, col, row};

use super::super::audio_player::{ch, clock};
use super::super::{IconButton, IconSize, Slider, SliderSize};
use super::{Lift, LightboxState, words};
use crate::icons;
use crate::paint::{Looks, decorate};

/// The video in its box of `size` points, `picture` filling it.
pub(super) fn video(
    frame: &Looks,
    st: &LightboxState,
    key: &str,
    picture: El,
    size: [f32; 2],
    lift: Option<&dyn Lift>,
) -> El {
    let a = &st.video;
    let hidden = a.playing() && st.resting;
    let box_ = frame.part(Node::new(&["div", "iro-lightbox-video"]).flag("data-resting", hidden));
    let controls = box_.part(Node::new(&["div", "iro-lightbox-controls"]).nth(1, 2));
    let bar = controls.part(Node::new(&["div", "iro-lightbox-controls-bar"]));
    let glyph = &["svg", "iro-icon", "iro-glyph"];
    let (icon, label) = if a.playing() {
        (&icons::PAUSE, "Pause")
    } else {
        (&icons::PLAY, "Play")
    };
    let mut play = IconButton::new(icon, label)
        .key(format!("{key}-play"))
        .size(IconSize::Sm)
        .tooltip(false)
        .markup("", Vec::new(), glyph);
    let duration = a.duration();
    let mut seek = Slider::new(format!("{key}-seek"), a.time().min(duration))
        .aria_label("Seek")
        .size(SliderSize::Sm)
        .range(0.0, if duration > 0.0 { duration } else { 1.0 })
        .step(0.1)
        .format(clock)
        .disabled(duration <= 0.0);
    let (mute_icon, mute_label) = if a.muted() {
        (&icons::VOLUME_OFF, "Unmute")
    } else {
        (&icons::VOLUME, "Mute")
    };
    let mut mute = IconButton::new(mute_icon, mute_label)
        .key(format!("{key}-mute"))
        .size(IconSize::Sm)
        .tooltip(false)
        .markup("", Vec::new(), glyph);
    if let Some(lift) = lift {
        (play, seek, mute) = lift.controls()((play, seek, mute));
    }
    let time = |at: usize, seconds: f32| {
        let t = bar.part(
            Node::new(&["span", "iro-lightbox-time"])
                .flag("data-end", at > 1)
                .nth(at, 5),
        );
        let mut b = decorate(row(), &t).child(words(&t, clock(seconds)));
        if let Some(w) = ch(&t.rest, "min-width") {
            b = b.min_w(w);
        }
        if t.rest.is("text-align", "right") {
            b = b.justify_end();
        }
        b
    };
    let mut strip = decorate(row(), &bar)
        .w_full()
        .child(play.build(&bar.rest))
        .child(time(1, a.time()))
        .child(seek.build(&bar.rest).grow(1.0).min_w(0.0))
        .child(time(3, duration))
        .child(mute.build(&bar.rest));
    if hidden {
        strip = strip.opacity(0.0);
    }
    if let Some(lift) = lift {
        // A press on the bar between its controls isn't one on the picture.
        strip = strip.on_background_press(lift.press(Box::new(|_| {})));
    }
    // The bar's inset: `auto space-3 space-3`, centered under `max-width`.
    let inset = |side: &str| controls.rest.length(side, 0.0).unwrap_or(0.0);
    let holder = row()
        .pin(Some(inset("left")), None, Some(inset("right")), Some(inset("bottom")))
        .justify_center()
        .child(strip);
    let mut b = decorate(col(), &box_)
        .size(size[0], size[1])
        .child(picture.w_full().h_full())
        .child(holder);
    if let Some(lift) = lift {
        b = b
            .on_background_press(lift.press(Box::new(|lb| {
                lb.wake();
                lb.video.toggle();
            })))
            .on_pointer_move_local_handler(lift.pointer(Box::new(LightboxState::wake)));
    }
    b
}
