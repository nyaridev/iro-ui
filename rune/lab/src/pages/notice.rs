//! Notice's page: every tone, with a title, actions and a custom icon (`web/src/components/notice/Notice.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::{Look, Node};
use iro_ui::{Button, Notice, NoticeTone, ProgressBar, Size, Variant, icons};

use super::display::words;

use super::lab_stack;

fn button(label: &str, variant: Variant, icon: Option<&'static iro_ui::rune::Icon>) -> Button {
    let b = Button::new(label).size(Size::Sm).variant(variant);
    match icon {
        Some(i) => b.icon(i),
        None => b,
    }
}

pub fn page(look: &Look) -> El {
    use NoticeTone::*;
    use Variant::{Ghost, Primary, Secondary};
    let notices = [
        Notice::new("ADetailer · Face: pick a detector.").actions([button(
            "Find in Manager",
            Secondary,
            Some(&icons::STORE),
        )]),
        Notice::new(
            "ADetailer needs FaceDetailer (ComfyUI Impact Pack). Install the missing custom nodes in ComfyUI, then \
             restart ComfyUI.",
        )
        .tone(Warning)
        .actions([
            button("Open ComfyUI", Secondary, Some(&icons::EXTERNAL_LINK)),
            button("Check again", Ghost, Some(&icons::REFRESH)),
        ]),
        Notice::new(
            "ADetailer needs FaceDetailer (ComfyUI Impact Pack). Install adds them to this ComfyUI and restarts it.",
        )
        .tone(Warning)
        .actions([
            button("Install", Primary, Some(&icons::DOWNLOAD)),
            button("ComfyUI Impact Pack", Ghost, Some(&icons::GLOBE)),
            button("Check again", Ghost, Some(&icons::REFRESH)),
        ]),
        Notice::new("Install ComfyUI Impact Pack's packages")
            .title("Installing custom nodes · 4 of 7")
            .actions([button("Stop", Ghost, Some(&icons::STOP))])
            .body(|c| {
                let detail = c.child(
                    Node::new(&["span"])
                        .style("color", "var(--iro-fg-3)")
                        .style("font-family", "var(--iro-font-mono)")
                        .style("font-size", "11px"),
                );
                col()
                    .gap(6.0)
                    .child(words(c, "Install ComfyUI Impact Pack's packages"))
                    .child(
                        ProgressBar::new(Some(0.4))
                            .label("Installing packages")
                            .small(true)
                            .build(c)
                            .self_stretch(),
                    )
                    .child(words(&detail, "Downloading ultralytics (1.0MiB)"))
            }),
        Notice::new(
            "ComfyUI didn't load ComfyUI Impact Subpack. Open ComfyUI's log from the status menu to see why (often a \
             package that failed to install), then install again.",
        )
        .tone(Danger)
        .title("Install failed")
        .actions([button("Install again", Primary, Some(&icons::DOWNLOAD))]),
        Notice::new("Use one tag per line: name, category, count, aliases.")
            .tone(Danger)
            .title("Couldn't read the list"),
        Notice::new("Pick a folder to see the files in it."),
        Notice::new("Restart the app to finish.")
            .tone(Success)
            .title("Update installed"),
        Notice::new("This project links to cover.png and logo.svg.")
            .tone(Warning)
            .title("2 files missing")
            .actions([button("Find them", Primary, None), button("Details", Ghost, None)]),
        Notice::new("The server answered with an error. The log has the reason.")
            .tone(Danger)
            .title("Sync stopped"),
        Notice::new("A custom icon replaces the tone's.").icon(&icons::CHECK),
    ];
    lab_stack(notices.map(|n| n.build(look).self_stretch())).max_w(520.0)
}
