//! Pagination: moving through a long list a page at a time. Rows per page (when it can change), which rows are showing
//! ("1–5 of 13"), previous and next, and the page numbers with gaps. Mirrors
//! `web/src/components/pagination/Pagination.tsx`.
//! shortcut: its words are English only (the web's `labels`); add them when an app needs another language.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Current, El, Tx, TxHandler, row, text};

use super::{IconButton, IconSize, Select, SelectOption, Size};
use crate::headless::{self, ComboboxState};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// A page number, or a gap standing for the pages left out.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum PageItem {
    Page(usize),
    Gap,
}

const SLOTS: usize = 7;

/// The pages to show for page `page` (from 1) of `count` (`pages.ts`): every page when there are few, else the first,
/// the last, the current one with its neighbours, and gaps between, always seven slots so the buttons don't shift.
pub fn page_list(page: usize, count: usize) -> Vec<PageItem> {
    if count <= SLOTS {
        return (1..=count).map(PageItem::Page).collect();
    }
    let start = 2.max((page.saturating_sub(1)).min(count - 4));
    let end = (count - 1).min((page + 1).max(5));
    let mut out = vec![PageItem::Page(1)];
    if start > 2 {
        out.push(PageItem::Gap);
    }
    out.extend((start..=end).map(PageItem::Page));
    if end < count - 1 {
        out.push(PageItem::Gap);
    }
    out.push(PageItem::Page(count));
    out
}

/// The press that goes to a page.
type Go<'a> = Rc<dyn Fn(usize) -> TxHandler + 'a>;
type Sizes<'a> = Box<dyn for<'b> FnOnce(Select<'b>) -> Select<'b> + 'a>;

/// Page controls: `Pagination::new("services", page, 10, 248).on_page_change(…).build(look, layer)`.
pub struct Pagination<'a> {
    key: String,
    page: usize,
    page_size: usize,
    total: usize,
    go: Option<Go<'a>>,
    sizes: Option<(&'a [usize], &'a ComboboxState, Sizes<'a>)>,
}

impl<'a> Pagination<'a> {
    /// Page `page` (from 1) of `total` rows, `page_size` to a page; `key` names its parts.
    pub fn new(key: impl Into<String>, page: usize, page_size: usize, total: usize) -> Pagination<'a> {
        Pagination {
            key: key.into(),
            page,
            page_size,
            total,
            go: None,
            sizes: None,
        }
    }

    pub fn on_page_change<S: 'static>(mut self, f: impl Fn(&mut S, usize) + 'static) -> Pagination<'a> {
        let f = Rc::new(f);
        self.go = Some(Rc::new(move |page| {
            let f = f.clone();
            TxHandler::new(move |s: &mut S, _: &mut Tx| f(s, page))
        }));
        self
    }

    /// The rows-per-page choices, in a select whose open state lives at `state` in the app's state.
    pub fn page_sizes<S: 'static>(
        mut self,
        sizes: &'a [usize],
        open: &'a ComboboxState,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut ComboboxState + 'static,
        f: impl Fn(&mut S, usize) + 'static,
    ) -> Pagination<'a> {
        let wire: Sizes<'a> = Box::new(move |select: Select<'_>| {
            select.on_choose(state, move |s: &mut S, v: &str, _: &mut Tx| {
                if let Ok(n) = v.parse() {
                    f(s, n);
                }
            })
        });
        self.sizes = Some((sizes, open, wire));
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let l = Looks::of(within.computed(), Node::new(&["nav", "iro-pagination"]));
        let count = self.total.div_ceil(self.page_size.max(1)).max(1);
        let current = self.page.clamp(1, count);
        let from = if self.total == 0 {
            0
        } else {
            (current - 1) * self.page_size + 1
        };
        let to = (current * self.page_size).min(self.total);
        let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);

        let mut nav = decorate(row(), &l).flex_wrap().role("navigation").label("Pagination");
        if let Some((sizes, open, wire)) = self.sizes {
            let s = Looks::of(&l.rest, Node::new(&["span", "iro-pagination-size"]));
            let options: Vec<SelectOption> = sizes
                .iter()
                .map(|n| SelectOption::new(n.to_string(), n.to_string()))
                .collect();
            let value = self.page_size.to_string();
            // `.iro-pagination-size-select`: 5.5rem, narrower than a Select's usual minimum.
            // shortcut: the field keeps a Select's minimum width (10rem), since Select takes no class of a component's
            // to lift it; pass the class once Select takes one.
            let select = wire(
                Select::new(format!("{}-size", self.key), &options, open)
                    .value(Some(&value))
                    .size(Size::Sm)
                    .label("Rows per page")
                    .width(88.0),
            )
            .build(&s.rest, layer);
            let words = words(&s.rest, "Rows per page").a11y_hidden();
            nav = nav
                .justify_between()
                .child(decorate(row(), &s).child(words).child(select));
        }
        let range = Looks::of(&l.rest, Node::new(&["span", "iro-pagination-range"]));
        let range = words(&range.rest, &format!("{from}–{to} of {}", self.total));

        let p = Looks::of(&l.rest, Node::new(&["span", "iro-pagination-pages"]));
        let go = |page: usize| self.go.as_ref().map(|g| g(page));
        let arrow = |icon, label: &str, off: bool, page: usize| {
            let mut b = IconButton::new(icon, label).size(IconSize::Sm).disabled(off);
            if let Some(press) = go(page) {
                b = b.on_press(press);
            }
            b.build(&p.rest)
        };
        let mut pages = decorate(row(), &p).child(arrow(
            &icons::CHEVRON_LEFT,
            "Previous page",
            current <= 1,
            current.saturating_sub(1),
        ));
        for item in page_list(current, count) {
            pages = pages.child(match item {
                PageItem::Gap => {
                    let g = Looks::of(&p.rest, Node::new(&["span", "iro-pagination-gap"]));
                    decorate(row(), &g)
                        .justify_center()
                        .child(words(&g.rest, "…"))
                        .a11y_hidden()
                }
                PageItem::Page(n) => page_button(&p.rest, &self.key, n, n == current, go(n)),
            });
        }
        pages = pages.child(arrow(&icons::CHEVRON_RIGHT, "Next page", current >= count, current + 1));
        // The range and the pages keep together at the end (the size's `margin-right: auto`).
        nav.child(row().flex_wrap().gap(gap).items_center().child(range).child(pages))
    }
}

/// A page's number: a small ghost button, filled while it's the page showing.
// shortcut: built here rather than as a Button, which takes no class or `aria-current` of a component's; use Button
// once it does.
fn page_button(within: &Rc<Computed>, key: &str, n: usize, current: bool, press: Option<TxHandler>) -> El {
    let node = Node::new(&["button", "iro-button", "iro-pagination-page"])
        .attr("data-variant", Some("ghost"))
        .attr("data-size", Some("sm"))
        .attr("aria-current", current.then_some("page"));
    let l = Looks::of(within, node);
    let rest = ink(&l.rest, "color");
    let mut t = text(n.to_string()).font(font(&l.rest)).color(rest);
    let hover = ink(&l.hover, "color");
    if hover != rest {
        t = t.group_color(hover);
    }
    let content = decorate(row(), &l)
        .justify_center()
        .child(t)
        .key(format!("{key}-page-{n}"))
        .label(format!("Page {n}"));
    let mut b = headless::Button::new(content);
    if let Some(press) = press {
        b = b.on_press(press);
    }
    let b = b.build();
    if current { b.current(Current::Page) } else { b }
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}

#[cfg(test)]
mod tests {
    use super::PageItem::{Gap, Page};
    use super::page_list;

    // The web's `pages.test.ts`, case for case.
    #[test]
    fn keeps_seven_slots_wherever_the_page_is() {
        assert_eq!(page_list(2, 3), [Page(1), Page(2), Page(3)]);
        assert_eq!(page_list(1, 1), [Page(1)]);
        assert_eq!(
            page_list(1, 10),
            [Page(1), Page(2), Page(3), Page(4), Page(5), Gap, Page(10)]
        );
        assert_eq!(
            page_list(5, 10),
            [Page(1), Gap, Page(4), Page(5), Page(6), Gap, Page(10)]
        );
        assert_eq!(
            page_list(10, 10),
            [Page(1), Gap, Page(6), Page(7), Page(8), Page(9), Page(10)]
        );
    }
}
