//! Tooltip's page: a tooltip on every side, on a text button, and IconButton's own tooltip with a shortcut
//! (`web/src/components/tooltip/Tooltip.lab.tsx`).
//! shortcut: the web Lab draws these buttons in their hover look (`data-lab-state`), which a Rune Button can't be
//! asked for; they light up under the pointer instead. Force it once Button takes a state.

use iro_ui::rune::{El, Side};
use iro_ui::style::Look;
use iro_ui::{Button, IconButton, IconVariant, Variant, icons, tooltip};

use super::lab_row;
use crate::Lab;

const SIDES: [(&str, Side); 4] = [
    ("top", Side::Top),
    ("right", Side::Right),
    ("bottom", Side::Bottom),
    ("left", Side::Left),
];

pub fn page(_s: &Lab, _c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let mut row: Vec<El> =
        vec![tooltip(Button::new("Hover me").build(look), "Unload models from VRAM").help_side(Side::Bottom)];
    row.extend(
        SIDES.iter().map(|(name, side)| {
            tooltip(Button::new(*name).build(look), format!("Opens on the {name}")).help_side(*side)
        }),
    );
    row.push(
        IconButton::new(&icons::PLUS, "New profile")
            .variant(IconVariant::Secondary)
            .build(look)
            .help_keys(["Ctrl", "N"]),
    );
    // A disabled tooltip never opens: the button simply has none.
    row.push(Button::new("No tooltip").variant(Variant::Ghost).build(look));
    lab_row(row)
}
