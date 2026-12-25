//! PickerField's page: picked (a name and a path) and empty, then disabled; pressing one counts in the hint
//! (`web/src/components/picker-field/PickerField.lab.tsx`).

use iro_ui::PickerField;
use iro_ui::rune::{El, col};
use iro_ui::style::Look;

use super::{hint, lab_stack};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let opened = s.content.opened;
    let open = |s: &mut Lab| s.content.opened += 1;
    // `.lab-grid` of one column: as wide as its widest field, and no wider than the page.
    let grid = col().gap(12.0).items_stretch().max_w(576.0).children([
        PickerField::new(Some("brand-kit"), "Pick a file")
            .detail("assets/brand-kit/logo-final.svg")
            .key(format!("c{c}-picker"))
            .on_press(open)
            .build(look),
        PickerField::new(None, "Pick a file").on_press(open).build(look),
    ]);
    let note = match opened {
        0 => "Press one: a picker opens.".to_string(),
        n => format!("The picker would open here ({n})."),
    };
    lab_stack([
        grid,
        PickerField::new(Some("Archived"), "Pick a file")
            .detail("archive/2025")
            .disabled(true)
            .build(look),
        hint(look, &note),
    ])
    .w_full()
    .max_w(576.0)
}
