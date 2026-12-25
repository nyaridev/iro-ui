//! Switch: an on/off toggle for settings that apply at once. With `label`, the text is part of the click target.
//! Mirrors `web/src/components/switch/Switch.tsx` (Base UI's switch: `data-checked` on the track and the thumb).

use iro_style::value::{call, split};
use iro_style::{Computed, Node, Ps};
use rune::{El, el, row, text};

use super::Tone;
use crate::Within;
use crate::headless;
use crate::paint::{Looks, anim, decorate, font, ink, transition};

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum SwitchSize {
    Sm,
    #[default]
    Md,
}

/// An on/off switch, optionally with a label.
pub struct Switch {
    checked: bool,
    key: Option<String>,
    label: Option<String>,
    aria_label: Option<String>,
    size: SwitchSize,
    tone: Tone,
    disabled: bool,
    toggle: Option<Box<dyn FnOnce(headless::Switch) -> headless::Switch>>,
}

/// How far a `translateX()` moves the thumb.
fn shift(c: &Computed) -> f32 {
    let Some(t) = c.get("transform") else { return 0.0 };
    split(&t, None)
        .iter()
        .find_map(|f| match call(f)? {
            ("translateX", a) | ("translate", a) => {
                iro_style::value::length(split(a, Some(',')).first()?, c.font_size(), 0.0)
            }
            _ => None,
        })
        .unwrap_or(0.0)
}

impl Switch {
    pub fn new(checked: bool) -> Switch {
        Switch {
            checked,
            key: None,
            label: None,
            aria_label: None,
            size: SwitchSize::Md,
            tone: Tone::Accent,
            disabled: false,
            toggle: None,
        }
    }

    pub fn key(mut self, key: impl Into<String>) -> Switch {
        self.key = Some(key.into());
        self
    }

    /// Text beside the switch; clicking it toggles too.
    pub fn label(mut self, label: impl Into<String>) -> Switch {
        self.label = Some(label.into());
        self
    }

    /// The accessible name when there's no `label`.
    pub fn aria_label(mut self, label: impl Into<String>) -> Switch {
        self.aria_label = Some(label.into());
        self
    }

    pub fn size(mut self, s: SwitchSize) -> Switch {
        self.size = s;
        self
    }

    /// `Action` fills it with the main-action color when on, for a switch that starts something.
    pub fn tone(mut self, t: Tone) -> Switch {
        self.tone = t;
        self
    }

    pub fn disabled(mut self, on: bool) -> Switch {
        self.disabled = on;
        self
    }

    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> Switch {
        self.toggle = Some(Box::new(move |s| s.on_toggle(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let flags = |n: Node| {
            n.flag("data-checked", self.checked)
                .flag("data-unchecked", !self.checked)
                .flag("data-disabled", self.disabled)
        };
        let track = flags(Node::new(&["iro-switch"]))
            .attr("data-size", Some(if self.size == SwitchSize::Sm { "sm" } else { "md" }))
            .attr(
                "data-tone",
                Some(if self.tone == Tone::Action { "action" } else { "accent" }),
            )
            .state(Ps::Disabled, self.disabled);
        let l = Looks::of(within.computed(), track);
        let thumb = l.part(flags(Node::new(&["iro-switch-thumb"])));
        let knob = decorate(el(), &thumb)
            .key("thumb")
            .offset(shift(&thumb.rest), 0.0)
            .offset_motion(anim(transition(&thumb.rest, "transform")));
        let control = decorate(row(), &l).child(knob);
        let root = match &self.label {
            None => control,
            Some(text_) => {
                let wrap = Looks::of(
                    within.computed(),
                    Node::new(&["label", "iro-switch-label"]).flag("data-disabled", self.disabled),
                );
                let words = text(text_.clone())
                    .font(font(&wrap.rest))
                    .color(ink(&wrap.rest, "color"));
                decorate(row(), &wrap).child(control).child(words)
            }
        };
        let root = match self.key {
            Some(k) => root.key(k),
            None => root,
        };
        let mut s = headless::Switch::new(self.checked, root).disabled(self.disabled);
        if let Some(name) = self.label.or(self.aria_label) {
            s = s.label(name);
        }
        if let Some(t) = self.toggle {
            s = t(s);
        }
        s.build()
    }
}
