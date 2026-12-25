//! A field's focused look, as `:focus-within` (or `:focus`) draws it on the web: its edge over the border, then its
//! focus ring around it. TextField, TextArea, NumberField, InlineInput, TagInput and Autocomplete draw it so.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps, Rgba};
use rune::{El, col};

use crate::paint::{Looks, color};

/// `root` (the field, painted from `l`) with `:focus-within` drawn while the input inside has focus. `field` is the
/// field's node in `within`.
pub(crate) fn focus_within(within: &Rc<Computed>, field: Node, l: &Looks, root: El) -> El {
    let focused = within.child(field.state(Ps::FocusWithin, true));
    focus_rings(&l.rest, &focused, root.no_focus_ring())
}

/// `el`, a field's box (`rest` at rest, `focused` with focus inside), with its focused look drawn while focus is
/// inside it. The box's own ring paints over its border, so it draws the focused edge; a ring on an element around
/// the box would paint under that border, so the focus ring goes on a column that holds it, on its corners. The
/// column fills the width as a block does on the web.
pub(crate) fn focus_rings(rest: &Computed, focused: &Computed, el: El) -> El {
    ring_around(rest, focused, focused_edge(rest, focused, el))
}

/// `el`, a field's box, with its focused edge drawn over its border while focus is in it or on it. A see-through
/// edge is laid over the field's fill first: the web's focused border takes the rest border's place over the fill,
/// where Rune's ring lies over the rest border.
pub(crate) fn focused_edge(rest: &Computed, focused: &Computed, el: El) -> El {
    let width = rest.length("border-top-width", 0.0).unwrap_or(1.0);
    let fill = focused.color("background-color").unwrap_or(Rgba::TRANSPARENT);
    match focused.color("border-top-color").filter(|_| width > 0.0) {
        Some(c) => el.focus_within_ring(width, -width, color(c.over(fill))),
        None => el,
    }
}

/// `el` in a column that draws the field's focus ring around it while focus is inside.
pub(crate) fn ring_around(rest: &Computed, focused: &Computed, el: El) -> El {
    let ring = focused
        .get("box-shadow")
        .and_then(|v| iro_style::value::shadows(&v, focused.current()))
        .and_then(|s| s.into_iter().rev().find(|s| !s.inset && s.spread > 0.0));
    let corner = rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    let holder = col().radius(corner);
    match ring {
        Some(r) => holder.focus_within_ring(r.spread, 0.0, color(r.color)),
        None => holder,
    }
    .child(el)
}
