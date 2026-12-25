//! SingleSelect's page: flat and grouped, empty and picked, in every size, with icons and hints
//! (`web/src/components/single-select/SingleSelect.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::headless::SelectState;
use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, SelectOption, SingleSelect, Size, icons};

use crate::Lab;

/// How many selects the page has: each column keeps its own open states.
pub const COUNT: usize = 6;

static TYPES: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("all", "All types"),
        SelectOption::new("images", "Images").hint("120"),
        SelectOption::new("videos", "Videos").hint("48"),
        SelectOption::new("audio", "Audio").hint("9").disabled(true),
    ]
});

static SORTS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("newest", "Newest").group("Date"),
        SelectOption::new("oldest", "Oldest").group("Date"),
        SelectOption::new("name", "Name A–Z").group("Name"),
        SelectOption::new("name-desc", "Name Z–A").group("Name"),
    ]
});

static VIEWS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("grid", "Grid").icon(&icons::GRID),
        SelectOption::new("list", "List").icon(&icons::LIST),
    ]
});

/// Where select `at` keeps its open state.
fn open(at: usize) -> impl for<'a> Fn(&'a mut Lab) -> &'a mut SelectState + 'static {
    move |s: &mut Lab| &mut s.choosers.singles[at]
}

pub fn page<'a>(s: &'a Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.choosers;
    let at = |n: usize| c * COUNT + n;
    let one = |n: usize, options: &'static [SelectOption], value: Option<&'a str>| {
        SingleSelect::new(format!("c{c}-single{n}"), options, &st.singles[at(n)])
            .value(value)
            .width(360.0)
    };
    let names = ["button", "iro-select"];
    let parts = [
        Field::new("Type").build(look, &names, |b, name| {
            one(0, &TYPES, st.kind.as_deref())
                .label(name)
                .on_choose(open(at(0)), |s: &mut Lab, v: &str, _| s.choosers.kind = Some(v.into()))
                .build(b, layer)
        }),
        Field::new("Sort").build(look, &names, |b, name| {
            one(1, &SORTS, st.sort.as_deref())
                .label(name)
                .placeholder("Pick an order")
                .on_choose(open(at(1)), |s: &mut Lab, v: &str, _| s.choosers.sort = Some(v.into()))
                .build(b, layer)
        }),
        Field::new("View").build(look, &names, |b, name| {
            one(2, &VIEWS, st.view.as_deref())
                .label(name)
                .on_choose(open(at(2)), |s: &mut Lab, v: &str, _| s.choosers.view = Some(v.into()))
                .build(b, layer)
        }),
        one(3, &TYPES, st.sized.as_deref())
            .size(Size::Sm)
            .label("Small")
            .on_choose(open(at(3)), |s: &mut Lab, v: &str, _| s.choosers.sized = Some(v.into()))
            .build(look, layer),
        one(4, &TYPES, st.sized.as_deref())
            .size(Size::Lg)
            .label("Large")
            .on_choose(open(at(4)), |s: &mut Lab, v: &str, _| s.choosers.sized = Some(v.into()))
            .build(look, layer),
        one(5, &TYPES, Some("videos"))
            .disabled(true)
            .label("Disabled")
            .build(look, layer),
    ];
    col().gap(12.0).w_full().max_w(360.0).children(parts)
}
