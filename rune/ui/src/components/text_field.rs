//! TextField: a one-line text input, with optional content before and after the text (an icon, a unit), a clear
//! button while it has text, and valid and invalid outlines. Mirrors `web/src/components/text-field/TextField.tsx`.

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, Icon, TextEdit, Tx, row, text, text_input};

use super::glyph;
use super::{IconButton, IconSize, Size};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// Wires the clear button's press, typed on the app's state.
type Clear<'a> = Box<dyn FnOnce(IconButton, Rc<str>) -> IconButton + 'a>;

/// Wires a search field's own cross, typed on the app's state.
type Cancel<'a> = Box<dyn FnOnce(El, Rc<str>) -> El + 'a>;

/// A text input in the style's field look. The app keeps the text in a `TextEdit` and lends it through `on_edit`.
pub struct TextField<'a> {
    edit: &'a TextEdit,
    key: String,
    size: Size,
    placeholder: Option<String>,
    label: Option<String>,
    start: Option<&'static Icon>,
    end: Option<String>,
    end_icon: Option<&'static Icon>,
    invalid: bool,
    valid: bool,
    mono: bool,
    disabled: bool,
    bind: Option<Box<dyn FnOnce(El) -> El + 'a>>,
    clear: Option<Clear<'a>>,
    clear_label: String,
    search: Option<Cancel<'a>>,
}

impl<'a> TextField<'a> {
    /// A field over `edit`, keyed `key` (its focus and caret live on the key).
    pub fn new(key: impl Into<String>, edit: &'a TextEdit) -> TextField<'a> {
        TextField {
            edit,
            key: key.into(),
            size: Size::Md,
            placeholder: None,
            label: None,
            start: None,
            end: None,
            end_icon: None,
            invalid: false,
            valid: false,
            mono: false,
            disabled: false,
            bind: None,
            clear: None,
            clear_label: "Clear".into(),
            search: None,
        }
    }

    /// Binds it to the `TextEdit` in the app's state, so typing changes it.
    pub fn on_edit<S: 'static>(mut self, f: impl for<'b> Fn(&'b mut S) -> &'b mut TextEdit + 'static) -> TextField<'a> {
        let before = self.bind.take();
        self.bind = Some(Box::new(move |e| {
            match before {
                Some(b) => b(e),
                None => e,
            }
            .on_edit(f)
        }));
        self
    }

    /// `f` hears Enter and the focus leaving the field: where a field takes what's typed only once it's done.
    pub fn on_commit<S: 'static>(mut self, f: impl Fn(&mut S, &mut Tx) + Clone + 'static) -> TextField<'a> {
        let before = self.bind.take();
        self.bind = Some(Box::new(move |e| {
            let blur = f.clone();
            let e = match before {
                Some(b) => b(e),
                None => e,
            };
            e.on_submit(f).on_focus_change(move |s: &mut S, on, tx: &mut Tx| {
                if !on {
                    blur(s, tx);
                }
            })
        }));
        self
    }

    /// Lets what typing changes elsewhere move on its own transitions, where an edit's changes otherwise land at once:
    /// a list the field filters, whose rows fold away as the web's do. The typed text itself stays immediate.
    pub fn reflows(mut self) -> TextField<'a> {
        let before = self.bind.take();
        self.bind = Some(Box::new(move |e| {
            match before {
                Some(b) => b(e),
                None => e,
            }
            .animate_edit_layout()
        }));
        self
    }

    /// Shows a clear button while it has text; `f` empties it. The focus stays in the field.
    pub fn on_clear<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> TextField<'a> {
        self.clear = Some(Box::new(move |b, key| {
            b.on_press(move |s: &mut S, tx: &mut Tx| {
                f(s);
                tx.focus(key.to_string(), false);
            })
        }));
        self
    }

    /// A search field (the web's `type="search"`): while it has text, its own small cross at the end, in the quiet
    /// text color; `f` empties it and the focus stays in the field. A field with `on_clear` shows that button instead.
    pub fn search<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> TextField<'a> {
        self.search = Some(Box::new(move |e, key| {
            e.on_press(move |s: &mut S, tx: &mut Tx| {
                f(s);
                tx.focus(key.to_string(), false);
            })
        }));
        self
    }

    /// The clear button's accessible name (default "Clear").
    pub fn clear_label(mut self, l: impl Into<String>) -> TextField<'a> {
        self.clear_label = l.into();
        self
    }

    pub fn size(mut self, s: Size) -> TextField<'a> {
        self.size = s;
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> TextField<'a> {
        self.placeholder = Some(p.into());
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> TextField<'a> {
        self.label = Some(l.into());
        self
    }

    /// An icon before the text (a search glass).
    pub fn start(mut self, i: &'static Icon) -> TextField<'a> {
        self.start = Some(i);
        self
    }

    /// Text after it (a unit).
    pub fn end(mut self, t: impl Into<String>) -> TextField<'a> {
        self.end = Some(t.into());
        self
    }

    /// An icon after it.
    pub fn end_icon(mut self, i: &'static Icon) -> TextField<'a> {
        self.end_icon = Some(i);
        self
    }

    /// Marks it wrong.
    pub fn invalid(mut self, on: bool) -> TextField<'a> {
        self.invalid = on;
        self
    }

    /// Marks it confirmed good (a folder that exists): a green outline.
    pub fn valid(mut self, on: bool) -> TextField<'a> {
        self.valid = on;
        self
    }

    /// Monospace text: paths, ids, code.
    pub fn mono(mut self, on: bool) -> TextField<'a> {
        self.mono = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> TextField<'a> {
        self.disabled = on;
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let input = Node::new(&["input", "iro-text-field-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        let clears = self.clear.is_some() && !self.edit.text.is_empty() && !self.disabled;
        let mut field = Node::new(&["span", "iro-text-field"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .flag("data-valid", self.valid && !self.invalid)
            .flag("data-mono", self.mono)
            .has(input.clone());
        if clears && self.end.is_none() && self.end_icon.is_none() {
            // shortcut: the web's `:has(> .iro-text-field-slot:last-child > .iro-icon-button)` takes two steps, which
            // the cascade's `:has()` doesn't; its one declaration is set here until it does.
            field = field.style("padding-right", "var(--iro-space-1)");
        }
        let l = Looks::of(within.computed(), field.clone());
        let mut root = decorate(row(), &l);
        let slot = |root: &Looks| root.part(Node::new(&["span", "iro-text-field-slot"]));
        if let Some(i) = self.start {
            let s = slot(&l);
            root = root.child(decorate(row(), &s).child(glyph(&s, &["svg", "iro-icon"], i, 16.0)));
        }
        let inp = l.part(input);
        let style = font(&inp.rest);
        let mut field_el = text_input(self.edit, style)
            .key(self.key.clone())
            .single_line()
            .grow(1.0)
            .min_w(0.0)
            .color(ink(&inp.rest, "color"))
            // `caret-color: auto` (or none set) is the text's color.
            .selection_color(ink(&inp.rest, "--iro-selection"))
            .caret_color(
                inp.rest
                    .color("caret-color")
                    .map_or_else(|| ink(&inp.rest, "color"), crate::paint::color),
            )
            .no_focus_ring()
            .disabled(self.disabled);
        if let Some(p) = &self.placeholder {
            let ph = inp.rest.child(inp.rest.node().pseudo("placeholder"));
            field_el = field_el.placeholder(p.clone(), ink(&ph, "color"));
        }
        if let Some(name) = self.label.or(self.placeholder) {
            field_el = field_el.label(name);
        }
        if let Some(bind) = self.bind
            && !self.disabled
        {
            field_el = bind(field_el);
        }
        root = root.child(field_el);
        // The search field's own cross sits at the input's end, as the browser's does (`text-field.css`).
        if let Some(cancel) = self
            .search
            .filter(|_| self.clear.is_none() && !self.edit.text.is_empty() && !self.disabled)
        {
            let size = style.size * 0.65;
            let space = |n: &str| inp.rest.length(n, 0.0).unwrap_or(0.0);
            // shortcut: the cross stays in `--iro-fg-3`, where the web's darkens to `--iro-fg` under the pointer; add
            // that once Rune tints a glyph on hover.
            let cross = glyph(&inp, &["svg", "iro-icon"], &icons::CLOSE, size).color(ink(&inp.rest, "--iro-fg-3"));
            let button = row()
                .key(format!("{}-cancel", self.key))
                .ml(space("--iro-space-2"))
                .mr(space("--iro-space-1"))
                .w(size)
                .h(size)
                .child(cross)
                .role("button")
                .label(self.clear_label.clone());
            root = root.child(cancel(button, Rc::from(self.key.as_str())));
        }
        if let Some(t) = self.end {
            let s = slot(&l);
            root = root.child(decorate(row(), &s).child(text(t).font(font(&s.rest)).color(ink(&s.rest, "color"))));
        }
        if let Some(clear) = self.clear.filter(|_| clears) {
            // The button sits as far from the field's top, bottom and end as the field's padding (`--field-h`).
            let s = slot(&l);
            let button = IconButton::new(&icons::CLOSE, self.clear_label.clone())
                .size(IconSize::Xs)
                .tooltip(false)
                .key(format!("{}-clear", self.key));
            let button = clear(button, Rc::from(self.key.as_str())).build(&s.rest);
            root = root.child(decorate(row(), &s).child(button));
        }
        if let Some(i) = self.end_icon {
            let s = slot(&l);
            root = root.child(decorate(row(), &s).child(glyph(&s, &["svg", "iro-icon", "iro-glyph"], i, 16.0)));
        }
        // `:focus-within`, while the input inside has focus.
        super::field_ring::focus_within(
            super::field_ring::FieldId::new(&self.key, self.edit),
            within.computed(),
            field,
            &l,
            root,
        )
    }
}
