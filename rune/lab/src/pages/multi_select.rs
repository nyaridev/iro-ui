//! MultiSelect's page: grouped with a row that clears every pick, then flat and grouped, empty and with picks
//! (`web/src/components/multi-select/MultiSelect.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::headless::ComboboxState;
use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, MultiSelect, SelectOption};

use crate::Lab;

/// How many selects the page has: each column keeps its own open states.
pub const COUNT: usize = 4;

static LANGUAGES: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("en", "English").group("Europe"),
        SelectOption::new("fr", "French").group("Europe"),
        SelectOption::new("de", "German").group("Europe"),
        SelectOption::new("ja", "Japanese").group("Asia"),
    ]
});

static KINDS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("documents", "Documents"),
        SelectOption::new("images", "Images"),
        SelectOption::new("videos", "Videos"),
    ]
});

static TYPES: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("png", "PNG").group("Images"),
        SelectOption::new("jpeg", "JPEG").group("Images"),
        SelectOption::new("pdf", "PDF").group("Documents"),
        SelectOption::new("txt", "Plain text").group("Documents"),
    ]
});

static IMAGES: LazyLock<Vec<String>> = LazyLock::new(|| vec!["images".into()]);

/// Where select `at` keeps its open state.
fn open(at: usize) -> impl for<'a> Fn(&'a mut Lab) -> &'a mut ComboboxState + 'static {
    move |s: &mut Lab| &mut s.choosers.multis[at]
}

pub fn page<'a>(s: &'a Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.choosers;
    let at = |n: usize| c * COUNT + n;
    let one = |n: usize, options: &'static [SelectOption], value: &'a [String]| {
        MultiSelect::new(format!("c{c}-multi{n}"), options, value, &st.multis[at(n)]).width(360.0)
    };
    let names = ["div", "iro-select"];
    let parts = [
        Field::new("Multi-select (with a clear row)").build(look, &names, |b, name| {
            one(0, &TYPES, &st.types)
                .label(name)
                .clear_label("All file types")
                .on_change(open(at(0)), |s: &mut Lab, v, _| s.choosers.types = v)
                .build(b, layer)
        }),
        Field::new("Languages").build(look, &names, |b, name| {
            one(1, &LANGUAGES, &st.languages)
                .label(name)
                .on_change(open(at(1)), |s: &mut Lab, v, _| s.choosers.languages = v)
                .build(b, layer)
        }),
        Field::new("Types").build(look, &names, |b, name| {
            one(2, &KINDS, &st.kinds)
                .label(name)
                .placeholder("Any type")
                .on_change(open(at(2)), |s: &mut Lab, v, _| s.choosers.kinds = v)
                .build(b, layer)
        }),
        one(3, &KINDS, &IMAGES)
            .disabled(true)
            .label("Disabled")
            .build(look, layer),
    ];
    col().gap(12.0).w_full().max_w(360.0).children(parts)
}
