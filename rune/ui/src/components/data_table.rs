//! DataTable: rows of records in columns. Headers sort (ascending, descending, off), rows can be picked with
//! checkboxes, rows can open to show rows nested under them, and a footer can carry totals. With a `max_height` it
//! scrolls and the header stays put. The app keeps the sort, the picks and the open rows. Mirrors
//! `web/src/components/data-table/DataTable.tsx`.
//! shortcut: the columns share the room a grid's way (evenly past their content) where a browser's table shares it
//! by content width, and the box doesn't scroll sideways when they don't fit; match a table's sharing when a table
//! needs columns of very different widths.
//! shortcut: rows that open show at once, without the web's slide out from under their parent; add it once Rune
//! animates a row in.

mod rows;

pub use rows::{DataTableSort, ShownRow, SortDirection, SortValue, next_sort, shown_rows, sort_rows};

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, GridTrack, ScrollSpec, TxHandler, col, el, row, text};

use super::{Checkbox, Size, Skeleton, glyph};
use crate::paint::{Looks, anim, decorate, font, ink, own_focus_ring, transition};
use crate::{Within, headless, icons};

const LOADING_ROWS: usize = 5;

/// Where a column's cells sit: `End` for numbers, so their digits line up.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ColumnAlign {
    #[default]
    Start,
    Center,
    End,
}

impl ColumnAlign {
    fn name(self) -> Option<&'static str> {
        match self {
            ColumnAlign::Start => None,
            ColumnAlign::Center => Some("center"),
            ColumnAlign::End => Some("end"),
        }
    }
}

type Cell<'a, R> = Box<dyn Fn(&R, &Rc<Computed>) -> El + 'a>;
type Value<'a, R> = Box<dyn Fn(&R) -> SortValue + 'a>;
type Words<'a, R> = Box<dyn Fn(&R) -> String + 'a>;

/// One column: its heading, how a row's cell looks, and optionally how it sorts, aligns, sizes and totals.
pub struct DataTableColumn<'a, R> {
    id: String,
    header: String,
    cell: Cell<'a, R>,
    sort_value: Option<Value<'a, R>>,
    align: ColumnAlign,
    width: Option<f32>,
    footer: Option<String>,
}

impl<'a, R> DataTableColumn<'a, R> {
    /// A column whose cell is built in the cell's look (a badge, code).
    pub fn new(
        id: impl Into<String>,
        header: impl Into<String>,
        cell: impl Fn(&R, &Rc<Computed>) -> El + 'a,
    ) -> DataTableColumn<'a, R> {
        DataTableColumn {
            id: id.into(),
            header: header.into(),
            cell: Box::new(cell),
            sort_value: None,
            align: ColumnAlign::Start,
            width: None,
            footer: None,
        }
    }

    /// A column of words, in the cell's font and color.
    pub fn text(
        id: impl Into<String>,
        header: impl Into<String>,
        words: impl Fn(&R) -> String + 'a,
    ) -> DataTableColumn<'a, R> {
        DataTableColumn::new(id, header, move |r, c| words_in(c, &words(r)))
    }

    /// The value the column sorts by; without it the column doesn't sort.
    pub fn sort_by(mut self, value: impl Fn(&R) -> SortValue + 'a) -> DataTableColumn<'a, R> {
        self.sort_value = Some(Box::new(value));
        self
    }

    pub fn align(mut self, a: ColumnAlign) -> DataTableColumn<'a, R> {
        self.align = a;
        self
    }

    /// Its width in points.
    pub fn width(mut self, w: f32) -> DataTableColumn<'a, R> {
        self.width = Some(w);
        self
    }

    pub fn id(&self) -> &str {
        &self.id
    }

    /// `rows` sorted by this column's value, for an app that sorts the whole list and shows a page of it; as they
    /// were when the column doesn't sort.
    pub fn sort_rows<'r>(&self, rows: &[&'r R], direction: SortDirection) -> Vec<&'r R> {
        match &self.sort_value {
            Some(v) => sort_rows(rows, |r| v(r), direction),
            None => rows.to_vec(),
        }
    }

    /// The column's cell in the footer row: a total, a count.
    pub fn footer(mut self, f: impl Into<String>) -> DataTableColumn<'a, R> {
        self.footer = Some(f.into());
        self
    }
}

type SortTo = Rc<dyn Fn(Option<DataTableSort>) -> TxHandler>;
type PickTo = Rc<dyn Fn(Vec<String>, Checkbox) -> Checkbox>;
type OpenTo = Rc<dyn Fn(String) -> TxHandler>;
type SubRows<'a, R> = Box<dyn Fn(&'a R) -> &'a [R] + 'a>;

/// A table of rows that can sort, be picked, nest and total:
/// `DataTable::new("services", "Services", &columns, &rows, |r| r.id.clone()).build(look)`.
pub struct DataTable<'a, R> {
    key: String,
    label: String,
    columns: &'a [DataTableColumn<'a, R>],
    rows: &'a [R],
    row_key: Words<'a, R>,
    row_label: Option<Words<'a, R>>,
    sort: Option<&'a DataTableSort>,
    on_sort: Option<SortTo>,
    selected: Option<(&'a [String], PickTo)>,
    sub_rows: Option<SubRows<'a, R>>,
    expanded: &'a [String],
    on_open: Option<OpenTo>,
    empty: String,
    loading: bool,
    max_height: Option<f32>,
    size: Size,
}

impl<'a, R> DataTable<'a, R> {
    /// `label` names the table for screen readers; `row_key` gives each row (nested ones too) a key of its own.
    pub fn new(
        key: impl Into<String>,
        label: impl Into<String>,
        columns: &'a [DataTableColumn<'a, R>],
        rows: &'a [R],
        row_key: impl Fn(&R) -> String + 'a,
    ) -> DataTable<'a, R> {
        DataTable {
            key: key.into(),
            label: label.into(),
            columns,
            rows,
            row_key: Box::new(row_key),
            row_label: None,
            sort: None,
            on_sort: None,
            selected: None,
            sub_rows: None,
            expanded: &[],
            on_open: None,
            empty: "Nothing to show.".into(),
            loading: false,
            max_height: None,
            size: Size::Md,
        }
    }

    /// A row's name for screen readers, on its checkbox and open button (default: its key).
    pub fn row_label(mut self, f: impl Fn(&R) -> String + 'a) -> DataTable<'a, R> {
        self.row_label = Some(Box::new(f));
        self
    }

    /// The sort, and what to do when a header asks for another (`None` is unsorted).
    pub fn sort<S: 'static>(
        mut self,
        sort: Option<&'a DataTableSort>,
        f: impl Fn(&mut S, Option<DataTableSort>) + 'static,
    ) -> DataTable<'a, R> {
        let f = Rc::new(f);
        self.sort = sort;
        self.on_sort = Some(Rc::new(move |next| {
            let f = f.clone();
            TxHandler::new(move |s: &mut S, _: &mut rune::Tx| f(s, next.clone()))
        }));
        self
    }

    /// Checkboxes on the top-level rows and one in the header for all of them: the picked rows' keys, and what to do
    /// with a new pick.
    pub fn selectable<S: 'static>(
        mut self,
        selected: &'a [String],
        f: impl Fn(&mut S, Vec<String>) + 'static,
    ) -> DataTable<'a, R> {
        let f = Rc::new(f);
        let to: PickTo = Rc::new(move |next, cb: Checkbox| {
            let f = f.clone();
            cb.on_toggle(move |s: &mut S| f(s, next.clone()))
        });
        self.selected = Some((selected, to));
        self
    }

    /// Rows nested under a row; a row with any gets a button that opens it. `expanded` holds the open rows' keys,
    /// and `f` is told the key of a row to open or close.
    pub fn sub_rows<S: 'static>(
        mut self,
        rows: impl Fn(&'a R) -> &'a [R] + 'a,
        expanded: &'a [String],
        f: impl Fn(&mut S, String) + 'static,
    ) -> DataTable<'a, R> {
        let f = Rc::new(f);
        self.sub_rows = Some(Box::new(rows));
        self.expanded = expanded;
        self.on_open = Some(Rc::new(move |key| {
            let f = f.clone();
            TxHandler::new(move |s: &mut S, _: &mut rune::Tx| f(s, key.clone()))
        }));
        self
    }

    /// What shows when there are no rows (default "Nothing to show.").
    pub fn empty(mut self, e: impl Into<String>) -> DataTable<'a, R> {
        self.empty = e.into();
        self
    }

    /// Placeholder rows while the data loads.
    pub fn loading(mut self, on: bool) -> DataTable<'a, R> {
        self.loading = on;
        self
    }

    /// Past this height the table scrolls and its header stays put.
    pub fn max_height(mut self, h: f32) -> DataTable<'a, R> {
        self.max_height = Some(h);
        self
    }

    /// Row height: `Sm` for dense lists, `Md` (default).
    pub fn size(mut self, s: Size) -> DataTable<'a, R> {
        self.size = s;
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let scroll = self.max_height.is_some();
        let root = Node::new(&["div", "iro-data-table"])
            .attr("data-size", Some(if self.size == Size::Sm { "sm" } else { "md" }))
            .flag("data-scroll", scroll);
        let l = Looks::of(within.computed(), root);
        let table = l.rest.child(Node::new(&["table"]));
        let check = self.selected.is_some();
        let lead = usize::from(check);
        let span = self.columns.len() + lead;

        let sorting = self
            .sort
            .and_then(|s| self.columns.iter().find(|c| c.id == s.column).map(|c| (s, c)))
            .and_then(|(s, c)| c.sort_value.as_ref().map(|v| (s.direction, v)));
        let order = |list: Vec<&'a R>| match &sorting {
            Some((d, v)) => sort_rows(&list, |r| v(r), *d),
            None => list,
        };
        let sub: Option<&dyn Fn(&'a R) -> &'a [R]> = self.sub_rows.as_deref().map(|f| f as _);
        let shown = shown_rows(self.rows, &*self.row_key, self.expanded, sub, &order);
        let top: Vec<String> = self.rows.iter().map(|r| (self.row_key)(r)).collect();
        let picked: &[String] = self.selected.as_ref().map_or(&[], |(s, _)| s);
        let picked_top = top.iter().filter(|k| picked.contains(k)).count();
        let has_footer = self.columns.iter().any(|c| c.footer.is_some());
        let name_of = |r: &R| self.row_label.as_ref().map_or_else(|| (self.row_key)(r), |f| f(r));

        // Every cell of the table, placed in its grid.
        let mut cells: Vec<El> = Vec::new();
        let place =
            |e: El, col: usize, row: usize| e.grid_place(col, 1, row, 1).row_index(row + 1).column_index(col + 1);

        // The header.
        let thead = table.child(Node::new(&["thead"]));
        let head_tr = thead.child(Node::new(&["tr"]));
        let fallback_fill = ink(&l.rest, "background-color");
        let sticky = |e: El, c: &Computed, top: bool| {
            if !scroll {
                return e;
            }
            // shortcut: clean fills a stuck header and footer with the table's surface by an `:is()` rule the
            // cascade doesn't read yet, so it's taken from the box here; drop this once it does.
            let e = if ink(c, "background-color").a == 0.0 {
                e.fill(fallback_fill)
            } else {
                e
            };
            if top { e.sticky_top(0.0) } else { e.sticky_bottom(0.0) }
        };
        if let Some((_, pick)) = &self.selected {
            let th = td_node(&["th", "iro-data-table-check"], None, 0, span);
            let c = head_tr.child(th);
            let all = picked_top == top.len() && !top.is_empty();
            let next: Vec<String> = if all {
                picked.iter().filter(|k| !top.contains(k)).cloned().collect()
            } else {
                let mut v: Vec<String> = picked.iter().filter(|k| !top.contains(k)).cloned().collect();
                v.extend(top.iter().cloned());
                v
            };
            let cb = pick(
                next,
                Checkbox::new(all)
                    .indeterminate(picked_top > 0 && picked_top < top.len())
                    .aria_label("Select all rows")
                    .key(format!("{}-all", self.key)),
            )
            .build(&c);
            let e = sticky(cell_box(&c, &c, ColumnAlign::Start).child(cb), &c, true);
            cells.push(place(e.role("columnheader"), 0, 0));
        }
        for (i, column) in self.columns.iter().enumerate() {
            let direction = self.sort.filter(|s| s.column == column.id).map(|s| s.direction);
            let mut th = td_node(&["th"], column.align.name(), i + lead, span);
            if let Some(w) = column.width {
                th = th.style("width", format!("{w}px"));
            }
            let c = head_tr.child(th);
            let content = match (&column.sort_value, &self.on_sort) {
                (Some(_), Some(to)) => sort_button(&c, &column.header, direction, column.align, &self.key, &column.id)
                    .on_press(to(next_sort(self.sort, &column.id)))
                    .build(),
                (Some(_), None) => {
                    sort_button(&c, &column.header, direction, column.align, &self.key, &column.id).build()
                }
                _ => words_in(&c, &column.header),
            };
            let e = sticky(cell_box(&c, &c, column.align).child(content), &c, true);
            cells.push(place(e.role("columnheader").label(column.header.clone()), i + lead, 0));
        }

        // The body.
        let tbody = table.child(Node::new(&["tbody"]));
        let body_rows = if self.loading { LOADING_ROWS } else { shown.len().max(1) };
        if self.loading {
            for r in 0..LOADING_ROWS {
                let tr = tbody.child(Node::new(&["tr"]).nth(r, body_rows));
                if check {
                    let c = tr.child(td_node(&["td", "iro-data-table-check"], None, 0, span));
                    cells.push(place(cell_box(&c, &c, ColumnAlign::Start), 0, r + 1));
                }
                for (i, column) in self.columns.iter().enumerate() {
                    let c = tr.child(td_node(&["td"], column.align.name(), i + lead, span));
                    let share = if column.align == ColumnAlign::End { 0.5 } else { 0.7 };
                    // Placeholders stand where the numbers will only where the style says so (`margin-left: auto`).
                    let skeleton = c.child(Node::new(&["span", "iro-skeleton"]));
                    let at = if skeleton.is("margin-left", "auto") {
                        column.align
                    } else {
                        ColumnAlign::Start
                    };
                    let e = cell_box(&c, &c, at).child(Skeleton::new().width_share(share).build(&c));
                    cells.push(place(e.role("cell"), i + lead, r + 1));
                }
            }
        } else if shown.is_empty() {
            let tr = tbody.child(Node::new(&["tr"]).nth(0, 1));
            let c = tr.child(td_node(&["td", "iro-data-table-empty"], None, 0, 1));
            let e = cell_box(&c, &c, ColumnAlign::Center).child(words_in(&c, &self.empty));
            cells.push(e.grid_place(0, span, 1, 1).role("cell").row_index(2).column_span(span));
        } else {
            for (r, s) in shown.iter().enumerate() {
                let is_picked = picked.contains(&s.key);
                let tr = Node::new(&["tr"])
                    .flag("data-selected", is_picked)
                    .attr("data-depth", (s.depth > 0).then(|| s.depth.to_string()))
                    .nth(r, body_rows);
                let (rest, lit) = (tbody.child(tr.clone()), tbody.child(tr.state(Ps::Hover, true)));
                let group = format!("{}-row-{}", self.key, s.key);
                let lit_cell = |e: El| {
                    row()
                        .items_stretch()
                        .hover_group_shared(group.clone())
                        .child(e.grow(1.0))
                };
                if let Some((_, pick)) = &self.selected {
                    let td = td_node(&["td", "iro-data-table-check"], None, 0, span);
                    let (c, h) = (rest.child(td.clone()), lit.child(td));
                    let mut e = cell_box(&c, &h, ColumnAlign::Start);
                    if s.depth == 0 {
                        let next: Vec<String> = if is_picked {
                            picked.iter().filter(|k| **k != s.key).cloned().collect()
                        } else {
                            picked.iter().cloned().chain([s.key.clone()]).collect()
                        };
                        let cb = Checkbox::new(is_picked)
                            .aria_label(format!("Select {}", name_of(s.row)))
                            .key(format!("{}-pick-{}", self.key, s.key));
                        e = e.child(pick(next, cb).build(&c));
                    }
                    cells.push(place(lit_cell(e).role("cell"), 0, r + 1));
                }
                for (i, column) in self.columns.iter().enumerate() {
                    let td = td_node(&["td"], column.align.name(), i + lead, span);
                    let (c, h) = (rest.child(td.clone()), lit.child(td));
                    // What names the row is ink in some styles (`td:first-child`, and the cell after the checks).
                    // shortcut: the cascade doesn't read `.iro-data-table-check + td` yet, so that cell takes the first
                    // cell's color here; drop this once it does.
                    let c = if check && i == 0 {
                        let first = rest.child(td_node(&["td"], column.align.name(), 0, span));
                        let ink = first.get("color").as_deref().unwrap_or("inherit").to_string();
                        rest.child(td_node(&["td"], column.align.name(), lead, span).style("color", ink))
                    } else {
                        c
                    };
                    let mut content = (column.cell)(s.row, &c);
                    if i == 0 && self.sub_rows.is_some() {
                        content = self.tree(&c, s, &name_of(s.row), content);
                    }
                    let e = cell_box(&c, &h, column.align).child(content);
                    cells.push(place(lit_cell(e).role("cell"), i + lead, r + 1));
                }
            }
        }

        // The footer.
        let mut rows_in = 1 + body_rows;
        if has_footer && !self.loading {
            let tr = table.child(Node::new(&["tfoot"])).child(Node::new(&["tr"]));
            let at = rows_in;
            if check {
                let c = tr.child(td_node(&["td", "iro-data-table-check"], None, 0, span));
                cells.push(place(sticky(cell_box(&c, &c, ColumnAlign::Start), &c, false), 0, at));
            }
            for (i, column) in self.columns.iter().enumerate() {
                let c = tr.child(td_node(&["td"], column.align.name(), i + lead, span));
                let mut e = cell_box(&c, &c, column.align);
                if let Some(f) = &column.footer {
                    e = e.child(words_in(&c, f));
                }
                cells.push(place(sticky(e, &c, false).role("cell"), i + lead, at));
            }
            rows_in += 1;
        }

        let mut tracks: Vec<GridTrack> = Vec::new();
        if check {
            tracks.push(GridTrack::max_content());
        }
        tracks.extend(
            self.columns
                .iter()
                .map(|c| c.width.map_or(GridTrack::auto(), GridTrack::fixed)),
        );
        // shortcut: the table says it's loading only in its label, and how a column sorts only in its header's
        // button; set `aria-busy` and `aria-sort` once Rune takes them.
        let grid = col()
            .grid_columns(&tracks)
            .w_full()
            .children(cells)
            .role("table")
            .label(self.label)
            .row_count(rows_in);
        let mut b = decorate(col(), &l).items_stretch().child(grid);
        if let Some(h) = self.max_height {
            let r = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
            b = b.max_h(h).clip_rounded(r).scroll(ScrollSpec::default());
        }
        b
    }

    /// The first cell of a table with nested rows: indented by depth, after the button that opens the row.
    fn tree(&self, c: &Rc<Computed>, s: &ShownRow<'a, R>, name: &str, content: El) -> El {
        let t = Looks::of(
            c,
            Node::new(&["span", "iro-data-table-tree"]).style("--depth", s.depth.to_string()),
        );
        let toggle = if s.has_children {
            let node = Node::new(&["button", "iro-data-table-toggle"]).attr("aria-expanded", Some(s.open.to_string()));
            let b = Looks::of(&t.rest, node.clone());
            let svg = b.rest.child(Node::new(&["svg", "iro-icon", "iro-glyph"]));
            let turn = rotation(&svg);
            let chevron = glyph(&b, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_RIGHT, 14.0)
                .rotate(turn.to_radians())
                .rotate_motion(anim(transition(&svg, "transform")));
            let e = decorate(row(), &b)
                .items_center()
                .justify_center()
                .child(chevron)
                .label(format!("{} {name}", if s.open { "Close" } else { "Open" }))
                .key(format!("{}-open-{}", self.key, s.key));
            let mut h = headless::Button::new(own_focus_ring(e, &t.rest, node)).expanded(s.open);
            if let Some(to) = &self.on_open {
                h = h.on_press(to(s.key.clone()));
            }
            h.build()
        } else {
            let b = Looks::of(&t.rest, Node::new(&["span", "iro-data-table-toggle"]));
            decorate(row(), &b)
        };
        decorate(row(), &t).items_center().child(toggle).child(content)
    }
}

/// A cell (`th` or `td`): placed among its siblings, and sized as a table sizes cells (its height holds its padding).
fn td_node(names: &[&'static str], align: Option<&'static str>, index: usize, count: usize) -> Node {
    let mut n = Node::new(names)
        .attr("data-align", align)
        .nth(index, count)
        .style("box-sizing", "border-box");
    // `width: 1%` keeps a table's check column narrow; the grid sizes that column to its content instead.
    if names.contains(&"iro-data-table-check") {
        n = n.style("width", "auto");
    }
    n
}

/// A cell's box in its look at rest and while its row is under the pointer, with the layer some styles light
/// (`td::before`, so a row's gray can have round ends).
fn cell_box(rest: &Rc<Computed>, lit: &Rc<Computed>, align: ColumnAlign) -> El {
    let l = Looks {
        rest: rest.clone(),
        hover: lit.clone(),
        active: lit.clone(),
        focus: rest.clone(),
        group: true,
    };
    let mut e = decorate(row(), &l).items_center();
    e = match align {
        ColumnAlign::Start => e,
        ColumnAlign::Center => e.justify_center(),
        ColumnAlign::End => e.justify_end(),
    };
    let before = |c: &Rc<Computed>| c.child(c.node().pseudo("before"));
    let (b, lb) = (before(rest), before(lit));
    if b.is("position", "absolute") {
        let corner = |k: &str| b.length(&format!("border-{k}-radius"), 0.0).unwrap_or(0.0);
        let (fill, hover) = (ink(&b, "background-color"), ink(&lb, "background-color"));
        let mut layer = el()
            .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .corners(["top-left", "top-right", "bottom-right", "bottom-left"].map(corner))
            .fill(fill)
            .hover_motion(
                anim(transition(&lb, "background-color")),
                anim(transition(&b, "background-color")),
            );
        if hover != fill {
            layer = layer.group_fill(hover);
        }
        e = e.child(layer);
    }
    e
}

/// A sortable heading's button: its words, then the arrow that says which way it sorts.
fn sort_button(
    th: &Rc<Computed>,
    header: &str,
    direction: Option<SortDirection>,
    align: ColumnAlign,
    key: &str,
    id: &str,
) -> headless::Button {
    let node = Node::new(&["button", "iro-data-table-sort"]).attr(
        "data-sorted",
        direction.map(|d| if d == SortDirection::Asc { "asc" } else { "desc" }),
    );
    let b = Looks::of(th, node.clone());
    let i = b.part(Node::new(&["span", "iro-data-table-sort-icon"]));
    let icon = match direction {
        Some(SortDirection::Asc) => &icons::CHEVRON_UP,
        Some(SortDirection::Desc) => &icons::CHEVRON_DOWN,
        None => &icons::CHEVRONS_UP_DOWN,
    };
    let mut arrow = decorate(row(), &i).child(glyph(&i, &["svg", "iro-icon", "iro-glyph"], icon, 12.0));
    let (o, lit) = (
        i.rest.number("opacity").unwrap_or(1.0),
        i.hover.number("opacity").unwrap_or(1.0),
    );
    if o != lit {
        arrow = arrow.opacity(1.0).group_opacity(o, lit).hover_motion(
            anim(transition(&i.hover, "opacity")),
            anim(transition(&i.rest, "opacity")),
        );
    }
    let rest = ink(&b.rest, "color");
    let mut words = text(header.to_string()).font(font(&b.rest)).color(rest);
    let hover = ink(&b.hover, "color");
    if hover != rest {
        words = words.group_color(hover);
    }
    let mut e = decorate(row(), &b).items_center();
    // `row-reverse` at the end: the arrow leads, so the words line up with the numbers under them.
    e = if align == ColumnAlign::End {
        e.child(arrow).child(words)
    } else {
        e.child(words).child(arrow)
    };
    let says = match direction {
        Some(SortDirection::Asc) => ", sorted ascending",
        Some(SortDirection::Desc) => ", sorted descending",
        None => "",
    };
    let e = e.label(format!("{header}{says}")).key(format!("{key}-sort-{id}"));
    headless::Button::new(own_focus_ring(e, th, node))
}

/// `rotate(90deg)` in a transform, in degrees.
fn rotation(c: &Computed) -> f32 {
    c.get("transform")
        .and_then(|t| {
            let inner = t.strip_prefix("rotate(")?.strip_suffix(')')?;
            inner.trim().strip_suffix("deg")?.trim().parse().ok()
        })
        .unwrap_or(0.0)
}

/// Words in an element's font and color.
fn words_in(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}
