//! Tabs' page, in every look: an app header (nav with icons and a menu chevron), folder tabs joined to their panel,
//! line tabs with a badge and with checkboxes, stage chips (a menu, checkboxes, a problem), then the plain looks
//! (`web/src/components/tabs/Tabs.lab.tsx`).

use iro_ui::rune::{El, Icon};
use iro_ui::style::Look;
use iro_ui::{BadgeTone, MenuAction, MenuEntry, Tab, Tabs, TabsVariant, icons};

use super::display::{State, note, paragraph};
use super::lab_stack;
use crate::Lab;

const STARTS: [(&str, &str, &Icon); 3] = [
    ("txt2img", "Text to image", &icons::TYPE),
    ("img2img", "Image to image", &icons::IMAGE),
    ("inpaint", "Inpaint", &icons::PENCIL),
];

/// What a tab's menu does when an entry is chosen.
fn choose(s: &mut Lab, tab: &str, action: &str) {
    let d = &mut s.display;
    match tab {
        "generate" if action == "Generate" => d.app = "generate".into(),
        "first" => {
            if let Some((id, ..)) = STARTS.iter().find(|(_, label, _)| *label == action) {
                d.start = (*id).into();
            }
        }
        "home" => d.section = "home".into(),
        _ => {}
    }
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let d = &s.display;
    let key = |name: &str| format!("c{c}-{name}");
    // Which tabs' menu is open in this column.
    let open = |name: &str| {
        d.menus[c]
            .as_ref()
            .filter(|(k, _)| *k == key(name))
            .map(|(_, v)| v.as_str())
    };
    let toggle = |name: &str| {
        let k = key(name);
        move |s: &mut Lab, tab: &str, on: bool| s.display.menus[c] = on.then(|| (k.clone(), tab.to_string()))
    };
    let pick = |f: fn(&mut State) -> &mut String| move |s: &mut Lab, v: &str| *f(&mut s.display) = v.to_string();
    let check = move |s: &mut Lab, tab: &str, on: bool| match tab {
        "controlnet" => s.display.controlnet = on,
        "hires" => s.display.hires = on,
        "unread" => s.display.unread = on,
        "flagged" => s.display.flagged = on,
        _ => {}
    };

    let app = [
        Tab::new("generate", "Generate").icon(&icons::SPARKLE).menu(
            vec![
                MenuEntry::Action(MenuAction::new("Generate").icon(&icons::SPARKLE)),
                MenuEntry::Action(MenuAction::new("Compare").icon(&icons::COMPARE)),
            ],
            "Generate or Compare",
        ),
        Tab::new("gallery", "Gallery").icon(&icons::IMAGES),
        Tab::new("models", "Models").icon(&icons::CUBE),
        Tab::new("wildcards", "Wildcards").icon(&icons::SHUFFLE),
    ];
    let lines = [
        Tab::new("generation", "Generation").icon(&icons::SLIDERS),
        Tab::new("checkpoints", "Checkpoints").icon(&icons::CUBE),
        Tab::new("loras", "LoRAs").icon(&icons::LAYERS),
    ];
    let lines_badged = {
        let mut l = lines.clone();
        l[2] = l[2].clone().badge("1032", BadgeTone::Neutral);
        l
    };
    let start = STARTS.iter().find(|(id, ..)| *id == d.start);
    let mut first = Tab::new("first", "First pass").icon(&icons::ACTIVITY).menu(
        STARTS
            .iter()
            .map(|(id, label, i)| MenuEntry::Action(MenuAction::new(*label).icon(i).checked(d.start == *id)))
            .collect(),
        "First pass: what it starts from",
    );
    if let Some((_, label, _)) = start.filter(|(id, ..)| *id != "txt2img") {
        first = first.badge(*label, BadgeTone::Accent);
    }
    let passes = [
        first,
        Tab::new("controlnet", "ControlNet")
            .icon(&icons::FIGURE)
            .checked(d.controlnet),
        Tab::new("hires", "Hires fix")
            .icon(&icons::SCALE_UP)
            .checked(d.hires)
            .problem(d.hires.then_some("Hires fix: pick an upscaler.")),
    ];
    let passes_line = [
        Tab::new("first", "First pass"),
        Tab::new("controlnet", "ControlNet").checked(d.controlnet),
        Tab::new("hires", "Hires fix").checked(d.hires),
    ];
    let project = [
        Tab::new("overview", "Overview"),
        Tab::new("activity", "Activity"),
        Tab::new("settings", "Settings").disabled(true),
    ];
    let sections = [
        Tab::new("home", "Home").icon(&icons::INFO).menu(
            vec![
                MenuEntry::Action(MenuAction::new("Home")),
                MenuEntry::Action(MenuAction::new("Archive")),
            ],
            "Home views",
        ),
        Tab::new("projects", "Projects").icon(&icons::PLUS),
        Tab::new("files", "Files"),
    ];
    let filters = [
        Tab::new("all", "All").badge("3", BadgeTone::Accent),
        Tab::new("unread", "Unread").checked(d.unread),
        Tab::new("flagged", "Flagged").checked(d.flagged),
    ];
    let workspace = [
        Tab::new("editor", "Editor"),
        Tab::new("preview", "Preview"),
        Tab::new("history", "History"),
    ];

    let line_label = lines
        .iter()
        .find(|t| t.value == d.line)
        .map_or(String::new(), |t| t.label.clone());
    let project_text = match d.panel.as_str() {
        "overview" => "Summary, owner and dates go here.",
        "activity" => "Recent changes, newest first.",
        _ => "Not ready yet.",
    };
    let workspace_text = match d.workspace.as_str() {
        "editor" => "The text editor.",
        "preview" => "How it looks once published.",
        _ => "Earlier versions.",
    };

    let mut all = vec![
        Tabs::new(key("app"), &app, &d.app)
            .label("App")
            .variant(TabsVariant::Nav)
            .on_pick(pick(|d| &mut d.app))
            .on_menu(open("app"), toggle("app"), choose)
            .build(look, layer),
        Tabs::new(key("folder"), &lines, &d.line)
            .label("Workspace panels")
            .variant(TabsVariant::Folder)
            .on_pick(pick(|d| &mut d.line))
            .panel(|p| paragraph(p, &format!("{line_label} settings.")))
            .build(look, layer),
        Tabs::new(key("panels"), &lines_badged, &d.line)
            .label("Panels")
            .on_pick(pick(|d| &mut d.line))
            .build(look, layer),
        Tabs::new(key("passes"), &passes, &d.pass)
            .label("Passes")
            .variant(TabsVariant::Chip)
            .on_pick(pick(|d| &mut d.pass))
            .on_check(check)
            .on_menu(open("passes"), toggle("passes"), choose)
            .build(look, layer),
        Tabs::new(key("passes-line"), &passes_line, &d.pass)
            .label("Passes, as line tabs")
            .on_pick(pick(|d| &mut d.pass))
            .on_check(check)
            .build(look, layer),
        Tabs::new(key("project"), &project, &d.panel)
            .label("Project")
            .on_pick(pick(|d| &mut d.panel))
            .panel(|p| paragraph(p, project_text))
            .build(look, layer),
    ];
    for (name, variant) in [("pill", TabsVariant::Pill), ("nav", TabsVariant::Nav)] {
        all.push(
            Tabs::new(key(name), &sections, &d.section)
                .label(format!("Section ({name})"))
                .variant(variant)
                .on_pick(pick(|d| &mut d.section))
                .on_menu(open(name), toggle(name), choose)
                .build(look, layer),
        );
    }
    all.push(note(
        look,
        &format!(
            "pill (a switcher in a header) and nav (site navigation). Section: {}; the chevron on Home opens its menu.",
            d.section
        ),
    ));
    all.push(
        Tabs::new(key("filters"), &filters, &d.filter)
            .label("Filters")
            .variant(TabsVariant::Chip)
            .on_pick(pick(|d| &mut d.filter))
            .on_check(check)
            .build(look, layer),
    );
    all.push(
        Tabs::new(key("workspace"), &workspace, &d.workspace)
            .label("Workspace")
            .variant(TabsVariant::Folder)
            .on_pick(pick(|d| &mut d.workspace))
            .panel(|p| paragraph(p, workspace_text))
            .build(look, layer),
    );
    lab_stack(all).max_w(560.0)
}
