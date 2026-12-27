//! A field's focused look, as `:focus-within` (or `:focus`) draws it on the web: its edge over the border, then its
//! focus ring around it, fading in and out. TextField, TextArea, NumberField, InlineInput, TagInput and Autocomplete
//! draw it so.

use std::cell::RefCell;
use std::rc::{Rc, Weak};

use iro_style::{Computed, Node, Ps, Rgba};
use rune::{El, Live, Tx, col, el};

use crate::paint::{Looks, anim, color, transition};

/// Which field it is, from one view to the next: its key, and where the app keeps its text or state, as rows of a list
/// can share a key.
#[derive(Clone, PartialEq)]
pub(crate) struct FieldId(String, usize);

impl FieldId {
    pub fn new<T>(key: &str, state: &T) -> FieldId {
        FieldId(key.to_string(), std::ptr::from_ref(state).addr())
    }
}

/// Whether a field has focus, kept by what's on screen: it's gone with the field.
struct Lit {
    /// 1 while focus is inside, 0 without.
    on: Live<f32>,
    /// The app moved the field's state while a field with this key had focus, so this one may have it already without
    /// having heard of it: Rune's own ring shows then.
    moved: bool,
}

fn lit(id: &FieldId) -> Rc<Lit> {
    thread_local! {
        static FIELDS: RefCell<Vec<(FieldId, Weak<Lit>)>> = const { RefCell::new(Vec::new()) };
    }
    FIELDS.with_borrow_mut(|fields| {
        fields.retain(|(_, lit)| lit.strong_count() > 0);
        if let Some(lit) = fields
            .iter()
            .find(|(field, _)| field == id)
            .and_then(|(_, lit)| lit.upgrade())
        {
            return lit;
        }
        let focused = |(field, lit): &(FieldId, Weak<Lit>)| {
            field.0 == id.0 && lit.upgrade().is_some_and(|lit| lit.moved || lit.on.get() > 0.0)
        };
        let moved = fields.iter().any(focused);
        let new = Rc::new(Lit {
            on: Live::new(0.0),
            moved,
        });
        fields.push((id.clone(), Rc::downgrade(&new)));
        new
    })
}

/// `root` (the field, painted from `l`) with `:focus-within` drawn while the input inside has focus. `field` is the
/// field's node in `within`.
pub(crate) fn focus_within(id: FieldId, within: &Rc<Computed>, field: Node, l: &Looks, root: El) -> El {
    let focused = within.child(field.state(Ps::FocusWithin, true));
    focus_rings(id, &l.rest, &focused, root.no_focus_ring())
}

/// `boxed`, a box of the app's own around a field, with the focused look of `focused` fading in over it while focus is
/// inside, as the fields here have it. `key` and `state` tell it from others: a name, and the field's text.
pub fn focus_box<T>(key: &str, state: &T, rest: &Computed, focused: &Computed, boxed: El) -> El {
    focus_rings(FieldId::new(key, state), rest, focused, boxed)
}

/// `el`, a field's box (`rest` at rest, `focused` with focus inside), with its focused look over it while focus is
/// inside. It's a layer of its own on a column that holds the box, so it can fade; the column fills the width as a
/// block does on the web.
pub(crate) fn focus_rings(id: FieldId, rest: &Computed, focused: &Computed, field: El) -> El {
    let lit = lit(&id);
    if lit.moved {
        return ring_around(rest, focused, focused_edge(rest, focused, field));
    }
    let fade = |c: &Computed| anim(transition(c, "border-color"));
    let shown = lit.on.smooth_with(fade(focused)).rest_with(fade(rest));
    let corner = rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    let mut look = el()
        .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
        .radius(corner)
        .inert()
        .a11y_hidden();
    if let Some((width, edge)) = edge_of(rest, focused) {
        look = look.border(width, edge);
    }
    if let Some((spread, ring)) = ring_of(focused) {
        look = look.outline(spread, 0.0, ring);
    }
    let field = field.on_focus_within_change_any(move |on, tx: &mut Tx| {
        tx.live_only();
        // A click on a field lands everything that moves in its frame, so the fade starts in the next one: what a read
        // asks for waits until then.
        let lit = lit.clone();
        tx.read_presented_erased("", move |_, _, tx| {
            tx.live_only();
            tx.read_presented_erased("", move |_, _, tx| {
                tx.live_only();
                lit.on.set(if on { 1.0 } else { 0.0 });
            });
        });
    });
    col().radius(corner).child(field).child(look.live_opacity(shown))
}

/// The focused border: its width and color. A see-through one is laid over the field's fill first: on the web it takes
/// the rest border's place over the fill, where here it lies over the rest border.
fn edge_of(rest: &Computed, focused: &Computed) -> Option<(f32, rune::Color)> {
    let width = rest.length("border-top-width", 0.0).unwrap_or(1.0);
    let fill = focused.color("background-color").unwrap_or(Rgba::TRANSPARENT);
    let edge = focused.color("border-top-color").filter(|_| width > 0.0)?;
    Some((width, color(edge.over(fill))))
}

/// The focus ring around the field: its width and color.
fn ring_of(focused: &Computed) -> Option<(f32, rune::Color)> {
    let shadows = iro_style::value::shadows(&focused.get("box-shadow")?, focused.current())?;
    let ring = shadows.into_iter().rev().find(|s| !s.inset && s.spread > 0.0)?;
    Some((ring.spread, color(ring.color)))
}

/// `el`, a field's box, with its focused edge drawn over its border while focus is in it or on it, at once.
pub(crate) fn focused_edge(rest: &Computed, focused: &Computed, el: El) -> El {
    match edge_of(rest, focused) {
        Some((width, edge)) => el.focus_within_ring(width, -width, edge),
        None => el,
    }
}

/// `el` in a column that draws the field's focus ring around it while focus is inside, at once. On the box itself it
/// would take the place of the focused edge.
pub(crate) fn ring_around(rest: &Computed, focused: &Computed, el: El) -> El {
    let corner = rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    let holder = col().radius(corner);
    match ring_of(focused) {
        Some((spread, ring)) => holder.focus_within_ring(spread, 0.0, ring),
        None => holder,
    }
    .child(el)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_field_is_known_again_by_its_key_and_its_state() {
        let (first, second) = (String::new(), String::new());
        let row = lit(&FieldId::new("name", &first));
        assert!(Rc::ptr_eq(&row, &lit(&FieldId::new("name", &first))));
        assert!(
            !Rc::ptr_eq(&row, &lit(&FieldId::new("name", &second))),
            "another row's field"
        );
        row.on.set(1.0);
        assert!(
            lit(&FieldId::new("name", &second)).moved,
            "it may be the focused one, moved"
        );
        drop(row);
        assert_eq!(lit(&FieldId::new("name", &first)).on.get(), 0.0, "gone with the field");
    }
}
