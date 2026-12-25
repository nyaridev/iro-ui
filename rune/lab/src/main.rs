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
    TextField,
    Field,
    Select,
}

impl Page {
    pub const ALL: [Page; 8] = [
        Page::Button,
        Page::IconButton,
        Page::Switch,
        Page::Checkbox,
        Page::RadioGroup,
        Page::TextField,
        Page::Field,
        Page::Select,
    ];

    pub fn name(self) -> &'static str {
        match self {
            Page::Button => "Button",
            Page::IconButton => "IconButton",
            Page::Switch => "Switch",
            Page::Checkbox => "Checkbox",
            Page::RadioGroup => "RadioGroup",
            Page::TextField => "TextField",
            Page::Field => "Field",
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
    // TextField and Field
    pub fields: Vec<TextEdit>,
    // Select
    pub opens: Vec<ComboboxState>,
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
            compare: true,
            on: true,
            small_on: true,
            picked: vec!["Documents"],
            some: None,
            first_on: true,
            backup: true,
            plan: "team".into(),
            notify: "mentions".into(),
            fields: pages::text_field::TEXTS.iter().copied().map(TextEdit::new).collect(),
            opens: (0..pages::select::COUNT * Style::ALL.len())
                .map(|_| ComboboxState::default())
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
            ("icon-button", |s| s.page = Page::IconButton),
            ("checkbox", |s| s.page = Page::Checkbox),
            ("radio-group", |s| s.page = Page::RadioGroup),
            ("field", |s| s.page = Page::Field),
            ("text-field", |s| s.page = Page::TextField),
            ("select", |s| s.page = Page::Select),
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
