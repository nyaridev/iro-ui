//! The TextField look's focus, for fields that hold more than one input's worth (TagInput, Autocomplete): drawn
//! as TextField draws its own.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, col};

use crate::paint::{Looks, color};

/// `root` (the field, painted from `l`) with `:focus-within` drawn while the input inside has focus: the CSS's
/// focused edge laid over the border, then its focus ring around it. `field` is the field's node in `within`.
pub(crate) fn focus_within(within: &Rc<Computed>, field: Node, l: &Looks, root: El) -> El {
    let focused = within.child(field.state(Ps::FocusWithin, true));
    let mut root = root.no_focus_ring();
    let ring = focused
        .get("box-shadow")
        .and_then(|v| iro_style::value::shadows(&v, focused.current()))
        .and_then(|s| s.into_iter().rev().find(|s| !s.inset && s.spread > 0.0));
    if let Some(r) = ring {
        root = root.focus_within_ring(r.spread, 0.0, color(r.color));
    }
    let width = l.rest.length("border-top-width", 0.0).unwrap_or(1.0);
    let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    match focused.color("border-top-color").map(color) {
        Some(c) => col().radius(corner).focus_within_ring(width, -width, c).child(root),
        None => root,
    }
}
