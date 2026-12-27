//! The Rune Design Lab: every component in every style, side by side, as the web Lab shows them (ADR-0005). The
//! frame is drawn in clean; each column is a look of its own. What's done in one column happens in all of them: they
//! share the state, as the web Lab mirrors its columns.
//!
//! `cargo run -p iro-lab` opens it; `-- --snap button.png --scene button` renders a page without a window.

mod catalog;
mod frame;
#[rustfmt::skip]
mod generated;
mod header;
mod pages;
mod sidebar;

use iro_ui::headless::{ComboboxEvent, ComboboxState};
use iro_ui::rune::{AppSpec, Cx, El, TextEdit, Tx, col, row};
use iro_ui::{Settings, Style};

pub use catalog::Page;
use pages::shaders::Effect;

// ── State ─────────────────────────────────

/// The most columns the Lab shows side by side, as on the web (`looks.ts`).
pub const MAX_COLUMNS: usize = 4;

/// A column's look, as the web Lab's `Look`: the style, theme and accent it shows, and how it behaves.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Column {
    /// Its slot in each page's state and keys: it stays when a column before it is removed (the web's `id`).
    pub id: usize,
    pub style: Style,
    pub theme: String,
    pub accent: String,
    pub motion: &'static str,
    pub contrast: &'static str,
    pub font: &'static str,
    /// The theme and accent last picked: a style without them shows the closest it has, and the next gets them back.
    pub picked: (String, String),
}

pub struct Lab {
    pub page: Page,
    /// The other header tab keeps its last page.
    other_page: Page,
    shaders: pages::shaders::State,
    /// The frame's scheme, once the header's sun/moon picked one; none follows the system's.
    pub dark: Option<bool>,
    /// Where the header's right-click menu is open, and what was picked in it, until `poll` does it.
    window_menu: Option<(f32, f32)>,
    window_act: Option<fn(&mut Tx)>,
    /// The sidebar: shown or hidden, its filter, and the sections closed in it.
    pub nav_open: bool,
    pub nav_filter: TextEdit,
    pub nav_closed: Vec<&'static str>,
    /// Whether the list last moved for a section opening or closing, which the web times slower than filtering.
    pub nav_toggled: bool,
    pub columns: Vec<Column>,
    /// The window's size as last laid out, and whether the view on screen follows it to the point (`window_size`).
    window: Option<(f32, f32)>,
    follows_window: std::cell::Cell<bool>,
    /// How far each column's page can scroll, by column id, so a scroll in one moves the others as far through.
    pub stage_max: std::collections::HashMap<usize, f32>,
    /// How tall the last column's line of pickers is, for the dark top of the scrollbar's room beside it.
    pub head_h: f32,
    /// Each column slot's six pickers (style, theme, accent, motion, contrast, font).
    pub pickers: Vec<[ComboboxState; 6]>,
    // Button
    pub pressed: bool,
    pub second: bool,
    pub looping: bool,
    // IconButton
    pub compare: bool,
    // Switch
    pub on: bool,
    pub small_on: bool,
    // Checkbox
    pub picked: Vec<&'static str>,
    pub some: Option<bool>,
    pub first_on: bool,
    pub backup: bool,
    // RadioGroup
    pub plan: String,
    pub notify: String,
    // Segmented
    pub view: String,
    pub tool: String,
    pub layout: String,
    pub captions: String,
    // Slider
    pub volume: f32,
    pub opacity: f32,
    pub plain: f32,
    pub steps: f32,
    pub amount: f32,
    // TextField and Field
    /// One set per column slot: Rune routes focus by an edit's identity, so columns can't share one.
    pub fields: Vec<Vec<TextEdit>>,
    // TextArea: each column's boxes, and the heights picked with their grips
    pub areas: Vec<Vec<TextEdit>>,
    pub area_heights: [Option<f32>; pages::text_area::TEXTS.len()],
    // Select
    pub opens: Vec<ComboboxState>,
    pub format: Option<String>,
    pub font: Option<String>,
    pub place: Option<String>,
    pub wrong: Option<String>,
    // Menu, Popover, Dialog: what each column has open
    pub overlays: Vec<Option<String>>,
    pub start: String,
    pub last: String,
    pub alias: bool,
    pub result: String,
    // Each later group of pages keeps its state in its own file, beside its pages.
    pub inputs: pages::inputs::State,
    pub choosers: pages::choosers::State,
    pub floating: pages::floating::State,
    pub display: pages::display::State,

    pub charts: pages::charts::State,
    pub chat: pages::chat::State,
    pub agent: pages::agent::State,
    pub developer: pages::developer::State,
    pub content: pages::content::State,
    pub media: pages::media::State,
    pub editing: pages::editing::State,
    pub playback: pages::playback::State,
    pub foundations: pages::foundations::State,
    /// The Effects page's window, one per column.
    /// The Icons page's tools, one set per column.
    pub icons: Vec<pages::icons::State>,
}

impl Default for Lab {
    fn default() -> Lab {
        // One column, in the style pages open in; the header's + adds another to compare.
        let columns = vec![frame::look(0, frame::STYLE)];
        Lab {
            page: Page::default(),
            other_page: Page::SHADERS[0],
            shaders: Default::default(),
            dark: None,
            window_menu: None,
            window_act: None,
            nav_open: true,
            nav_filter: TextEdit::new(""),
            nav_closed: Vec::new(),
            nav_toggled: false,
            pickers: (0..MAX_COLUMNS).map(|_| Default::default()).collect(),
            columns,
            window: None,
            follows_window: Default::default(),
            stage_max: Default::default(),
            head_h: 0.0,
            pressed: true,
            second: false,
            looping: true,
            compare: true,
            on: true,
            small_on: true,
            picked: vec!["Documents"],
            some: None,
            first_on: true,
            backup: true,
            plan: "team".into(),
            notify: "mentions".into(),
            view: "grid".into(),
            tool: "brush".into(),
            layout: "rows".into(),
            captions: "tags".into(),
            volume: 70.0,
            opacity: 0.35,
            plain: 40.0,
            steps: 28.0,
            amount: 0.38,
            fields: (0..MAX_COLUMNS)
                .map(|_| pages::text_field::TEXTS.map(TextEdit::new).to_vec())
                .collect(),
            areas: (0..MAX_COLUMNS)
                .map(|_| pages::text_area::TEXTS.map(TextEdit::new).to_vec())
                .collect(),
            area_heights: [None; pages::text_area::TEXTS.len()],
            opens: (0..pages::select::COUNT * crate::MAX_COLUMNS)
                .map(|_| ComboboxState::default())
                .collect(),
            format: Some("webp".into()),
            font: Some("sans".into()),
            place: Some("computer".into()),
            wrong: None,
            overlays: vec![None; crate::MAX_COLUMNS],
            start: "Inpaint".into(),
            last: "nothing yet".into(),
            alias: false,
            result: "Nothing yet.".into(),
            inputs: Default::default(),
            choosers: Default::default(),
            floating: Default::default(),
            display: Default::default(),

            charts: Default::default(),
            chat: Default::default(),
            agent: Default::default(),
            developer: Default::default(),
            content: Default::default(),
            media: Default::default(),
            editing: Default::default(),
            playback: Default::default(),
            foundations: Default::default(),
            icons: (0..MAX_COLUMNS).map(|_| Default::default()).collect(),
        }
    }
}

// ── View ──────────────────────────────────

fn view(s: &Lab, cx: &mut Cx<Lab>) -> El {
    let mut layer = Vec::new();
    let system = cx.system_dark();
    let env = iro_ui::style::Env {
        reduced_motion: cx.is_reduced_motion(),
        ..Default::default()
    };
    let dark = s.dark.unwrap_or(system);
    let frame = iro_ui::look(
        frame::STYLE,
        &Settings {
            theme: Some(if dark { "dark" } else { "light" }.into()),
            sheet: frame::SHEET,
            env,
            ..Settings::default()
        },
    );
    // One tooltip look per window: the frame's.
    cx.help_look(iro_ui::help_look(&*frame));
    let (w, h) = window_size(s, cx);
    iro_ui::set_viewport(w, h);
    // Each column's width, as the web's grid shares the room: at least 18rem, the window scrolling sideways past that.
    let nav = if s.nav_open { sidebar::WIDTH } else { 0.0 };
    let around = nav + frame::gutter(frame.root());
    let count = s.columns.len() as f32;
    let room = ((w - around) / count).max(18.0 * 16.0);
    let [narrow, wide] = frame::BREAKS.map(|room| around + count * room);
    let breaks = [header::BREAK, narrow, wide];
    let columns: Vec<El> = s
        .columns
        .iter()
        .enumerate()
        .map(|(i, c)| frame::column(s, i, c, &frame, room, &mut layer))
        .collect();
    let body = row()
        .w_full()
        .grow(1.0)
        .min_h(0.0)
        .child(sidebar::sidebar(s, &frame))
        .child(row().grow(1.0).h_full().children(columns));
    let top = header::header(s, &frame, dark, system, cx.is_maximized(), w, &mut layer);
    let root = iro_ui::root(&frame, col().w_full().h_full().child(top).child(body), layer);
    // The Shaders pages size their stages by the column, and a popup can be as wide as the window.
    let follows = s.page.shader() || iro_ui::sized_by_viewport();
    s.follows_window.set(follows);
    if follows {
        cx.window_size();
    }
    root.on_layout_tx(move |s: &mut Lab, [_, _, w, h], tx| {
        let was = s.window.replace((w, h)).map_or(w, |(w, _)| w);
        if !breaks.iter().any(|b| (was < *b) != (w < *b)) {
            tx.live_only();
        }
    })
}

/// The window's size. Reading it from `cx` runs the whole view again on every step of a resize, so a view that only
/// changes at a few widths takes the last one laid out: Rune then lays out what's there, and the view runs when a
/// width in `breaks` is passed.
fn window_size(s: &Lab, cx: &Cx<Lab>) -> (f32, f32) {
    match s.window {
        Some(size) if !s.follows_window.get() => size,
        _ => cx.window_size(),
    }
}

fn main() {
    // The header is the title bar, with its own window buttons: the system draws none, and keeps the resize edges,
    // snapping and the window menu.
    let bar = iro_ui::rune::Titlebar::new(header::HEIGHT).controls(false);
    // The icon `build.rs` puts in the .exe, on the window and the taskbar too.
    #[cfg(target_os = "windows")]
    iro_ui::rune::set_app_icon_resource(1);
    iro_ui::rune::App::new(AppSpec::<Lab> {
        scenes: &[
            ("button", |s| s.page = Page::Button),
            // The frame: light, a filter typed, a section closed with the page shown in it, the sidebar hidden.
            ("frame-light", |s| s.dark = Some(false)),
            ("frame-dark", |s| s.dark = Some(true)),
            ("nav-filter", |s| s.nav_filter = TextEdit::new("date")),
            ("nav-nothing", |s| s.nav_filter = TextEdit::new("zebra")),
            ("nav-closed", |s| s.nav_closed = vec!["Inputs"]),
            ("nav-hidden", |s| s.nav_open = false),
            ("window-menu", |s| s.window_menu = Some((420.0, 24.0))),
            // Two columns, as the header's + adds them: clean, then cobalt.
            ("compare", |s| {
                s.columns.push(frame::look(1, Style::ALL[Style::ALL.len() - 1]))
            }),
            // Two looks off the defaults: clean's oled in pink, cobalt's ember in yellow.
            ("themes", |s| {
                let mut a = frame::look(0, Style::ALL[0]);
                (a.theme, a.accent) = ("oled".into(), "pink".into());
                let mut b = frame::look(1, Style::ALL[Style::ALL.len() - 1]);
                (b.theme, b.accent) = ("ember".into(), "yellow".into());
                s.columns = vec![a, b];
            }),
            // The fields in the last style, to focus one with a script.
            ("text-field-last", |s| {
                s.page = Page::TextField;
                s.columns = vec![frame::look(0, Style::ALL[Style::ALL.len() - 1])];
            }),
            ("tokens", |s| s.page = Page::Tokens),
            ("base", |s| s.page = Page::Base),
            ("motion", |s| s.page = Page::Motion),
            ("shaders", |s| header::switch(s, "shaders")),
            // A feedback in reduced motion: a ring in place of a move.
            ("feedback-reduced", |s| {
                pages::shaders::show(s, Effect::Feedback(iro_ui::Feedback::Shake));
                s.columns[0].motion = "reduced";
            }),
            // A feedback in both styles, the last one dark, and in smooth motion.
            ("feedback", |s| {
                pages::shaders::show(s, Effect::Feedback(iro_ui::Feedback::Shake));
                let mut dark = frame::look(1, Style::ALL[Style::ALL.len() - 1]);
                dark.theme = "dark".into();
                let mut smooth = frame::look(2, Style::ALL[0]);
                smooth.motion = "smooth";
                s.columns.extend([dark, smooth]);
            }),
            // A backdrop in a dark theme, where most layers glow instead of shade.
            ("backdrop-dark", |s| {
                pages::shaders::show(s, Effect::Layer(iro_ui::Layer::Aurora));
                s.dark = Some(true);
                s.columns[0].theme = "dark".into();
            }),
            ("icons", |s| s.page = Page::Icons),
            // Every icon in all four variants, at 20 points.
            ("icons-variants", |s| {
                s.page = Page::Icons;
                (s.icons[0].variant, s.icons[0].size) = ("all".into(), "20".into());
            }),
            // The icons in both styles, each drawing the variant its tokens pick.
            ("icons-compare", |s| {
                s.page = Page::Icons;
                s.columns.push(frame::look(1, Style::ALL[Style::ALL.len() - 1]));
            }),
            ("switch", |s| s.page = Page::Switch),
            ("icon-button", |s| s.page = Page::IconButton),
            ("checkbox", |s| s.page = Page::Checkbox),
            ("radio-group", |s| s.page = Page::RadioGroup),
            ("segmented", |s| s.page = Page::Segmented),
            ("slider", |s| s.page = Page::Slider),
            ("text-area", |s| s.page = Page::TextArea),
            ("field", |s| s.page = Page::Field),
            ("text-field", |s| s.page = Page::TextField),
            ("select", |s| s.page = Page::Select),
            ("menu-open", |s| {
                s.page = Page::Menu;
                s.overlays = vec![Some("actions".into()); s.columns.len()];
            }),
            ("popover-open", |s| {
                s.page = Page::Popover;
                s.overlays = vec![Some("rename".into()); s.columns.len()];
            }),
            ("dialog-open", |s| {
                s.page = Page::Dialog;
                s.overlays[0] = Some("copy".into());
            }),
            ("dialog-open-2", |s| {
                s.page = Page::Dialog;
                s.overlays[1] = Some("copy".into());
            }),
            ("alert-open", |s| {
                s.page = Page::AlertDialog;
                s.overlays[1] = Some("delete".into());
            }),
            // Inputs
            ("number-field", |s| s.page = Page::NumberField),
            ("scrub-field", |s| s.page = Page::ScrubField),
            ("inherit-field", |s| s.page = Page::InheritField),
            ("button-group", |s| s.page = Page::ButtonGroup),
            ("copy-button", |s| s.page = Page::CopyButton),
            ("multi-segmented", |s| s.page = Page::MultiSegmented),
            ("inline-input", |s| s.page = Page::InlineInput),
            ("otp-field", |s| {
                s.page = Page::OtpField;
                s.inputs.otp[0][0].value = "1234".into();
                s.inputs.otp[1][0].value = "1234".into();
            }),
            ("drop-zone", |s| s.page = Page::DropZone),
            ("window-drop", |s| s.page = Page::WindowDrop),
            ("color-picker", |s| s.page = Page::ColorPicker),
            ("color-picker-open", |s| {
                s.page = Page::ColorPicker;
                for c in &mut s.inputs.colors[..2] {
                    c[0].open_at("#2a78d6");
                }
            }),
            ("window-drop-open", |s| {
                s.page = Page::WindowDrop;
                s.inputs.window_open[0] = true;
            }),
            ("window-drop-open-right", |s| {
                s.page = Page::WindowDrop;
                s.inputs.window_open[1] = true;
            }),
            ("drop-zone-over", |s| {
                s.page = Page::DropZone;
                for c in &mut s.inputs.drops {
                    c[0].over = true;
                    c[4].over = true;
                }
            }),
            ("button-group-open", |s| {
                s.page = Page::ButtonGroup;
                for c in 0..s.columns.len() {
                    s.overlays[c] = Some("publish".into());
                }
            }),
            ("scrub-field-open", |s| {
                s.page = Page::ScrubField;
                for c in 0..s.columns.len() {
                    let zoom = &mut s.inputs.scrubbing[c * pages::inputs::SCRUBS];
                    zoom.typing = true;
                    zoom.number.set_value_formatted(Some(100.0), "100");
                }
            }),
            ("select-open", |s| {
                s.page = Page::Select;
                for i in 0..s.columns.len() {
                    let current = s.format.clone();
                    s.opens[i * pages::select::COUNT].step(ComboboxEvent::Toggle {
                        current: current.as_deref(),
                    });
                }
            }),
            ("single-select", |s| s.page = Page::SingleSelect),
            ("single-select-open", |s| {
                s.page = Page::SingleSelect;
                for i in 0..s.columns.len() {
                    s.choosers.singles[i * pages::single_select::COUNT].open();
                }
            }),
            ("multi-select", |s| s.page = Page::MultiSelect),
            ("native-select", |s| s.page = Page::NativeSelect),
            ("tag-input", |s| s.page = Page::TagInput),
            ("autocomplete", |s| s.page = Page::Autocomplete),
            ("calendar", |s| s.page = Page::Calendar),
            ("range-calendar", |s| s.page = Page::RangeCalendar),
            ("date-picker", |s| s.page = Page::DatePicker),
            ("time-field", |s| s.page = Page::TimeField),
            ("time-field-open", |s| {
                s.page = Page::TimeField;
                for i in 0..s.columns.len() {
                    s.choosers.times_open[i * pages::time_field::COUNT] = true;
                }
            }),
            ("date-picker-open", |s| {
                s.page = Page::DatePicker;
                for i in 0..s.columns.len() {
                    s.choosers.dates_open[i * pages::date_picker::COUNT] = true;
                }
            }),
            ("autocomplete-open", |s| {
                s.page = Page::Autocomplete;
                for i in 0..s.columns.len() {
                    let field = &mut s.choosers.autos[i * pages::autocomplete::COUNT];
                    field.text.replace_text("b");
                    field.open();
                }
            }),
            ("native-select-open", |s| {
                s.page = Page::NativeSelect;
                for i in 0..s.columns.len() {
                    s.choosers.natives[i * pages::native_select::COUNT + 1].open();
                }
            }),
            ("multi-select-open", |s| {
                s.page = Page::MultiSelect;
                for i in 0..s.columns.len() {
                    s.choosers.multis[i * pages::multi_select::COUNT].step(ComboboxEvent::Toggle { current: None });
                }
            }),
            ("context-menu", |s| s.page = Page::ContextMenu),
            ("context-menu-open", |s| {
                s.page = Page::ContextMenu;
                // At the same place in each column's card.
                s.floating.context = std::array::from_fn(|i| Some(("card", (300.0 + 620.0 * i as f32, 280.0))));
            }),
            ("hover-card", |s| s.page = Page::HoverCard),
            ("hover-card-open", |s| {
                s.page = Page::HoverCard;
                s.floating.person = [iro_ui::HoverCardState {
                    link: true,
                    ..Default::default()
                }; crate::MAX_COLUMNS];
            }),
            ("sheet", |s| s.page = Page::Sheet),
            ("sheet-open", |s| {
                s.page = Page::Sheet;
                s.floating.sheet[0] = Some("details");
            }),
            ("sheet-open-2", |s| {
                s.page = Page::Sheet;
                s.floating.sheet[1] = Some("details");
            }),
            ("sheet-open-bare", |s| {
                s.page = Page::Sheet;
                s.floating.sheet[0] = Some("left");
            }),
            ("drawer", |s| s.page = Page::Drawer),
            ("drawer-open", |s| {
                s.page = Page::Drawer;
                s.floating.share[0].open = true;
            }),
            ("drawer-open-2", |s| {
                s.page = Page::Drawer;
                s.floating.share[1].open = true;
            }),
            ("drawer-open-list", |s| {
                s.page = Page::Drawer;
                s.floating.recent[0].open = true;
            }),
            ("command-palette", |s| s.page = Page::CommandPalette),
            ("command-palette-open", |s| {
                s.page = Page::CommandPalette;
                s.floating.palette[0].open();
            }),
            ("command-palette-open-2", |s| {
                s.page = Page::CommandPalette;
                s.floating.palette[1].open();
            }),
            ("command-palette-open-sample", |s| {
                s.page = Page::CommandPalette;
                s.floating.sample[0].open();
            }),
            ("tour", |s| s.page = Page::Tour),
            ("tour-open", |s| {
                s.page = Page::Tour;
                s.floating.tour[0].open = true;
            }),
            ("tour-open-2", |s| {
                s.page = Page::Tour;
                s.floating.tour[1].open = true;
            }),
            ("tour-open-right", |s| {
                s.page = Page::Tour;
                s.floating.tour[0].open = true;
                s.floating.tour[0].index = 2;
            }),
            ("tour-open-middle", |s| {
                s.page = Page::Tour;
                s.floating.tour[0].open = true;
                s.floating.tour[0].index = 3;
            }),
            ("breadcrumbs", |s| s.page = Page::Breadcrumbs),
            ("breadcrumbs-open", |s| {
                s.page = Page::Breadcrumbs;
                s.floating.crumbs_more[0] = true;
            }),
            ("breadcrumbs-open-2", |s| {
                s.page = Page::Breadcrumbs;
                s.floating.crumbs_more[1] = true;
            }),
            ("stepper", |s| s.page = Page::Stepper),
            ("toolbar", |s| s.page = Page::Toolbar),
            ("menubar", |s| s.page = Page::Menubar),
            ("navigation-menu", |s| s.page = Page::NavigationMenu),
            ("app-sidebar", |s| s.page = Page::AppSidebar),
            ("app-sidebar-folded", |s| {
                s.page = Page::AppSidebar;
                s.floating.folded.fill(true);
            }),
            ("navigation-menu-open", |s| {
                s.page = Page::NavigationMenu;
                for n in &mut s.floating.nav {
                    n.item = Some(0);
                    n.pinned = true;
                }
            }),
            ("navigation-menu-open-docs", |s| {
                s.page = Page::NavigationMenu;
                for n in &mut s.floating.nav {
                    n.item = Some(1);
                    n.pinned = true;
                }
            }),
            ("menubar-open", |s| {
                s.page = Page::Menubar;
                s.floating.menubar.fill(Some(1));
            }),
            ("toaster", |s| s.page = Page::Toaster),
            ("toaster-open", |s| {
                s.page = Page::Toaster;
                for name in ["success", "error", "undo"] {
                    s.floating.toasts.show(pages::toaster::toast_of(name), 0.0);
                }
            }),
            ("kbd", |s| s.page = Page::Kbd),
            ("badge", |s| s.page = Page::Badge),
            ("chip", |s| s.page = Page::Chip),
            ("divider", |s| s.page = Page::Divider),
            ("tabs", |s| s.page = Page::Tabs),
            ("notice", |s| s.page = Page::Notice),
            ("empty-state", |s| s.page = Page::EmptyState),
            ("section-title", |s| s.page = Page::SectionTitle),
            ("panel", |s| s.page = Page::Panel),
            ("status-dot", |s| s.page = Page::StatusDot),
            ("count-bubble", |s| s.page = Page::CountBubble),
            ("counter", |s| s.page = Page::Counter),
            ("progress-bar", |s| s.page = Page::ProgressBar),
            ("progress-ring", |s| s.page = Page::ProgressRing),
            ("meter", |s| s.page = Page::Meter),
            ("skeleton", |s| s.page = Page::Skeleton),
            ("avatar", |s| s.page = Page::Avatar),
            ("avatar-group", |s| s.page = Page::AvatarGroup),
            ("accordion", |s| s.page = Page::Accordion),
            ("accordion-open", |s| {
                s.page = Page::Accordion;
                s.display.one = vec!["seats".into()];
            }),
            ("collapsible", |s| s.page = Page::Collapsible),
            ("collapsible-open", |s| {
                s.page = Page::Collapsible;
                s.display.folds = vec![false; 8];
                s.display.folds[1] = true;
                s.display.adetailer = true;
            }),
            ("scroll-area", |s| s.page = Page::ScrollArea),
            ("splitter", |s| s.page = Page::Splitter),
            ("resize-grip", |s| s.page = Page::ResizeGrip),
            ("tree-row", |s| s.page = Page::TreeRow),
            ("tree-row-open", |s| {
                s.page = Page::TreeRow;
                s.display.outfits = false;
                s.display.places = true;
                s.display.picked = "roomier".into();
            }),
            ("stat", |s| s.page = Page::Stat),
            ("trend", |s| s.page = Page::Trend),
            ("banner", |s| s.page = Page::Banner),
            ("banner-open", |s| {
                s.page = Page::Banner;
                s.display.banner = false;
            }),
            ("star-rating", |s| s.page = Page::StarRating),
            ("icon-well", |s| s.page = Page::IconWell),
            ("property-list", |s| s.page = Page::PropertyList),
            ("veil", |s| s.page = Page::Veil),
            ("veil-open", |s| {
                s.page = Page::Veil;
                s.display.revealed = [true, false, false, true, false];
            }),
            ("carousel", |s| s.page = Page::Carousel),
            ("bar-chart", |s| s.page = Page::BarChart),
            ("curve-chart", |s| s.page = Page::CurveChart),
            ("donut-chart", |s| s.page = Page::DonutChart),
            ("line-chart", |s| s.page = Page::LineChart),
            ("share-bar", |s| s.page = Page::ShareBar),
            ("sparkline", |s| s.page = Page::Sparkline),
            ("usage-meter", |s| s.page = Page::UsageMeter),
            ("stat-strip", |s| s.page = Page::StatStrip),
            ("run-bar", |s| s.page = Page::RunBar),
            ("prose", |s| s.page = Page::Prose),
            ("citation", |s| s.page = Page::Citation),
            ("sources", |s| s.page = Page::Sources),
            ("message", |s| s.page = Page::Message),
            ("attachment", |s| s.page = Page::Attachment),
            ("branch-picker", |s| s.page = Page::BranchPicker),
            ("conversation", |s| s.page = Page::Conversation),
            ("prompt-input", |s| s.page = Page::PromptInput),
            ("suggestions", |s| s.page = Page::Suggestions),
            ("marker", |s| s.page = Page::Marker),
            ("code-block", |s| s.page = Page::CodeBlock),
            ("confirmation", |s| s.page = Page::Confirmation),
            ("tool-call", |s| s.page = Page::ToolCall),
            ("shimmer", |s| s.page = Page::Shimmer),
            ("reasoning", |s| s.page = Page::Reasoning),
            ("plan", |s| s.page = Page::Plan),
            ("queue", |s| s.page = Page::Queue),
            ("questionnaire", |s| s.page = Page::Questionnaire),
            ("snippet", |s| s.page = Page::Snippet),
            ("package-info", |s| s.page = Page::PackageInfo),
            ("commit", |s| s.page = Page::Commit),
            ("environment-variables", |s| s.page = Page::EnvironmentVariables),
            ("file-tree", |s| s.page = Page::FileTree),
            ("schema-view", |s| s.page = Page::SchemaView),
            ("stack-trace", |s| s.page = Page::StackTrace),
            ("terminal", |s| s.page = Page::Terminal),
            ("test-results", |s| s.page = Page::TestResults),
            ("web-preview", |s| s.page = Page::WebPreview),
            ("data-table", |s| s.page = Page::DataTable),
            ("pagination", |s| s.page = Page::Pagination),
            ("list-item", |s| s.page = Page::ListItem),
            ("timeline", |s| s.page = Page::Timeline),
            ("picker-field", |s| s.page = Page::PickerField),
            ("syntax-text", |s| s.page = Page::SyntaxText),
            ("syntax-editor", |s| s.page = Page::SyntaxEditor),
            ("floating-bar", |s| s.page = Page::FloatingBar),
            ("spinner", |s| s.page = Page::Spinner),
            ("tooltip", |s| s.page = Page::Tooltip),
            ("image", |s| s.page = Page::Image),
            ("image-strip", |s| s.page = Page::ImageStrip),
            ("placeholder-art", |s| s.page = Page::PlaceholderArt),
            ("image-carousel", |s| s.page = Page::ImageCarousel),
            ("image-compare", |s| s.page = Page::ImageCompare),
            ("fallback-face", |s| s.page = Page::FallbackFace),
            ("media-card", |s| s.page = Page::MediaCard),
            ("crop-box", |s| s.page = Page::CropBox),
            ("image-framer", |s| s.page = Page::ImageFramer),
            ("mask-painter", |s| s.page = Page::MaskPainter),
            ("speech-input", |s| s.page = Page::SpeechInput),
            ("audio-player", |s| s.page = Page::AudioPlayer),
            ("transcription", |s| s.page = Page::Transcription),
            ("lightbox", |s| s.page = Page::Lightbox),
            ("tabs-open", |s| {
                s.page = Page::Tabs;
                for (i, m) in s.display.menus.iter_mut().enumerate() {
                    *m = Some((format!("c{i}-passes"), "first".into()));
                }
            }),
        ],
        fonts: iro_ui::fonts::FILES,
        families: iro_ui::fonts::FAMILIES,
        // Copy checks and toasts end when their time is up.
        poll: Some(|s: &mut Lab, now, tx| {
            if let Some(act) = s.window_act.take() {
                act(tx);
            }
            pages::inputs::poll(&mut s.inputs, now)
                | s.floating.toasts.poll(now, tx)
                | pages::shaders::playback::poll(s, now, tx)
                | pages::charts::poll(&mut s.charts, now, tx)
                | pages::chat::poll(&mut s.chat, now, tx)
                | pages::agent::poll(&mut s.agent, now, tx)
                | pages::developer::poll(&mut s.developer, now, tx)
                | pages::content::poll(&mut s.content, now, tx)
                | pages::media::poll(&mut s.media, now, tx)
                | pages::editing::poll(&mut s.editing, now, tx)
                | pages::playback::poll(&mut s.playback, now, tx)
        }),
        ..AppSpec::new("iro-ui Lab", (1440.0, 960.0), Lab::default, view)
    })
    .titlebar(bar)
    // The picture keeps step with the window's edge while it's dragged; without this the two reach the screen apart
    // and what's inside shakes. `RUNE_RESIZE_SYNC=0` turns it off, to compare.
    .resize_sync(iro_ui::rune::ResizeSync::On)
    // The effects compile in the background once the first frame is up, so none stalls the window on its first play.
    .prewarm_shaders(iro_ui::shader_specs())
    .run();
}
