//! The state of the display and layout pages: Kbd, Badge, Chip, Avatar, the progress and status pieces, Notice,
//! EmptyState, Tabs, Accordion, Collapsible, Splitter and the rest of the layout parts; and the body text they share.

use iro_ui::paint;
use iro_ui::rune::{El, text};
use iro_ui::style::{Look, Node};
use iro_ui::{Style, Within};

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
            menus: vec![None; Style::ALL.len()],
            count: 3,
            lines: 1240.0,
            progress: 0.42,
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
    let p = look.root().child(
        Node::new(&["p", "lab-hint"])
            .style("color", "var(--iro-fg-3)")
            .style("font-size", "var(--iro-text-2xs)"),
    );
    paragraph(&p, text)
}

/// A `<p>`: text with the browser's margin of a line above and below.
pub fn paragraph(within: &impl Within, text: &str) -> El {
    words(within, text).my(within.computed().font_size())
}
