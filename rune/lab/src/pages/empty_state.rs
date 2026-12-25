//! EmptyState's page: in a card with an action, in the warning tone, and three side by side
//! (`web/src/components/empty-state/EmptyState.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Button, EmptyState, Variant, icons, paint};

use super::{lab_row, lab_stack};

/// The page's bordered card (`lab-fill` with a line and large corners); a block fills it, as far as its max width.
fn card(look: &Look, inside: EmptyState) -> El {
    let c = look.root();
    col()
        .self_stretch()
        .border(1.0, paint::ink(c, "--iro-line"))
        .border_layout()
        .radius(c.length("--iro-radius-lg", 0.0).unwrap_or(8.0))
        .child(inside.build(look).w_full())
}

pub fn page(look: &Look) -> El {
    lab_stack([
        card(
            look,
            EmptyState::new("Your images will appear here")
                .icon(&icons::IMAGES)
                .text("Generate something, or add a folder from the sidebar.")
                .action(|c| vec![Button::new("Open Generate").variant(Variant::Primary).build(c)]),
        ),
        card(
            look,
            EmptyState::new("The models folder isn't there")
                .icon(&icons::FOLDER)
                .warning(true)
                .text("Pick it again in Settings → Folders."),
        ),
        lab_row([
            EmptyState::new("No files yet")
                .icon(&icons::INFO)
                .text("Files you add land here, newest first.")
                .build(look),
            EmptyState::new("No templates")
                .icon(&icons::PLUS)
                .text("Templates are starting points for new documents.")
                .action(|c| {
                    vec![
                        Button::new("New template")
                            .variant(Variant::Primary)
                            .icon(&icons::PLUS)
                            .build(c),
                    ]
                })
                .build(look),
            EmptyState::new("Folder not found")
                .icon(&icons::ALERT_TRIANGLE)
                .warning(true)
                .text("The archive folder was moved or deleted.")
                .action(|c| vec![Button::new("Choose folder").build(c)])
                .build(look),
        ])
        .items_stretch(),
    ])
    .self_stretch()
}
