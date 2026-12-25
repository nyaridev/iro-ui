//! Collapsible: a section with a header that opens and closes its body. The header shows an icon, a summary of what's
//! set inside, buttons of its own and an on/off switch for sections that can be turned off (a stage, an optional
//! pass). Mirrors `web/src/components/collapsible/Collapsible.tsx` (Base UI's collapsible).

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Effect, El, Icon, Spring, Transition, Vec2, col, el, icon, row};

use super::section_title::words;
use super::{Button, Part, Switch, SwitchSize, glyph};
use crate::paint::{Looks, anim, decorate, ink, transition};
use crate::{Within, headless, icons};

/// The card's fill.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum CollapsibleTone {
    /// A raised card.
    #[default]
    Surface,
    /// A sunken well, for sections inside cards.
    Inset,
    /// The page's surface, so fields inside stand out.
    Base,
    /// Tinted blue, for what came from somewhere else.
    Info,
}

impl CollapsibleTone {
    fn name(self) -> &'static str {
        match self {
            CollapsibleTone::Surface => "surface",
            CollapsibleTone::Inset => "inset",
            CollapsibleTone::Base => "base",
            CollapsibleTone::Info => "info",
        }
    }
}

type Toggle = Box<dyn FnOnce(headless::Disclosure) -> headless::Disclosure>;
type SwitchWire = Box<dyn FnOnce(Switch) -> Switch>;

/// An openable section: `Collapsible::new("hires", "Hires fix", open).on_toggle(…).body(…)`.
pub struct Collapsible<'a> {
    key: String,
    title: String,
    open: bool,
    summary: Option<String>,
    icon: Option<&'static Icon>,
    actions: Vec<Button>,
    enabled: Option<bool>,
    enabled_label: String,
    tone: CollapsibleTone,
    toggle: Option<Toggle>,
    switch: Option<SwitchWire>,
    body: Option<Part<'a>>,
}

impl<'a> Collapsible<'a> {
    /// The app keeps whether it's open and flips it in `on_toggle`.
    pub fn new(key: impl Into<String>, title: impl Into<String>, open: bool) -> Collapsible<'a> {
        Collapsible {
            key: key.into(),
            title: title.into(),
            open,
            summary: None,
            icon: None,
            actions: Vec::new(),
            enabled: None,
            enabled_label: "Enabled".into(),
            tone: CollapsibleTone::default(),
            toggle: None,
            switch: None,
            body: None,
        }
    }

    /// A short line with the title: what's set inside ("4 steps · 0.35").
    pub fn summary(mut self, s: impl Into<String>) -> Collapsible<'a> {
        self.summary = Some(s.into());
        self
    }

    /// An icon in a small tile before the title; it takes the accent while the switch is on.
    pub fn icon(mut self, i: &'static Icon) -> Collapsible<'a> {
        self.icon = Some(i);
        self
    }

    /// Buttons in the header, before the switch.
    pub fn actions(mut self, buttons: impl IntoIterator<Item = Button>) -> Collapsible<'a> {
        self.actions = buttons.into_iter().collect();
        self
    }

    /// Adds an on/off switch to the header; while off, the section dims. `label` names the switch.
    pub fn enabled<S: 'static>(
        mut self,
        on: bool,
        label: impl Into<String>,
        f: impl Fn(&mut S) + 'static,
    ) -> Collapsible<'a> {
        self.enabled = Some(on);
        self.enabled_label = label.into();
        self.switch = Some(Box::new(move |s: Switch| s.on_toggle(f)));
        self
    }

    pub fn tone(mut self, t: CollapsibleTone) -> Collapsible<'a> {
        self.tone = t;
        self
    }

    /// Called when the header is pressed (or Enter or Space on it).
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> Collapsible<'a> {
        self.toggle = Some(Box::new(move |d: headless::Disclosure| d.on_toggle(f)));
        self
    }

    /// What's inside, built in the body's look.
    pub fn body(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Collapsible<'a> {
        self.body = Some(Box::new(f));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["div", "iro-collapsible"])
            .attr("data-tone", Some(self.tone.name()))
            .flag("data-on", self.enabled == Some(true))
            .flag("data-off", self.enabled == Some(false));
        let l = Looks::of(within.computed(), node);
        let n = 1 + self.actions.len() + usize::from(self.enabled.is_some());
        let trigger = Node::new(&["button", "iro-collapsible-trigger"])
            .flag("data-panel-open", self.open)
            .nth(0, n);
        let h = l.part(Node::new(&["div", "iro-collapsible-header"]).has(trigger.clone()));
        let t = h.part(trigger);

        let mut face = decorate(row(), &t).grow(1.0).self_stretch();
        if let Some(i) = self.icon {
            let tile = t.part(Node::new(&["span", "iro-collapsible-icon"]));
            let g = glyph(&tile, &["svg", "iro-icon"], i, 16.0);
            face = face.child(decorate(el(), &tile).items_center().justify_center().child(g));
        }
        let text = t.part(Node::new(&["span", "iro-collapsible-text"]));
        let title = text.part(Node::new(&["span", "iro-collapsible-title"]));
        let mut lines = decorate(col(), &text).child(decorate(words(&title.rest, &self.title), &title).truncate());
        if let Some(s) = &self.summary {
            let summary = text.part(Node::new(&["span", "iro-collapsible-summary"]));
            lines = lines.child(words(&summary.rest, s).truncate());
        }
        face = face.child(lines).child(chevron(&t, self.open));

        let mut d = headless::Disclosure::new(self.key.clone(), self.open)
            .label(self.title.clone())
            .trigger(face);
        if let Some(f) = self.toggle {
            d = f(d);
        }
        if self.open {
            let open = Node::new(&["div", "iro-collapsible-panel"]).flag("data-open", true);
            let p = l.part(open);
            let b = p.part(Node::new(&["div", "iro-collapsible-body"]));
            let inside = self.body.map(|f| f(&b.rest));
            d = d.content(unfold(
                decorate(col(), &p),
                &p.rest,
                decorate(col(), &b).children(inside),
                &b.rest,
            ));
        }
        let (trigger_el, panel) = d.build_parts();
        let mut header = decorate(row(), &h).child(trigger_el);
        for (i, a) in self.actions.into_iter().enumerate() {
            header = header.child(a.nth(1 + i, n).build(&h.rest));
        }
        if let Some(on) = self.enabled {
            let mut s = Switch::new(on)
                .key(format!("{}-switch", self.key))
                .size(SwitchSize::Sm)
                .aria_label(self.enabled_label);
            if let Some(w) = self.switch {
                s = w(s);
            }
            header = header.child(s.build(&h.rest));
        }
        decorate(col(), &l)
            .child(header)
            .children(panel)
            .role("group")
            .key(self.key)
    }
}

/// A header's chevron, pointing down when shut and up when open, turning as it changes. Clean gives it a disc that
/// greys in under the pointer.
pub(crate) fn chevron(trigger: &Looks, open: bool) -> El {
    let g = trigger.part(Node::new(&["svg", "iro-icon", "iro-glyph"]));
    let c = &g.rest;
    let box_w = c.length("width", 0.0).unwrap_or_else(|| c.font_size());
    let pad = c.length("padding-left", 0.0).unwrap_or(0.0);
    let line = c.child(Node::new(&["g", "iro-icon-line"]));
    let stroke = line.number("stroke-width").unwrap_or(iro_style::icon::STROKE);
    let mut mark = icon(&icons::CHEVRON_DOWN, box_w - 2.0 * pad)
        .color(ink(c, "color"))
        .icon_stroke_scale(stroke / iro_style::icon::STROKE);
    let hover = ink(&g.hover, "color");
    if hover != ink(c, "color") {
        mark = mark.group_color(hover);
    }
    if let Some(o) = c.number("opacity").filter(|o| *o < 1.0) {
        mark = mark.opacity(o);
    }
    let turn = c
        .get("transform")
        .and_then(|t| degrees(&t))
        .unwrap_or(if open { 180.0 } else { 0.0 });
    decorate(el(), &g)
        .items_center()
        .justify_center()
        .child(mark)
        .rotate(turn.to_radians())
        .rotate_motion(anim(transition(c, "transform")))
        .a11y_hidden()
}

/// `rotate(180deg)`.
fn degrees(t: &str) -> Option<f32> {
    let inner = t.trim().strip_prefix("rotate(")?.strip_suffix(')')?.trim();
    let d: f32 = inner.strip_suffix("deg")?.trim().parse().ok()?;
    Some(d)
}

/// An opened panel: it grows out of its header on the panel's height transition and, where the style says so (clean),
/// its body comes into focus a little below. Shutting folds it back into the seam.
pub(crate) fn unfold(panel: El, p: &Computed, body: El, b: &Computed) -> El {
    let grow = transition(p, "height");
    let mut panel = panel.clip_rounded(0.0).child(body.self_stretch());
    if let Some((d, _)) = &grow {
        panel = panel.motion(Spring::new(*d, 0.0));
    }
    // Clean's `[data-starting-style]` body: faded, blurred and raised.
    let settles = transition(b, "filter").is_some();
    let enter = if settles {
        Effect {
            opacity: 0.0,
            offset: Vec2::new(0.0, -8.0),
            blur: 6.0,
            ..Effect::IDENTITY
        }
    } else {
        Effect::opacity(0.0)
    };
    let t = Transition::opacity().hold_layout();
    panel
        .transition(Transition { insertion: enter, ..t })
        .transition_motion(anim(grow), anim(transition(b, "opacity")))
}

#[cfg(test)]
mod tests {
    #[test]
    fn reads_a_turn_in_degrees() {
        assert_eq!(super::degrees("rotate(180deg)"), Some(180.0));
        assert_eq!(super::degrees("rotate( 0deg )"), Some(0.0));
        assert_eq!(super::degrees("none"), None);
    }
}
