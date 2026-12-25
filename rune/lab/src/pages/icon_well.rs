//! IconWell's page: its three sizes at rest and lit, and beside a name (`web/src/components/icon-well/IconWell.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{IconWell, icons};

use super::display::words;
use super::{lab_row, lab_stack};

const SIZES: [f32; 3] = [34.0, 42.0, 64.0];

pub fn page(look: &Look) -> El {
    let sizes = |lit: bool| {
        let mut wells: Vec<El> = SIZES
            .iter()
            .map(|s| IconWell::new(&icons::FOLDER).size(*s).lit(lit).build(look))
            .collect();
        wells.push(words(look, if lit { "lit" } else { "at rest" }));
        lab_row(wells).gap(18.0)
    };
    lab_stack([
        sizes(false),
        sizes(true),
        lab_row([
            IconWell::new(&icons::TERMINAL).build(look),
            words(look, "Command line"),
            IconWell::new(&icons::IMAGES).lit(true).build(look),
            words(look, "Gallery, syncing"),
        ]),
    ])
}
