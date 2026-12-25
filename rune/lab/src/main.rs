//! The Rune Design Lab: every component in every style, side by side, as the web Lab shows them (ADR-0005). The
//! frame is drawn in clean; each column is a look of its own. What's done in one column happens in all of them: they
//! share the state, as the web Lab mirrors its columns.
//!
//! `cargo run -p iro-lab` opens it; `-- --snap button.png --scene button` renders a page without a window.

mod frame;
mod pages;

use iro_ui::headless::{ComboboxEvent, ComboboxState};
use iro_ui::rune::{AppSpec, Cx, El, TextEdit, col, row};
use iro_ui::{Settings, Style};

// ── State ─────────────────────────────────

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Page {
    #[default]
    Button,
    IconButton,
    Switch,
    Checkbox,
    RadioGroup,
    Segmented,
    Slider,
    TextField,
    TextArea,
    Field,
    Select,
    Menu,
    Popover,
    Dialog,
    AlertDialog,
    Kbd,
    Badge,
    Chip,
    Divider,
    Tabs,
    Notice,
    EmptyState,
    SectionTitle,
    Panel,
    StatusDot,
    CountBubble,
    Counter,
    ProgressBar,
    ProgressRing,
    Meter,
    Skeleton,
    Avatar,
    AvatarGroup,
    Accordion,
    Collapsible,
    ScrollArea,
    Splitter,
    ResizeGrip,
    TreeRow,
    Stat,
    Trend,
    Banner,
    StarRating,
    IconWell,
    PropertyList,
    Veil,
    Carousel,
}

impl Page {
    pub const ALL: [Page; 47] = [
        Page::Button,
        Page::IconButton,
        Page::Switch,
        Page::Checkbox,
        Page::RadioGroup,
        Page::Segmented,
        Page::Slider,
        Page::TextField,
        Page::TextArea,
        Page::Field,
        Page::Select,
        Page::Menu,
        Page::Popover,
        Page::Dialog,
        Page::AlertDialog,
        Page::Kbd,
        Page::Badge,
        Page::Chip,
        Page::Divider,
        Page::Tabs,
        Page::Notice,
        Page::EmptyState,
        Page::SectionTitle,
        Page::Panel,
        Page::StatusDot,
        Page::CountBubble,
        Page::Counter,
        Page::ProgressBar,
        Page::ProgressRing,
        Page::Meter,
        Page::Skeleton,
        Page::Avatar,
        Page::AvatarGroup,
        Page::Accordion,
        Page::Collapsible,
        Page::ScrollArea,
        Page::Splitter,
        Page::ResizeGrip,
        Page::TreeRow,
        Page::Stat,
        Page::Trend,
        Page::Banner,
        Page::StarRating,
        Page::IconWell,
        Page::PropertyList,
        Page::Veil,
        Page::Carousel,
    ];

    pub fn name(self) -> &'static str {
        match self {
            Page::Button => "Button",
            Page::IconButton => "IconButton",
            Page::Switch => "Switch",
            Page::Checkbox => "Checkbox",
            Page::RadioGroup => "RadioGroup",
            Page::Segmented => "Segmented",
            Page::Slider => "Slider",
            Page::TextField => "TextField",
            Page::TextArea => "TextArea",
            Page::Field => "Field",
            Page::Select => "Select",
            Page::Menu => "Menu",
            Page::Popover => "Popover",
            Page::Dialog => "Dialog",
            Page::AlertDialog => "AlertDialog",
            Page::Kbd => "Kbd",
            Page::Badge => "Badge",
            Page::Chip => "Chip",
            Page::Divider => "Divider",
            Page::Tabs => "Tabs",
            Page::Notice => "Notice",
            Page::EmptyState => "EmptyState",
            Page::SectionTitle => "SectionTitle",
            Page::Panel => "Panel",
            Page::StatusDot => "StatusDot",
            Page::CountBubble => "CountBubble",
            Page::Counter => "Counter",
            Page::ProgressBar => "ProgressBar",
            Page::ProgressRing => "ProgressRing",
            Page::Meter => "Meter",
            Page::Skeleton => "Skeleton",
            Page::Avatar => "Avatar",
            Page::AvatarGroup => "AvatarGroup",
            Page::Accordion => "Accordion",
            Page::Collapsible => "Collapsible",
            Page::ScrollArea => "ScrollArea",
            Page::Splitter => "Splitter",
            Page::ResizeGrip => "ResizeGrip",
            Page::TreeRow => "TreeRow",
            Page::Stat => "Stat",
            Page::Trend => "Trend",
            Page::Banner => "Banner",
            Page::StarRating => "StarRating",
            Page::IconWell => "IconWell",
            Page::PropertyList => "PropertyList",
            Page::Veil => "Veil",
            Page::Carousel => "Carousel",
        }
    }
}

/// A column's look.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Column {
    pub style: Style,
    pub settings: Settings,
}

pub struct Lab {
    pub page: Page,
    pub columns: Vec<Column>,
    /// Each column's theme and accent pickers.
    pub pickers: Vec<[ComboboxState; 2]>,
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
    pub fields: Vec<TextEdit>,
    // TextArea
    pub areas: Vec<TextEdit>,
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
}

impl Default for Lab {
    fn default() -> Lab {
        let columns: Vec<Column> = Style::ALL
            .iter()
            .map(|s| Column {
                style: *s,
                settings: Settings::default(),
            })
            .collect();
        Lab {
            page: Page::default(),
            pickers: columns.iter().map(|_| Default::default()).collect(),
            columns,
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
            fields: pages::text_field::TEXTS.iter().copied().map(TextEdit::new).collect(),
            areas: pages::text_area::TEXTS.iter().copied().map(TextEdit::new).collect(),
            opens: (0..pages::select::COUNT * Style::ALL.len())
                .map(|_| ComboboxState::default())
                .collect(),
            format: Some("webp".into()),
            font: Some("sans".into()),
            place: Some("computer".into()),
            wrong: None,
            overlays: vec![None; Style::ALL.len()],
            start: "Inpaint".into(),
            last: "nothing yet".into(),
            alias: false,
            result: "Nothing yet.".into(),
            inputs: Default::default(),
            choosers: Default::default(),
            floating: Default::default(),
            display: Default::default(),
        }
    }
}

// ── View ──────────────────────────────────

fn view(s: &Lab, cx: &mut Cx<Lab>) -> El {
    let mut layer = Vec::new();
    let frame = iro_ui::look(frame::STYLE, &Settings::default());
    // One tooltip look per window: the frame's.
    cx.help_look(iro_ui::help_look(&*frame));
    let (w, h) = cx.window_size();
    iro_ui::set_viewport(w, h);
    let columns = s
        .columns
        .iter()
        .enumerate()
        .map(|(i, c)| frame::column(s, i, c, &mut layer));
    let body = row()
        .w_full()
        .h_full()
        .child(frame::sidebar(s, &frame))
        .child(row().grow(1.0).h_full().children(columns));
    iro_ui::root(&frame, col().w_full().h_full().child(body), layer)
}

fn main() {
    iro_ui::rune::run(AppSpec::<Lab> {
        scenes: &[
            ("button", |s| s.page = Page::Button),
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
            ("tabs-open", |s| {
                s.page = Page::Tabs;
                for (i, m) in s.display.menus.iter_mut().enumerate() {
                    *m = Some((format!("c{i}-passes"), "first".into()));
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
        ],
        fonts: iro_ui::fonts::FILES,
        families: iro_ui::fonts::FAMILIES,
        ..AppSpec::new("iro-ui Lab", (1440.0, 960.0), Lab::default, view)
    });
}
