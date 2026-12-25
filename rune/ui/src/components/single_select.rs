//! SingleSelect: pick one option from a list, with nothing to type. The button shows the pick; the list closes on
//! picking. Select is the same choice with type-to-filter. Mirrors
//! `web/src/components/single-select/SingleSelect.tsx` (Base UI's select) and the shared popup rows.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Tx, row, text};
use rune_headless::{FloatingPlacement, Placement, SelectState};

use super::popup_rows::{self, Row};
use super::{SelectOption, Size, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// The list's distance from the field (`SingleSelect.tsx`'s `OFFSET`).
const OFFSET: f32 = 4.0;

type Wire<'a> = Box<dyn FnOnce(headless::Select) -> headless::Select + 'a>;

/// A dropdown that picks one option. The app keeps whether it's open in a `SelectState`.
pub struct SingleSelect<'a> {
    key: String,
    options: &'a [SelectOption],
    value: Option<&'a str>,
    state: &'a SelectState,
    placeholder: String,
    label: Option<String>,
    size: Size,
    disabled: bool,
    width: f32,
    wire: Option<Wire<'a>>,
}

impl<'a> SingleSelect<'a> {
    pub fn new(key: impl Into<String>, options: &'a [SelectOption], state: &'a SelectState) -> SingleSelect<'a> {
        SingleSelect {
            key: key.into(),
            options,
            value: None,
            state,
            placeholder: "None".into(),
            label: None,
            size: Size::Md,
            disabled: false,
            width: 240.0,
            wire: None,
        }
    }

    /// The picked option's value.
    pub fn value(mut self, v: Option<&'a str>) -> SingleSelect<'a> {
        self.value = v;
        self
    }

    /// Where its state lives in the app's state, and what to do with a pick. Without it, it only shows its value.
    pub fn on_choose<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut SelectState + 'static,
        choose: impl Fn(&mut S, &str, &mut Tx) + Clone + 'static,
    ) -> SingleSelect<'a> {
        let snapshot = self.state;
        self.wire = Some(Box::new(move |h: headless::Select| {
            h.open_state(snapshot, state).on_choose(choose)
        }));
        self
    }

    /// Shown while nothing is picked (default "None").
    pub fn placeholder(mut self, p: impl Into<String>) -> SingleSelect<'a> {
        self.placeholder = p.into();
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> SingleSelect<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn size(mut self, s: Size) -> SingleSelect<'a> {
        self.size = s;
        self
    }

    pub fn disabled(mut self, on: bool) -> SingleSelect<'a> {
        self.disabled = on;
        self
    }

    /// Its width in points (default 240), which its list opens at least as wide as. Rune doesn't size an overlay to
    /// its anchor yet, so the list takes it from here (the web reads the field's own width).
    pub fn width(mut self, w: f32) -> SingleSelect<'a> {
        self.width = w;
        self
    }

    /// The button in place, and its list in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.state.is_open() && !self.disabled && self.wire.is_some();
        let picked = self.options.iter().find(|o| Some(o.value.as_str()) == self.value);
        let lead = picked
            .and_then(|o| o.icon)
            .map(|_| Node::new(&["span", "iro-select-lead"]));
        let mut field = Node::new(&["button", "iro-select"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-popup-open", open)
            .flag("data-disabled", self.disabled)
            .state(Ps::Disabled, self.disabled)
            .style("width", format!("{}px", self.width));
        if let Some(n) = &lead {
            field = field.has(n.clone());
        }
        let l = Looks::of(within.computed(), field);
        let mut trigger = popup_rows::field_focus(decorate(row(), &l), &l);
        if let (Some(n), Some(i)) = (lead, picked.and_then(|o| o.icon)) {
            let lead = l.part(n);
            trigger = trigger.child(decorate(row(), &lead).child(glyph(&lead, &["svg", "iro-icon"], i, 16.0)));
        }
        let value = l.part(Node::new(&["span", "iro-select-value"]));
        let words = match picked {
            Some(o) => text(o.label.clone())
                .font(font(&value.rest))
                .color(ink(&value.rest, "color")),
            None => {
                let ph = value.rest.child(Node::new(&["span", "iro-select-placeholder"]));
                text(self.placeholder.clone()).font(font(&ph)).color(ink(&ph, "color"))
            }
        };
        trigger = trigger.child(decorate(row(), &value).min_w(0.0).child(words.truncate()));
        let chevron = l.part(Node::new(&["span", "iro-select-icon"]));
        let svg = chevron.rest.child(Node::new(&["svg", "iro-icon", "iro-glyph"]));
        trigger = trigger.child(decorate(row(), &chevron).child(popup_rows::rotated(
            glyph(&chevron, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_DOWN, 15.0),
            &svg,
        )));
        let name = self.label.clone().unwrap_or_else(|| self.placeholder.clone());
        let h = list(&l.rest, &self.key, self.options, self.value, self.width, OFFSET)
            .label(name)
            .placeholder(self.placeholder.clone())
            .disabled(self.disabled)
            .trigger(trigger);
        match self.wire {
            Some(wire) => wire(h).build(layer),
            None => h.build(layer),
        }
    }
}

/// Rune's select over `options`, its list drawn in the shared popup rows under the field `field`. NativeSelect opens
/// the same list.
pub(crate) fn list(
    field: &Rc<Computed>,
    key: &str,
    options: &[SelectOption],
    value: Option<&str>,
    width: f32,
    offset: f32,
) -> headless::Select {
    let s = popup_rows::surface(field, &["div", "iro-popup", "iro-popup-list"], width, false);
    let grouped = options.iter().any(|o| o.group.is_some());
    let rows = s.rows.clone();
    let shown: Vec<SelectOption> = options.to_vec();
    let render_rows = rows.clone();
    let render = move |o: headless::SelectOptionState<'_>| {
        let option = &shown[o.index];
        let parent = if grouped {
            popup_rows::group(&render_rows, option.group.is_some())
        } else {
            render_rows.clone()
        };
        popup_rows::option(
            &parent,
            &Row {
                label: &option.label,
                icon: option.icon,
                hint: option.hint.as_deref(),
                selected: o.selected,
                highlighted: o.highlighted,
                disabled: o.disabled,
                slot: true,
                ..Row::default()
            },
        )
    };
    let render_group = move |i: usize, g: &str| popup_rows::group_label(&popup_rows::group(&rows, true), g, i > 0);
    headless::Select::new(key)
        .options(
            options
                .iter()
                .map(|o| {
                    let mut h = headless::SelectOption::new(o.value.clone(), o.label.clone()).disabled(o.disabled);
                    if let Some(g) = &o.group {
                        h = h.group(g.clone());
                    }
                    h
                })
                .collect::<Vec<_>>(),
        )
        .current(value)
        .floating(FloatingPlacement::new(Placement::BottomStart).gap(offset).flip(false))
        .popup_autofocus(true)
        .surface(s.el)
        .rows_container(rows_box())
        .render_option(render)
        .render_group(render_group)
}

/// The rows' own box inside the surface: a plain column, the surface holds the padding.
fn rows_box() -> El {
    rune::col().key("rows")
}
