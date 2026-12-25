//! The Lab's sidebar, as `web/lab/shell/Sidebar.tsx` and `sidebar.css` draw it: a filter box over the pages in
//! sections that open and close. The filter finds pages by name and whole sections by theirs; Enter opens the first
//! match. shortcut: rows and sections appear and go at once, where the web folds them and glides the highlight; add
//! the motion once the Lab's frame has its own.

use std::f32::consts::FRAC_PI_2;

use iro_ui::paint::ink;
use iro_ui::rune::{El, ScrollSpec, Tx, col, icon, row, spacer, text};
use iro_ui::style::Look;
use iro_ui::{Size, TextField, icons};

use crate::header::{face, px};
use crate::{Lab, Page};

/// `--nav-w: 15.5rem`, its right line included.
pub const WIDTH: f32 = 15.5 * 16.0;

/// Where each page sits: `web/lab/shell/groups.ts`'s `GROUPS`, in its order. A page none lists goes under "Other".
const GROUPS: &[(&str, &[&str])] = &[
    (
        "Inputs",
        &[
            "Autocomplete",
            "Button",
            "ButtonGroup",
            "Checkbox",
            "ColorPicker",
            "CopyButton",
            "DropZone",
            "Field",
            "IconButton",
            "InheritField",
            "InlineInput",
            "MultiSegmented",
            "MultiSelect",
            "NativeSelect",
            "NumberField",
            "OtpField",
            "PickerField",
            "RadioGroup",
            "ScrubField",
            "Segmented",
            "Select",
            "SingleSelect",
            "Slider",
            "Switch",
            "SyntaxEditor",
            "TagInput",
            "TextArea",
            "TextField",
            "WindowDrop",
        ],
    ),
    ("Dates", &["Calendar", "DatePicker", "RangeCalendar", "TimeField"]),
    (
        "Display",
        &[
            "Avatar",
            "AvatarGroup",
            "Badge",
            "Banner",
            "Chip",
            "CountBubble",
            "Counter",
            "EmptyState",
            "IconWell",
            "Kbd",
            "Meter",
            "Notice",
            "ProgressBar",
            "ProgressRing",
            "PropertyList",
            "RunBar",
            "Skeleton",
            "Spinner",
            "StarRating",
            "Stat",
            "StatStrip",
            "StatusDot",
            "SyntaxText",
            "Trend",
            "Veil",
        ],
    ),
    (
        "Navigation",
        &[
            "AppSidebar",
            "Breadcrumbs",
            "Menubar",
            "NavigationMenu",
            "Stepper",
            "Toolbar",
        ],
    ),
    (
        "Overlays",
        &[
            "AlertDialog",
            "CommandPalette",
            "ContextMenu",
            "Dialog",
            "Drawer",
            "HoverCard",
            "Menu",
            "Popover",
            "Sheet",
            "Toaster",
            "Tooltip",
            "Tour",
        ],
    ),
    (
        "Layout",
        &[
            "Accordion",
            "Carousel",
            "Collapsible",
            "Divider",
            "FloatingBar",
            "Panel",
            "ResizeGrip",
            "ScrollArea",
            "SectionTitle",
            "Splitter",
            "Tabs",
            "TreeRow",
        ],
    ),
];

/// The Lab's pages by section, each sorted by name, without the empty sections (`groups.ts`'s `sectionsOf`).
fn sections() -> Vec<(&'static str, Vec<Page>)> {
    let mut pages = Page::ALL.to_vec();
    pages.sort_by_key(|p| p.name());
    let listed = |p: &Page| GROUPS.iter().any(|(_, ids)| ids.contains(&p.name()));
    let mut out: Vec<(&'static str, Vec<Page>)> = GROUPS
        .iter()
        .map(|(name, ids)| {
            (
                *name,
                pages.iter().copied().filter(|p| ids.contains(&p.name())).collect(),
            )
        })
        .collect();
    out.push(("Other", pages.iter().copied().filter(|p| !listed(p)).collect()));
    out.retain(|(_, items)| !items.is_empty());
    out
}

/// Each section's pages the filter keeps: all of a section whose name it finds, else the pages it finds by name.
fn found(query: &str) -> Vec<(&'static str, Vec<Page>, Vec<Page>)> {
    let says = |t: &str| t.to_lowercase().contains(query);
    sections()
        .into_iter()
        .map(|(name, items)| {
            let kept = if says(name) {
                items.clone()
            } else {
                items.iter().copied().filter(|p| says(p.name())).collect()
            };
            (name, items, kept)
        })
        .collect()
}

/// What Enter opens: a page of that name before one whose section has it.
fn first(s: &Lab) -> Option<Page> {
    let query = s.nav_filter.text.trim().to_lowercase();
    let all: Vec<Page> = found(&query).into_iter().flat_map(|(_, _, kept)| kept).collect();
    all.iter()
        .copied()
        .find(|p| p.name().to_lowercase().contains(&query))
        .or(all.first().copied())
}

/// Shows a page, and opens its section so its row shows once the filter is cleared.
fn pick(s: &mut Lab, page: Page) {
    if let Some((home, _)) = sections().into_iter().find(|(_, items)| items.contains(&page)) {
        s.nav_closed.retain(|n| *n != home);
    }
    s.page = page;
}

/// The page list; gone while it's hidden.
pub fn sidebar(s: &Lab, frame: &Look) -> El {
    if !s.nav_open {
        return col().w(0.0);
    }
    let c = frame.root();
    let (sm, gap) = (px(c, "--iro-control-sm"), px(c, "--iro-space-1"));
    let (inset, radius) = (px(c, "--iro-space-3"), px(c, "--iro-radius-md"));
    let query = s.nav_filter.text.trim().to_lowercase();
    let filtering = !query.is_empty();

    let search = TextField::new("lab-nav-filter", &s.nav_filter)
        .size(Size::Sm)
        .start(&icons::SEARCH)
        .placeholder("Filter pages")
        .label("Filter pages")
        .on_edit(|s: &mut Lab| &mut s.nav_filter)
        .on_commit(|s: &mut Lab, _: &mut Tx| {
            if let Some(p) = first(s) {
                pick(s, p)
            }
        })
        .build(frame);

    let head_font = face(c, &[("font-size", "var(--iro-text-xs)"), ("font-weight", "500")]);
    let count_font = face(
        c,
        &[
            ("font-size", "var(--iro-text-xs)"),
            ("font-variant-numeric", "tabular-nums"),
        ],
    );
    let mut list = col().w_full();
    let mut any = false;
    for (name, items, kept) in found(&query) {
        if kept.is_empty() {
            continue;
        }
        any = true;
        // While filtering, every match shows, and the headings only name the sections.
        let expanded = filtering || !s.nav_closed.contains(&name);
        let holds = !expanded && items.contains(&s.page);
        let ink_at = |token| ink(c, token);
        let head_ink = if holds { "--iro-fg" } else { "--iro-fg-3" };
        let mut title = text(name).font(head_font).color(ink_at(head_ink));
        let mut chevron = icon(&icons::CHEVRON_DOWN, 12.0)
            .color(ink_at(head_ink))
            .rotate(if expanded { 0.0 } else { -FRAC_PI_2 });
        if filtering {
            chevron = chevron.opacity(0.0);
        } else {
            title = title.group_color(ink_at("--iro-fg"));
            chevron = chevron.group_color(ink_at("--iro-fg"));
        }
        let count = kept.len();
        let mut head = row()
            .key(format!("lab-nav-section-{name}"))
            .w_full()
            .h(sm)
            .px(inset)
            .gap(px(c, "--iro-space-2"))
            .items_center()
            .radius(radius)
            .mb(gap)
            .child(title)
            .child(spacer())
            .child(text(count.to_string()).font(count_font).color(ink_at("--iro-fg-4")))
            .child(chevron);
        if !filtering {
            head = head
                .hover_group()
                .focusable(true)
                .role("button")
                .label(name)
                .on_press(move |s: &mut Lab| {
                    if let Some(at) = s.nav_closed.iter().position(|n| *n == name) {
                        s.nav_closed.remove(at);
                    } else {
                        s.nav_closed.push(name);
                    }
                });
        }
        let mut section = col().w_full().child(head);
        if expanded {
            for page in kept {
                section = section.child(item(s, frame, page));
            }
        }
        // The room between sections.
        list = list.child(section.mb(inset));
    }
    if !any {
        let words = format!("Nothing matches \u{201c}{}\u{201d}", s.nav_filter.text.trim());
        let f = face(c, &[("font-size", "var(--iro-text-sm)")]);
        list = list.child(
            text(words)
                .font(f)
                .color(ink(c, "--iro-fg-3"))
                .wrap()
                .center()
                .w_full()
                .px(px(c, "--iro-space-4"))
                .mt(px(c, "--iro-space-5")),
        );
    }

    let side = px(c, "--iro-space-2");
    col()
        .key("lab-nav")
        .w(WIDTH)
        .h_full()
        .fill(ink(c, "--iro-surface"))
        .border_sides([0.0, 1.0, 0.0, 0.0], ink(c, "--iro-line"))
        // The line takes its room, as the web's border-box does.
        .pr(1.0)
        .child(row().w_full().padding(side).child(search.grow(1.0)))
        .child(
            col()
                .key("lab-nav-list")
                .w_full()
                .grow(1.0)
                .min_h(0.0)
                // The web list's scrollbar takes its room at the right; Rune's lies over the rows.
                .child(
                    list.pl(side)
                        .pr(side + px(c, "--iro-scrollbar-size"))
                        .pb(px(c, "--iro-space-5")),
                )
                .scroll(ScrollSpec::default()),
        )
}

/// One page's row: 28 points tall in a 32-point slot; the page shown is tinted, its name in full ink.
fn item(s: &Lab, frame: &Look, page: Page) -> El {
    let c = frame.root();
    let current = page == s.page;
    let f = face(
        c,
        &[
            ("font-size", "var(--iro-text-sm)"),
            ("font-weight", if current { "500" } else { "400" }),
        ],
    );
    let ink_at = |token| ink(c, token);
    let name = text(page.name())
        .font(f)
        .color(ink_at(if current { "--iro-fg" } else { "--iro-fg-2" }))
        .group_color(ink_at("--iro-fg"));
    let mut b = row()
        .key(format!("page-{}", page.name()))
        .w_full()
        .h(px(c, "--iro-control-sm"))
        .px(px(c, "--iro-space-3"))
        .items_center()
        .radius(px(c, "--iro-radius-md"))
        .hover_group()
        .focusable(true)
        .role("button")
        .label(page.name())
        .child(name)
        .on_press(move |s: &mut Lab| pick(s, page));
    b = if current {
        b.fill(ink_at("--iro-accent-soft"))
    } else {
        b.hover_fill(ink_at("--iro-field-hover"))
    };
    col()
        .w_full()
        .h(px(c, "--iro-control-sm") + px(c, "--iro-space-1"))
        .child(b)
}
