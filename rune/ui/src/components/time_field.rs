//! TimeField: a time of day, "14:30", typed part by part inside the TextField look: the arrow keys step a part, digits
//! type it. The clock at its end opens a list of columns to pick from. Mirrors
//! `web/src/components/time-field/TimeField.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Key, Tx, col, row, text};
use rune_headless::{FloatingPlacement, Placement, Popover, TimeFieldState, TimeValue};

use super::time_list::{self, List, Pick, digits};
use super::{IconButton, IconSize, Size, field_ring};
use crate::paint::{Looks, decorate, ink};
use crate::{Within, headless, icons};

/// How far the list opens from the clock (the positioner's gap).
const OFFSET: f32 = 6.0;

/// Hears each new time.
type Change<S> = Rc<dyn Fn(&mut S, Option<TimeValue>, &mut Tx)>;

/// Wires the field, the clock and the list to the app's state, once its type is known.
type Wire<'a> = Box<dyn FnOnce(Parts<'_>) -> (headless::TimeField, El, Popover, El) + 'a>;

/// What the wire gets: the headless field, the clock, the popover, and what the list needs to build itself.
struct Parts<'b> {
    field: headless::TimeField,
    clock: El,
    pop: Popover,
    panel: &'b Rc<Computed>,
    list: List<'b>,
}

/// A field for a time of day. The app keeps its `TimeFieldState` and whether its list is open.
pub struct TimeField<'a> {
    key: String,
    state: &'a TimeFieldState,
    open: bool,
    seconds: bool,
    twelve: bool,
    min: Option<TimeValue>,
    max: Option<TimeValue>,
    size: Size,
    invalid: bool,
    disabled: bool,
    label: Option<String>,
    open_label: String,
    width: f32,
    wire: Option<Wire<'a>>,
}

impl<'a> TimeField<'a> {
    pub fn new(key: impl Into<String>, state: &'a TimeFieldState, open: bool) -> TimeField<'a> {
        TimeField {
            key: key.into(),
            state,
            open,
            seconds: false,
            twelve: false,
            min: None,
            max: None,
            size: Size::Md,
            invalid: false,
            disabled: false,
            label: None,
            open_label: "Pick a time".into(),
            width: 240.0,
            wire: None,
        }
    }

    /// Where its state lives, `toggle` opens and closes the list, and `change` hears each new time (None once a part
    /// is cleared).
    pub fn on_change<S: 'static>(
        mut self,
        lens: impl for<'b> Fn(&'b mut S) -> &'b mut TimeFieldState + Clone + 'static,
        toggle: impl Fn(&mut S, bool) + Clone + 'static,
        change: impl Fn(&mut S, Option<TimeValue>, &mut Tx) + 'static,
    ) -> TimeField<'a> {
        let open = self.open;
        let seconds = self.seconds;
        let change: Change<S> = Rc::new(change);
        self.wire = Some(Box::new(move |p: Parts<'_>| {
            let field = p
                .field
                .on_edit(lens.clone())
                .on_change_tx({
                    let change = change.clone();
                    move |s: &mut S, v, tx: &mut Tx| change(s, v, tx)
                })
                // Alt+↓ / ↑ and F4 open the list, as they open the browser's own.
                .on_key({
                    let toggle = toggle.clone();
                    move |s: &mut S, ev, _: &mut Tx| {
                        let opens =
                            ev.key == Key::Function(4) || (ev.mods.alt && matches!(ev.key, Key::Down | Key::Up));
                        if opens {
                            toggle(s, true);
                        }
                        opens
                    }
                });
            let clock = p.clock.chain_on_press({
                let toggle = toggle.clone();
                move |s: &mut S, _: &mut Tx| {
                    toggle(s, !open);
                }
            });
            let pop = p.pop.on_close({
                let toggle = toggle.clone();
                move |s: &mut S| toggle(s, false)
            });
            let pick: Pick<S> = Rc::new({
                let (lens, change) = (lens.clone(), change.clone());
                move |s: &mut S, t: TimeValue, tx: &mut Tx| {
                    let t = if seconds {
                        t
                    } else {
                        TimeValue::hm(t.hour(), t.minute()).unwrap_or(t)
                    };
                    lens(s).set_value(Some(t));
                    change(s, Some(t), tx);
                }
            });
            let list = time_list::build(p.panel, &p.list, Some(pick));
            (field, clock, pop, list)
        }));
        self
    }

    /// Asks for seconds too. Set it before `on_change`.
    pub fn seconds(mut self, on: bool) -> TimeField<'a> {
        self.seconds = on;
        self
    }

    /// A 12-hour clock, with AM and PM. The web follows the reader's system; here the app says.
    pub fn twelve_hour(mut self, on: bool) -> TimeField<'a> {
        self.twelve = on;
        self
    }

    /// The earliest time.
    pub fn min(mut self, t: TimeValue) -> TimeField<'a> {
        self.min = Some(t);
        self
    }

    /// The latest time. A `min` after it runs past midnight.
    pub fn max(mut self, t: TimeValue) -> TimeField<'a> {
        self.max = Some(t);
        self
    }

    pub fn size(mut self, s: Size) -> TimeField<'a> {
        self.size = s;
        self
    }

    /// Marks it wrong; inside a Field with an error, pass it too.
    pub fn invalid(mut self, on: bool) -> TimeField<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> TimeField<'a> {
        self.disabled = on;
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> TimeField<'a> {
        self.label = Some(l.into());
        self
    }

    /// The clock button's accessible name (default "Pick a time").
    pub fn open_label(mut self, l: impl Into<String>) -> TimeField<'a> {
        self.open_label = l.into();
        self
    }

    /// Its width in points (default 240).
    pub fn width(mut self, w: f32) -> TimeField<'a> {
        self.width = w;
        self
    }

    /// The field in place, and the list in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.open && !self.disabled;
        let input = Node::new(&["input", "iro-text-field-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        let clock_node = Node::new(&["button", "iro-icon-button"]).flag("data-popup-open", open);
        let field = Node::new(&["span", "iro-text-field", "iro-time-field"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .has(input.clone())
            .has(clock_node)
            // shortcut: the web's `:has(> .iro-text-field-slot:last-child > .iro-icon-button)` takes two steps, which
            // the cascade's `:has()` doesn't; its one declaration is set here until it does.
            .style("padding-right", "var(--iro-space-1)")
            .style("width", format!("{}px", self.width));
        let l = Looks::of(within.computed(), field.clone());
        let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
        let inp = l.part(input);

        // The parts, in the input's font with even digits; the one being typed in is filled with the accent.
        // shortcut: the web lights it with `::-webkit-datetime-edit-*-field:focus`, which the cascade has no node
        // for; the same declarations are set on a node of its own here.
        let lit = inp.rest.child(
            Node::new(&["span", "iro-time-part"])
                .style("color", "var(--iro-on-accent)")
                .style("background-color", "var(--iro-accent)")
                .style("border-radius", "var(--iro-radius-xs)"),
        );
        let face = digits(&inp.rest);
        let (ink_on, ink_off) = (
            ink(&inp.rest, "color"),
            ink(&inp.rest.child(inp.rest.node().pseudo("placeholder")), "color"),
        );
        let (lit_ink, lit_fill) = (ink(&lit, "color"), ink(&lit, "background-color"));
        let lit_r = lit.length("border-radius", 0.0).unwrap_or(2.0);
        let mut headless_field = headless::TimeField::new(self.state)
            .key(self.key.clone())
            .hour_12(self.twelve)
            .show_seconds(self.seconds)
            .invalid(self.invalid)
            .disabled(self.disabled)
            .container(row().grow(1.0).min_w(0.0).items_center())
            .render_separator(move |_| text(":").font(face).color(ink_on).unselectable().a11y_hidden())
            .render_segment({
                let face = digits(&inp.rest);
                move |seg| {
                    let words = text(seg.display.to_string()).font(face);
                    let (c, fill) = if seg.active {
                        (lit_ink, Some(lit_fill))
                    } else if seg.placeholder {
                        (ink_off, None)
                    } else {
                        (ink_on, None)
                    };
                    let part = row().child(words.color(c));
                    match fill {
                        Some(f) => part.fill(f).radius(lit_r),
                        None => part,
                    }
                }
            });
        if let Some(t) = self.min {
            headless_field = headless_field.min(t);
        }
        if let Some(t) = self.max {
            headless_field = headless_field.max(t);
        }
        if let Some(name) = &self.label {
            headless_field = headless_field.label(name.clone());
        }

        // The clock, in the slot at the end.
        let slot = l.part(Node::new(&["span", "iro-text-field-slot"]));
        let clock = IconButton::new(&icons::CLOCK, self.open_label.clone())
            .size(IconSize::Xs)
            .tooltip(false)
            .disabled(self.disabled)
            .key(format!("{}-clock", self.key))
            .build(&slot.rest);

        // The list, in a popover with the time field's own padding.
        let positioner = within
            .computed()
            .child(Node::new(&["div", "iro-positioner", "iro-positioner-gap"]));
        let panel = Looks::of(
            &positioner,
            Node::new(&["div", "iro-popup", "iro-popover", "iro-time-popover"]),
        );
        let pop = Popover::new(format!("{}-list", self.key))
            .open(open)
            .label(self.open_label.clone())
            .floating(FloatingPlacement::new(Placement::BottomEnd).gap(OFFSET));
        let list = List {
            key: &self.key,
            value: self.state.value(),
            seconds: self.seconds,
            twelve: self.twelve,
            min: self.min,
            max: self.max,
        };
        let (headless_field, clock, pop, columns) = match self.wire.filter(|_| !self.disabled) {
            Some(wire) => wire(Parts {
                field: headless_field,
                clock,
                pop,
                panel: &panel.rest,
                list,
            }),
            None => {
                let columns = time_list::build::<()>(&panel.rest, &list, None);
                (headless_field, clock, pop, columns)
            }
        };
        let pop = if open {
            pop.content(decorate(col(), &panel).child(columns))
        } else {
            pop
        };
        let clock = decorate(row(), &slot).child(pop.trigger(clock).build(layer));
        let root = decorate(row(), &l)
            .items_center()
            .gap(gap)
            .child(
                decorate(row(), &inp)
                    .grow(1.0)
                    .min_w(0.0)
                    .items_center()
                    .child(headless_field.build()),
            )
            .child(clock);
        field_ring::focus_within(
            field_ring::FieldId::new(&self.key, self.state),
            within.computed(),
            field,
            &l,
            root,
        )
    }
}
