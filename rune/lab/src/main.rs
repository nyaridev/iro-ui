//! The Rune Design Lab: every component in every style, side by side, as the web Lab shows them (ADR-0005). The
//! frame is drawn in clean; each column is a look of its own. What's done in one column happens in all of them: they
//! share the state, as the web Lab mirrors its columns.
//!
//! `cargo run -p iro-lab` opens it; `-- --snap button.png --scene button` renders a page without a window.

mod frame;
mod pages;

use iro_ui::headless::SelectState;
use iro_ui::rune::{AppSpec, Cx, El, TextEdit, col, row};
use iro_ui::{Settings, Style};

// ── State ─────────────────────────────────

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Page {
    #[default]
    Button,
    Switch,
    TextField,
    Select,
}

impl Page {
    pub const ALL: [Page; 4] = [Page::Button, Page::Switch, Page::TextField, Page::Select];

    pub fn name(self) -> &'static str {
        match self {
            Page::Button => "Button",
            Page::Switch => "Switch",
            Page::TextField => "TextField",
            Page::Select => "Select",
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
    pub pickers: Vec<[SelectState; 2]>,
    // Button
    pub pressed: bool,
    pub second: bool,
    pub looping: bool,
    // Switch
    pub on: bool,
    pub small_on: bool,
    // TextField
    pub fields: Vec<TextEdit>,
    // Select
    pub opens: Vec<SelectState>,
    pub format: Option<String>,
    pub font: Option<String>,
    pub place: Option<String>,
    pub wrong: Option<String>,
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
            on: true,
            small_on: true,
            fields: ["", "", "", "", "1024", "Not a path", "Disabled"]
                .into_iter()
                .map(TextEdit::new)
                .collect(),
            opens: (0..pages::select::COUNT * Style::ALL.len())
                .map(|_| SelectState::default())
                .collect(),
            format: Some("webp".into()),
            font: Some("sans".into()),
            place: Some("computer".into()),
            wrong: None,
        }
    }
}

// ── View ──────────────────────────────────

fn view(s: &Lab, _: &mut Cx<Lab>) -> El {
    let mut layer = Vec::new();
    let frame = iro_ui::look(frame::STYLE, &Settings::default());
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
            ("text-field", |s| s.page = Page::TextField),
            ("select", |s| s.page = Page::Select),
            ("select-open", |s| {
                s.page = Page::Select;
                for i in 0..s.columns.len() {
                    s.opens[i * pages::select::COUNT].open();
                }
            }),
        ],
        fonts: iro_ui::fonts::FILES,
        families: iro_ui::fonts::FAMILIES,
        ..AppSpec::new("iro-ui Lab", (1440.0, 960.0), Lab::default, view)
    });
}
