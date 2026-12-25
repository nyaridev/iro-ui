//! NativeSelect's page: in a Field, with groups, in three sizes, wrong and turned off
//! (`web/src/components/native-select/NativeSelect.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::headless::SelectState;
use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, NativeSelect, SelectOption, Size};

use super::choosers::h3;
use crate::Lab;

/// How many selects the page has: each column keeps its own open states.
pub const COUNT: usize = 6;

static COUNTRIES: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("de", "Germany"),
        SelectOption::new("nl", "Netherlands"),
        SelectOption::new("pt", "Portugal"),
        SelectOption::new("es", "Spain"),
    ]
});

static ZONES: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("wet", "Western European Time").group("Europe"),
        SelectOption::new("cet", "Central European Time").group("Europe"),
        SelectOption::new("est", "Eastern Time").group("Americas"),
        SelectOption::new("pst", "Pacific Time").group("Americas"),
    ]
});

static ONE: LazyLock<[Vec<SelectOption>; 4]> =
    LazyLock::new(|| ["Small", "Large", "Pick one", "Locked"].map(|l| vec![SelectOption::new(l, l)]));

/// Where select `at` keeps its open state.
fn open(at: usize) -> impl for<'a> Fn(&'a mut Lab) -> &'a mut SelectState + 'static {
    move |s: &mut Lab| &mut s.choosers.natives[at]
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.choosers;
    let at = |n: usize| c * COUNT + n;
    let one = |n: usize, options: &'static [SelectOption]| {
        NativeSelect::new(format!("c{c}-native{n}"), options, &st.natives[at(n)]).width(320.0)
    };
    let names = ["span", "iro-select", "iro-native-select"];
    let parts = [
        h3(look, "In a Field"),
        Field::new("Country").build(look, &names, |b, name| {
            one(0, &COUNTRIES)
                .value(Some(&st.country))
                .label(name)
                .on_choose(open(at(0)), |s: &mut Lab, v: &str, _| s.choosers.country = v.into())
                .build(b, layer)
        }),
        h3(look, "With groups"),
        one(1, &ZONES)
            .value(Some(&st.zone))
            .label("Time zone")
            .on_choose(open(at(1)), |s: &mut Lab, v: &str, _| s.choosers.zone = v.into())
            .build(look, layer),
        h3(look, "Sizes"),
        one(2, &ONE[0])
            .label("Small")
            .size(Size::Sm)
            .on_choose(open(at(2)), |_: &mut Lab, _: &str, _| {})
            .build(look, layer),
        one(3, &ONE[1])
            .label("Large")
            .size(Size::Lg)
            .on_choose(open(at(3)), |_: &mut Lab, _: &str, _| {})
            .build(look, layer),
        h3(look, "Wrong, and turned off"),
        one(4, &ONE[2])
            .label("Wrong")
            .invalid(true)
            .on_choose(open(at(4)), |_: &mut Lab, _: &str, _| {})
            .build(look, layer),
        one(5, &ONE[3]).label("Turned off").disabled(true).build(look, layer),
    ];
    col().gap(12.0).items_start().w_full().max_w(320.0).children(parts)
}
