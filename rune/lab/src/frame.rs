//! The Lab's frame: the sidebar of pages, and each column with its look's pickers above the page.

use iro_ui::rune::{El, ScrollSpec, col, row, text};
use iro_ui::style::Look;
use iro_ui::{Button, Select, SelectOption, Size, Style, Variant, paint};

use crate::{Column, Lab, Page, pages};

/// The frame is drawn in clean, the style pages open in too.
pub const STYLE: Style = Style::ALL[0];

/// The pages, as ghost buttons; the open one pressed.
pub fn sidebar(s: &Lab, frame: &Look) -> El {
    let c = frame.root();
    let mut list = col()
        .w(200.0)
        .h_full()
        .gap(4.0)
        .pt(16.0)
        .px(12.0)
        .border_sides([0.0, 1.0, 0.0, 0.0], paint::ink(c, "--iro-line"))
        // More pages than a short window holds.
        .scroll(ScrollSpec::default());
    list = list.child(
        text("iro-ui Lab")
            .font(paint::font(c))
            .color(paint::ink(c, "--iro-fg"))
            .pb(12.0),
    );
    for page in Page::ALL {
        let b = Button::new(page.name())
            .key(format!("page-{}", page.name()))
            .variant(Variant::Ghost)
            .pressed(s.page == page)
            .on_press(move |s: &mut Lab| s.page = page);
        list = list.child(b.build(frame));
    }
    list
}

fn names(style: Style, attr: &str) -> Vec<SelectOption> {
    style.names(attr).into_iter().map(|n| SelectOption::new(n, n)).collect()
}

/// One column: its look's theme and accent, then the page in that look.
pub fn column(s: &Lab, i: usize, c: &Column, layer: &mut Vec<El>) -> El {
    let look = iro_ui::look(c.style, &c.settings);
    let root = look.root();
    let head = {
        let themes = names(c.style, "data-iro-theme");
        let accents = names(c.style, "data-iro-accent");
        let theme = Select::new(format!("c{i}-theme"), &themes, &s.pickers[i][0])
            .label("Theme")
            .size(Size::Sm)
            .width(150.0)
            .value(Some(
                c.settings
                    .theme
                    .as_deref()
                    .unwrap_or(themes.first().map_or("", |o| o.value.as_str())),
            ))
            .on_choose(
                move |s: &mut Lab| &mut s.pickers[i][0],
                move |s: &mut Lab, v: &str, _| s.columns[i].settings.theme = Some(v.to_string()),
            )
            .build(&*look, layer);
        let accent = Select::new(format!("c{i}-accent"), &accents, &s.pickers[i][1])
            .label("Accent")
            .size(Size::Sm)
            .width(150.0)
            .value(Some(
                c.settings
                    .accent
                    .as_deref()
                    .unwrap_or(accents.first().map_or("", |o| o.value.as_str())),
            ))
            .on_choose(
                move |s: &mut Lab| &mut s.pickers[i][1],
                move |s: &mut Lab, v: &str, _| s.columns[i].settings.accent = Some(v.to_string()),
            )
            .build(&*look, layer);
        let name = text(c.style.name())
            .font(paint::font(root))
            .color(paint::ink(root, "--iro-fg-2"));
        row()
            .gap(8.0)
            .items_center()
            .px(16.0)
            .py(8.0)
            .child(name)
            .child(row().w(150.0).child(theme))
            .child(row().w(150.0).child(accent))
    };
    let page = pages::page(s, i, &look, layer);
    let title = pages::heading(&look, s.page.name());
    let stage = col()
        .key(format!("c{i}-stage"))
        .gap(8.0)
        .padding(32.0)
        .child(title)
        .child(page)
        .scroll(ScrollSpec::default())
        .grow(1.0);
    col()
        .grow(1.0)
        .h_full()
        .min_w(0.0)
        .fill(paint::ink(root, "--iro-bg"))
        .border_sides([0.0, 1.0, 0.0, 0.0], paint::ink(root, "--iro-line"))
        .child(head)
        .child(stage)
}
