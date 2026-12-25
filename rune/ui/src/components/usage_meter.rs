//! UsageMeter: how much of a limit is used (an assistant's context, a plan's quota), as a small ring and a percent
//! that opens the details: used of total, and what it's made of. Mirrors
//! `web/src/components/usage-meter/UsageMeter.tsx`.

use iro_style::Node;
use rune::{El, col, row, text};
use rune_headless::Placement;

use super::chart::{ChartPart, Format, compact};
use super::{Popover, ProgressBar, ProgressRing, ProgressTone, ShareBar};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless};

/// From this share up the meter reads as nearly full.
const HIGH: f64 = 0.9;

/// A usage ring that opens its breakdown: `UsageMeter::new("c0-context", 84_000.0, 200_000.0, open)`. The app keeps
/// whether its details are open.
pub struct UsageMeter {
    key: String,
    used: f64,
    total: f64,
    open: bool,
    label: String,
    unit: String,
    parts: Vec<ChartPart>,
    format: Format,
    toggle: Option<Box<dyn FnOnce(Popover<'static>) -> Popover<'static>>>,
}

impl UsageMeter {
    pub fn new(key: impl Into<String>, used: f64, total: f64, open: bool) -> UsageMeter {
        UsageMeter {
            key: key.into(),
            used,
            total,
            open,
            label: "Context".into(),
            unit: String::new(),
            parts: Vec::new(),
            format: compact,
            toggle: None,
        }
    }

    /// What's measured (default "Context"); the popup's title and the button's name.
    pub fn label(mut self, l: impl Into<String>) -> UsageMeter {
        self.label = l.into();
        self
    }

    /// After the numbers: "tokens".
    pub fn unit(mut self, u: impl Into<String>) -> UsageMeter {
        self.unit = u.into();
        self
    }

    /// What the used part is made of, drawn as a split bar.
    pub fn parts(mut self, p: Vec<ChartPart>) -> UsageMeter {
        self.parts = p;
        self
    }

    /// How numbers read (default compact: "84K").
    pub fn format(mut self, f: Format) -> UsageMeter {
        self.format = f;
        self
    }

    /// `toggle` opens and closes the details: the button's press, Esc, a press outside.
    pub fn on_toggle<S: 'static>(mut self, toggle: impl Fn(&mut S, bool) + Clone + 'static) -> UsageMeter {
        self.toggle = Some(Box::new(move |p| p.on_toggle(toggle)));
        self
    }

    // shortcut: clean's press scale and its color fades are left out; add them with the Button's press motion.
    /// The button in place, and its details in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let share = if self.total > 0.0 {
            (self.used / self.total).min(1.0)
        } else {
            0.0
        };
        let percent = format!("{}%", (share * 100.0).round());
        let high = share >= HIGH;
        let format = self.format;
        let amount = format!(
            "{} of {}{}",
            format(self.used),
            format(self.total),
            if self.unit.is_empty() {
                String::new()
            } else {
                format!(" {}", self.unit)
            }
        );
        let node = Node::new(&["button", "iro-usage-meter"])
            .attr("data-level", high.then_some("high"))
            .flag("data-popup-open", self.open);
        let l = Looks::of(within.computed(), node);
        let trigger = decorate(row(), &l)
            .items_center()
            .child(ProgressRing::new(share as f32).size(16.0).build(&l.rest))
            .child(
                text(percent.clone())
                    .font(font(&l.rest))
                    .color(ink(&l.rest, "color"))
                    .single_line(),
            );
        let trigger = headless::Button::new(trigger.key(self.key.clone()))
            .build()
            .label(format!("{}: {percent} used", self.label));
        let (label, parts) = (self.label.clone(), self.parts);
        let p = Popover::new(format!("{}-details", self.key), self.open, trigger)
            .title(self.label)
            .class("iro-usage-meter-popup")
            .placement(Placement::TopEnd);
        let p = match self.toggle {
            Some(t) => t(p),
            None => p,
        };
        p.content(move |c| {
            let details = Looks::of(c, Node::new(&["div", "iro-usage-meter-details"]));
            let words = details.part(Node::new(&["span", "iro-usage-meter-amount"]));
            let tone = if high {
                ProgressTone::Danger
            } else {
                ProgressTone::Accent
            };
            decorate(col(), &details)
                .items_stretch()
                .child(text(amount).font(font(&words.rest)).color(ink(&words.rest, "color")))
                .child(
                    ProgressBar::new(Some(share as f32))
                        .small(true)
                        .tone(tone)
                        .label(format!("{label} used"))
                        .build(&details.rest),
                )
                .children((!parts.is_empty()).then(|| {
                    ShareBar::new(format!("{label} by part"), parts)
                        .format(format)
                        .build(&details.rest)
                }))
        })
        .build(within, layer)
    }
}
