//! Timeline: events in order (an activity feed, a deploy's history), each a dot or icon on a line, with its title,
//! time and an optional line or block of detail. Mirrors `web/src/components/timeline/Timeline.tsx`.
//! shortcut: events arrive on the shared fade-up, staggered, in place of the timeline's own keyframes (which the
//! cascade doesn't read yet), and the line doesn't draw itself down; play those once it does.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Icon, Span, col, el, row, text};

use super::{Part, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Animate, Within};

/// What colors an event's dot or icon.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum TimelineTone {
    #[default]
    Neutral,
    Accent,
    Success,
    Warning,
    Danger,
    Info,
}

impl TimelineTone {
    fn name(self) -> &'static str {
        match self {
            TimelineTone::Neutral => "neutral",
            TimelineTone::Accent => "accent",
            TimelineTone::Success => "success",
            TimelineTone::Warning => "warning",
            TimelineTone::Danger => "danger",
            TimelineTone::Info => "info",
        }
    }
}

/// One event: `TimelineItem::new("Deployed").time("2 min ago").icon(&icons::ROCKET).tone(TimelineTone::Success)`.
pub struct TimelineItem<'a> {
    title: String,
    lead: Option<String>,
    time: Option<String>,
    description: Option<String>,
    content: Option<Part<'a>>,
    icon: Option<&'static Icon>,
    marker: Option<Part<'a>>,
    tone: TimelineTone,
}

impl<'a> TimelineItem<'a> {
    pub fn new(title: impl Into<String>) -> TimelineItem<'a> {
        TimelineItem {
            title: title.into(),
            lead: None,
            time: None,
            description: None,
            content: None,
            icon: None,
            marker: None,
            tone: TimelineTone::Neutral,
        }
    }

    /// Words before the title, in `<strong>`: who did it ("Leo Park" commented).
    pub fn lead(mut self, who: impl Into<String>) -> TimelineItem<'a> {
        self.lead = Some(who.into());
        self
    }

    /// At the end of the title row: "2 min ago".
    pub fn time(mut self, t: impl Into<String>) -> TimelineItem<'a> {
        self.time = Some(t.into());
        self
    }

    /// A line under the title.
    pub fn description(mut self, d: impl Into<String>) -> TimelineItem<'a> {
        self.description = Some(d.into());
        self
    }

    /// Under the description: a quote, a code block, a card.
    pub fn content(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> TimelineItem<'a> {
        self.content = Some(Box::new(f));
        self
    }

    /// An icon in place of the dot.
    pub fn icon(mut self, i: &'static Icon) -> TimelineItem<'a> {
        self.icon = Some(i);
        self
    }

    /// Something else in place of the dot: an avatar.
    pub fn marker(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> TimelineItem<'a> {
        self.marker = Some(Box::new(f));
        self
    }

    /// Colors the dot or icon (default neutral).
    pub fn tone(mut self, t: TimelineTone) -> TimelineItem<'a> {
        self.tone = t;
        self
    }
}

/// A list of events on a line.
#[derive(Default)]
pub struct Timeline<'a> {
    items: Vec<TimelineItem<'a>>,
}

impl<'a> Timeline<'a> {
    pub fn new() -> Timeline<'a> {
        Timeline { items: Vec::new() }
    }

    pub fn item(mut self, item: TimelineItem<'a>) -> Timeline<'a> {
        self.items.push(item);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["ol", "iro-timeline"]));
        let count = self.items.len();
        let mut list = decorate(col(), &l).items_stretch().role("list");
        for (i, item) in self.items.into_iter().enumerate() {
            let shown = item.icon.is_some() || item.marker.is_some();
            let marker_node = Node::new(&["span", "iro-timeline-marker"]).flag("data-icon", shown);
            let li = Node::new(&["li"])
                .attr("data-tone", Some(item.tone.name()))
                .nth(i, count)
                .has(marker_node.clone());
            let li = l.part(li);
            let event = decorate(row(), &li).items_start().role("listitem");
            let mut event = match line(&li.rest) {
                Some(line) => event.child(line),
                None => event,
            };

            let m = li.part(marker_node);
            let mut marker = decorate(row(), &m).items_center().justify_center().a11y_hidden();
            if let Some(f) = item.marker {
                marker = marker.child(f(&m.rest));
            } else if let Some(icon) = item.icon {
                marker = marker.child(glyph(&m, &["svg", "iro-icon"], icon, 14.0));
            } else {
                let dot = m.rest.child(m.rest.node().pseudo("before"));
                marker = marker.child(decorate(el(), &Looks::of(&m.rest, dot.node().clone())));
            }
            event = event.child(marker);

            let b = li.part(Node::new(&["div", "iro-timeline-body"]));
            // `padding-top: calc((marker - 1lh) / 2)`: the title's line sits on the marker's middle.
            let marker_h = m.rest.length("height", 0.0).unwrap_or(28.0);
            let lh = font(&b.rest).line_height;
            let mut body = decorate(col(), &b)
                .items_stretch()
                .grow(1.0)
                .min_w(0.0)
                .pt(((marker_h - lh) / 2.0).max(0.0));
            let head = b.part(Node::new(&["div", "iro-timeline-head"]));
            let title_l = head.part(Node::new(&["span", "iro-timeline-title"]));
            let mut line_el = decorate(row(), &head).items_baseline().child(
                title(&title_l.rest, item.lead.as_deref(), &item.title)
                    .grow(1.0)
                    .min_w(0.0),
            );
            if let Some(t) = &item.time {
                let time = head.part(Node::new(&["span", "iro-timeline-time"]));
                line_el = line_el.child(words(&time.rest, t));
            }
            body = body.child(line_el);
            if let Some(d) = &item.description {
                let d_l = b.part(Node::new(&["div", "iro-timeline-description"]));
                body = body.child(words(&d_l.rest, d).wrap());
            }
            if let Some(f) = item.content {
                let c = b.part(Node::new(&["div", "iro-timeline-content"]));
                body = body.child(decorate(col(), &c).items_stretch().child(f(&c.rest)));
            }
            list = list.child(Animate::FadeUp.index(i).build(&l.rest, event.child(body)));
        }
        list
    }
}

/// The line from this marker's middle to the next one's (`li::before`), behind both.
// shortcut: clean's line doesn't stop short of the next event's icon tile (`:has(+ li > …)`, which the cascade
// doesn't read yet); the tile covers its last points. Drop this once it does.
fn line(li: &Rc<Computed>) -> Option<El> {
    let before = li.child(li.node().pseudo("before"));
    if !before.is("position", "absolute") {
        return None;
    }
    let px = |p: &str| before.length(p, 0.0);
    Some(
        el().w(px("width").unwrap_or(1.0))
            .fill(ink(&before, "background-color"))
            .pin(px("left"), px("top"), None, px("bottom")),
    )
}

/// The title, after its lead in `<strong>`.
fn title(c: &Rc<Computed>, lead: Option<&str>, words_: &str) -> El {
    let Some(lead) = lead else {
        return words(c, words_).wrap();
    };
    let strong = c.child(Node::new(&["strong"]));
    // A browser's `strong` is `bolder`; a style may set its own weight.
    let own = font(&strong).weight;
    let weight = if own != font(c).weight { own } else { 700.0 };
    let all = format!("{lead} {words_}");
    words(c, &all)
        .wrap()
        .spans(vec![Span::new(0, lead.len()).weight(weight)])
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}
