//! Select: pick one option from a list, under groups if it has them. ↑ ↓ move, Enter picks, Esc closes. Mirrors
//! `web/src/components/select/Select.tsx` and the shared popup rows (`shared/popup.css`).
//! shortcut: no typing to search yet (the web field filters as you type); it comes with R2's combobox.

use iro_style::{Computed, Node, Ps};
use rune::{El, Tx, col, row, text};
use rune_headless::{SelectOptionState, SelectState};

use super::{Size, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// One option: its id, the label it shows, and the group it sits under.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct SelectOption {
    pub value: String,
    pub label: String,
    pub group: Option<String>,
    pub disabled: bool,
}

impl SelectOption {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> SelectOption {
        SelectOption {
            value: value.into(),
            label: label.into(),
            group: None,
            disabled: false,
        }
    }

    pub fn group(mut self, g: impl Into<String>) -> SelectOption {
        self.group = Some(g.into());
        self
    }

    pub fn disabled(mut self, on: bool) -> SelectOption {
        self.disabled = on;
        self
    }
}

/// A dropdown that picks one option. The app keeps its open state in a `SelectState`.
pub struct Select<'a> {
    key: String,
    options: &'a [SelectOption],
    value: Option<&'a str>,
    state: &'a SelectState,
    placeholder: Option<String>,
    label: Option<String>,
    size: Size,
    invalid: bool,
    disabled: bool,
    width: Option<f32>,
    wire: Option<Box<dyn FnOnce(headless::Select) -> headless::Select + 'a>>,
}

impl<'a> Select<'a> {
    pub fn new(key: impl Into<String>, options: &'a [SelectOption], state: &'a SelectState) -> Select<'a> {
        Select {
            key: key.into(),
            options,
            value: None,
            state,
            placeholder: None,
            label: None,
            size: Size::Md,
            invalid: false,
            disabled: false,
            width: None,
            wire: None,
        }
    }

    /// Its width in points, and its list's least width. Rune doesn't size an overlay to its anchor yet, so the
    /// list takes it from here (the web reads the field's own width).
    pub fn width(mut self, w: f32) -> Select<'a> {
        self.width = Some(w);
        self
    }

    /// The picked option's value.
    pub fn value(mut self, v: Option<&'a str>) -> Select<'a> {
        self.value = v;
        self
    }

    /// Where its open state lives in the app's state, and what to do with a pick.
    pub fn on_choose<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut SelectState + 'static,
        choose: impl Fn(&mut S, &str, &mut Tx) + Clone + 'static,
    ) -> Select<'a> {
        let open = self.state;
        self.wire = Some(Box::new(move |s| s.open_state(open, state).on_choose(choose)));
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> Select<'a> {
        self.placeholder = Some(p.into());
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> Select<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn size(mut self, s: Size) -> Select<'a> {
        self.size = s;
        self
    }

    pub fn invalid(mut self, on: bool) -> Select<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> Select<'a> {
        self.disabled = on;
        self
    }

    /// The trigger in place, and its list in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.state.is_open() && !self.disabled;
        let picked = self.options.iter().find(|o| Some(o.value.as_str()) == self.value);
        let input = Node::new(&["input", "iro-select-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        let mut field = Node::new(&["div", "iro-select"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .flag("data-popup-open", open)
            .flag("data-disabled", self.disabled)
            .has(input.clone());
        if let Some(w) = self.width {
            field = field.style("width", format!("{w}px"));
        }
        let l = Looks::of(within.computed(), field);
        let shown = l.part(input);
        let (words, ink_of) = match picked {
            Some(o) => (o.label.clone(), shown.rest.clone()),
            None => (
                self.placeholder.clone().unwrap_or_default(),
                shown.rest.child(shown.rest.node().pseudo("placeholder")),
            ),
        };
        let value = text(words)
            .font(font(&shown.rest))
            .color(ink(&ink_of, "color"))
            .truncate()
            .grow(1.0)
            .min_w(0.0);
        let chevron = l.part(Node::new(&["button", "iro-select-icon"]));
        let arrow = decorate(row(), &chevron).child(glyph(
            &chevron,
            &["svg", "iro-icon", "iro-glyph"],
            &icons::CHEVRON_DOWN,
            15.0,
        ));
        let trigger = decorate(row(), &l).no_focus_ring().child(value).child(arrow);

        // The list is at least as wide as the field: Base UI's `--anchor-width` hook, which the CSS reads.
        let mut positioner = Node::new(&["div", "iro-positioner"]);
        if let Some(w) = self.width {
            positioner = positioner.style("--anchor-width", format!("{w}px"));
        }
        let positioner = l.rest.child(positioner);
        let popup = positioner.child(Node::new(&["div", "iro-popup"]));
        let list = popup.child(Node::new(&["div", "iro-popup-list"]));
        let surface = decorate(col(), &Looks::of(&positioner, Node::new(&["div", "iro-popup"])));
        let rows = decorate(col(), &Looks::of(&popup, Node::new(&["div", "iro-popup-list"])));
        let render_list = list.clone();
        let mut s = headless::Select::new(self.key)
            .options(self.options.iter().map(|o| {
                let one = rune_headless::SelectOption::new(o.value.clone(), o.label.clone()).disabled(o.disabled);
                match &o.group {
                    Some(g) => one.group(g.clone()),
                    None => one,
                }
            }))
            .current(self.value)
            .placeholder(self.placeholder.clone().unwrap_or_default())
            .disabled(self.disabled)
            .press_on_return(true)
            .trigger(trigger)
            .surface(surface)
            .rows_container(rows)
            .render_option(move |o| option(&render_list, &o))
            .render_group({
                let list = list.clone();
                move |i, g| group_label(&list, i, g)
            });
        if let Some(label) = self.label {
            s = s.label(label);
        }
        if let Some(wire) = self.wire {
            s = wire(s);
        }
        s.build(layer)
    }
}

/// An option row: a check slot for the picked one, then the label, lit while highlighted.
fn option(list: &std::rc::Rc<Computed>, o: &SelectOptionState<'_>) -> El {
    let node = |highlighted: bool| {
        Node::new(&["div", "iro-option"])
            .flag("data-selected", o.selected)
            .flag("data-highlighted", highlighted)
            .flag("data-disabled", o.disabled)
            .state(Ps::Disabled, o.disabled)
    };
    let l = Looks::of(list, node(o.highlighted));
    let lit = list.child(node(true));
    let mut e = decorate(row(), &l);
    // Base UI's highlight: the row the keyboard or the pointer is on, the picked one when the list opens.
    let fill = ink(&lit, "background-color");
    if !o.disabled && fill.a > 0.0 {
        e = e.focus_highlight(fill);
    }
    let slot = l.part(Node::new(&["span", "iro-option-slot"]));
    let mut slot_el = decorate(row(), &slot);
    if o.selected {
        let check = slot.part(Node::new(&["span", "iro-option-check"]));
        slot_el = slot_el.child(decorate(row(), &check).child(glyph(
            &check,
            &["svg", "iro-icon", "iro-glyph"],
            &icons::CHECK,
            14.0,
        )));
    }
    let label = l.part(Node::new(&["span", "iro-option-label"]));
    let words = text(o.label.to_string())
        .font(font(&label.rest))
        .color(ink(&label.rest, "color"))
        .truncate();
    e.child(slot_el).child(decorate(row(), &label).child(words))
}

fn group_label(list: &std::rc::Rc<Computed>, i: usize, g: &str) -> El {
    let group = list.child(Node::new(&["div", "iro-popup-group"]));
    let l = Looks::of(&group, Node::new(&["div", "iro-popup-label"]));
    decorate(row(), &l)
        .key(format!("group{i}"))
        .child(text(g.to_string()).font(font(&l.rest)).color(ink(&l.rest, "color")))
}
