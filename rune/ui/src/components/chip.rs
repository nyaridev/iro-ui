//! Chip: a small tag. With `on_press` it toggles (filters); with `on_remove` it gets a × (picked tags). Mirrors
//! `web/src/components/chip/Chip.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, IntoPressHandler, row, text};

use super::glyph;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

type Press = Box<dyn FnOnce(headless::Button) -> headless::Button>;

/// The chip's height: `Sm` under the small controls, `Lg` beside fields.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ChipSize {
    Sm,
    #[default]
    Md,
    Lg,
}

impl ChipSize {
    fn name(self) -> &'static str {
        match self {
            ChipSize::Sm => "sm",
            ChipSize::Md => "md",
            ChipSize::Lg => "lg",
        }
    }
}

/// A tag, optionally pressable and removable.
pub struct Chip {
    label: String,
    key: Option<String>,
    icon: Option<&'static Icon>,
    count: Option<String>,
    selected: bool,
    size: ChipSize,
    remove_label: String,
    press: Option<Press>,
    remove: Option<Press>,
}

impl Chip {
    pub fn new(label: impl Into<String>) -> Chip {
        Chip {
            label: label.into(),
            key: None,
            icon: None,
            count: None,
            selected: false,
            size: ChipSize::default(),
            remove_label: "Remove".into(),
            press: None,
            remove: None,
        }
    }

    /// The key of its pressable part; the × is `<key>-remove`.
    pub fn key(mut self, key: impl Into<String>) -> Chip {
        self.key = Some(key.into());
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> Chip {
        self.icon = Some(i);
        self
    }

    /// A small number after the text: how many items match.
    pub fn count(mut self, n: impl ToString) -> Chip {
        self.count = Some(n.to_string());
        self
    }

    /// On, for filter chips (`aria-pressed`).
    pub fn selected(mut self, on: bool) -> Chip {
        self.selected = on;
        self
    }

    pub fn size(mut self, s: ChipSize) -> Chip {
        self.size = s;
        self
    }

    /// Makes the chip a toggle button.
    pub fn on_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> Chip {
        self.press = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    /// Adds a × button that calls this, named `label` for screen readers.
    pub fn on_remove<M: 'static>(mut self, label: impl Into<String>, f: impl IntoPressHandler<M> + 'static) -> Chip {
        self.remove_label = label.into();
        self.remove = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let pressable = self.press.is_some();
        let tag = if pressable { "button" } else { "span" };
        let main = |hover: bool, active: bool| {
            Node::new(&[tag, "iro-chip-main"])
                .state(Ps::Hover, hover)
                .state(Ps::Active, active)
        };
        let chip = |hover: bool, active: bool| {
            Node::new(&["span", "iro-chip"])
                .attr("data-size", Some(self.size.name()))
                .flag("data-selected", self.selected)
                .has(main(hover && pressable, active && pressable))
                .state(Ps::Hover, hover)
                .state(Ps::Active, active)
        };
        let parent = within.computed();
        // The chip answers its main part's hover and press (`:has(> button.iro-chip-main:hover)`).
        let l = Looks {
            rest: parent.child(chip(false, false)),
            hover: parent.child(chip(true, false)),
            active: parent.child(chip(true, true)),
            focus: parent.child(chip(false, false)),
            group: false,
        };
        // shortcut: `:has(+ .iro-chip-remove)` isn't in the cascade, so a removable chip's main part takes its
        // padding inline, which a style's own rule for it would lose to; take it from the CSS once the cascade
        // matches `+`.
        let removable = self.remove.is_some();
        let main = |hover: bool, active: bool| {
            let n = main(hover, active).nth(0, if removable { 2 } else { 1 });
            if removable {
                n.style("padding-right", "var(--iro-space-1)")
            } else {
                n
            }
        };
        let m = Looks {
            rest: l.rest.child(main(false, false)),
            hover: l.hover.child(main(true, false)),
            active: l.active.child(main(true, true)),
            focus: l
                .rest
                .child(main(false, false).state(Ps::Focus, true).state(Ps::FocusVisible, true)),
            group: true,
        };
        let mut content = decorate(row(), &m).h_full();
        if let Some(i) = self.icon {
            content = content.child(glyph(&m, &["svg", "iro-icon"], i, 15.0));
        }
        content = content.child(words(&m, &m.rest, &self.label));
        if let Some(n) = &self.count {
            let count = m.part(Node::new(&["span", "iro-chip-count"]));
            content = content.child(words(&count, &count.rest, n));
        }
        if let Some(press) = self.press {
            if let Some(k) = &self.key {
                content = content.key(k.clone());
            }
            content = press(headless::Button::new(content).pressed(self.selected)).build();
        }
        let mut e = decorate(row(), &l).child(content);
        if let Some(remove) = self.remove {
            e = e.child(remove_button(&l.rest, self.key.as_deref(), &self.remove_label, remove));
        }
        e
    }
}

/// Text in a part's color, following its group's hover and press.
pub(crate) fn words(l: &Looks, c: &Rc<Computed>, s: &str) -> El {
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

/// The ×: a small round button of its own.
fn remove_button(chip: &Rc<Computed>, key: Option<&str>, label: &str, press: Press) -> El {
    let l = Looks::of(chip, Node::new(&["button", "iro-chip-remove"]));
    let mut e = decorate(row(), &l)
        .child(glyph(&l, &["svg", "iro-icon", "iro-glyph"], &icons::CLOSE, 12.0))
        .label(label.to_string());
    if let Some(k) = key {
        e = e.key(format!("{k}-remove"));
    }
    press(headless::Button::new(e).label(label.to_string())).build()
}
