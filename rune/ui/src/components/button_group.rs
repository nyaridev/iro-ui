//! ButtonGroup: buttons (and fields, selects) joined into one control, sharing their borders: a split button, a set
//! of actions, a field with a button at its end. Mirrors `web/src/components/button-group/ButtonGroup.tsx`. Each
//! part is built in a slot of the group (`Computed::slot`), so the web's `:first-child`, `:last-child` and
//! `a + b` rules join it to its neighbours whatever component it is.
//! shortcut: the hovered or focused part doesn't come forward over its neighbour (Rune's paint order doesn't
//! follow hover), so the pixel they share keeps the later part's edge; upgrade if Rune orders by state.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, col, row};

use super::radio_group::Orientation;
use crate::Within;
use crate::paint::{Looks, decorate};

/// Joins the parts it builds into one row or column.
#[derive(Default)]
pub struct ButtonGroup {
    orientation: Orientation,
    label: Option<String>,
}

impl ButtonGroup {
    /// A row of joined parts.
    pub fn new() -> ButtonGroup {
        ButtonGroup {
            orientation: Orientation::Horizontal,
            label: None,
        }
    }

    pub fn vertical(mut self, on: bool) -> ButtonGroup {
        self.orientation = if on {
            Orientation::Vertical
        } else {
            Orientation::Horizontal
        };
        self
    }

    /// The group's accessible name ("View").
    pub fn label(mut self, l: impl Into<String>) -> ButtonGroup {
        self.label = Some(l.into());
        self
    }

    /// Builds `count` parts with `part(i, slot)`: each builds its component in the slot it's given.
    pub fn build(self, within: &impl Within, count: usize, mut part: impl FnMut(usize, &Rc<Computed>) -> El) -> El {
        let node = Node::new(&["div", "iro-button-group"]).attr(
            "data-orientation",
            Some(match self.orientation {
                Orientation::Horizontal => "horizontal",
                Orientation::Vertical => "vertical",
            }),
        );
        // What the parts are shows only once they're built; the group's `:has()` rules read them, so a group whose
        // look depends on them builds its parts again.
        let (parts, built) = parts_of(within.computed(), &node, count, &mut part);
        let joined = joined(&node, &built);
        let parts = if joined == node {
            parts
        } else {
            parts_of(within.computed(), &joined, count, &mut part).0
        };

        let l = Looks::of(within.computed(), joined);
        let mut group = match self.orientation {
            Orientation::Horizontal => decorate(row(), &l),
            Orientation::Vertical => decorate(col(), &l),
        }
        .items_stretch()
        .role("group")
        .children(parts);
        if let Some(n) = self.label {
            group = group.label(n);
        }
        group
    }
}

type Parts = (Vec<El>, Vec<Node>);

/// Each part built in its slot, and the node it made there: the one before the next part.
fn parts_of(
    parent: &Rc<Computed>,
    node: &Node,
    count: usize,
    part: &mut impl FnMut(usize, &Rc<Computed>) -> El,
) -> Parts {
    let group = parent.child(node.clone());
    let mut els = Vec::with_capacity(count);
    let mut built: Vec<Node> = Vec::with_capacity(count);
    for i in 0..count {
        let prev = built.last().cloned().map(|n| Node { nth: None, ..n });
        let slot = group.slot(i, count, prev);
        els.push(part(i, &slot));
        built.push(slot.built().into_iter().next().unwrap_or_default());
    }
    (els, built)
}

/// The group's node with what its `:has()` rules look for: its parts, and a seam between two filled ones (a
/// `:has(a + b)` the cascade can't read, set as the inline value it gives).
fn joined(node: &Node, built: &[Node]) -> Node {
    let mut n = node.clone();
    for b in built {
        n = n.has(Node {
            nth: None,
            prev: None,
            has: Vec::new(),
            ..b.clone()
        });
    }
    let primary = |b: &Node| b.attrs.iter().any(|(k, v)| *k == "data-variant" && v == "primary");
    if built.windows(2).any(|w| primary(&w[0]) && primary(&w[1])) {
        n = n.style("--group-seam", "var(--iro-radius-xs)");
    }
    n
}
