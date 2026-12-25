//! The state of the display and layout pages: Kbd, Badge, Chip, Avatar, the progress and status pieces, Notice,
//! EmptyState, Tabs, Accordion, Collapsible, Splitter and the rest of the layout parts; and the body text they share.

use iro_ui::headless::NumberFieldState;
use iro_ui::paint;
use iro_ui::rune::{El, Span, TextCase, col, row, text};
use iro_ui::style::{Look, Node};
use iro_ui::{CarouselState, Within};

pub struct State {
    // Chip
    pub filters: Vec<String>,
    pub tags: Vec<String>,
    pub detail: bool,
    // Tabs
    pub panel: String,
    pub section: String,
    pub filter: String,
    pub unread: bool,
    pub flagged: bool,
    pub workspace: String,
    pub app: String,
    pub line: String,
    pub pass: String,
    pub start: String,
    pub controlnet: bool,
    pub hires: bool,
    /// Each column's open tab menu: the tabs' key and the tab's value.
    pub menus: Vec<Option<(String, String)>>,
    // CountBubble and Counter
    pub count: i64,
    pub lines: f64,
    // ProgressBar
    pub progress: f32,
    // Accordion
    pub one: Vec<String>,
    pub many: Vec<String>,
    // Collapsible: which are open, the switches, the slider and the number fields
    pub folds: Vec<bool>,
    pub stage: bool,
    pub adetailer: bool,
    pub autosave: bool,
    pub denoise: f32,
    /// Steps and Minutes, each column's typing in them (column × field), and whether Steps has its own value.
    pub numbers: [Option<f64>; 2],
    pub typing: Vec<NumberFieldState>,
    pub own_steps: bool,
    // Splitter: the params row's share, the panes' share and the saved one
    pub params: f32,
    pub share: f32,
    pub saved: f32,
    // ResizeGrip: each box's size (`None`: its own) and the boxes' measured text
    pub sizes: Vec<[Option<f32>; 2]>,
    pub texts: Vec<[f32; 2]>,
    // TreeRow
    pub outfits: bool,
    pub file: String,
    pub shelf: String,
    pub characters: bool,
    pub places: bool,
    pub picked: String,
    // StarRating, Banner, Veil and Carousel
    pub rating: u8,
    pub banner: bool,
    pub veiled: bool,
    /// Which of the page's veils were pressed open.
    pub revealed: [bool; 5],
    /// Each column's two carousels: their rows differ in width from style to style.
    pub slides: Vec<[CarouselState; 2]>,
}

impl Default for State {
    fn default() -> State {
        State {
            filters: vec!["Documents".into()],
            tags: vec!["travel".into(), "family".into(), "summer".into()],
            detail: true,
            panel: "overview".into(),
            section: "home".into(),
            filter: "all".into(),
            unread: true,
            flagged: false,
            workspace: "editor".into(),
            app: "generate".into(),
            line: "generation".into(),
            pass: "first".into(),
            start: "inpaint".into(),
            controlnet: false,
            hires: true,
            menus: vec![None; crate::MAX_COLUMNS],
            count: 3,
            lines: 1240.0,
            progress: 0.42,
            one: vec!["export".into()],
            many: vec!["export".into(), "seats".into()],
            folds: vec![true, false, false, false, false, true, false, false],
            stage: true,
            adetailer: false,
            autosave: true,
            denoise: 0.38,
            numbers: [Some(14.0), Some(5.0)],
            typing: (0..crate::MAX_COLUMNS * 2).map(|_| NumberFieldState::empty()).collect(),
            own_steps: false,
            params: 0.6,
            share: 0.4,
            saved: 0.4,
            sizes: vec![[None; 2]; 6],
            texts: vec![[0.0; 2]; 3],
            outfits: true,
            file: "fantasy.txt".into(),
            shelf: "All".into(),
            characters: true,
            places: false,
            picked: "hero.txt".into(),
            rating: 3,
            banner: true,
            veiled: true,
            revealed: [false; 5],
            slides: vec![Default::default(); crate::MAX_COLUMNS],
        }
    }
}

/// Text in the font and color of what it's in, as a `<span>`.
pub fn words(within: &impl Within, words: &str) -> El {
    let c = within.computed();
    text(words.to_string())
        .font(paint::font(c))
        .color(paint::ink(c, "color"))
}

/// A `<p className="lab-hint">`: small muted text, with a paragraph's margins.
pub fn note(look: &Look, text: &str) -> El {
    let p = hint_node(look);
    paragraph(&p, text)
}

/// A `lab-hint`'s text without its margins, with `spans` (its `code`, say) marked: the page sets the margins, as
/// they collapse with what's beside it on the web.
pub fn hint(look: &Look, words: String, spans: Vec<Span>) -> El {
    let p = hint_node(look);
    // shortcut: a line with code stays the hint's line height, where the browser grows it by about 1 point around
    // the mono font's metrics; reading them needs `rune-font`, which isn't a dependency. Upgrade if Rune exposes them.
    text(words)
        .font(paint::font(&p))
        .color(paint::ink(&p, "color"))
        .spans(spans)
        .wrap()
}

fn hint_node(look: &Look) -> std::rc::Rc<iro_ui::Computed> {
    look.root().child(
        Node::new(&["p", "lab-hint"])
            .style("color", "var(--iro-fg-3)")
            .style("font-size", "var(--iro-text-2xs)"),
    )
}

/// The page's `h3` (`kit.css`): small, bold, muted capitals, 24 below what comes before and 8 above what follows.
pub fn h3(look: &Look, text: &str) -> El {
    words(&h3_node(look), text)
        .text_case(TextCase::Uppercase)
        .mt(24.0)
        .mb(8.0)
}

/// The page's `h3` as the cascade sees it, for what sits inside it. Its look is set here, as the cascade can't read
/// the `:not()` of the rule that gives it.
pub fn h3_node(look: &Look) -> std::rc::Rc<iro_ui::Computed> {
    look.root().child(
        Node::new(&["h3"])
            .style("font-weight", "700")
            .style("color", "var(--iro-fg-3)")
            .style("font-size", "var(--iro-text-xs)")
            .style("letter-spacing", "0.08em"),
    )
}

fn space(within: &impl Within, token: &str, fallback: f32) -> f32 {
    within.computed().length(token, 0.0).unwrap_or(fallback)
}

/// `lab-chip`: the page's own chip, a small bordered box.
pub fn lab_chip(within: &impl Within) -> El {
    let c = within.computed();
    row()
        .items_center()
        .py(space(within, "--iro-space-1", 4.0))
        .px(space(within, "--iro-space-3", 12.0))
        .fill(paint::ink(c, "--iro-surface-2"))
        .border(1.0, paint::ink(c, "--iro-line"))
        .border_layout()
        .radius(space(within, "--iro-radius-md", 6.0))
}

/// `lab-card`: a stand-in for real content, a dashed card padded 24 × 32.
pub fn lab_card(within: &impl Within) -> El {
    let c = within.computed();
    col()
        .py(24.0)
        .px(32.0)
        .fill(paint::ink(c, "--iro-surface-2"))
        .border(1.0, paint::ink(c, "--iro-line-strong"))
        .border_dash(3.0, 3.0)
        .border_layout()
        .radius(space(within, "--iro-radius-lg", 10.0))
}

/// A `<p>`: text with the browser's margin of a line above and below.
pub fn paragraph(within: &impl Within, text: &str) -> El {
    words(within, text).my(within.computed().font_size())
}
