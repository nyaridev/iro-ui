//! Sources: the pages an answer drew on, folded under "Used 3 sources" and numbered so Citation markers in the text
//! match them. Mirrors `web/src/components/sources/Sources.tsx` (Base UI's collapsible, here Rune's disclosure).

use iro_style::{Computed, Node};
use rune::{El, col, row, text};

use super::collapsible::unfold;
use super::glyph;
use crate::paint::{Looks, anim, decorate, font, ink, transition};
use crate::{Within, headless, icons};

/// A page or document an answer used.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct ChatSource {
    pub title: String,
    pub href: String,
    /// The site or publisher: "example.com".
    pub site: Option<String>,
    /// A line about what's there.
    pub description: Option<String>,
}

impl ChatSource {
    pub fn new(title: impl Into<String>, href: impl Into<String>) -> ChatSource {
        ChatSource {
            title: title.into(),
            href: href.into(),
            site: None,
            description: None,
        }
    }

    pub fn site(mut self, s: impl Into<String>) -> ChatSource {
        self.site = Some(s.into());
        self
    }

    pub fn description(mut self, d: impl Into<String>) -> ChatSource {
        self.description = Some(d.into());
        self
    }
}

/// The line's words: "Used 1 source", "Used 3 sources".
pub fn sources_label(count: usize) -> String {
    format!("Used {count} {}", if count == 1 { "source" } else { "sources" })
}

/// A folding, numbered list of an answer's sources. The app keeps whether it's open and flips it in `on_toggle`.
pub struct Sources<'a> {
    key: String,
    sources: &'a [ChatSource],
    open: bool,
    label: Option<String>,
    toggle: Option<Box<dyn FnOnce(headless::Disclosure) -> headless::Disclosure + 'a>>,
}

impl<'a> Sources<'a> {
    pub fn new(key: impl Into<String>, sources: &'a [ChatSource], open: bool) -> Sources<'a> {
        Sources {
            key: key.into(),
            sources,
            open,
            label: None,
            toggle: None,
        }
    }

    /// The line's words (default [`sources_label`]).
    pub fn label(mut self, l: impl Into<String>) -> Sources<'a> {
        self.label = Some(l.into());
        self
    }

    /// Called when the line is pressed (or Enter or Space on it).
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> Sources<'a> {
        self.toggle = Some(Box::new(move |d: headless::Disclosure| d.on_toggle(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-sources"]));
        let t = l.part(Node::new(&["button", "iro-sources-trigger"]).flag("data-panel-open", self.open));
        let words = self.label.unwrap_or_else(|| sources_label(self.sources.len()));
        let g = t.part(Node::new(&["svg", "iro-icon", "iro-glyph"]));
        let turn = degrees(&g.rest).unwrap_or(0.0);
        let chevron = glyph(&t, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_DOWN, 16.0)
            .rotate(turn.to_radians())
            .rotate_motion(anim(transition(&g.rest, "transform")))
            .a11y_hidden();
        let label = text(words.clone())
            .font(font(&t.rest))
            .color(ink(&t.rest, "color"))
            .group_color(ink(&t.hover, "color"));
        let mut face = decorate(row(), &t).child(label).child(chevron);
        // `inline-flex` hugs its words; clean's `flex` spans the line.
        if !t.rest.is("display", "flex") {
            face = face.self_start();
        }
        let mut d = headless::Disclosure::new(self.key.clone(), self.open)
            .label(words)
            .trigger(face);
        if let Some(f) = self.toggle {
            d = f(d);
        }
        if self.open {
            let p = l.part(Node::new(&["div", "iro-sources-panel"]));
            let list = p.part(Node::new(&["ol", "iro-sources-list"]));
            let n = self.sources.len();
            let rows = self
                .sources
                .iter()
                .enumerate()
                .map(|(i, s)| item(&list.rest, &self.key, i, n, s));
            d = d.content(unfold(
                col(),
                &p.rest,
                decorate(col(), &list).children(rows).role("list"),
                &list.rest,
            ));
        }
        let (trigger, panel) = d.build_parts();
        decorate(col(), &l).child(trigger).children(panel).key(self.key)
    }
}

/// One source: its number in a small tile, its title cut short to fit, and its site.
fn item(list: &std::rc::Rc<Computed>, key: &str, i: usize, n: usize, s: &ChatSource) -> El {
    let li = Looks::of(list, Node::new(&["li"]).nth(i, n));
    let number = li.part(Node::new(&["span", "iro-sources-number"]));
    // The link is a hover group of its own: its title answers its hover, the number the row's.
    let a = Looks::of(&li.rest, Node::new(&["a", "iro-sources-link"]));
    let title = a.part(Node::new(&["span", "iro-sources-title"]));
    let tile = decorate(row(), &number).child(
        text((i + 1).to_string())
            .font(font(&number.rest))
            .color(ink(&number.rest, "color"))
            .group_color(ink(&number.hover, "color")),
    );
    let link = decorate(row(), &a)
        .shrink()
        .child(
            text(s.title.clone())
                .font(font(&title.rest))
                .color(ink(&title.rest, "color"))
                .group_color(ink(&title.hover, "color"))
                .truncate()
                .shrink(),
        )
        .href(s.href.clone())
        .label(s.title.clone())
        .focusable(true)
        .key(format!("{key}-source-{i}"));
    let link = match &s.site {
        Some(site) => {
            let c = a.part(Node::new(&["span", "iro-sources-site"]));
            link.child(text(site.clone()).font(font(&c.rest)).color(ink(&c.rest, "color")))
        }
        None => link,
    };
    decorate(row(), &li).child(tile).child(link).role("listitem")
}

/// `rotate(-90deg)` in degrees; `none` is 0.
fn degrees(c: &Computed) -> Option<f32> {
    let t = c.get("transform")?;
    let inner = t.trim().strip_prefix("rotate(")?.strip_suffix(')')?.trim();
    inner.strip_suffix("deg")?.trim().parse().ok()
}
