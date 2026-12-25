//! Slider: pick a number on a track, by dragging or with the arrow keys; a label and the value above it. Mirrors
//! `web/src/components/slider/Slider.tsx` (Base UI's slider).
//! shortcut: the value isn't typed into yet, there are no marks, and no NumberField beside it; they come with
//! NumberField.

use iro_style::{Node, Ps};
use rune::{El, col, el, row, text};
use rune_headless::Slider as Headless;

use super::Tone;
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum SliderSize {
    Sm,
    #[default]
    Md,
    Lg,
}

/// A slider over `min..=max`.
pub struct Slider {
    key: String,
    value: f32,
    min: f32,
    max: f32,
    step: f32,
    label: Option<String>,
    aria_label: Option<String>,
    unit: Option<String>,
    format: fn(f32) -> String,
    size: SliderSize,
    tone: Tone,
    disabled: bool,
    change: Option<Box<dyn FnOnce(Headless) -> Headless>>,
}

fn whole(v: f32) -> String {
    format!("{v}")
}

impl Slider {
    /// A slider keyed `key` at `value`, over 0 to 100 in steps of 1.
    pub fn new(key: impl Into<String>, value: f32) -> Slider {
        Slider {
            key: key.into(),
            value,
            min: 0.0,
            max: 100.0,
            step: 1.0,
            label: None,
            aria_label: None,
            unit: None,
            format: whole,
            size: SliderSize::Md,
            tone: Tone::Accent,
            disabled: false,
            change: None,
        }
    }

    pub fn range(mut self, min: f32, max: f32) -> Slider {
        (self.min, self.max) = (min, max);
        self
    }

    pub fn step(mut self, step: f32) -> Slider {
        self.step = step;
        self
    }

    /// A label above the track, with the value beside it.
    pub fn label(mut self, l: impl Into<String>) -> Slider {
        self.label = Some(l.into());
        self
    }

    /// The accessible name when there's no `label`.
    pub fn aria_label(mut self, l: impl Into<String>) -> Slider {
        self.aria_label = Some(l.into());
        self
    }

    /// After the value (`px`, `%`).
    pub fn unit(mut self, u: impl Into<String>) -> Slider {
        self.unit = Some(u.into());
        self
    }

    /// How the value reads (default: as written).
    pub fn format(mut self, f: fn(f32) -> String) -> Slider {
        self.format = f;
        self
    }

    pub fn size(mut self, s: SliderSize) -> Slider {
        self.size = s;
        self
    }

    /// `Action` fills it with the main action's color, for a setting of the main action.
    pub fn tone(mut self, t: Tone) -> Slider {
        self.tone = t;
        self
    }

    pub fn disabled(mut self, on: bool) -> Slider {
        self.disabled = on;
        self
    }

    pub fn on_change<S: 'static>(mut self, f: impl Fn(&mut S, f32) + 'static) -> Slider {
        self.change = Some(Box::new(move |h| h.on_change(move |s: &mut S, v: f32, _| f(s, v))));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let size = match self.size {
            SliderSize::Sm => "sm",
            SliderSize::Md => "md",
            SliderSize::Lg => "lg",
        };
        let root = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-slider"])
                .attr("data-size", Some(size))
                .attr("data-tone", (self.tone == Tone::Action).then_some("action"))
                .flag("data-disabled", self.disabled),
        );
        let control = root.part(Node::new(&["div", "iro-slider-control"]).flag("data-disabled", self.disabled));
        let track = control.part(Node::new(&["div", "iro-slider-track"]));
        let indicator = track.part(Node::new(&["div", "iro-slider-indicator"]));
        let thumb = Looks::of(
            &track.rest,
            Node::new(&["div", "iro-slider-thumb"]).state(Ps::Disabled, self.disabled),
        );
        let span = (self.max - self.min).max(f32::EPSILON);
        let frac = ((self.value - self.min) / span).clamp(0.0, 1.0);
        let knob = thumb.rest.length("width", 0.0).unwrap_or(14.0);
        // The fill runs to the value; the thumb sits centered on its end.
        let bar = decorate(row(), &track)
            .items_center()
            .child(decorate(el(), &indicator).w_frac(frac).h_frac(1.0))
            .child(decorate(el(), &thumb).ml(-knob / 2.0));
        let mut h = Headless::new(self.key, self.value)
            .range(self.min..=self.max)
            .step(self.step)
            .disabled(self.disabled)
            .content(decorate(row(), &control).w_full().child(bar));
        let name = self.label.clone().or(self.aria_label);
        if let Some(n) = &name {
            h = h.label(n.clone());
        }
        let shown = format!("{}{}", (self.format)(self.value), self.unit.clone().unwrap_or_default());
        h = h.value_text(shown.clone());
        if let Some(c) = self.change {
            h = c(h);
        }
        let mut out = decorate(col(), &root);
        if let Some(label) = self.label {
            let head = root.part(Node::new(&["div", "iro-slider-header"]));
            let lab = head.part(Node::new(&["label", "iro-slider-label"]));
            let val = head.part(Node::new(&["button", "iro-slider-value"]).state(Ps::Disabled, self.disabled));
            let mut v = decorate(row(), &val).child(
                text((self.format)(self.value))
                    .font(font(&val.rest))
                    .color(ink(&val.rest, "color")),
            );
            if let Some(u) = &self.unit {
                let unit = val.part(Node::new(&["span", "iro-slider-unit"]));
                v = v.child(text(u.clone()).font(font(&unit.rest)).color(ink(&unit.rest, "color")));
            }
            out = out.child(
                decorate(row(), &head)
                    .child(
                        decorate(row(), &lab).child(text(label).font(font(&lab.rest)).color(ink(&lab.rest, "color"))),
                    )
                    .child(v.a11y_hidden()),
            );
        }
        out.child(h.build())
    }
}
