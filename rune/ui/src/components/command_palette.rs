//! CommandPalette: a search field over a grouped list of things to jump to or do (Ctrl K), in a window near the top.
//! Mirrors `web/src/components/command-palette/CommandPalette.tsx` (a Base UI dialog holding an autocomplete with
//! its list inline). With no query each group shows its first few entries; typing keeps the entries whose label,
//! keywords, group or hint contain every word. ↑ ↓ move, Enter picks, Esc and a press outside close it.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, Icon, Key, KeyEvent, ScrollSpec, TextEdit, Tx, col, el, row, text, text_input};

use super::glyph;
use super::menu::kbd;
use super::select::matches_all_words;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

const PER_GROUP_EMPTY: usize = 6;
const MAX_SHOWN: usize = 60;

/// One entry: what it says, the heading it's listed under, and what else finds it.
#[derive(Clone, Debug, Default)]
pub struct PaletteItem {
    /// Unique across the items.
    pub id: String,
    pub label: String,
    /// The heading it's listed under: "Pages", "Files", "Actions".
    pub group: String,
    pub icon: Option<&'static Icon>,
    /// Muted text after the label: a folder, "Settings page".
    pub hint: Option<String>,
    /// Its shortcut, shown at the end: `["Ctrl", "G"]`.
    pub keys: Vec<String>,
    /// More words that should find it.
    pub keywords: Option<String>,
}

impl PaletteItem {
    pub fn new(id: impl Into<String>, label: impl Into<String>, group: impl Into<String>) -> PaletteItem {
        PaletteItem {
            id: id.into(),
            label: label.into(),
            group: group.into(),
            ..PaletteItem::default()
        }
    }

    pub fn icon(mut self, i: &'static Icon) -> PaletteItem {
        self.icon = Some(i);
        self
    }

    pub fn hint(mut self, h: impl Into<String>) -> PaletteItem {
        self.hint = Some(h.into());
        self
    }

    pub fn keys(mut self, keys: &[&str]) -> PaletteItem {
        self.keys = keys.iter().map(|k| k.to_string()).collect();
        self
    }

    pub fn keywords(mut self, k: impl Into<String>) -> PaletteItem {
        self.keywords = Some(k.into());
        self
    }

    /// Everything typing can match: the label, keywords, group and hint.
    fn search_text(&self) -> String {
        [
            self.label.as_str(),
            self.keywords.as_deref().unwrap_or(""),
            &self.group,
            self.hint.as_deref().unwrap_or(""),
        ]
        .join(" ")
    }
}

/// Whether the palette is open, what's typed, and the row marked. The app keeps one per palette.
#[derive(Clone, Debug, Default)]
pub struct PaletteState {
    pub open: bool,
    pub query: TextEdit,
    /// The row marked by the arrows or the pointer, with the query it was marked under: a new query marks the first.
    marked: Option<(String, String)>,
}

impl PaletteState {
    /// Opens it with an empty query.
    pub fn open(&mut self) {
        *self = PaletteState {
            open: true,
            ..PaletteState::default()
        };
    }

    pub fn close(&mut self) {
        self.open = false;
    }

    /// The marked row's place among `shown`: the one marked under this query, else the first.
    fn marked(&self, shown: &[PaletteItem]) -> Option<usize> {
        let mine = self
            .marked
            .as_ref()
            .filter(|(q, _)| *q == self.query.text)
            .and_then(|(_, id)| shown.iter().position(|i| i.id == *id));
        mine.or((!shown.is_empty()).then_some(0))
    }

    fn mark(&mut self, id: &str) {
        self.marked = Some((self.query.text.clone(), id.to_string()));
    }
}

/// The entries to show for `query`, grouped in order of each group's first appearance: with no query each group's
/// first few, else the matches.
fn shown(items: &[PaletteItem], query: &str) -> Vec<PaletteItem> {
    let picked: Vec<&PaletteItem> = if query.trim().is_empty() {
        let mut seen: Vec<&str> = Vec::new();
        items
            .iter()
            .filter(|item| {
                seen.push(&item.group);
                seen.iter().filter(|g| **g == item.group).count() <= PER_GROUP_EMPTY
            })
            .collect()
    } else {
        items
            .iter()
            .filter(|item| matches_all_words(&item.search_text(), query))
            .take(MAX_SHOWN)
            .collect()
    };
    let mut groups: Vec<&str> = Vec::new();
    for item in &picked {
        if !groups.contains(&item.group.as_str()) {
            groups.push(&item.group);
        }
    }
    groups
        .iter()
        .flat_map(|g| picked.iter().filter(move |i| i.group == *g).map(|i| (*i).clone()))
        .collect()
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut PaletteState>;
type Pick<S> = Rc<dyn Fn(&mut S, &PaletteItem)>;

/// What `build` hands the app's handlers once its state type is known: the dialog, the search field, and each row
/// with its entry, in list order.
type Wiring<'a> = Box<dyn FnOnce(headless::Dialog, El, Vec<(El, PaletteItem)>) -> (headless::Dialog, El, Vec<El>) + 'a>;

/// A modal search over commands and places, grouped. Shown while its state is open.
pub struct CommandPalette<'a> {
    key: String,
    state: &'a PaletteState,
    items: &'a [PaletteItem],
    placeholder: String,
    empty: String,
    label: String,
    wire: Option<Wiring<'a>>,
}

impl<'a> CommandPalette<'a> {
    pub fn new(key: impl Into<String>, state: &'a PaletteState, items: &'a [PaletteItem]) -> CommandPalette<'a> {
        CommandPalette {
            key: key.into(),
            state,
            items,
            placeholder: "Type a command or search…".into(),
            empty: "Nothing matches. Try fewer letters.".into(),
            label: "Command palette".into(),
            wire: None,
        }
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> CommandPalette<'a> {
        self.placeholder = p.into();
        self
    }

    /// What it says when nothing matches.
    pub fn empty_text(mut self, t: impl Into<String>) -> CommandPalette<'a> {
        self.empty = t.into();
        self
    }

    /// The dialog's name for screen readers (default "Command palette").
    pub fn label(mut self, l: impl Into<String>) -> CommandPalette<'a> {
        self.label = l.into();
        self
    }

    /// Where its state lives in the app's, and what a pick does (the palette has closed already).
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut PaletteState + 'static,
        pick: impl Fn(&mut S, &PaletteItem) + 'static,
    ) -> CommandPalette<'a> {
        let lens: Lens<S> = Rc::new(state);
        let pick: Pick<S> = Rc::new(pick);
        self.wire = Some(Box::new(move |d, search, rows| {
            let order: Rc<[PaletteItem]> = rows.iter().map(|(_, i)| i.clone()).collect();
            let (close, keys, chosen) = (lens.clone(), lens.clone(), pick.clone());
            let d = d.on_close(move |s: &mut S| close(s).close());
            // Keys typed into a focused field stay the field's, so the field reads the arrows and Enter first.
            let search = search.on_input_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
                let st = keys(s);
                let (at, n) = (st.marked(&order), order.len());
                let by = match k.key {
                    Key::Down => 1,
                    Key::Up => n.saturating_sub(1),
                    Key::Enter => {
                        let Some(i) = at else { return false };
                        st.close();
                        chosen(s, &order[i]);
                        return true;
                    }
                    _ => return false,
                };
                if let Some(i) = at {
                    st.mark(&order[(i + by) % n].id);
                }
                true
            });
            let edit = lens.clone();
            let search = search.on_edit(move |s: &mut S| &mut edit(s).query);
            let rows = rows
                .into_iter()
                .map(|(row, item)| {
                    let (hover, press, pick) = (lens.clone(), lens.clone(), pick.clone());
                    let id = item.id.clone();
                    row.on_hover_change(move |s: &mut S, on, _: &mut Tx| {
                        if on {
                            hover(s).mark(&id);
                        }
                    })
                    .on_press(move |s: &mut S| {
                        press(s).close();
                        pick(s, &item);
                    })
                })
                .collect();
            (d, search, rows)
        }));
        self
    }

    /// Mounts it in `layer` while open.
    pub fn build(mut self, within: &impl Within, layer: &mut Vec<El>) {
        if !self.state.open {
            return;
        }
        let page = within.computed();
        let shown = shown(self.items, &self.state.query.text);
        let marked = self.state.marked(&shown);
        let l = Looks::of(page, Node::new(&["div", "iro-palette"]));
        let space = |n: &str| l.rest.length(&format!("--iro-space-{n}"), 0.0).unwrap_or(0.0);

        // The search row: the glass, the field and the Esc key.
        let sr = l.part(Node::new(&["div", "iro-palette-search"]));
        let size = sr.rest.length("--iro-palette-search-icon", 0.0).unwrap_or(16.0);
        let input = sr.part(Node::new(&["input", "iro-palette-input"]));
        let ph = input.rest.child(input.rest.node().pseudo("placeholder"));
        let height = input.rest.length("height", 0.0).unwrap_or(48.0);
        let search = text_input(&self.state.query, font(&input.rest))
            .single_line()
            .key(format!("{}-search", self.key))
            .w_full()
            .color(ink(&input.rest, "color"))
            .selection_color(ink(&input.rest, "--iro-selection"))
            .caret_color(ink(&input.rest, "caret-color"))
            .placeholder(self.placeholder.clone(), ink(&ph, "color"))
            .label(self.label.clone())
            .no_focus_ring();

        // The rows, each keyed by its entry.
        // `flex: 1` would give the list no height of its own (Rune grows from nothing), so it shrinks instead.
        let list_l = l.part(Node::new(&["div", "iro-palette-list"]).style("flex-grow", "0"));
        let group = list_l.part(Node::new(&["div", "iro-palette-group"]));
        let later = list_l.part(Node {
            prev: Some(Box::new(Node::new(&["div", "iro-palette-group"]))),
            ..Node::new(&["div", "iro-palette-group"])
        });
        let rows: Vec<(El, PaletteItem)> = shown
            .iter()
            .enumerate()
            .map(|(i, item)| (self.row(&group, item, Some(i) == marked), item.clone()))
            .collect();
        let mut d = headless::Dialog::new(self.key.clone());
        let (search, rows) = match self.wire.take() {
            Some(wire) => {
                let (wired, search, rows) = wire(d, search, rows);
                d = wired;
                (search, rows)
            }
            None => (search, rows.into_iter().map(|(r, _)| r).collect()),
        };

        let mut panel = decorate(col(), &l)
            .w_full()
            .max_w(640.0)
            .shrink()
            .max_h(l.rest.length("max-height", 0.0).unwrap_or(620.0));
        panel = panel.child(
            decorate(row(), &sr)
                .child(glyph(&sr, &["svg"], &icons::SEARCH, size).w(size).h(size))
                .child(row().h(height).grow(1.0).items_center().child(search))
                .child(kbd(&sr, "Esc")),
        );
        if shown.is_empty() {
            let p = l.part(Node::new(&["p", "iro-palette-empty"]));
            panel = panel.child(
                decorate(row(), &p).justify_center().child(
                    text(self.empty.clone())
                        .font(font(&p.rest))
                        .color(ink(&p.rest, "color")),
                ),
            );
        } else {
            let head = group.part(Node::new(&["div", "iro-palette-label"]));
            let caps = head.rest.is("text-transform", "uppercase");
            let mut list = col();
            let mut rows = rows.into_iter();
            let mut at = 0;
            while at < shown.len() {
                let name = &shown[at].group;
                let size = shown[at..].iter().take_while(|i| i.group == *name).count();
                let words = if caps { name.to_uppercase() } else { name.clone() };
                let title = text(words).font(font(&head.rest)).color(ink(&head.rest, "color"));
                // A group after another takes `.iro-palette-group + .iro-palette-group`.
                let g =
                    decorate(col(), if at > 0 { &later } else { &group }).child(decorate(row(), &head).child(title));
                list = list.child(g.children(rows.by_ref().take(size)));
                at += size;
            }
            let list = decorate(col(), &list_l)
                .key(format!("{}-list", self.key))
                .shrink()
                .scroll(ScrollSpec::default())
                .child(list);
            let active = marked.map(|i| self.row_key(&shown[i]));
            panel = panel.child(headless::aria_listbox(
                list,
                Some(&self.label),
                None,
                false,
                active.as_deref(),
            ));
        }

        // The footer: the keys to move and open, and how many show.
        let foot = l.part(Node::new(&["footer", "iro-palette-footer"]));
        let words = |s: &str| {
            text(s.to_string())
                .font(font(&foot.rest))
                .color(ink(&foot.rest, "color"))
        };
        // The web's spaces between the keys and the words: a space of the footer's font.
        let space_w = foot.rest.font_size() * 0.26;
        let pair = |keys: &[&str], what: &str| {
            let caps = keys.iter().map(|k| kbd(&foot, k));
            row().items_center().gap(space_w).children(caps).child(words(what))
        };
        let count = if shown.is_empty() {
            String::new()
        } else {
            format!("{} shown", shown.len())
        };
        // The count's `margin-left: auto`: the pair before it takes the room.
        panel = panel.child(
            decorate(row(), &foot)
                .child(pair(&["↑", "↓"], "to move"))
                .child(pair(&["Enter"], "to open").grow(1.0))
                .child(words(&count)),
        );

        let top = l.rest.length("top", 0.0).unwrap_or(100.0);
        let place = col().w_full().h_full().items_center().pt(top).px(space("4"));
        let scrim = decorate(el(), &Looks::of(page, Node::new(&["div", "iro-dialog-backdrop"])));
        d.open(true)
            .scrim(scrim)
            .layer_box(place)
            .content(panel)
            .label(self.label)
            .build(layer);
    }

    fn row_key(&self, item: &PaletteItem) -> String {
        format!("{}-item-{}", self.key, item.id)
    }

    fn row(&self, group: &Looks, item: &PaletteItem, lit: bool) -> El {
        let r = group.part(Node::new(&["div", "iro-palette-item"]).flag("data-highlighted", lit));
        let icon = r.part(Node::new(&["span", "iro-palette-icon"]));
        let em = icon.rest.font_size() * 1.1;
        let mut e = decorate(row(), &r).key(self.row_key(item)).child(
            decorate(row(), &icon).items_center().justify_center().child(
                glyph(&icon, &["svg"], item.icon.unwrap_or(&icons::CHEVRON_RIGHT), em)
                    .w(em)
                    .h(em),
            ),
        );
        let span = |names: &[&'static str], words: &str, last: bool| {
            let s = r.part(Node::new(names));
            let t = text(words.to_string())
                .font(font(&s.rest))
                .color(ink(&s.rest, "color"))
                .truncate();
            // The keys' `margin-left: auto`: the last text takes the room before them.
            let b = decorate(row(), &s).shrink().child(t);
            if last { b.grow(1.0) } else { b }
        };
        e = e.child(span(&["span", "iro-palette-text"], &item.label, item.hint.is_none()));
        if let Some(h) = &item.hint {
            e = e.child(span(&["span", "iro-palette-hint"], h, true));
        }
        let ks = r.part(Node::new(&["span", "iro-palette-keys"]));
        let mut end = decorate(row(), &ks).children(item.keys.iter().map(|k| kbd(&ks, k)));
        let go = ks.part(Node::new(&["span", "iro-palette-go"]));
        if !go.rest.is("display", "none") {
            let s = go.rest.length("--iro-control-icon-sm", 0.0).unwrap_or(14.0);
            let arrow = glyph(&go, &["svg", "iro-glyph"], &icons::ARROW_RIGHT, s).w(s).h(s);
            end = end.child(decorate(row(), &go).child(arrow));
        }
        headless::aria_option(e.child(end), Some(&item.label), false, lit, false, None)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn items() -> Vec<PaletteItem> {
        let mut v: Vec<PaletteItem> = (0..8)
            .map(|i| PaletteItem::new(format!("p{i}"), format!("Page {i}"), "Pages"))
            .collect();
        v.insert(
            2,
            PaletteItem::new("theme", "Switch theme", "Actions").keywords("dark light"),
        );
        v.push(PaletteItem::new("budget", "budget.xlsx", "Files").hint("Spreadsheet"));
        v
    }

    #[test]
    fn with_no_query_each_group_shows_its_first_few_grouped_in_order() {
        let ids: Vec<String> = shown(&items(), " ").into_iter().map(|i| i.id).collect();
        assert_eq!(ids, ["p0", "p1", "p2", "p3", "p4", "p5", "theme", "budget"]);
    }

    #[test]
    fn typing_keeps_entries_with_every_word_in_label_keywords_group_or_hint() {
        let ids = |q: &str| -> Vec<String> { shown(&items(), q).into_iter().map(|i| i.id).collect() };
        assert_eq!(ids("dark"), ["theme"]);
        assert_eq!(ids("budget sheet"), ["budget"]);
        assert_eq!(ids("page 7"), ["p7"]);
        assert!(ids("nothing here").is_empty());
    }
}
