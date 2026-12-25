//! IconButton: a square button with only an icon, named by `label`. Mirrors
//! `web/src/components/icon-button/IconButton.tsx`.
//! shortcut: its tooltip is Rune's own (`help`) until Tooltip comes over; then it takes the style's.

use iro_style::{Node, Ps};
use rune::{El, Icon, IntoPressHandler, row};

use super::glyph;
use super::spinner::spinner;
use crate::paint::{Looks, decorate};
use crate::{Within, headless};

/// `Ghost` (default) for toolbars, `Secondary` on a fill, `Primary` for the main action, `Overlay` and `Scrim`
/// over pictures.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum IconVariant {
    #[default]
    Ghost,
    Secondary,
    Primary,
    Danger,
    Overlay,
    Scrim,
}

impl IconVariant {
    fn name(self) -> &'static str {
        match self {
            IconVariant::Ghost => "ghost",
            IconVariant::Secondary => "secondary",
            IconVariant::Primary => "primary",
            IconVariant::Danger => "danger",
            IconVariant::Overlay => "overlay",
            IconVariant::Scrim => "scrim",
        }
    }
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum IconSize {
    Xs,
    Sm,
    #[default]
    Md,
    Lg,
    Tall,
}

impl IconSize {
    fn name(self) -> &'static str {
        match self {
            IconSize::Xs => "xs",
            IconSize::Sm => "sm",
            IconSize::Md => "md",
            IconSize::Lg => "lg",
            IconSize::Tall => "tall",
        }
    }
}

/// A class, attributes and icon classes a component built on an IconButton adds.
type Markup = (&'static str, Vec<(&'static str, String)>, &'static [&'static str]);

/// A button with an icon and no text.
pub struct IconButton {
    icon: &'static Icon,
    label: String,
    key: Option<String>,
    variant: IconVariant,
    size: IconSize,
    active: Option<bool>,
    loading: bool,
    disabled: bool,
    tooltip: bool,
    class: Option<&'static str>,
    press: Option<Box<dyn FnOnce(headless::Button) -> headless::Button>>,
    /// A class and attributes a component built on it adds (`iro-copy-button`, `data-copied`), and its icon's classes.
    markup: Option<Markup>,
}

impl IconButton {
    /// `label` is its accessible name and its tooltip.
    pub fn new(icon: &'static Icon, label: impl Into<String>) -> IconButton {
        IconButton {
            icon,
            label: label.into(),
            key: None,
            variant: IconVariant::Ghost,
            size: IconSize::Md,
            active: None,
            loading: false,
            disabled: false,
            tooltip: true,
            class: None,
            press: None,
            markup: None,
        }
    }

    /// What a component built on it adds to its markup: a class, attributes, and its icon's classes.
    pub(crate) fn markup(
        mut self,
        class: &'static str,
        attrs: Vec<(&'static str, String)>,
        icon: &'static [&'static str],
    ) -> IconButton {
        self.markup = Some((class, attrs, icon));
        self
    }

    pub fn key(mut self, key: impl Into<String>) -> IconButton {
        self.key = Some(key.into());
        self
    }

    pub fn variant(mut self, v: IconVariant) -> IconButton {
        self.variant = v;
        self
    }

    pub fn size(mut self, s: IconSize) -> IconButton {
        self.size = s;
        self
    }

    /// Makes it a toggle (`aria-pressed`).
    pub fn active(mut self, on: bool) -> IconButton {
        self.active = Some(on);
        self
    }

    /// Working: a spinner in place of the icon, and no clicks until it's done.
    pub fn loading(mut self, on: bool) -> IconButton {
        self.loading = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> IconButton {
        self.disabled = on;
        self
    }

    /// Leaves the tooltip off (a clear button inside a field).
    pub fn tooltip(mut self, on: bool) -> IconButton {
        self.tooltip = on;
        self
    }

    /// A class of the component it's part of, for that component's rules about it (`iro-app-sidebar-fold`, a
    /// property row's copy button).
    pub(crate) fn class(mut self, c: &'static str) -> IconButton {
        self.class = Some(c);
        self
    }

    pub fn on_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> IconButton {
        self.press = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let off = self.disabled || self.loading;
        let (class, attrs, icon_names) = self.markup.unwrap_or(("", Vec::new(), &["svg", "iro-icon"]));
        let names: Vec<&'static str> = ["button", "iro-icon-button"]
            .into_iter()
            .chain((!class.is_empty()).then_some(class))
            .chain(self.class)
            .collect();
        let mut node = Node::new(&names)
            .attr("data-variant", Some(self.variant.name()))
            .attr("data-size", Some(self.size.name()))
            .attr("aria-pressed", self.active.map(|a| a.to_string()))
            .attr("aria-busy", self.loading.then_some("true"))
            .state(Ps::Disabled, off);
        for (name, value) in attrs {
            node = node.attr(name, Some(value));
        }
        let l = Looks::of(within.computed(), node);
        let inner = if self.loading {
            spinner(&l.rest, None)
        } else {
            glyph(&l, icon_names, self.icon, 16.0)
        };
        let mut content = decorate(row(), &l).child(inner).label(self.label.clone());
        if self.tooltip {
            content = content.help(self.label.clone());
        }
        if let Some(key) = self.key {
            content = content.key(key);
        }
        let mut b = headless::Button::new(content).disabled(off);
        if let Some(a) = self.active {
            b = b.pressed(a);
        }
        if let Some(press) = self.press {
            b = press(b);
        }
        b.build()
    }
}
