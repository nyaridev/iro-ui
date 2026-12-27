//! TagInput: a field that turns what's typed into tags. Enter or a comma adds one (a pasted list adds them all),
//! Backspace in the empty field removes the last, and each tag has a × of its own. Mirrors
//! `web/src/components/tag-input/TagInput.tsx`.

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, Key, TextEdit, Tx, row, text, text_input};

use super::{Size, field_ring, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// Wires the input's keys and each tag's × to the app's state, once its type is known.
type Wire<'a> = Box<dyn FnOnce(El, Vec<headless::Button>) -> (El, Vec<El>) + 'a>;

/// `tags` with the tags in `typed` added: split on commas, trimmed, skipping blanks and tags already there (in any
/// case), stopping at `max` (`tags.ts`'s `addTags`).
pub fn add_tags(tags: &[String], typed: &str, max: Option<usize>) -> Vec<String> {
    let mut next = tags.to_vec();
    for part in typed.split(',') {
        let tag = part.trim();
        if max.is_some_and(|m| next.len() >= m) {
            break;
        }
        if !tag.is_empty() && !next.iter().any(|t| t.to_lowercase() == tag.to_lowercase()) {
            next.push(tag.to_string());
        }
    }
    next
}

/// A field of removable tags. The app keeps the tags, and the text being typed in a `TextEdit`.
pub struct TagInput<'a> {
    key: String,
    tags: &'a [String],
    edit: &'a TextEdit,
    placeholder: Option<String>,
    max: Option<usize>,
    size: Size,
    disabled: bool,
    invalid: bool,
    label: Option<String>,
    remove_label: Rc<dyn Fn(&str) -> String>,
    wire: Option<Wire<'a>>,
}

impl<'a> TagInput<'a> {
    pub fn new(key: impl Into<String>, tags: &'a [String], edit: &'a TextEdit) -> TagInput<'a> {
        TagInput {
            key: key.into(),
            tags,
            edit,
            placeholder: None,
            max: None,
            size: Size::Md,
            disabled: false,
            invalid: false,
            label: None,
            remove_label: Rc::new(|tag| format!("Remove {tag}")),
            wire: None,
        }
    }

    /// Where the typed text lives in the app's state, and what to do with the new tags.
    pub fn on_change<S: 'static>(
        mut self,
        edit: impl for<'b> Fn(&'b mut S) -> &'b mut TextEdit + Clone + 'static,
        change: impl Fn(&mut S, Vec<String>, &mut Tx) + 'static,
    ) -> TagInput<'a> {
        let tags: Rc<[String]> = self.tags.into();
        let max = self.max;
        self.wire = Some(Box::new(move |input: El, removes: Vec<headless::Button>| {
            let change = Rc::new(change);
            // Adds what's typed and empties the field.
            let commit = {
                let (tags, edit, change) = (tags.clone(), edit.clone(), change.clone());
                Rc::new(move |s: &mut S, tx: &mut Tx| {
                    let typed = edit(s).text.clone();
                    edit(s).replace_text("");
                    let next = add_tags(&tags, &typed, max);
                    if next.len() != tags.len() {
                        change(s, next, tx);
                    }
                })
            };
            let input = input
                .on_edit(edit.clone())
                .on_input_key({
                    let (tags, edit, change, commit) = (tags.clone(), edit.clone(), change.clone(), commit.clone());
                    move |s: &mut S, ev, tx: &mut Tx| {
                        let typed = !edit(s).text.trim().is_empty();
                        match &ev.key {
                            Key::Enter | Key::Text(_) if typed && is_add(&ev.key) => {
                                commit(s, tx);
                                true
                            }
                            Key::Backspace if edit(s).text.is_empty() && !tags.is_empty() => {
                                change(s, tags[..tags.len() - 1].to_vec(), tx);
                                true
                            }
                            _ => false,
                        }
                    }
                })
                // A pasted list, or a comma that slipped past the keys, adds what's before it.
                .on_input_change({
                    let (edit, commit) = (edit.clone(), commit.clone());
                    move |s: &mut S, tx: &mut Tx| {
                        if edit(s).text.contains(',') {
                            commit(s, tx);
                        }
                    }
                })
                .on_focus_change({
                    let (edit, commit) = (edit.clone(), commit.clone());
                    move |s: &mut S, focused, tx: &mut Tx| {
                        if !focused && !edit(s).text.trim().is_empty() {
                            commit(s, tx);
                        }
                    }
                });
            let removes = removes
                .into_iter()
                .enumerate()
                .map(|(i, b)| {
                    let (tags, change) = (tags.clone(), change.clone());
                    b.on_press(move |s: &mut S, tx: &mut Tx| {
                        let mut next = tags.to_vec();
                        next.remove(i);
                        change(s, next, tx);
                    })
                    .build()
                })
                .collect();
            (input, removes)
        }));
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> TagInput<'a> {
        self.placeholder = Some(p.into());
        self
    }

    /// The most tags; the field stops taking more. Set it before `on_change`.
    pub fn max(mut self, m: usize) -> TagInput<'a> {
        self.max = Some(m);
        self
    }

    /// Small or medium (the web has no large one).
    pub fn size(mut self, s: Size) -> TagInput<'a> {
        self.size = s;
        self
    }

    pub fn disabled(mut self, on: bool) -> TagInput<'a> {
        self.disabled = on;
        self
    }

    /// Marks it wrong; inside a Field with an error, pass it too.
    pub fn invalid(mut self, on: bool) -> TagInput<'a> {
        self.invalid = on;
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> TagInput<'a> {
        self.label = Some(l.into());
        self
    }

    /// Names a tag's × button (default "Remove <tag>").
    pub fn remove_label(mut self, f: impl Fn(&str) -> String + 'static) -> TagInput<'a> {
        self.remove_label = Rc::new(f);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let input = Node::new(&["input", "iro-text-field-input", "iro-tag-input-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        let field = Node::new(&["div", "iro-text-field", "iro-tag-input"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .flag("data-disabled", self.disabled)
            .has(input.clone());
        let l = Looks::of(within.computed(), field.clone());
        let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
        // shortcut: on the web a click anywhere in the field's padding focuses the input; here only the input's own
        // box does. Wire the field's press to `tx.focus` when someone misses it.
        let mut root = decorate(row(), &l).flex_wrap().gap(gap).items_center();

        let mut chips = Vec::new();
        let mut removes = Vec::new();
        for (i, tag) in self.tags.iter().enumerate() {
            let (chip, remove) = self.chip(&l, i, tag);
            chips.push(chip);
            removes.extend(remove);
        }

        let inp = l.part(input);
        let mut field_el = text_input(self.edit, font(&inp.rest))
            .key(self.key.clone())
            .single_line()
            .grow(1.0)
            .flex_basis(inp.rest.length("flex-basis", 0.0).unwrap_or(96.0))
            .min_w(0.0)
            .h(inp.rest.length("height", 0.0).unwrap_or(24.0))
            .pl(inp.rest.length("padding-left", 0.0).unwrap_or(0.0))
            .pr(inp.rest.length("padding-right", 0.0).unwrap_or(0.0))
            .color(ink(&inp.rest, "color"))
            .selection_color(ink(&inp.rest, "--iro-selection"))
            .caret_color(
                inp.rest
                    .color("caret-color")
                    .map_or_else(|| ink(&inp.rest, "color"), crate::paint::color),
            )
            .no_focus_ring()
            .disabled(self.disabled);
        if let Some(p) = self.placeholder.as_ref().filter(|_| self.tags.is_empty()) {
            let ph = inp.rest.child(inp.rest.node().pseudo("placeholder"));
            field_el = field_el.placeholder(p.clone(), ink(&ph, "color"));
        }
        if let Some(name) = self.label.clone().or(self.placeholder.clone()) {
            field_el = field_el.label(name);
        }
        let (field_el, removes) = match self.wire.filter(|_| !self.disabled) {
            Some(wire) => wire(field_el, removes),
            None => (field_el, removes.into_iter().map(headless::Button::build).collect()),
        };
        let mut removes = removes.into_iter();
        for (chip, has_remove) in chips {
            root = root.child(match has_remove.then(|| removes.next()).flatten() {
                Some(r) => chip.child(r),
                None => chip,
            });
        }
        root = root.child(field_el);

        field_ring::focus_within(
            field_ring::FieldId::new(&self.key, self.edit),
            within.computed(),
            field,
            &l,
            root,
        )
    }

    /// One tag, drawn as the web's small Chip with a ×; the × comes back to be wired.
    // shortcut: Chip's look drawn here, as the TagInput wires each × into its own keys; use Chip once it can hand
    // back an unwired ×.
    fn chip(&self, field: &Looks, i: usize, tag: &str) -> ((El, bool), Option<headless::Button>) {
        let removable = !self.disabled;
        let parts = if removable { 2 } else { 1 };
        // The × sets no font, so it keeps the browser's own for a button, which its `0.9em` glyph is sized from.
        let remove = Node::new(&["button", "iro-chip-remove"])
            .nth(1, 2)
            .style("font-size", "13.3333px");
        let node = Node::new(&["span", "iro-chip"]).attr("data-size", Some("sm"));
        let node = if removable { node.has(remove.clone()) } else { node };
        let l = Looks::of(&field.rest, node.nth(i, self.tags.len() + 1));
        let mut main = Node::new(&["span", "iro-chip-main"]).nth(0, parts);
        if removable {
            // shortcut: `.iro-chip-main:has(+ .iro-chip-remove)` needs the `+` sibling, which the cascade doesn't
            // match; its one declaration is set here until it does.
            main = main.style("padding-right", "var(--iro-space-1)");
        }
        let m = l.part(main);
        let words = text(tag.to_string()).font(font(&m.rest)).color(ink(&m.rest, "color"));
        let chip = decorate(row(), &l)
            .items_center()
            .child(decorate(row(), &m).h_frac(1.0).items_center().child(words));
        let button = removable.then(|| {
            let r = Looks::of(&l.rest, remove);
            let x = glyph(&r, &["svg", "iro-icon", "iro-glyph"], &icons::CLOSE, 12.0);
            let content = decorate(row(), &r)
                .items_center()
                .justify_center()
                .child(x)
                .label((self.remove_label)(tag))
                .key(format!("{}-remove{i}", self.key));
            headless::Button::new(content)
        });
        ((chip, removable), button)
    }
}

/// Enter, or a typed comma: the keys that add what's typed.
fn is_add(key: &Key) -> bool {
    match key {
        Key::Enter => true,
        Key::Text(t) => t == ",",
        _ => false,
    }
}

#[cfg(test)]
mod tests {
    use super::add_tags;

    #[test]
    fn adds_trimmed_new_tags_up_to_the_limit() {
        let tags = vec!["ui".to_string()];
        assert_eq!(add_tags(&tags, " docs , UI,, api", None), ["ui", "docs", "api"]);
        assert_eq!(add_tags(&tags, "a, b, c", Some(2)), ["ui", "a"]);
        assert_eq!(add_tags(&tags, "  ", None), ["ui"]);
    }
}
