//! The Lab's columns, as `web/lab/shell/ColumnHead.tsx`, `looks.ts` and `columns.css` draw them: a line of pickers
//! above each column (its style, theme and accent, then its motion, contrast and font) with the buttons that remove
//! it or add another beside it, and the page below in that column's look. The header and the sidebar are in
//! `header.rs` and `sidebar.rs`.

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

use iro_ui::rune::{Color, El, GridTrack, Icon, ScrollPos, ScrollSource, ScrollSpec, col, row, spacer, text};
use iro_ui::style::Sheet;
use iro_ui::{Computed, IconButton, IconSize, Node, Select, SelectOption, Settings, Size, Style, icons, paint};
use rune_kit_core::ScrollBarStyle;

use crate::{Column, Lab, MAX_COLUMNS, pages};

/// The frame is drawn in clean, the style pages open in too.
pub const STYLE: Style = Style::ALL[0];

/// The web Lab's own CSS over the style's, for the frame and the foundation pages.
pub const SHEET: Sheet = Sheet(crate::generated::FILES);

/// `system` leaves the root's motion out, so it follows the system's.
const MOTIONS: [&str; 5] = ["system", "full", "smooth", "reduced", "off"];
const CONTRASTS: [&str; 2] = ["normal", "more"];
/// The Font picker's choices: the style's own, or a font family list for the root's `font`.
const FONTS: [(&str, Option<&str>); 4] = [
    ("style", None),
    (
        "Segoe UI",
        Some("\"Segoe UI Variable Text\", \"Segoe UI\", system-ui, sans-serif"),
    ),
    ("Geist", Some("\"Geist Variable\", system-ui, sans-serif")),
    ("System", Some("system-ui, -apple-system, \"Segoe UI\", sans-serif")),
];
/// The accents closest to one a style doesn't have, the closest first.
const ALIKE: [(&str, &[&str]); 10] = [
    ("graphite", &["steel"]),
    ("steel", &["graphite", "blue"]),
    ("blue", &["steel"]),
    ("cyan", &["teal", "blue"]),
    ("teal", &["cyan", "green"]),
    ("green", &["teal"]),
    ("yellow", &["orange"]),
    ("purple", &["violet"]),
    ("violet", &["purple"]),
    ("pink", &["purple", "violet"]),
];

// ── Looks ─────────────────────────────────

/// A column in `style`, in its first theme and accent, behaving as the system does.
pub fn look(id: usize, style: Style) -> Column {
    let first = |attr| style.names(attr).first().map_or(String::new(), |n| n.to_string());
    let (theme, accent) = (first("data-iro-theme"), first("data-iro-accent"));
    Column {
        id,
        style,
        picked: (theme.clone(), accent.clone()),
        theme,
        accent,
        motion: MOTIONS[0],
        contrast: CONTRASTS[0],
        font: FONTS[0].0,
    }
}

/// What the column's root takes.
pub fn settings(c: &Column) -> Settings {
    Settings {
        theme: Some(c.theme.clone()),
        accent: Some(c.accent.clone()),
        more_contrast: c.contrast == "more",
        motion: (c.motion != "system").then(|| c.motion.to_string()),
        font: FONTS
            .iter()
            .find(|(n, _)| *n == c.font)
            .and_then(|(_, f)| f.map(str::to_string)),
        sheet: SHEET,
        ..Settings::default()
    }
}

fn is_dark(style: Style, theme: &str) -> bool {
    let settings = Settings {
        theme: Some(theme.to_string()),
        ..Settings::default()
    };
    iro_ui::look(style, &settings)
        .root()
        .get("color-scheme")
        .is_some_and(|s| s.contains("dark"))
}

/// The column in another style, with the theme and accent picked: by name, else the first theme as light or dark as
/// what's on screen and the closest accent, else the style's defaults.
fn with_style(c: &Column, style: Style) -> Column {
    let themes = style.names("data-iro-theme");
    let accents = style.names("data-iro-accent");
    let dark = is_dark(c.style, &c.theme);
    let (theme, accent) = &c.picked;
    let theme = themes
        .iter()
        .find(|t| *t == theme)
        .or_else(|| themes.iter().find(|t| is_dark(style, t) == dark))
        .or(themes.first());
    let alike = ALIKE.iter().find(|(a, _)| a == accent).map_or(&[][..], |(_, l)| *l);
    let accent = std::iter::once(accent.as_str())
        .chain(alike.iter().copied())
        .find(|a| accents.contains(a))
        .or(accents.first().copied());
    Column {
        style,
        theme: theme.map_or(String::new(), |t| t.to_string()),
        accent: accent.map_or(String::new(), str::to_string),
        ..c.clone()
    }
}

/// A new column: the first style no column shows yet, or the last column's once all are, in the last column's theme
/// or the closest as light or dark, in the first free slot.
fn next(columns: &[Column]) -> Option<Column> {
    let id = (0..MAX_COLUMNS).find(|id| !columns.iter().any(|c| c.id == *id))?;
    let last = columns.last()?;
    let style = Style::ALL
        .iter()
        .copied()
        .find(|s| !columns.iter().any(|c| c.style == *s))
        .unwrap_or(last.style);
    let mut added = look(id, style);
    added.theme = with_style(last, style).theme;
    added.picked.0 = added.theme.clone();
    Some(added)
}

// ── The pickers ───────────────────────────

/// A theme as a small card, half its page and half its gray text, an accent as a dot, in the bar's own edge
/// (`.lab-picker-swatch`). A color icon, so it keeps its colors; kept once made.
fn swatch(accent_dot: bool, style: Style, theme: &str, accent: &str, edge: &str) -> &'static Icon {
    thread_local! {
        static KEPT: RefCell<HashMap<String, &'static Icon>> = RefCell::default();
    }
    let settings = Settings {
        theme: Some(theme.to_string()),
        accent: Some(accent.to_string()),
        ..Settings::default()
    };
    let look = iro_ui::look(style, &settings);
    let ink = |name| hex(look.root(), name);
    // A 12-point swatch centered in the 14 an option's icon takes, as the web's span sits there.
    let body = if accent_dot {
        format!(
            "<circle cx=\"7\" cy=\"7\" r=\"5.5\" fill=\"{}\" stroke=\"{edge}\"/>",
            ink("--iro-accent")
        )
    } else {
        format!(
            "<clipPath id=\"s\"><rect x=\"1\" y=\"1\" width=\"12\" height=\"12\" rx=\"3\"/></clipPath>\
             <g clip-path=\"url(#s)\"><rect x=\"1\" y=\"1\" width=\"12\" height=\"12\" fill=\"{}\"/>\
             <path d=\"M13 1V13H1z\" fill=\"{}\"/></g>\
             <rect x=\"1.5\" y=\"1.5\" width=\"11\" height=\"11\" rx=\"2.5\" fill=\"none\" stroke=\"{edge}\"/>",
            ink("--iro-bg"),
            ink("--iro-fg-3"),
        )
    };
    KEPT.with(|m| {
        *m.borrow_mut().entry(body.clone()).or_insert_with(|| {
            Box::leak(Box::new(Icon {
                name: "lab-swatch",
                view: 14.0,
                body: Box::leak(body.into_boxed_str()),
            }))
        })
    })
}

/// A color token as `#rrggbbaa`, in sRGB as CSS writes it (`paint::ink` is Rune's linear color).
fn hex(c: &Computed, name: &str) -> String {
    let i = c.color(name).unwrap_or_default();
    let [r, g, b, a] = [i.r, i.g, i.b, i.a].map(|v| (v.clamp(0.0, 1.0) * 255.0).round() as u8);
    format!("#{r:02x}{g:02x}{b:02x}{a:02x}")
}

/// One picker: its name, then its value, which opens the list. `usual` is the value that changes nothing: it stays
/// gray, so one that does stands out.
struct Picker {
    label: &'static str,
    value: String,
    options: Vec<SelectOption>,
    usual: Option<&'static str>,
    choose: fn(&mut Column, &str),
}

fn pickers(c: &Column, edge: &str) -> [Picker; 6] {
    let plain = |names: &[&str]| names.iter().map(|n| SelectOption::new(*n, *n)).collect::<Vec<_>>();
    let styles: Vec<&str> = Style::ALL.iter().map(|s| s.name()).collect();
    [
        Picker {
            label: "Style",
            value: c.style.name().into(),
            options: plain(&styles),
            usual: None,
            choose: |c, v| {
                if let Some(s) = Style::ALL.iter().find(|s| s.name() == v) {
                    *c = with_style(c, *s);
                }
            },
        },
        Picker {
            label: "Theme",
            value: c.theme.clone(),
            options: (c.style.names("data-iro-theme").iter())
                .map(|t| SelectOption::new(*t, *t).icon(swatch(false, c.style, t, &c.accent, edge)))
                .collect(),
            usual: None,
            choose: |c, v| {
                c.theme = v.into();
                c.picked.0 = v.into();
            },
        },
        Picker {
            label: "Accent",
            value: c.accent.clone(),
            options: (c.style.names("data-iro-accent").iter())
                .map(|a| SelectOption::new(*a, *a).icon(swatch(true, c.style, &c.theme, a, edge)))
                .collect(),
            usual: None,
            choose: |c, v| {
                c.accent = v.into();
                c.picked.1 = v.into();
            },
        },
        Picker {
            label: "Motion",
            value: c.motion.into(),
            options: plain(&MOTIONS),
            usual: Some(MOTIONS[0]),
            choose: |c, v| c.motion = MOTIONS.into_iter().find(|m| *m == v).unwrap_or(MOTIONS[0]),
        },
        Picker {
            label: "Contrast",
            value: c.contrast.into(),
            options: plain(&CONTRASTS),
            usual: Some(CONTRASTS[0]),
            choose: |c, v| c.contrast = CONTRASTS.into_iter().find(|m| *m == v).unwrap_or(CONTRASTS[0]),
        },
        Picker {
            label: "Font",
            value: c.font.into(),
            options: plain(&FONTS.map(|(n, _)| n)),
            usual: Some(FONTS[0].0),
            choose: |c, v| c.font = FONTS.iter().find(|(n, _)| *n == v).map_or(FONTS[0].0, |(n, _)| *n),
        },
    ]
}

/// The column widths where its line of pickers changes: names beside values from the first, one line from the second.
pub const BREAKS: [f32; 2] = [30.0 * 16.0, 52.0 * 16.0];

/// The line above column `i` (slot `c.id`), drawn in the Lab's look. `room` is the column's width: all six pickers
/// fit in one line from 52rem, three to a line from 30rem, names above values below that (`columns.css`).
fn head(s: &Lab, i: usize, c: &Column, frame: &Rc<Computed>, room: f32, layer: &mut Vec<El>) -> El {
    let space = |n: &str| frame.length(n, 0.0).unwrap_or(0.0);
    let bar = frame.child(Node::new(&["div", "lab-column-head"]));
    let list = bar.child(Node::new(&["div", "lab-pickers"]));
    let id = c.id;
    let mut cells: Vec<El> = Vec::new();
    let narrow = room < BREAKS[0];
    let per_line = if room >= BREAKS[1] { 6 } else { 3 };
    for (k, p) in pickers(c, &hex(&bar, "--iro-edge")).into_iter().enumerate() {
        let usual = p.usual.is_some_and(|u| u == p.value);
        let picker = list.child(Node::new(&["div", "lab-picker"]).flag("data-usual", usual).nth(k, 6));
        let name = picker.child(Node::new(&["span"]));
        let value = picker.child(
            Node::new(&["div"])
                .attr("data-value", Some(p.value.clone()))
                .flag("data-swatch", p.options.iter().any(|o| o.icon.is_some())),
        );
        let choose = p.choose;
        let field = Select::new(
            format!("c{id}-{}", p.label.to_lowercase()),
            &p.options,
            &s.pickers[id][k],
        )
        .label(p.label)
        .size(Size::Sm)
        .fit()
        .value(Some(&p.value))
        .on_choose(
            move |s: &mut Lab| &mut s.pickers[id][k],
            move |s: &mut Lab, v: &str, _| {
                if let Some(c) = s.columns.iter_mut().find(|c| c.id == id) {
                    choose(c, v);
                }
            },
        )
        .build(&value, layer);
        let field = sized(&value, &p.value, field);
        let label = text(p.label).font(paint::font(&name)).color(paint::ink(&name, "color"));
        if narrow {
            // Names above values, each picker reaching back so its value's fill starts a little before the edge.
            cells.push(
                col()
                    .ml(-space("--iro-space-2"))
                    .child(label.pl(space("--iro-space-2")))
                    .child(field),
            );
        } else {
            // Names and values are the grid's own cells, so they line up from line to line. The fourth picker, how
            // the look behaves, stands apart from what it is when all six share a line.
            let gap = match k % per_line {
                0 => 0.0,
                3 => space("--iro-space-6"),
                _ => space("--iro-space-3"),
            };
            cells.push(row().items_center().ml(gap).child(label));
            cells.push(row().items_center().ml(space("--iro-space-1")).child(field));
        }
    }
    let tracks = vec![GridTrack::auto(); if narrow { 3 } else { per_line * 2 }];
    let (row_gap, column_gap) = if narrow {
        (space("--iro-space-1"), space("--iro-space-2"))
    } else {
        (0.0, 0.0)
    };
    let lines = col()
        .grid_columns(&tracks)
        .gaps(row_gap, column_gap)
        .items_center()
        .children(cells);
    let mut actions = row().gap(space("--iro-space-1"));
    let n = s.columns.len();
    if n > 1 {
        actions = actions.child(
            IconButton::new(&icons::CLOSE, "Remove this column")
                .key(format!("c{id}-remove"))
                .size(IconSize::Xs)
                .on_press(move |s: &mut Lab| s.columns.retain(|c| c.id != id))
                .build(&bar),
        );
    }
    if i + 1 == n && n < MAX_COLUMNS {
        actions = actions.child(
            IconButton::new(&icons::PLUS, "Add a column to compare")
                .key(format!("c{id}-add"))
                .size(IconSize::Xs)
                .on_press(|s: &mut Lab| {
                    if let Some(c) = next(&s.columns) {
                        s.columns.push(c);
                    }
                })
                .build(&bar),
        );
    }
    let left = if i > 0 { 1.0 } else { 0.0 };
    row()
        .w_full()
        .items_start()
        .gap(space("--iro-space-2"))
        .py(space("--iro-space-1"))
        .px(space("--iro-space-4"))
        .fill(paint::ink(&bar, "--iro-surface"))
        .border_sides([0.0, 0.0, 1.0, left], paint::ink(&bar, "--iro-line"))
        .border_layout()
        .child(lines.min_w(0.0))
        .child(spacer())
        .child(actions)
}

/// A picker's field as wide as the web's: laid over its value written unseen, with the room `columns.css` gives
/// that before it (and the swatch) and after it (the arrow and a point to spare).
fn sized(value: &Rc<Computed>, words: &str, field: El) -> El {
    let before = value.child(value.node().pseudo("before"));
    let pad = |side: &str| before.length(side, 0.0).unwrap_or(0.0);
    let height = value
        .child(Node::new(&["div", "iro-select"]))
        .length("height", 0.0)
        .unwrap_or(24.0);
    row()
        .h(height)
        .items_center()
        .child(
            text(words.to_string())
                .font(paint::font(&before))
                .color(iro_ui::rune::Color::TRANSPARENT)
                .a11y_hidden()
                .pl(pad("padding-left"))
                .pr(pad("padding-right")),
        )
        .child(field.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)))
}

/// The room the web's page keeps for its scrollbar, at the right of the last column.
pub fn gutter(frame: &Rc<Computed>) -> f32 {
    frame
        .child(Node::new(&["div", "lab-stage"]))
        .length("--iro-scrollbar-size", 0.0)
        .unwrap_or(0.0)
}

/// The page's scrollbar, as the web's `.lab-stage` draws it (`base.css`): Chrome's parts at the stage's sizes, its
/// thumb in the page's own ink and more of it under the pointer, and
/// always there while the page overflows. Its ink is in the last column's scheme, as the web page takes it.
fn page_bar(look: &iro_ui::style::Look) -> ScrollBarStyle {
    let root = look.root();
    let stage = root.child(Node::new(&["div", "lab-stage"]));
    let size = stage.length("--iro-scrollbar-size", 0.0).unwrap_or(10.0);
    let inset = stage.length("--iro-scrollbar-inset", 0.0).unwrap_or(3.0);
    // The cascade has no system colors: `CanvasText` is the scheme's text, black or white.
    let dark = root.get("color-scheme").is_some_and(|s| s.contains("dark"));
    let text = if dark { "white" } else { "black" };
    let ink = |token: &str| {
        let value = stage.get(token).unwrap_or_default().replace("CanvasText", text);
        iro_ui::style::color::color(&value, iro_ui::style::Rgba::TRANSPARENT).map_or(Color::TRANSPARENT, paint::color)
    };
    chrome_bar(ink("--iro-scrollbar-thumb"), ink("--iro-scrollbar-grab"), size, inset).always_visible()
}

/// A bar in the room beside its viewport, sized as `base.css` sizes Chrome's parts: `size` wide, the thumb inside a
/// clear `inset` border, and under the pointer or held a point thinner border round a wider thumb in `grab`.
pub fn chrome_bar(thumb: Color, grab: Color, size: f32, inset: f32) -> ScrollBarStyle {
    // shortcut: the kit keeps one clear border and pins the thumb to the strip's outer side, so the thinner border
    // stands in for both states: at rest the thumb sits a point further out and runs a point longer at each end than
    // Chrome's, and widening grows it toward the page only. Upgrade if the kit centers a thumb or takes a border per
    // state.
    ScrollBarStyle::native(thumb, grab)
        .webkit_parts(size, inset - 1.0, 0.0)
        .width(size - 2.0 * inset)
        .hover_width(size - 2.0 * (inset - 1.0))
        .min_thumb(size * 3.0)
        .gutter()
}

/// Column `i`: the line of pickers in the Lab's look, then the page in the column's own. `room` is its width.
/// The key of a column's scroller. Each page has one of its own, so it starts at its top.
pub fn stage(s: &Lab, id: usize) -> String {
    format!("c{id}-stage-{}", s.page.name())
}

pub fn column(s: &Lab, i: usize, c: &Column, frame: &iro_ui::Look, room: f32, layer: &mut Vec<El>) -> El {
    let mut settings = settings(c);
    if settings.motion.is_none() {
        settings.env = frame.settings().env;
    }
    let frame = frame.root();
    let look = iro_ui::look(c.style, &settings);
    let root = look.root();
    let id = c.id;
    let padding = frame.length("--iro-space-6", 0.0).unwrap_or(32.0);
    let left = if i > 0 { 1.0 } else { 0.0 };
    let page = pages::page(s, id, &look, room - 2.0 * padding - left, layer);
    let title = pages::heading(&look, s.page.name());
    let last = i + 1 == s.columns.len();
    // The pickers scroll with the page and hold to its top (`position: sticky`), so the page's scrollbar runs beside
    // them too. The last column's tell the scrollbar's room how far down their dark reaches.
    let mut pickers = head(s, i, c, frame, room, layer).sticky_top(0.0);
    if last {
        pickers = pickers.on_layout_tx(|s: &mut Lab, [_, _, _, h], tx| {
            if s.head_h == h {
                tx.live_only();
            }
            s.head_h = h;
        });
    }
    let stage = col()
        .key(stage(s, id))
        .child(pickers)
        .child(
            // Each page is its own, so a new one takes the old one's place at once, as the web's does, instead of
            // its parts gliding into the old page's parts' places.
            col()
                .key(format!("c{id}-page-{}", s.page.name()))
                .w_full()
                .gap(8.0)
                .padding(padding)
                .child(title)
                .child(page),
        )
        .scroll(ScrollSpec::default())
        .fill(paint::ink(root, "--iro-bg"))
        .on_scroll_offset_state(move |s: &mut Lab, at: ScrollPos, tx| {
            tx.live_only();
            s.stage_max.insert(id, at.max[1]);
            // The web Lab's columns share one page scroll. Here each has its own, so one the user moves takes the
            // others as far through; their own moves are the app's and go no further.
            if matches!(at.source, ScrollSource::None | ScrollSource::Programmatic) {
                return;
            }
            let through = if at.max[1] > 0.0 { at.offset[1] / at.max[1] } else { 0.0 };
            for c in s.columns.iter().filter(|c| c.id != id) {
                let max = s.stage_max.get(&c.id).copied().unwrap_or(0.0);
                tx.scroll_to_instant(stage(s, c.id), 0.0, through * max);
            }
        })
        .grow(1.0);
    // The web's page keeps room for its one scrollbar at the right (`scrollbar-gutter: stable`), so its columns share
    // what's left; here the last column takes that room and draws its bar there, which moves with all of them. The bar's
    // wrapper reaches over the room and keeps it as its own padding, so the pointer over the bar is over the wrapper,
    // which tells the thumb it's under the pointer.
    let gutter = if last { gutter(frame) } else { 0.0 };
    let stage = if last {
        page_bar(&look)
            .fill_viewport(stage)
            .grow(1.0)
            .min_h(0.0)
            .mr(-gutter)
            .pr(gutter)
    } else {
        stage
    };
    // The room shows the pickers' fill beside them and the page's below, as the web page's background does.
    let pickers_fill = paint::ink(&frame.child(Node::new(&["div", "lab-column-head"])), "--iro-surface");
    let mut column = col()
        .grow(1.0)
        .h_full()
        .min_w(18.0 * 16.0)
        .pr(gutter)
        .fill(pickers_fill)
        .border_sides([0.0, 0.0, 0.0, left], paint::ink(root, "--iro-line"));
    if last {
        column = column.child(
            iro_ui::rune::el()
                .pin(None, Some(s.head_h), Some(0.0), Some(0.0))
                .w(gutter)
                .fill(paint::ink(root, "--iro-bg")),
        );
    }
    column.child(stage)
}
