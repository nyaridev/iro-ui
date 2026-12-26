//! The Lab's sidebar, as `web/lab/shell/Sidebar.tsx` and `sidebar.css` draw it: a filter box over the pages in
//! sections that open and close. The filter finds pages by name and whole sections by theirs; Enter opens the first
//! match. Every row and section stays in the list and folds away when the filter leaves it out, on the timings
//! `sidebar.css` gives the web's. shortcut: the highlight lands on a newly picked page at once, where the web glides
//! it there (`glide.ts`); bring the glide over when the frame moves its own parts.

use std::f32::consts::FRAC_PI_2;

use iro_ui::paint::{self, ink};
use iro_ui::rune::{AnimExt, El, ScrollSpec, Spring, TextEdit, Transition, Tx, col, icon, row, spacer, text};
use iro_ui::style::{Look, value};
use iro_ui::{Computed, Node};
use iro_ui::{Size, TextField, icons};

use rune_kit_core::ScrollBarStyle;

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
        "Charts",
        &[
            "BarChart",
            "CurveChart",
            "DonutChart",
            "LineChart",
            "ShareBar",
            "Sparkline",
        ],
    ),
    ("Data", &["DataTable", "Pagination"]),
    ("Content", &["CodeBlock", "ListItem", "Prose", "Timeline"]),
    (
        "Chat",
        &[
            "Attachment",
            "BranchPicker",
            "Citation",
            "Confirmation",
            "Conversation",
            "Marker",
            "Message",
            "Plan",
            "PromptInput",
            "Questionnaire",
            "Queue",
            "Reasoning",
            "Shimmer",
            "Sources",
            "Suggestions",
            "ToolCall",
            "UsageMeter",
        ],
    ),
    (
        "Developer",
        &[
            "Commit",
            "EnvironmentVariables",
            "FileTree",
            "PackageInfo",
            "SchemaView",
            "Snippet",
            "StackTrace",
            "Terminal",
            "TestResults",
            "WebPreview",
        ],
    ),
    (
        "Media",
        &[
            "AudioPlayer",
            "CropBox",
            "FallbackFace",
            "Image",
            "ImageCarousel",
            "ImageCompare",
            "ImageFramer",
            "ImageStrip",
            "Lightbox",
            "MaskPainter",
            "MediaCard",
            "PlaceholderArt",
            "SpeechInput",
            "Transcription",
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

/// The Lab's own pages, before the components', in the order the web lists them (`App.tsx`'s `LAB_PAGES`).
const FOUNDATIONS: &[Page] = &[Page::Tokens, Page::Base, Page::Motion, Page::Icons];

/// The Lab's pages by section: the foundations, then the components' sections each sorted by name, without the empty
/// sections (`groups.ts`'s `sectionsOf`).
fn sections(shaders: bool) -> Vec<(&'static str, Vec<Page>)> {
    if shaders {
        return Page::SHADERS
            .iter()
            .map(|(name, pages)| (*name, pages.to_vec()))
            .collect();
    }
    let mut pages: Vec<Page> = Page::COMPONENTS
        .into_iter()
        .filter(|p| !FOUNDATIONS.contains(p))
        .collect();
    pages.sort_by_key(|p| p.name());
    let listed = |p: &Page| GROUPS.iter().any(|(_, ids)| ids.contains(&p.name()));
    let mut out: Vec<(&'static str, Vec<Page>)> = vec![("Foundations", FOUNDATIONS.to_vec())];
    out.extend(GROUPS.iter().map(|(name, ids)| {
        (
            *name,
            pages.iter().copied().filter(|p| ids.contains(&p.name())).collect(),
        )
    }));
    out.push(("Other", pages.iter().copied().filter(|p| !listed(p)).collect()));
    out.retain(|(_, items)| !items.is_empty());
    out
}

/// Each section's pages the filter keeps: all of a section whose name it finds, else the pages it finds by name.
fn found(query: &str, shaders: bool) -> Vec<(&'static str, Vec<Page>, Vec<Page>)> {
    let says = |t: &str| t.to_lowercase().contains(query);
    sections(shaders)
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
    let all: Vec<Page> = found(&query, s.page.shader())
        .into_iter()
        .flat_map(|(_, _, kept)| kept)
        .collect();
    all.iter()
        .copied()
        .find(|p| p.name().to_lowercase().contains(&query))
        .or(all.first().copied())
}

/// Shows a page, and opens its section so its row shows once the filter is cleared.
fn pick(s: &mut Lab, page: Page) {
    if let Some((home, _)) = sections(page.shader())
        .into_iter()
        .find(|(_, items)| items.contains(&page))
    {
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
        .on_edit(|s: &mut Lab| {
            s.nav_toggled = false;
            &mut s.nav_filter
        })
        .reflows()
        .search(|s: &mut Lab| {
            s.nav_toggled = false;
            s.nav_filter = TextEdit::new("");
        })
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
    // The web list's parts, for the timings its folds take from `sidebar.css`.
    let at = c
        .child(Node::new(&["nav", "lab-nav"]))
        .child(Node::new(&["div", "lab-nav-list"]))
        .child(Node::new(&["div", "lab-nav-items"]));
    let mut list = col().w_full();
    let mut any = false;
    // Every section and row stays in the list, and folds away when the filter leaves it out.
    for (name, items, kept) in found(&query, s.page.shader()) {
        let gone = kept.is_empty();
        any |= !gone;
        let group = at.child(Node::new(&["section", "lab-nav-group", "lab-nav-fold"]).flag("data-gone", gone));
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
        // A section on its way out keeps its number.
        let count = if gone { items.len() } else { kept.len() };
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
        if !filtering && !gone {
            head = head
                .hover_group()
                .focusable(true)
                .role("button")
                .label(name)
                .on_press(move |s: &mut Lab| {
                    s.nav_toggled = true;
                    if let Some(at) = s.nav_closed.iter().position(|n| *n == name) {
                        s.nav_closed.remove(at);
                    } else {
                        s.nav_closed.push(name);
                    }
                });
        }
        let rows_at = group
            .child(Node::new(&["div"]))
            .child(Node::new(&["div", "lab-nav-fold"]).flag("data-gone", !expanded));
        let li_at = rows_at.child(Node::new(&["ul"]));
        let rows = items.iter().map(|&page| {
            let li = li_at.child(Node::new(&["li"]).flag("data-gone", !kept.contains(&page)));
            item(s, frame, page, &li)
        });
        let rows = fold(
            col().key(format!("lab-nav-rows-{name}")).w_full().children(rows),
            &rows_at,
        );
        // The room between sections folds away with the one above it.
        let section = col()
            .key(format!("lab-nav-group-{name}"))
            .w_full()
            .child(head)
            .child(rows)
            .child(col().h(inset));
        list = list.child(fold(section, &group));
    }
    if !any {
        let words = format!("Nothing matches \u{201c}{}\u{201d}", s.nav_filter.text.trim());
        let f = face(c, &[("font-size", "var(--iro-text-sm)")]);
        // It fades in once the rows have folded away.
        let note = at
            .parent()
            .map_or(c.clone(), |l| l.child(Node::new(&["p", "lab-nav-none"])));
        let wait = note
            .get("--iro-dur-fast")
            .as_deref()
            .and_then(value::time)
            .unwrap_or(0.0);
        let fade = paint::anim(paint::transition(&note, "opacity"));
        list = list.child(
            text(words)
                .key("lab-nav-none")
                .font(f)
                .color(ink(c, "--iro-fg-3"))
                .wrap()
                .center()
                .w_full()
                .px(px(c, "--iro-space-4"))
                .mt(px(c, "--iro-space-5"))
                .transition(Transition::opacity())
                .transition_motion(fade.delay(wait), fade),
        );
    }

    // Everything in the list moves together, as the web's one layout does: on the rows' fold while filtering, which
    // answers every key, or the slower one of a section's rows opening or closing.
    let group = at.child(Node::new(&["section", "lab-nav-group", "lab-nav-fold"]));
    let fold_at = match s.nav_toggled {
        true => group
            .child(Node::new(&["div"]))
            .child(Node::new(&["div", "lab-nav-fold"])),
        false => group,
    };
    let moves = match paint::transition(&fold_at, "grid-template-rows") {
        Some((d, _)) if d > 0.0 => Spring::new(d, 0.0),
        _ => Spring::NONE,
    };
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
            // The bar's room is the wrapper's own padding, so the pointer over the bar is over the wrapper, which
            // tells the thumb it's under the pointer.
            list_bar(c)
                .fill_viewport(
                    col()
                        .key(if s.page.shader() {
                            "lab-shaders-list"
                        } else {
                            "lab-nav-list"
                        })
                        .w_full()
                        .grow(1.0)
                        .min_h(0.0)
                        .child(list.motion(moves).px(side).pb(px(c, "--iro-space-5")))
                        .scroll(ScrollSpec::default()),
                )
                .w_full()
                .grow(1.0)
                .min_h(0.0)
                .pr(px(c, "--iro-scrollbar-size")),
        )
}

/// The list's scrollbar, as `base.css` draws every plain one: Chrome's parts in the room kept at the list's right, the
/// thumb hidden until the pointer is over the list and darker under it or held.
fn list_bar(c: &Computed) -> ScrollBarStyle {
    crate::frame::chrome_bar(
        ink(c, "--iro-scrollbar-thumb"),
        ink(c, "--iro-scrollbar-grab"),
        px(c, "--iro-scrollbar-size"),
        px(c, "--iro-scrollbar-inset"),
    )
}

/// One page's row: 28 points tall in a 32-point slot, `li`; the page shown is tinted, its name in full ink.
fn item(s: &Lab, frame: &Look, page: Page, li: &Computed) -> El {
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
    // The tint never fades in: under the pointer that picked it, it takes over from the hover fill at once.
    b = if current {
        let tint = ink_at("--iro-accent-soft");
        b.fill(tint).hover_fill(tint)
    } else {
        b.hover_fill(ink_at("--iro-field-hover"))
    };
    // Each row brings the room under it, so nothing is left of one that's gone.
    let slot = col().key(format!("lab-nav-li-{}", page.name())).w_full();
    fold(slot.h(li.length("height", 0.0).unwrap_or(0.0)).child(b), li)
}

/// What folds, a section or its rows: hidden (`data-gone`), it shuts to no height and takes its own opacity, which
/// changes on the web part's `opacity` transition; its height moves with the list. It cuts off what it holds, as the
/// web's fold does, so its rows never shrink faster than it does.
fn fold(el: El, at: &Computed) -> El {
    let mut el = el
        .clip_rounded(0.0)
        .opacity_motion(paint::anim(paint::transition(at, "opacity")));
    // It moves and shuts on the web part's own curve (a row's `height`, a fold's `grid-template-rows`), which a spring
    // of the same length lags behind.
    if let Some(curve) = paint::transition(at, "height").or_else(|| paint::transition(at, "grid-template-rows")) {
        el = el.frame_motion(paint::anim(Some(curve)));
    }
    match at.is("visibility", "hidden") {
        true => el
            .h(0.0)
            .opacity(at.number("opacity").unwrap_or(1.0))
            .inert()
            .a11y_hidden(),
        false => el,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::header::switch;
    use iro_ui::Feedback;

    #[test]
    fn each_view_keeps_its_page_and_searches_its_own_list() {
        let mut lab = Lab::default();
        pick(&mut lab, Page::Motion);
        lab.nav_filter = TextEdit::new("motion");
        switch(&mut lab, "shaders");
        assert!(lab.nav_filter.text.is_empty());
        assert_eq!(lab.page, Page::Screentone);
        lab.nav_filter = TextEdit::new("feedback");
        assert_eq!(first(&lab), Some(Page::Feedback(Feedback::Shake)));
        pick(&mut lab, Page::Feedback(Feedback::Sakura));
        switch(&mut lab, "components");
        assert_eq!(lab.page, Page::Motion);
        lab.nav_filter = TextEdit::new("sakura");
        assert_eq!(first(&lab), None);
        switch(&mut lab, "shaders");
        assert_eq!(lab.page, Page::Feedback(Feedback::Sakura));
    }
}
