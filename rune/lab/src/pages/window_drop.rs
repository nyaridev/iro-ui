//! WindowDrop's page: it listens while the page is open, and a button shows the overlay without a drag
//! (`web/src/components/window-drop/WindowDrop.lab.tsx`). Here it hears drags over its column.

use iro_ui::rune::{El, text};
use iro_ui::style::Look;
use iro_ui::{Button, WindowDrop, paint};

use super::{hint, lab_stack};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let open = s.inputs.window_open[c];
    let root = look.root();
    let dropped = if s.inputs.window_dropped.is_empty() {
        "nothing yet".to_string()
    } else {
        s.inputs.window_dropped.join(", ")
    };
    let body = lab_stack([
        text("Drag files from your desktop anywhere over this window, then drop them.")
            .font(paint::font(root))
            .color(paint::ink(root, "color")),
        Button::new(if open { "Hide the overlay" } else { "Show the overlay" })
            .key(format!("c{c}-window-drop-button"))
            .on_press(move |s: &mut Lab| s.inputs.window_open[c] = !s.inputs.window_open[c])
            .build(look),
        hint(look, &format!("Dropped: {dropped}")),
    ]);
    let mut drop = WindowDrop::new(&s.inputs.windows[c])
        .hint("Files and folders go to the open tab")
        .on_files(
            move |s: &mut Lab| &mut s.inputs.windows[c],
            |s: &mut Lab, files| {
                s.inputs.window_dropped = files
                    .iter()
                    .map(|f| {
                        f.file_name()
                            .map_or_else(|| f.display().to_string(), |n| n.to_string_lossy().into_owned())
                    })
                    .collect();
            },
        );
    if open {
        drop = drop.open(true);
    }
    drop.build(look, body, layer)
}
