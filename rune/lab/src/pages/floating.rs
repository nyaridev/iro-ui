//! The state of the floating and navigation pages: ContextMenu, HoverCard, Sheet, Drawer, Toaster, CommandPalette,
//! Tour, AppSidebar, Breadcrumbs, Menubar, NavigationMenu, Stepper and Toolbar; and the Lab helpers only they use.

use iro_ui::rune::{El, TextEdit, row, text};
use iro_ui::style::Look;
use iro_ui::{DrawerState, HoverCardState, NavigationMenuState, PaletteState, Toasts, TourState, paint};

/// One value per column.
pub type PerColumn<T> = [T; crate::MAX_COLUMNS];

pub struct State {
    // ContextMenu: which area's menu each column has open, and where.
    pub context: PerColumn<Option<(&'static str, (f32, f32))>>,
    pub picked: String,
    // HoverCard: the person's and the release's cards.
    pub person: PerColumn<HoverCardState>,
    pub release: PerColumn<HoverCardState>,
    // Sheet: which sheet each column has open, the width the details sheet was given and the libraries shown.
    pub sheet: PerColumn<Option<&'static str>>,
    pub sheet_width: Option<f32>,
    pub libraries: [bool; 3],
    // Drawer: the share drawer, with its email, and the long list.
    pub share: PerColumn<DrawerState>,
    pub email: PerColumn<TextEdit>,
    pub recent: PerColumn<DrawerState>,
    // Toaster: the toasts every column shows.
    pub toasts: Toasts,
    // CommandPalette: the two palettes and the last pick.
    pub palette: PerColumn<PaletteState>,
    pub sample: PerColumn<PaletteState>,
    pub command: String,
    // Tour: the tour and the sample tour, and how the tour ended.
    pub tour: PerColumn<TourState>,
    pub sample_tour: PerColumn<TourState>,
    pub tour_result: &'static str,
    // Breadcrumbs: how deep the long path goes, and whether its ⋯ menu is open.
    pub depth: usize,
    pub crumbs_more: PerColumn<bool>,
    // Stepper: the step the setup is on.
    pub step: usize,
    // Toolbar: the marks that are on, and the tool picked.
    pub marks: Vec<&'static str>,
    pub tool: &'static str,
    // Menubar: the open menu, and the last pick.
    pub menubar: PerColumn<Option<usize>>,
    pub menubar_last: String,
    // NavigationMenu: the open panel, and the last link pressed.
    pub nav: PerColumn<NavigationMenuState>,
    pub nav_last: String,
    // AppSidebar: the page showing, and whether each column's sidebar is folded.
    pub sidebar_page: String,
    pub folded: PerColumn<bool>,
}

impl Default for State {
    fn default() -> State {
        State {
            context: Default::default(),
            picked: "nothing yet".into(),
            person: Default::default(),
            release: Default::default(),
            sheet: Default::default(),
            sheet_width: None,
            libraries: [true, false, false],
            share: Default::default(),
            email: Default::default(),
            recent: Default::default(),
            toasts: Toasts::default(),
            palette: Default::default(),
            sample: Default::default(),
            command: "nothing yet".into(),
            tour: Default::default(),
            sample_tour: Default::default(),
            tour_result: "not taken yet",
            depth: 6,
            crumbs_more: Default::default(),
            step: 1,
            marks: vec!["bold"],
            tool: "select",
            menubar: Default::default(),
            menubar_last: "Nothing yet.".into(),
            nav: Default::default(),
            nav_last: "none yet".into(),
            sidebar_page: "overview".into(),
            folded: Default::default(),
        }
    }
}

/// A root token in points.
pub fn token(look: &Look, name: &str, fallback: f32) -> f32 {
    look.root().length(name, 0.0).unwrap_or(fallback)
}

/// Text in the page's font at a token's size and a color token.
pub fn words(look: &Look, s: &str, size: &str, ink: &str) -> El {
    let mut style = paint::font(look.root());
    style.size = token(look, size, style.size);
    text(s.to_string()).font(style).color(paint::ink(look.root(), ink))
}

/// `lab-card`: a dashed box on the raised surface, holding a line of text.
pub fn lab_card(look: &Look, s: &str) -> El {
    let c = look.root();
    row()
        .pt(24.0)
        .pb(24.0)
        .pl(32.0)
        .pr(32.0)
        .fill(paint::ink(c, "--iro-surface-2"))
        .border(1.0, paint::ink(c, "--iro-line-strong"))
        .border_dash(3.0, 3.0)
        .border_layout()
        .radius(token(look, "--iro-radius-lg", 8.0))
        .child(words(look, s, "--iro-text-sm", "--iro-fg-2"))
}

/// A Lab page's `h3`: small spaced capitals over a section (`kit.css`).
pub fn section(look: &Look, s: &str) -> El {
    let mut style = paint::font(look.root());
    style.size = token(look, "--iro-text-xs", 12.0);
    // The browser draws an `h3` bold.
    style.weight = 700.0;
    style.tracking = style.size * 0.08;
    let title = text(s.to_uppercase())
        .font(style)
        .color(paint::ink(look.root(), "--iro-fg-3"));
    row().mt(24.0).mb(8.0).child(title)
}
