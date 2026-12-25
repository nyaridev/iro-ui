//! PropertyList: label and value rows for details (a file, an order, a device). Empty values are skipped; a value can
//! be mono and can get a copy button. Mirrors `web/src/components/property-list/PropertyList.tsx`.

use iro_style::{Computed, Node, value};
use rune::{El, GridTrack, TxHandler, el, row, text};

use super::{IconButton, IconSize};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// One row: `Property::new("Seed", "284119032").mono().copy("284119032")`.
pub struct Property {
    label: String,
    value: String,
    mono: bool,
    copy: Option<String>,
}

impl Property {
    /// Unique within the list. A row whose value is "" is left out.
    pub fn new(label: impl Into<String>, value: impl Into<String>) -> Property {
        Property {
            label: label.into(),
            value: value.into(),
            mono: false,
            copy: None,
        }
    }

    /// Numbers, hashes, paths.
    pub fn mono(mut self) -> Property {
        self.mono = true;
        self
    }

    /// Text to copy; adds a copy button to the row.
    pub fn copy(mut self, text: impl Into<String>) -> Property {
        self.copy = Some(text.into());
        self
    }
}

/// A definition list of labelled values: `PropertyList::new("file", &rows).build(look)`.
pub struct PropertyList<'a> {
    key: String,
    properties: &'a [Property],
    copy_label: String,
    label_width: Option<f32>,
}

impl<'a> PropertyList<'a> {
    /// `key` names its rows, so the pointer on a label lights the copy button beside it.
    pub fn new(key: impl Into<String>, properties: &'a [Property]) -> PropertyList<'a> {
        PropertyList {
            key: key.into(),
            properties,
            copy_label: "Copy".into(),
            label_width: None,
        }
    }

    /// Accessible name of the copy buttons; the row's label is added after it (default "Copy").
    pub fn copy_label(mut self, l: impl Into<String>) -> PropertyList<'a> {
        self.copy_label = l.into();
        self
    }

    /// The label column's width in points; the style's by default.
    pub fn label_width(mut self, w: f32) -> PropertyList<'a> {
        self.label_width = Some(w);
        self
    }

    // shortcut: the copy button copies without turning into "Copied" for a moment, and clean's doesn't come into
    // focus from a blur; switch to CopyButton once it's here.
    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["dl", "iro-properties"]));
        let c = &l.rest;
        let label = match self.label_width {
            Some(w) => GridTrack::fixed(w),
            None => label_column(c),
        };
        let gap = c.length("row-gap", 0.0).unwrap_or(0.0);
        let mut grid = decorate(el(), &l)
            .grid_columns(&[label, GridTrack::new(0.0, 1.0)])
            .gaps(gap, 0.0);
        let shown: Vec<_> = self.properties.iter().filter(|p| !p.value.is_empty()).collect();
        for (i, p) in shown.iter().enumerate() {
            // The row itself draws nothing (`display: contents`): its two cells sit in the list's grid.
            let item = Looks::of(c, Node::new(&["div", "iro-property"]).nth(i, shown.len()));
            let group = format!("{}-{}", self.key, p.label);
            let name = Looks::of(&item.rest, Node::new(&["dt", "iro-property-label"]));
            let cell = decorate(row(), &name).child(words(&name.rest, &p.label).wrap());
            grid = grid.child(cell.hover_group_shared(group.clone()));

            let v = Looks::of(
                &item.rest,
                Node::new(&["dd", "iro-property-value"]).flag("data-mono", p.mono),
            );
            let mut cell = decorate(row(), &v).child(words(&v.rest, &p.value).wrap_anywhere());
            if let Some(copy) = &p.copy {
                let copy = copy.clone();
                let b = IconButton::new(&icons::COPY, format!("{} {}", self.copy_label, p.label))
                    .size(IconSize::Sm)
                    .class("iro-property-copy")
                    .on_press(TxHandler::any(move |tx| tx.copy(copy.clone())));
                let bl = Looks::of(&v.rest, Node::new(&["button", "iro-icon-button", "iro-property-copy"]));
                let rest = bl.rest.number("opacity").unwrap_or(1.0);
                let mut b = b.build(&v.rest);
                if rest < 1.0 {
                    b = b.opacity(1.0).group_opacity(rest, 1.0);
                }
                cell = cell.child(b);
            }
            grid = grid.child(cell.hover_group_shared(group));
        }
        grid
    }
}

/// The style's label column: a length, or `minmax(<length>, auto)` for at least that and as wide as the widest label.
fn label_column(c: &Computed) -> GridTrack {
    let column = c.get("--iro-props-label-column").unwrap_or_default();
    let fs = c.font_size();
    match value::call(&column) {
        Some(("minmax", args)) => {
            let min = value::split(args, Some(','))
                .first()
                .and_then(|m| value::length(m, fs, 0.0))
                .unwrap_or(0.0);
            GridTrack::minmax(GridTrack::fixed(min), GridTrack::auto())
        }
        _ => value::length(&column, fs, 0.0).map_or(GridTrack::auto(), GridTrack::fixed),
    }
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}
