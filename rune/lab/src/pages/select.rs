//! Select's page: grouped, flat, in Fields, every size, invalid and disabled
//! (`web/src/components/select/Select.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, Select, SelectOption, Size};

use crate::Lab;

/// How many selects the page has: each column keeps its own open states.
pub const COUNT: usize = 7;

static FONTS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("sans", "Sans serif"),
        SelectOption::new("serif", "Serif"),
        SelectOption::new("mono", "Monospace"),
        SelectOption::new("rounded", "Rounded"),
        SelectOption::new("script", "Handwriting").disabled(true),
    ]
});

static PLACES: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("computer", "This computer").group("Local"),
        SelectOption::new("external", "External drive").group("Local"),
        SelectOption::new("cloud", "Cloud drive").group("Online"),
        SelectOption::new("team", "Team drive").group("Online"),
    ]
});

static FORMATS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("png", "PNG").group("Lossless"),
        SelectOption::new("jpeg", "JPEG").group("Lossy"),
        SelectOption::new("webp", "WebP").group("Lossy"),
        SelectOption::new("avif", "AVIF").group("Next generation"),
    ]
});

/// Where select `at` keeps its open state.
fn open(at: usize) -> impl for<'a> Fn(&'a mut Lab) -> &'a mut iro_ui::headless::ComboboxState + 'static {
    move |s: &mut Lab| &mut s.opens[at]
}

pub fn page<'a>(s: &'a Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let (fonts, places, formats): (&'static [SelectOption], _, _) = (&FONTS, &PLACES[..], &FORMATS[..]);
    let at = |n: usize| c * COUNT + n;
    let open = |n: usize| open(at(n));
    let one = |n: usize, options: &'a [SelectOption], value: &'a Option<String>| {
        Select::new(format!("c{c}-select{n}"), options, &s.opens[at(n)])
            .value(value.as_deref())
            .width(360.0)
    };
    let names = ["div", "iro-select"];
    let parts = [
        Field::new("Select (grouped)").build(look, &names, |b, _| {
            one(0, formats, &s.format)
                .label("Select (grouped)")
                .on_choose(open(0), |s: &mut Lab, v: &str, _| s.format = Some(v.into()))
                .build(b, layer)
        }),
        Field::new("Font").build(look, &names, |b, _| {
            one(1, fonts, &s.font)
                .label("Font")
                .on_choose(open(1), |s: &mut Lab, v: &str, _| s.font = Some(v.into()))
                .build(b, layer)
        }),
        Field::new("Save to")
            .hint("Type \"drive\" to filter.")
            .build(look, &names, |b, _| {
                one(2, places, &s.place)
                    .label("Save to")
                    .placeholder("Pick a place")
                    .on_choose(open(2), |s: &mut Lab, v: &str, _| s.place = Some(v.into()))
                    .build(b, layer)
            }),
        one(3, fonts, &s.font)
            .size(Size::Sm)
            .label("Small")
            .on_choose(open(3), |s: &mut Lab, v: &str, _| s.font = Some(v.into()))
            .build(look, layer),
        one(4, fonts, &s.font)
            .size(Size::Lg)
            .label("Large")
            .on_choose(open(4), |s: &mut Lab, v: &str, _| s.font = Some(v.into()))
            .build(look, layer),
        one(5, fonts, &s.wrong)
            .invalid(true)
            .placeholder("Invalid")
            .label("Invalid")
            .on_choose(open(5), |s: &mut Lab, v: &str, _| s.wrong = Some(v.into()))
            .build(look, layer),
        Select::new(format!("c{c}-select6"), fonts, &s.opens[at(6)])
            .value(Some("sans"))
            .width(360.0)
            .disabled(true)
            .label("Disabled")
            .build(look, layer),
    ];
    col().gap(12.0).w_full().max_w(360.0).children(parts)
}
