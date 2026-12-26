//! MultiSelect: pick any number of options from a list you can type into. It opens and searches like Select, stays
//! open while picking, and the field shows the picks joined with commas. An optional first row clears every pick.
//! Backspace in the empty search takes the last pick off. Mirrors `web/src/components/multi-select/MultiSelect.tsx`.
//!
//! As in Select, Rune's combobox puts its search field in the popup; the popup opens over the field with its search
//! field where the field's text is.

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, Tx, col, row, text, text_input};
use rune_headless::{
    Combobox, ComboboxFilter, ComboboxOption, ComboboxOptionState, ComboboxState, FloatingPlacement, Placement,
};

use super::popup_rows::{self, Row};
use super::select::matches_all_words;
use super::{SelectOption, Size, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// The list's distance from the field (`MultiSelect.tsx`'s `OFFSET`).
const OFFSET: f32 = 4.0;
/// The clear row's value; no option can have it.
const CLEAR: &str = "\u{0}clear";

type Change<S> = Rc<dyn Fn(&mut S, Vec<String>, &mut Tx)>;

/// Builds the combobox once the app's state is known: it takes the drawn parts and the layer.
type Wire<'a> = Box<dyn FnOnce(Parts, &mut Vec<El>) -> El + 'a>;

/// A searchable dropdown that picks several options. The app keeps its open state and query in a `ComboboxState`.
pub struct MultiSelect<'a> {
    key: String,
    options: &'a [SelectOption],
    value: &'a [String],
    state: &'a ComboboxState,
    placeholder: String,
    clear_label: Option<String>,
    empty: String,
    label: Option<String>,
    size: Size,
    invalid: bool,
    disabled: bool,
    width: f32,
    wire: Option<Wire<'a>>,
}

/// What `build` hands the combobox once the app's state type is known.
struct Parts {
    key: String,
    options: Vec<ComboboxOption>,
    selected: Vec<String>,
    name: String,
    disabled: bool,
    invalid: bool,
    trigger: El,
    search: El,
    surface: El,
    list: El,
    empty: El,
    gap: f32,
    render: Box<dyn Fn(ComboboxOptionState<'_>) -> El>,
}

impl<'a> MultiSelect<'a> {
    pub fn new(
        key: impl Into<String>,
        options: &'a [SelectOption],
        value: &'a [String],
        state: &'a ComboboxState,
    ) -> MultiSelect<'a> {
        MultiSelect {
            key: key.into(),
            options,
            value,
            state,
            placeholder: "None".into(),
            clear_label: None,
            empty: "No matches".into(),
            label: None,
            size: Size::Md,
            invalid: false,
            disabled: false,
            width: 240.0,
            wire: None,
        }
    }

    /// Where its state lives in the app's state, and what to do with the new picks (in the order they were picked).
    /// Without it, it only shows its value.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut ComboboxState + 'static,
        change: impl Fn(&mut S, Vec<String>, &mut Tx) + 'static,
    ) -> MultiSelect<'a> {
        let snapshot = self.state;
        let value: Vec<String> = self.value.to_vec();
        let change: Change<S> = Rc::new(change);
        self.wire = Some(Box::new(move |p: Parts, layer: &mut Vec<El>| {
            let words = ComboboxFilter::predicate(|o: &ComboboxOption, q: &str| matches_all_words(&o.label, q));
            let render = p.render;
            Combobox::new(p.key, snapshot, &p.options, state)
                .label(p.name)
                .multiple(true)
                .close_on_choose(false)
                .selected(p.selected)
                .disabled(p.disabled)
                .invalid(p.invalid)
                .filter_mode(words)
                .floating(FloatingPlacement::new(Placement::BottomStart).gap(p.gap).flip(false))
                .trigger(p.trigger)
                .search_input(p.search)
                .surface(p.surface)
                .list_container(p.list)
                .empty_content(p.empty)
                .render_option(render)
                .on_choose(move |s: &mut S, id: &str, tx: &mut Tx| change(s, toggled(&value, id), tx))
                .build(layer)
        }));
        self
    }

    /// Shown while nothing is picked (default "None").
    pub fn placeholder(mut self, p: impl Into<String>) -> MultiSelect<'a> {
        self.placeholder = p.into();
        self
    }

    /// A first row that clears every pick ("All file types"), checked while nothing is picked.
    pub fn clear_label(mut self, l: impl Into<String>) -> MultiSelect<'a> {
        self.clear_label = Some(l.into());
        self
    }

    /// Shown when typing matches nothing.
    pub fn empty_text(mut self, t: impl Into<String>) -> MultiSelect<'a> {
        self.empty = t.into();
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> MultiSelect<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn size(mut self, s: Size) -> MultiSelect<'a> {
        self.size = s;
        self
    }

    pub fn invalid(mut self, on: bool) -> MultiSelect<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> MultiSelect<'a> {
        self.disabled = on;
        self
    }

    /// Its width in points (default 240), which its list opens at least as wide as (see `Select::width`).
    pub fn width(mut self, w: f32) -> MultiSelect<'a> {
        self.width = w;
        self
    }

    /// The field in place, and its list in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.state.is_open() && !self.disabled && self.wire.is_some();
        let picked: Vec<&SelectOption> = self.options.iter().filter(|o| self.value.contains(&o.value)).collect();
        let shown = if picked.is_empty() {
            self.clear_label.clone().unwrap_or_default()
        } else {
            picked.iter().map(|o| o.label.as_str()).collect::<Vec<_>>().join(", ")
        };
        let input = Node::new(&["input", "iro-select-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        let field = Node::new(&["div", "iro-select"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .flag("data-popup-open", open)
            .has(input.clone())
            .style("width", format!("{}px", self.width));
        let l = Looks::of(within.computed(), field);
        let typed = l.part(input);
        let placeholder_ink = ink(&typed.rest.child(typed.rest.node().pseudo("placeholder")), "color");

        // The field: the picks, or the search glass while open (the search field lies over it then).
        let mut trigger = popup_rows::field_focus(decorate(row(), &l), &l);
        let glass = l.part(Node::new(&["span", "iro-select-search"]));
        if open {
            // The glass lies over the field's padding, as its `position: absolute` puts it.
            let left = l.rest.length("padding-left", 0.0).unwrap_or(0.0);
            let size = glass
                .rest
                .child(Node::new(&["svg", "iro-glyph"]))
                .length("width", 0.0)
                .unwrap_or(14.0);
            trigger = trigger.child(
                decorate(row(), &glass)
                    .absolute(left, 0.0)
                    .h_frac(1.0)
                    .items_center()
                    .child(glyph(&glass, &["svg", "iro-icon", "iro-glyph"], &icons::SEARCH, size)),
            );
            trigger = trigger.child(row().grow(1.0));
        } else {
            let (words, color) = if shown.is_empty() {
                (self.placeholder.clone(), placeholder_ink)
            } else {
                (shown.clone(), ink(&typed.rest, "color"))
            };
            trigger = trigger.child(
                text(words)
                    .font(font(&typed.rest))
                    .color(color)
                    .truncate()
                    .grow(1.0)
                    .min_w(0.0),
            );
        }
        let chevron = l.part(Node::new(&["button", "iro-select-icon"]));
        let svg = chevron.rest.child(Node::new(&["svg", "iro-icon", "iro-glyph"]));
        trigger = trigger.child(decorate(row(), &chevron).child(popup_rows::rotated(
            glyph(&chevron, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_DOWN, 15.0),
            &svg,
        )));
        let name = self.label.clone().unwrap_or_else(|| self.placeholder.clone());
        let Some(wire) = self.wire else {
            return trigger
                .role("combobox")
                .label(name)
                .disabled(self.disabled)
                .focusable(!self.disabled);
        };

        // The search field, over the field's text: where the open field's input starts, before the chevron.
        let px = |c: &iro_style::Computed, p: &str| c.length(p, 0.0).unwrap_or(0.0);
        let height = l.rest.length("height", 0.0).unwrap_or(32.0);
        let border = px(&l.rest, "border-left-width");
        let gap = px(&l.rest, "column-gap");
        let left = border + px(&l.rest, "padding-left") + px(&typed.rest, "padding-left");
        let right = border + px(&l.rest, "padding-right") + chevron.rest.length("width", 0.0).unwrap_or(24.0) + gap;
        let style = font(&typed.rest);
        let line = if style.line_height > 0.0 {
            style.line_height
        } else {
            style.size * 1.25
        };
        let hint = if shown.is_empty() {
            self.placeholder.clone()
        } else {
            shown.clone()
        };
        let search = text_input(self.state.search(), style)
            .single_line()
            .key("search")
            .w((self.width - left - right).max(0.0))
            .h(line)
            .mt((height - line) / 2.0)
            .mb((height - line) / 2.0)
            .ml(left)
            .color(ink(&typed.rest, "color"))
            .selection_color(ink(&typed.rest, "--iro-selection"))
            .caret_color(
                typed
                    .rest
                    .color("caret-color")
                    .map_or_else(|| ink(&typed.rest, "color"), crate::paint::color),
            )
            .placeholder(hint, placeholder_ink)
            .no_focus_ring();

        // The list, under the field.
        let s = popup_rows::surface(&l.rest, &["div", "iro-popup"], self.width, true);
        let list = s.el.mt(OFFSET);
        let empty_node = Looks::of(&s.popup.rest, Node::new(&["div", "iro-popup-empty"]));
        let empty = decorate(row(), &empty_node).child(
            text(self.empty.clone())
                .font(font(&empty_node.rest))
                .color(ink(&empty_node.rest, "color")),
        );

        // The rows: the clear row first, then the options; a group's heading before its first shown row.
        let mut all: Vec<SelectOption> = Vec::new();
        if let Some(c) = &self.clear_label {
            all.push(SelectOption::new(CLEAR, c.clone()));
        }
        all.extend(self.options.iter().cloned());
        let grouped = all.iter().any(|o| o.group.is_some());
        let query = self.state.search().text.clone();
        let shown_groups: Vec<Option<String>> = all
            .iter()
            .filter(|o| query.trim().is_empty() || matches_all_words(&o.label, &query))
            .map(|o| o.group.clone())
            .collect();
        let rows = s.rows.clone();
        let picked_ids: Vec<String> = picked.iter().map(|o| o.value.clone()).collect();
        let selected = if picked_ids.is_empty() && self.clear_label.is_some() {
            vec![CLEAR.to_string()]
        } else {
            self.value.to_vec()
        };
        let options: Vec<ComboboxOption> = all
            .iter()
            .map(|o| ComboboxOption::new(o.value.clone(), o.label.clone()).disabled(o.disabled))
            .collect();
        let render = Box::new(move |o: ComboboxOptionState<'_>| {
            let option = &all[o.option_index];
            let first = o.index == 0 || shown_groups.get(o.index - 1).cloned().flatten() != option.group;
            let parent = if grouped {
                popup_rows::group(&rows, option.group.is_some())
            } else {
                rows.clone()
            };
            let row_el = popup_rows::option(
                &parent,
                &Row {
                    label: &option.label,
                    icon: option.icon,
                    hint: option.hint.as_deref(),
                    selected: o.selected,
                    highlighted: o.active,
                    disabled: option.disabled,
                    clear: option.value == CLEAR,
                    slot: true,
                },
            );
            match option.group.as_deref().filter(|_| first) {
                Some(g) => col()
                    .child(popup_rows::group_label(&parent, g, o.index > 0))
                    .child(row_el),
                None => row_el,
            }
        });
        let parts = Parts {
            key: self.key,
            options,
            selected,
            name,
            disabled: self.disabled,
            invalid: self.invalid,
            trigger,
            search,
            surface: col(),
            list,
            empty,
            gap: -height,
            render,
        };
        wire(parts, layer)
    }
}

/// The picks after choosing `id`: the clear row empties them, another row goes in or out.
fn toggled(value: &[String], id: &str) -> Vec<String> {
    if id == CLEAR {
        return Vec::new();
    }
    if value.iter().any(|v| v == id) {
        value.iter().filter(|v| *v != id).cloned().collect()
    } else {
        value.iter().cloned().chain([id.to_string()]).collect()
    }
}
