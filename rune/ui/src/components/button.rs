//! Button: the one text button, in six variants or a color of its own, and three sizes. `pressed` makes it a
//! toggle. Mirrors `web/src/components/button/Button.tsx`.

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, Icon, IntoPressHandler, row, text};

use super::glyph;
use super::spinner::spinner;
use crate::Within;
use crate::headless;
use crate::paint::{Looks, decorate, font, ink};

// ── Types ─────────────────────────────────

/// `Primary` for the main action, `Secondary` (default) for the rest, `Danger` for destructive ones; `Action` for
/// the one button that starts a screen's job, in the style's action color.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Variant {
    Primary,
    #[default]
    Secondary,
    Outline,
    Ghost,
    Danger,
    Action,
}

impl Variant {
    fn name(self) -> &'static str {
        match self {
            Variant::Primary => "primary",
            Variant::Secondary => "secondary",
            Variant::Outline => "outline",
            Variant::Ghost => "ghost",
            Variant::Danger => "danger",
            Variant::Action => "action",
        }
    }
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Sm,
    #[default]
    Md,
    Lg,
}

impl Size {
    pub(crate) fn name(self) -> &'static str {
        match self {
            Size::Sm => "sm",
            Size::Md => "md",
            Size::Lg => "lg",
        }
    }
}

/// The pressed tint: the accent, or the action color for toggles that belong to the main action.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    #[default]
    Accent,
    Action,
}

/// A button with text, and optionally icons.
pub struct Button {
    label: String,
    key: Option<String>,
    variant: Variant,
    size: Size,
    icon: Option<&'static Icon>,
    icon_end: Option<&'static Icon>,
    pressed: Option<bool>,
    tone: Tone,
    invalid: bool,
    disabled: bool,
    loading: bool,
    fill: Option<(String, String)>,
    style: Vec<(&'static str, String)>,
    nth: Option<(usize, usize)>,
    press: Option<Box<dyn FnOnce(headless::Button) -> headless::Button>>,
}

// ── Public API ────────────────────────────

impl Button {
    pub fn new(label: impl Into<String>) -> Button {
        Button {
            label: label.into(),
            key: None,
            variant: Variant::default(),
            size: Size::default(),
            icon: None,
            icon_end: None,
            pressed: None,
            tone: Tone::default(),
            invalid: false,
            disabled: false,
            loading: false,
            fill: None,
            style: Vec::new(),
            nth: None,
            press: None,
        }
    }

    /// Fills it with a color of its own (a CSS color, `var(--iro-warning)` too) in place of the variant's; `ink` is
    /// the text on it, which must read on it (4.5:1).
    pub fn fill(mut self, fill: impl Into<String>, ink: impl Into<String>) -> Button {
        self.fill = Some((fill.into(), ink.into()));
        self
    }

    /// An inline style property, as the web's `style` prop sets one (`width`, `height`, `font-size`).
    pub fn css(mut self, prop: &'static str, value: impl Into<String>) -> Button {
        self.style.push((prop, value.into()));
        self
    }

    /// Its place among its siblings, `i` of `n`, for a container's `:first-child` and `:last-child` rules (a ghost
    /// button lining its words up with the text beside it).
    pub fn nth(mut self, i: usize, n: usize) -> Button {
        self.nth = Some((i, n));
        self
    }

    pub fn key(mut self, key: impl Into<String>) -> Button {
        self.key = Some(key.into());
        self
    }

    pub fn variant(mut self, v: Variant) -> Button {
        self.variant = v;
        self
    }

    pub fn size(mut self, s: Size) -> Button {
        self.size = s;
        self
    }

    /// An icon before the text.
    pub fn icon(mut self, i: &'static Icon) -> Button {
        self.icon = Some(i);
        self
    }

    /// An icon after the text (a chevron, an external-link mark).
    pub fn icon_end(mut self, i: &'static Icon) -> Button {
        self.icon_end = Some(i);
        self
    }

    /// Makes it a toggle (`aria-pressed`): a tinted fill while on.
    pub fn pressed(mut self, on: bool) -> Button {
        self.pressed = Some(on);
        self
    }

    pub fn tone(mut self, t: Tone) -> Button {
        self.tone = t;
        self
    }

    /// What it shows is wrong (a picked file that's gone): a red outline on a red tint, kept while disabled.
    pub fn invalid(mut self, on: bool) -> Button {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> Button {
        self.disabled = on;
        self
    }

    /// Working: a spinner in place of the icon, and no clicks until it's done.
    pub fn loading(mut self, on: bool) -> Button {
        self.loading = on;
        self
    }

    pub fn on_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> Button {
        self.press = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let mut node = Node::new(&["button", "iro-button"])
            .attr(
                "data-variant",
                Some(if self.fill.is_some() {
                    "fill"
                } else {
                    self.variant.name()
                }),
            )
            .attr("data-size", Some(self.size.name()))
            .attr("data-tone", (self.tone == Tone::Action).then_some("action"))
            .attr("aria-pressed", self.pressed.map(|p| p.to_string()))
            .attr("aria-invalid", self.invalid.then_some("true"))
            .attr("aria-busy", self.loading.then_some("true"))
            .state(Ps::Disabled, self.disabled || self.loading);
        if let Some((fill, ink)) = &self.fill {
            node = node
                .style("--button-fill", fill.clone())
                .style("--button-ink", ink.clone());
        }
        if let Some((i, n)) = self.nth {
            node = node.nth(i, n);
        }
        for (prop, value) in &self.style {
            node = node.style(prop, value.clone());
        }
        let l = Looks::of(within.computed(), node);
        let mut content = decorate(row(), &l).hover_group();
        if self.loading {
            content = content.child(spinner(&l.rest, None));
        } else if let Some(i) = self.icon {
            content = content.child(glyph(&l, &["svg", "iro-icon"], i, 15.0));
        }
        content = content.child(label(&l.rest, &l, &self.label));
        if let Some(i) = self.icon_end {
            let end = l.part(Node::new(&["iro-button-end"]));
            let mut e = glyph(&end, &["svg", "iro-icon"], i, 15.0);
            if let Some(o) = end.rest.number("opacity").filter(|o| *o < 1.0) {
                e = e.opacity(o);
            }
            content = content.child(e);
        }
        if let Some(key) = self.key {
            content = content.key(key);
        }
        let mut b = headless::Button::new(content).disabled(self.disabled || self.loading);
        if let Some(p) = self.pressed {
            b = b.pressed(p);
        }
        if let Some(press) = self.press {
            b = press(b);
        }
        b.build()
    }
}

/// The button's text, in its own font and color, following the button's hover and press.
fn label(c: &Rc<iro_style::Computed>, l: &Looks, s: &str) -> El {
    let rest = ink(c, "color");
    let mut t = text(s.to_string()).font(font(c)).color(rest);
    let (hover, press) = (ink(&l.hover, "color"), ink(&l.active, "color"));
    if hover != rest {
        t = t.group_color(hover);
    }
    if press != hover {
        t = t.press_color(press);
    }
    t
}
