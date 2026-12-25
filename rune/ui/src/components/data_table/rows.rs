//! DataTable's row logic: sorting by a column's value, and the rows to draw once nested rows are opened. Mirrors
//! `web/src/components/data-table/rows.ts`.

use std::cmp::Ordering;

/// Which way a column sorts.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum SortDirection {
    Asc,
    Desc,
}

/// Which column the table is sorted by, and which way.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct DataTableSort {
    pub column: String,
    pub direction: SortDirection,
}

impl DataTableSort {
    pub fn new(column: impl Into<String>, direction: SortDirection) -> DataTableSort {
        DataTableSort {
            column: column.into(),
            direction,
        }
    }
}

/// The value a column sorts a row by.
#[derive(Clone, Debug, PartialEq)]
pub enum SortValue {
    Text(String),
    Number(f64),
}

impl From<&str> for SortValue {
    fn from(s: &str) -> SortValue {
        SortValue::Text(s.to_string())
    }
}

impl From<String> for SortValue {
    fn from(s: String) -> SortValue {
        SortValue::Text(s)
    }
}

impl From<f64> for SortValue {
    fn from(n: f64) -> SortValue {
        SortValue::Number(n)
    }
}

impl From<u32> for SortValue {
    fn from(n: u32) -> SortValue {
        SortValue::Number(n.into())
    }
}

/// A row as drawn: which one, its key, how deep it's nested, and whether it has rows under it and they're showing.
#[derive(Clone, Debug, PartialEq)]
pub struct ShownRow<'a, R> {
    pub row: &'a R,
    pub key: String,
    pub depth: usize,
    pub has_children: bool,
    pub open: bool,
}

/// Text as the web's collator sorts it: numbers inside as numbers ("Run 9" before "Run 10"), case aside.
// shortcut: accents count as letters of their own, where the web's collator sets them aside; fold them when a
// table lists names that carry them.
fn natural(a: &str, b: &str) -> Ordering {
    let (mut a, mut b) = (a.chars().peekable(), b.chars().peekable());
    loop {
        match (a.peek().copied(), b.peek().copied()) {
            (None, None) => return Ordering::Equal,
            (None, Some(_)) => return Ordering::Less,
            (Some(_), None) => return Ordering::Greater,
            (Some(x), Some(y)) if x.is_ascii_digit() && y.is_ascii_digit() => {
                let run = |it: &mut std::iter::Peekable<std::str::Chars>| {
                    let mut digits = String::new();
                    while let Some(d) = it.peek().copied().filter(char::is_ascii_digit) {
                        digits.push(d);
                        it.next();
                    }
                    digits.trim_start_matches('0').to_string()
                };
                let (x, y) = (run(&mut a), run(&mut b));
                let by = x.len().cmp(&y.len()).then_with(|| x.cmp(&y));
                if by != Ordering::Equal {
                    return by;
                }
            }
            (Some(x), Some(y)) => {
                let by = x.to_lowercase().cmp(y.to_lowercase());
                if by != Ordering::Equal {
                    return by;
                }
                a.next();
                b.next();
            }
        }
    }
}

fn compare(a: &SortValue, b: &SortValue) -> Ordering {
    match (a, b) {
        (SortValue::Number(x), SortValue::Number(y)) => x.partial_cmp(y).unwrap_or(Ordering::Equal),
        _ => natural(&text(a), &text(b)),
    }
}

fn text(v: &SortValue) -> String {
    match v {
        SortValue::Text(s) => s.clone(),
        SortValue::Number(n) => n.to_string(),
    }
}

/// The rows sorted by `value`; rows that tie keep their order.
pub fn sort_rows<'a, R>(rows: &[&'a R], value: impl Fn(&R) -> SortValue, direction: SortDirection) -> Vec<&'a R> {
    let mut keyed: Vec<(SortValue, &'a R)> = rows.iter().map(|r| (value(r), *r)).collect();
    // A stable sort keeps ties in their order.
    keyed.sort_by(|(a, _), (b, _)| {
        let by = compare(a, b);
        if direction == SortDirection::Asc {
            by
        } else {
            by.reverse()
        }
    });
    keyed.into_iter().map(|(_, r)| r).collect()
}

/// The next sort when a column's header is pressed: ascending, then descending, then none.
pub fn next_sort(current: Option<&DataTableSort>, column: &str) -> Option<DataTableSort> {
    match current {
        Some(s) if s.column == column => {
            (s.direction == SortDirection::Asc).then(|| DataTableSort::new(column, SortDirection::Desc))
        }
        _ => Some(DataTableSort::new(column, SortDirection::Asc)),
    }
}

/// Every row to draw, depth-first: each row, then its sub-rows when it's open. `order` sorts each level.
pub fn shown_rows<'a, R>(
    rows: &'a [R],
    key_of: &dyn Fn(&R) -> String,
    open: &[String],
    sub_rows: Option<&dyn Fn(&'a R) -> &'a [R]>,
    order: &dyn Fn(Vec<&'a R>) -> Vec<&'a R>,
) -> Vec<ShownRow<'a, R>> {
    fn walk<'a, R>(
        list: Vec<&'a R>,
        depth: usize,
        key_of: &dyn Fn(&R) -> String,
        open: &[String],
        sub_rows: Option<&dyn Fn(&'a R) -> &'a [R]>,
        order: &dyn Fn(Vec<&'a R>) -> Vec<&'a R>,
        out: &mut Vec<ShownRow<'a, R>>,
    ) {
        for row in order(list) {
            let key = key_of(row);
            let children = sub_rows.map_or(&[][..], |f| f(row));
            let is_open = !children.is_empty() && open.contains(&key);
            out.push(ShownRow {
                row,
                key,
                depth,
                has_children: !children.is_empty(),
                open: is_open,
            });
            if is_open {
                walk(children.iter().collect(), depth + 1, key_of, open, sub_rows, order, out);
            }
        }
    }
    let mut out = Vec::new();
    walk(rows.iter().collect(), 0, key_of, open, sub_rows, order, &mut out);
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    struct Row {
        name: &'static str,
        n: f64,
        kids: Vec<Row>,
    }

    fn row(name: &'static str, n: f64, kids: Vec<Row>) -> Row {
        Row { name, n, kids }
    }

    #[test]
    fn sorts_pages_and_opens_rows_as_the_web_does() {
        let rows = [
            row("Run 10", 2.0, vec![]),
            row("run 9", 1.0, vec![]),
            row("Run 2", 1.0, vec![]),
        ];
        let all: Vec<&Row> = rows.iter().collect();
        let names = |v: Vec<&Row>| v.iter().map(|r| r.name).collect::<Vec<_>>();
        // Numbers inside text sort as numbers, case aside.
        let by_name = sort_rows(&all, |r| r.name.into(), SortDirection::Asc);
        assert_eq!(names(by_name), ["Run 2", "run 9", "Run 10"]);
        // Ties keep their order, either way.
        assert_eq!(
            names(sort_rows(&all, |r| r.n.into(), SortDirection::Asc)),
            ["run 9", "Run 2", "Run 10"]
        );
        assert_eq!(
            names(sort_rows(&all, |r| r.n.into(), SortDirection::Desc)),
            ["Run 10", "run 9", "Run 2"]
        );

        let asc = DataTableSort::new("name", SortDirection::Asc);
        let desc = DataTableSort::new("name", SortDirection::Desc);
        assert_eq!(next_sort(None, "name"), Some(asc.clone()));
        assert_eq!(next_sort(Some(&asc), "name"), Some(desc.clone()));
        assert_eq!(next_sort(Some(&desc), "name"), None);
        assert_eq!(
            next_sort(Some(&desc), "rows"),
            Some(DataTableSort::new("rows", SortDirection::Asc))
        );

        let tree = [
            row(
                "a",
                0.0,
                vec![row("a2", 0.0, vec![row("a2x", 0.0, vec![])]), row("a1", 0.0, vec![])],
            ),
            row("b", 0.0, vec![row("b1", 0.0, vec![])]),
        ];
        let key = |r: &Row| r.name.to_string();
        fn kids(r: &Row) -> &[Row] {
            &r.kids
        }
        fn sorted(v: Vec<&Row>) -> Vec<&Row> {
            sort_rows(&v, |r| r.name.into(), SortDirection::Asc)
        }
        let kids: &dyn Fn(&Row) -> &[Row] = &kids;
        let open = ["a".to_string(), "a2".to_string(), "b1".to_string()];
        let shown = shown_rows(&tree, &key, &open, Some(kids), &sorted);
        let drawn: Vec<_> = shown
            .iter()
            .map(|s| (s.row.name, s.depth, s.has_children, s.open))
            .collect();
        assert_eq!(
            drawn,
            [
                ("a", 0, true, true),
                ("a1", 1, false, false),
                ("a2", 1, true, true),
                ("a2x", 2, false, false),
                ("b", 0, true, false),
            ]
        );
    }
}
