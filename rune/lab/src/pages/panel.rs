//! Panel's page: plain and tinted, then one holding a SectionTitle, text and dividers
//! (`web/src/components/panel/Panel.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::{Look, Node};
use iro_ui::{Button, Divider, Panel, SectionTitle, Size, Variant, icons};

use super::display::words;
use super::{lab_row, lab_stack};

pub fn page(look: &Look) -> El {
    // The page gives the first two panels its own text color.
    let say = |text: &'static str| {
        move |c: &std::rc::Rc<iro_ui::style::Computed>| {
            let c = c.child(Node::new(&["span"]).style("color", "var(--iro-fg-2)"));
            words(&c, text)
        }
    };
    lab_stack([
        Panel::new()
            .build(look, say("A panel: border, hairline highlight, large corners"))
            .self_stretch(),
        Panel::new()
            .info(true)
            .build(look, say("Panel tone=\"info\": what came from somewhere else"))
            .self_stretch(),
        Panel::new()
            .build(look, |c| {
                lab_stack([
                    SectionTitle::new("Export")
                        .icon(&icons::INFO)
                        .actions([Button::new("Reset").size(Size::Sm).variant(Variant::Ghost)])
                        .build(c),
                    words(c, "Files are saved next to the project."),
                    Divider::new().build(c),
                    lab_row([words(c, "Left"), Divider::vertical().build(c), words(c, "Right")]),
                ])
                .items_stretch()
            })
            .max_w(420.0),
    ])
    .max_w(560.0)
    .self_stretch()
}
