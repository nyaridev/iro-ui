//! Autocomplete: a text field that suggests as you type (a city, a tag, a command) but takes any text. To limit the
//! value to the list, use Select, which also filters as you type. ↑ ↓ move, Enter takes the marked suggestion.
//! Mirrors `web/src/components/autocomplete/Autocomplete.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{AutoComplete, El, HasPopup, Icon, Key, TextEdit, Tx, row, text, text_input};
use rune_headless::{FloatingPlacement, Placement, Popover};

use super::popup_rows::{self, Row};
use super::select::matches_all_words;
use super::{Size, field_ring, glyph};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// The list's distance from the field (`Autocomplete.tsx`'s `OFFSET`).
const OFFSET: f32 = 4.0;

/// Wires the input and the rows to the app's state, once its type is known.
type Wire<'a> = Box<dyn FnOnce(El, Vec<(String, El)>, Popover) -> (El, Vec<El>, Popover) + 'a>;

/// What an Autocomplete keeps: the text, whether its list is open, and the suggestion the keys marked.
#[derive(Clone, Debug, Default)]
pub struct AutocompleteState {
    pub text: TextEdit,
    open: bool,
    active: Option<String>,
}

impl AutocompleteState {
    pub fn new(text: impl Into<String>) -> AutocompleteState {
        AutocompleteState {
            text: TextEdit::new(text),
            ..AutocompleteState::default()
        }
    }

    /// What's typed.
    pub fn value(&self) -> &str {
        &self.text.text
    }

    pub fn is_open(&self) -> bool {
        self.open
    }

    /// The suggestion the keys marked, while open.
    pub fn active(&self) -> Option<&str> {
        self.active.as_deref().filter(|_| self.open)
    }

    pub fn close(&mut self) {
        self.open = false;
        self.active = None;
    }

    /// Opens on what's typed, marking nothing.
    pub fn open(&mut self) {
        self.open = true;
        self.active = None;
    }

    /// Takes `suggestion` as the text and closes.
    pub fn take(&mut self, suggestion: &str) {
        self.text.replace_text(suggestion);
        self.close();
    }

    /// Moves the mark `by` rows through `shown` (the suggestions that match), round the ends; closed, it opens.
    fn step(&mut self, shown: &[String], by: isize) {
        if shown.is_empty() {
            return;
        }
        let n = shown.len() as isize;
        let at = self
            .active()
            .and_then(|a| shown.iter().position(|s| s == a))
            .map_or(if by > 0 { 0 } else { n - 1 }, |i| (i as isize + by).rem_euclid(n));
        self.open = true;
        self.active = Some(shown[at as usize].clone());
    }
}

/// The suggestions with every word typed (`matchesAllWords`).
fn matching(suggestions: &[String], typed: &str) -> Vec<String> {
    suggestions
        .iter()
        .filter(|s| matches_all_words(s, typed))
        .cloned()
        .collect()
}

/// A text field with suggestions.
pub struct Autocomplete<'a> {
    key: String,
    suggestions: &'a [&'a str],
    state: &'a AutocompleteState,
    placeholder: Option<String>,
    start: Option<&'static Icon>,
    empty: Option<String>,
    size: Size,
    disabled: bool,
    invalid: bool,
    label: Option<String>,
    width: f32,
    wire: Option<Wire<'a>>,
}

impl<'a> Autocomplete<'a> {
    pub fn new(key: impl Into<String>, suggestions: &'a [&'a str], state: &'a AutocompleteState) -> Autocomplete<'a> {
        Autocomplete {
            key: key.into(),
            suggestions,
            state,
            placeholder: None,
            start: None,
            empty: None,
            size: Size::Md,
            disabled: false,
            invalid: false,
            label: None,
            width: 240.0,
            wire: None,
        }
    }

    /// Where its state lives in the app's state, so typing and picking change it.
    pub fn on_edit<S: 'static>(
        mut self,
        lens: impl for<'b> Fn(&'b mut S) -> &'b mut AutocompleteState + Clone + 'static,
    ) -> Autocomplete<'a> {
        let all: Rc<[String]> = self.suggestions.iter().map(|s| s.to_string()).collect();
        let empty = self.empty.is_some();
        let key: Rc<str> = self.key.as_str().into();
        self.wire = Some(Box::new(move |input: El, rows: Vec<(String, El)>, pop: Popover| {
            let shown = {
                let all = all.clone();
                move |st: &AutocompleteState| matching(&all, st.value())
            };
            let input = input
                .on_edit({
                    let lens = lens.clone();
                    move |s: &mut S| &mut lens(s).text
                })
                // Typing opens the list on what matches; with nothing to show and no empty text, it stays shut.
                .on_input_change({
                    let (lens, shown) = (lens.clone(), shown.clone());
                    move |s: &mut S, _: &mut Tx| {
                        let st = lens(s);
                        if !st.value().is_empty() && (empty || !shown(st).is_empty()) {
                            st.open();
                        } else {
                            st.close();
                        }
                    }
                })
                .on_input_key({
                    let (lens, shown) = (lens.clone(), shown.clone());
                    move |s: &mut S, ev, _: &mut Tx| {
                        let st = lens(s);
                        match ev.key {
                            Key::Down | Key::Up => {
                                let by = if ev.key == Key::Down { 1 } else { -1 };
                                st.step(&shown(st), by);
                                true
                            }
                            Key::Enter => match st.active().map(str::to_string) {
                                Some(a) => {
                                    st.take(&a);
                                    true
                                }
                                None => false,
                            },
                            Key::Escape if st.is_open() => {
                                st.close();
                                true
                            }
                            _ => false,
                        }
                    }
                })
                .on_focus_change({
                    let lens = lens.clone();
                    move |s: &mut S, focused, _: &mut Tx| {
                        if !focused {
                            lens(s).close();
                        }
                    }
                });
            let rows = rows
                .into_iter()
                .map(|(word, r)| {
                    let (lens, key) = (lens.clone(), key.clone());
                    r.on_press(move |s: &mut S, tx: &mut Tx| {
                        lens(s).take(&word);
                        tx.focus(key.to_string(), false);
                    })
                    .focusable(false)
                    .role("option")
                })
                .collect();
            let pop = pop.on_close({
                let lens = lens.clone();
                move |s: &mut S| lens(s).close()
            });
            (input, rows, pop)
        }));
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> Autocomplete<'a> {
        self.placeholder = Some(p.into());
        self
    }

    /// An icon before the text: a search glass.
    pub fn start(mut self, i: &'static Icon) -> Autocomplete<'a> {
        self.start = Some(i);
        self
    }

    /// Shown when typing matches no suggestion; left out, the list just closes. Set it before `on_edit`.
    pub fn empty_text(mut self, t: impl Into<String>) -> Autocomplete<'a> {
        self.empty = Some(t.into());
        self
    }

    pub fn size(mut self, s: Size) -> Autocomplete<'a> {
        self.size = s;
        self
    }

    pub fn disabled(mut self, on: bool) -> Autocomplete<'a> {
        self.disabled = on;
        self
    }

    /// Marks it wrong; inside a Field with an error, pass it too.
    pub fn invalid(mut self, on: bool) -> Autocomplete<'a> {
        self.invalid = on;
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> Autocomplete<'a> {
        self.label = Some(l.into());
        self
    }

    /// Its width in points (default 240), which its list opens as wide as.
    pub fn width(mut self, w: f32) -> Autocomplete<'a> {
        self.width = w;
        self
    }

    /// The field in place, and its list in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let input = Node::new(&["input", "iro-text-field-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(iro_style::Ps::Disabled, self.disabled);
        let field = Node::new(&["div", "iro-text-field", "iro-autocomplete"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .has(input.clone())
            .style("width", format!("{}px", self.width));
        let l = Looks::of(within.computed(), field.clone());
        let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
        let mut root = decorate(row(), &l).items_center().gap(gap);
        if let Some(i) = self.start {
            let s = l.part(Node::new(&["span", "iro-text-field-slot"]));
            root = root.child(decorate(row(), &s).child(glyph(&s, &["svg", "iro-icon"], i, 16.0)));
        }
        let inp = l.part(input);
        let mut field_el = text_input(&self.state.text, font(&inp.rest))
            .key(self.key.clone())
            .single_line()
            .grow(1.0)
            .min_w(0.0)
            .color(ink(&inp.rest, "color"))
            .selection_color(ink(&inp.rest, "--iro-selection"))
            .caret_color(
                inp.rest
                    .color("caret-color")
                    .map_or_else(|| ink(&inp.rest, "color"), crate::paint::color),
            )
            .auto_complete(AutoComplete::List)
            .no_focus_ring()
            .disabled(self.disabled);
        if let Some(p) = &self.placeholder {
            let ph = inp.rest.child(inp.rest.node().pseudo("placeholder"));
            field_el = field_el.placeholder(p.clone(), ink(&ph, "color"));
        }
        if let Some(name) = self.label.clone().or(self.placeholder.clone()) {
            field_el = field_el.label(name);
        }

        // The rows that match what's typed; the marked one lit.
        let shown = matching(
            &self.suggestions.iter().map(|s| s.to_string()).collect::<Vec<_>>(),
            self.state.value(),
        );
        let open = self.state.is_open() && !self.disabled && self.wire.is_some();
        let s = popup_rows::surface(
            &l.rest,
            &["div", "iro-popup", "iro-autocomplete-popup"],
            self.width,
            false,
        );
        let rows: Vec<(String, El)> = shown
            .iter()
            .map(|word| {
                let r = Row {
                    label: word,
                    highlighted: self.state.active() == Some(word.as_str()),
                    ..Row::default()
                };
                let el = popup_rows::option(&s.rows, &r).key(format!("{}-option-{word}", self.key));
                (word.clone(), el)
            })
            .collect();
        let pop = Popover::new(self.key.clone())
            .open(open && (!shown.is_empty() || self.empty.is_some()))
            .modal(false)
            .focus_return(false)
            .role("listbox")
            .has_popup(Some(HasPopup::Listbox))
            .floating(FloatingPlacement::new(Placement::BottomStart).gap(OFFSET).flip(false));
        let (field_el, rows, pop) = match self.wire.filter(|_| !self.disabled) {
            Some(wire) => wire(field_el, rows, pop),
            None => (field_el, rows.into_iter().map(|(_, r)| r).collect(), pop),
        };
        let mut list = s.el.preserve_focus_on_press(true);
        if shown.is_empty()
            && let Some(e) = &self.empty
        {
            let empty = Looks::of(&s.popup.rest, Node::new(&["div", "iro-popup-empty"]));
            list = list.child(
                decorate(row(), &empty).child(text(e.clone()).font(font(&empty.rest)).color(ink(&empty.rest, "color"))),
            );
        }
        let list = list.children(rows);
        root = root.child(field_el.expanded(open));
        let trigger = field_ring::focus_within(
            field_ring::FieldId::new(&self.key, self.state),
            within.computed(),
            field,
            &l,
            root,
        );
        pop.trigger(trigger).content(list).build(layer)
    }
}
