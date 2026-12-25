//! BranchPicker: "‹ 2 / 3 ›" under an answer that has several versions (tried again, or edited), to step between
//! them. It goes in a Message's `branch_picker`, where it stays visible while the other actions wait for hover; the
//! app keeps the versions and shows the one picked. With one version it shows nothing. Mirrors
//! `web/src/components/branch-picker/BranchPicker.tsx`.
//! shortcut: clean's arrows don't lean the way they go under the pointer and the press (a transform on the button's
//! icon); add it once Rune can move a part of a hovered button.

use iro_style::Node;
use rune::{El, row, text};

use super::icon_button::{IconButton, IconSize};
use crate::Within;
use crate::icons;
use crate::paint::{Looks, decorate, font, ink};

/// Previous and next buttons around "n / count": `BranchPicker::new("answer-versions", 3, shown)`.
pub struct BranchPicker {
    key: String,
    count: usize,
    index: usize,
    label: String,
    previous: String,
    next: String,
    go: Option<Box<dyn Fn(IconButton, usize) -> IconButton>>,
}

impl BranchPicker {
    /// `index` is the version shown, from 0.
    pub fn new(key: impl Into<String>, count: usize, index: usize) -> BranchPicker {
        BranchPicker {
            key: key.into(),
            count,
            index,
            label: "Versions".into(),
            previous: "Previous version".into(),
            next: "Next version".into(),
            go: None,
        }
    }

    /// The group's name for screen readers (default "Versions").
    pub fn label(mut self, l: impl Into<String>) -> BranchPicker {
        self.label = l.into();
        self
    }

    /// The arrows' names (default "Previous version" and "Next version").
    pub fn arrow_labels(mut self, previous: impl Into<String>, next: impl Into<String>) -> BranchPicker {
        self.previous = previous.into();
        self.next = next.into();
        self
    }

    /// Called with the version to show.
    pub fn on_index_change<S: 'static>(mut self, f: impl Fn(&mut S, usize) + Clone + 'static) -> BranchPicker {
        self.go = Some(Box::new(move |b, to| {
            let f = f.clone();
            b.on_press(move |s: &mut S| f(s, to))
        }));
        self
    }

    /// Nothing with fewer than two versions.
    pub fn build(self, within: &impl Within) -> Option<El> {
        if self.count < 2 {
            return None;
        }
        let current = self.index.min(self.count - 1);
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-branch-picker"]));
        let arrow = |icon, label: &str, i: usize, to: usize, off: bool| {
            let mut b = IconButton::new(icon, label)
                .size(IconSize::Sm)
                .key(format!("{}-{}", self.key, ["previous", "next"][i / 2]))
                .markup("", Vec::new(), &["svg", "iro-icon", "iro-glyph"])
                .disabled(off);
            if let Some(go) = &self.go {
                b = go(b, to);
            }
            b.build(&l.rest)
        };
        let c = l.rest.child(Node::new(&["span", "iro-branch-picker-count"]).nth(1, 3));
        let style = font(&c);
        let ch = rune::text::measure("0", &[], style, None).0;
        let count = row()
            .min_w(
                c.get("min-width")
                    .and_then(|v| v.strip_suffix("ch")?.parse::<f32>().ok())
                    .map_or(0.0, |n| n * ch),
            )
            .justify_center()
            .child(
                text(format!("{} / {}", current + 1, self.count))
                    .font(style)
                    .color(ink(&c, "color")),
            )
            .role("status");
        Some(
            decorate(row(), &l)
                .child(arrow(
                    &icons::CHEVRON_LEFT,
                    &self.previous,
                    0,
                    current.saturating_sub(1),
                    current == 0,
                ))
                .child(count)
                .child(arrow(
                    &icons::CHEVRON_RIGHT,
                    &self.next,
                    2,
                    current + 1,
                    current + 1 == self.count,
                ))
                .role("group")
                .label(self.label),
        )
    }
}
