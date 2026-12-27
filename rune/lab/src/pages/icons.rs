//! Icons page (ADR-0008): every icon in the style's drawing, grouped by category, with a filter, a category picker, a
//! size picker and a variant picker that can show all four side by side. Clicking a tile copies the icon's name in
//! Rust (`web/lab/pages/IconsPage.tsx`, `IconShelf.tsx`, `icons.css`).
//!
//! shortcut: every tile is there at once, without the web's few-per-frame arrival and its fade and scale; bring them
//! in the same way if the page is slow to open on a slow machine.

use iro_ui::headless::ComboboxState;
use iro_ui::paint::{Looks, decorate};
use iro_ui::rune::{El, GrowthSpec, Icon, Span, TextEdit, Tx, col, el, row};
use iro_ui::style::Look;
use iro_ui::{
    Drawing, Glyph, Node, Segmented, SegmentedOption, SegmentedSize, Select, SelectOption, Size, TextField, icons,
};

use super::display::words;
use crate::Lab;

const SIZES: [&str; 4] = ["16", "20", "24", "32"];
const ALL: &str = "all";
const STYLE: &str = "style";

/// One column's tools.
pub struct State {
    pub filter: TextEdit,
    pub category: String,
    pub category_open: ComboboxState,
    pub size: String,
    pub variant: String,
    pub variant_open: ComboboxState,
    /// The name the last click copied.
    pub copied: String,
}

impl Default for State {
    fn default() -> State {
        State {
            filter: TextEdit::new(""),
            category: ALL.into(),
            category_open: ComboboxState::default(),
            size: "24".into(),
            variant: STYLE.into(),
            variant_open: ComboboxState::default(),
            copied: String::new(),
        }
    }
}

/// `chevron-down` → `icons::CHEVRON_DOWN`, the name apps use.
fn rust_name(name: &str) -> String {
    format!("icons::{}", name.replace('-', "_").to_uppercase())
}

/// The drawings each tile shows: the style's own, or one per variant picked.
fn looks(variant: &str) -> Vec<Option<Drawing>> {
    if variant == STYLE {
        return vec![None];
    }
    Drawing::ALL
        .into_iter()
        .filter(|d| variant == ALL || d.name() == variant)
        .map(Some)
        .collect()
}

/// The categories the filter and the picker leave, each with its icons: all of one whose name the filter finds.
fn shown(category: &str, query: &str) -> Vec<(&'static str, Vec<&'static iro_ui::rune::Icon>)> {
    icons::CATEGORIES
        .iter()
        .filter(|(name, _)| category == ALL || *name == category)
        .map(|(name, list)| {
            let kept = if name.to_lowercase().contains(query) {
                list.to_vec()
            } else {
                list.iter().copied().filter(|i| i.name.contains(query)).collect()
            };
            (*name, kept)
        })
        .filter(|(_, list)| !list.is_empty())
        .collect()
}

/// The page's lead: what the set is, how to draw one, and what a click copied, with its names in code.
fn lead(look: &Look, total: usize, copied: &str) -> El {
    let mut words = format!(
        "{total} icons in {} categories from iro_ui::icons, drawn with Glyph::new(&icons::FOLDER). Each style shows \
         its own drawing; variant picks another. Click an icon to copy its name",
        icons::CATEGORIES.len()
    );
    let mut code = ["iro_ui::icons", "Glyph::new(&icons::FOLDER)", "variant"]
        .map(|w| {
            let at = words.find(w).unwrap_or(0);
            Span::new(at, at + w.len()).mono()
        })
        .to_vec();
    if !copied.is_empty() {
        words.push_str(": ");
        code.push(Span::new(words.len(), words.len() + copied.len()).mono());
        words.push_str(copied);
        words.push_str(" copied");
    }
    words.push('.');
    let em = look.root().length("--iro-text-2xs", 0.0).unwrap_or(11.0);
    super::display::hint(look, words, code).my(em)
}

fn space(look: &Look, token: &str) -> f32 {
    look.root().length(token, 0.0).unwrap_or(0.0)
}

pub fn page(s: &Lab, column: usize, look: &Look, width: f32, layer: &mut Vec<El>) -> El {
    let me = &s.icons[column];
    let query = me.filter.text.trim().to_lowercase();
    let categories = shown(&me.category, &query);
    let drawings = looks(&me.variant);
    let size: f32 = me.size.parse().unwrap_or(24.0);
    let total: usize = icons::CATEGORIES.iter().map(|(_, l)| l.len()).sum();

    let mut category_options = vec![SelectOption::new(ALL, "All categories")];
    category_options.extend(
        icons::CATEGORIES
            .iter()
            .map(|(name, list)| SelectOption::new(*name, *name).hint(list.len().to_string())),
    );
    let variant_options = [
        (STYLE, "The style's own"),
        ("normal", "Normal"),
        ("bold", "Bold"),
        ("fill", "Fill"),
        ("fill-bold", "Fill bold"),
        (ALL, "All four"),
    ]
    .map(|(v, l)| SelectOption::new(v, l));
    let size_options = SIZES.map(|v| SegmentedOption::new(v, format!("{v} px")));

    let tools = row()
        .flex_wrap()
        .items_center()
        .gap(space(look, "--iro-space-4"))
        .mb(space(look, "--iro-space-4"))
        .child(
            TextField::new(format!("c{column}-icons-filter"), &me.filter)
                .size(Size::Sm)
                .label("Filter icons")
                .placeholder("Filter icons")
                .start(&icons::SEARCH)
                .on_edit(move |s: &mut Lab| &mut s.icons[column].filter)
                .build(look)
                // The browser's own width for an input, its padding and icon included.
                .w(204.0),
        )
        .child(
            Select::new(
                format!("c{column}-icons-category"),
                &category_options,
                &me.category_open,
            )
            .label("Category")
            .size(Size::Sm)
            .width(220.0)
            .value(Some(&me.category))
            .on_choose(
                move |s: &mut Lab| &mut s.icons[column].category_open,
                move |s: &mut Lab, v: &str, _| s.icons[column].category = v.to_string(),
            )
            .build(look, layer),
        )
        .child(
            Segmented::new(format!("c{column}-icons-size"), &size_options, &me.size)
                .size(SegmentedSize::Sm)
                .label("Icon size")
                .on_pick(move |s: &mut Lab, v: &str| s.icons[column].size = v.to_string())
                .build(look),
        )
        .child(
            Select::new(format!("c{column}-icons-variant"), &variant_options, &me.variant_open)
                .label("Variant")
                .size(Size::Sm)
                .width(220.0)
                .value(Some(&me.variant))
                .on_choose(
                    move |s: &mut Lab| &mut s.icons[column].variant_open,
                    move |s: &mut Lab, v: &str, _| s.icons[column].variant = v.to_string(),
                )
                .build(look, layer),
        );

    let mut page = super::opens_with_margin(col().w_full())
        .child(lead(look, total, &me.copied))
        .child(tools);
    if categories.is_empty() {
        return page.child(super::display::note(
            look,
            &format!("No icon matches \"{}\".", me.filter.text),
        ));
    }
    // Only the categories on screen and the next ones are built: every icon at once is thousands of elements to lay
    // out and paint on each step of a resize. The rest hold about the height they will have.
    let gap = space(look, "--iro-space-2");
    let wide = 88f32.max(drawings.len() as f32 * (size + 16.0) + 16.0);
    let per_line = ((width + gap) / (wide + gap)).floor().max(1.0);
    let heights: Vec<f32> = categories
        .iter()
        .map(|(_, list)| 43.0 + (list.len() as f32 / per_line).ceil() * (size + 50.75 + gap))
        .collect();
    let look = iro_ui::look(look.style(), look.settings());
    let names: Vec<&'static str> = categories.iter().map(|(name, _)| *name).collect();
    page = page.child(
        col()
            .key(format!("c{column}-icons"))
            .w_full()
            .growth(GrowthSpec::default())
            .virtual_rows(
                categories.len(),
                heights[0],
                move |_: &Lab, i| names[i].into(),
                move |_: &Lab, i| {
                    let (name, list) = &categories[i];
                    section(&look, column, name, list, i == 0, &drawings, size)
                },
            )
            .virtual_row_estimates(move |_: &Lab, i| heights[i])
            .virtual_overscan(0.5, 0.25),
    );
    page
}

/// One category: its name with how many it has, then a tile for each.
fn section(
    look: &Look,
    column: usize,
    category: &'static str,
    list: &[&'static Icon],
    first: bool,
    drawings: &[Option<Drawing>],
    size: f32,
) -> El {
    // The tile, its art and its name, as `icons.css` draws them, worked out once for every tile.
    let tile = Looks::of(look.root(), Node::new(&["button", "lab-icon-tile"]));
    let name = tile.rest.child(Node::new(&["span", "lab-icon-name"]));
    let art_gap = space(look, "--iro-space-3");
    let wide = 88f32.max(drawings.len() as f32 * (size + 16.0) + 16.0);
    let heading = super::display::h3_node(look);
    let count = heading.child(Node::new(&["span", "lab-icons-count"]));

    // The first `h3`'s 24 above collapses with the tools' margin below on the web: it adds only what it has over.
    let above = if first {
        24.0 - space(look, "--iro-space-4")
    } else {
        24.0
    };
    let title = row()
        .items_baseline()
        .mt(above.max(0.0))
        .mb(8.0)
        .child(super::display::h3(look, category).my(0.0))
        .child(words(&count, &list.len().to_string()).ml(count.length("margin-left", 0.0).unwrap_or(4.0)));
    let tiles = list.iter().map(|&i| {
        let picked = rust_name(i.name);
        let art = row().gap(art_gap).h(size).children(drawings.iter().map(|d| {
            let g = Glyph::new(i).size(size);
            match d {
                Some(d) => g.variant(*d),
                None => g,
            }
            .build(&tile.rest)
        }));
        decorate(col(), &tile)
            .key(format!("c{column}-icon-{}", i.name))
            .focusable(true)
            .items_center()
            .gap(space(look, "--iro-space-2"))
            .min_w(0.0)
            .label(i.name)
            .on_press(move |s: &mut Lab, tx: &mut Tx| {
                let copied = picked.clone();
                tx.copy_then(picked.clone(), move |s: &mut Lab, done, _| {
                    if done.is_ok() {
                        s.icons[column].copied = copied.clone();
                    }
                });
                let _ = s;
            })
            .child(art)
            .child(words(&name, i.name).max_w_full().truncate())
    });
    col().w_full().child(title).child(
        el().w_full()
            .auto_fill_columns(wide)
            .gap(space(look, "--iro-space-2"))
            .children(tiles),
    )
}
