//! Banner: a full-width strip at the top of an app or page for news that concerns everything under it (a new version,
//! an outage, a trial ending), with an action and a close button. For a message about one part, use Notice. Mirrors
//! `web/src/components/banner/Banner.tsx`.

use iro_style::Node;
use rune::{El, Icon, IntoPressHandler, el, row, text};

use super::{Button, IconButton, IconSize, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// `Accent` (the default) for news, the status tones for the state of things.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum BannerTone {
    #[default]
    Accent,
    Info,
    Success,
    Warning,
    Danger,
}

impl BannerTone {
    fn name(self) -> &'static str {
        match self {
            BannerTone::Accent => "accent",
            BannerTone::Info => "info",
            BannerTone::Success => "success",
            BannerTone::Warning => "warning",
            BannerTone::Danger => "danger",
        }
    }

    fn icon(self) -> Option<&'static Icon> {
        match self {
            BannerTone::Accent => None,
            BannerTone::Info => Some(&icons::INFO),
            BannerTone::Success => Some(&icons::CHECK_CIRCLE),
            BannerTone::Warning => Some(&icons::ALERT_TRIANGLE),
            BannerTone::Danger => Some(&icons::ALERT_CIRCLE),
        }
    }
}

/// A full-width message: `Banner::new("Version 2.4 is out.").actions([…]).on_dismiss(…).build(look)`.
pub struct Banner {
    text: String,
    tone: BannerTone,
    icon: Option<&'static Icon>,
    actions: Vec<Button>,
    dismiss: Option<IconButton>,
}

impl Banner {
    pub fn new(text: impl Into<String>) -> Banner {
        Banner {
            text: text.into(),
            tone: BannerTone::default(),
            icon: None,
            actions: Vec::new(),
            dismiss: None,
        }
    }

    pub fn tone(mut self, t: BannerTone) -> Banner {
        self.tone = t;
        self
    }

    /// Replaces the tone's icon (the accent tone has none).
    pub fn icon(mut self, i: &'static Icon) -> Banner {
        self.icon = Some(i);
        self
    }

    /// After the text: small buttons.
    pub fn actions(mut self, buttons: impl IntoIterator<Item = Button>) -> Banner {
        self.actions.extend(buttons);
        self
    }

    /// Adds a × button, "Dismiss", that does this.
    pub fn on_dismiss<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> Banner {
        self.dismiss = Some(
            IconButton::new(&icons::CLOSE, "Dismiss")
                .size(IconSize::Sm)
                .tooltip(false)
                .on_press(f),
        );
        self
    }

    // shortcut: the strip doesn't fade in, nor (in clean) its message drop into focus; add it with the other
    // entrance keyframes.
    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-banner"]).attr("data-tone", Some(self.tone.name())),
        );
        let content = l.part(Node::new(&["div", "iro-banner-content"]));
        let mut inner = decorate(row(), &content).flex_wrap().grow(1.0).shrink();
        let icon = self.icon.or(self.tone.icon());
        let n = usize::from(icon.is_some()) + 1 + usize::from(!self.actions.is_empty());
        if let Some(i) = icon {
            let slot = content.part(Node::new(&["span", "iro-banner-icon"]).nth(0, n));
            inner = inner.child(
                decorate(row(), &slot)
                    .child(glyph(&slot, &["svg", "iro-icon", "iro-glyph"], i, 16.0))
                    .a11y_hidden(),
            );
        }
        // As wide as its words, down to the room there is: clean's `flex: 1 1 12rem; max-width: max-content` grows no
        // further than its words either, so it's a box that shrinks, not one that grows.
        let t = content.part(
            Node::new(&["span", "iro-banner-text"])
                .nth(usize::from(icon.is_some()), n)
                .style("flex-grow", "0"),
        );
        let mut words = decorate(row(), &t)
            .w_fit()
            .shrink()
            .child(text(self.text).font(font(&t.rest)).color(ink(&t.rest, "color")).wrap());
        // Clean's dot of what's new, half a line down, before plain news.
        let before = Looks::of(&t.rest, t.rest.node().pseudo("before"));
        if before.rest.get("content").is_some() {
            let f = font(&t.rest);
            let line = if f.line_height > 0.0 {
                f.line_height
            } else {
                f.size * 1.2
            };
            let dot = decorate(el(), &before).pin(Some(0.0), Some(line / 2.0 - 3.0), None, None);
            words = words.child(dot);
        }
        inner = inner.child(words);
        if !self.actions.is_empty() {
            let a = content.part(Node::new(&["span", "iro-banner-actions"]).nth(n - 1, n));
            let count = self.actions.len();
            inner = inner.child(
                decorate(row(), &a).children(
                    self.actions
                        .into_iter()
                        .enumerate()
                        .map(|(i, b)| b.nth(i, count).build(&a.rest)),
                ),
            );
        }
        let mut strip = decorate(row(), &l)
            .child(inner)
            .role(if self.tone == BannerTone::Danger {
                "alert"
            } else {
                "status"
            });
        if let Some(close) = self.dismiss {
            strip = strip.child(close.build(&l.rest));
        }
        strip
    }
}
