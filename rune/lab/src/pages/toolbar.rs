//! Toolbar's page: text formatting with toggles, separators and a text button, and one standing up
//! (`web/src/components/toolbar/Toolbar.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Toolbar, ToolbarButton, icons};

use super::floating::section;
use super::lab_stack;
use crate::Lab;

fn toggle(s: &mut Lab, mark: &'static str) {
    let marks = &mut s.floating.marks;
    match marks.iter().position(|m| *m == mark) {
        Some(i) => {
            marks.remove(i);
        }
        None => marks.push(mark),
    }
}

pub fn page(s: &Lab, c: usize, look: &Look, _: &mut Vec<El>) -> El {
    let on = |mark: &str| s.floating.marks.contains(&mark);
    let formatting = Toolbar::new("Text formatting")
        .button(
            ToolbarButton::new(format!("c{c}-bold"), &icons::TYPE, "Bold")
                .active(on("bold"))
                .on_press(|s: &mut Lab| toggle(s, "bold")),
        )
        .button(
            ToolbarButton::new(format!("c{c}-italic"), &icons::FONT, "Italic")
                .active(on("italic"))
                .on_press(|s: &mut Lab| toggle(s, "italic")),
        )
        .button(ToolbarButton::new(format!("c{c}-link"), &icons::LINK, "Link"))
        .separator()
        .button(ToolbarButton::new(format!("c{c}-image"), &icons::IMAGE, "Insert image").text("Image"))
        .separator()
        .button(ToolbarButton::new(format!("c{c}-copy"), &icons::COPY, "Copy"))
        .button(ToolbarButton::new(format!("c{c}-delete"), &icons::TRASH, "Delete").disabled(true));
    let tool = |key: &'static str, icon, label| {
        ToolbarButton::new(format!("c{c}-tool-{key}"), icon, label)
            .active(s.floating.tool == key)
            .on_press(move |s: &mut Lab| s.floating.tool = key)
    };
    let tools = Toolbar::new("Tools")
        .vertical(true)
        .button(tool("select", &icons::CURSOR, "Select"))
        .button(tool("draw", &icons::PENCIL, "Draw"))
        .button(tool("text", &icons::TYPE, "Text"));
    lab_stack([
        section(look, "Text formatting (Tab in, arrows between)"),
        formatting.build(look),
        section(look, "Standing up"),
        tools.build(look),
    ])
}
