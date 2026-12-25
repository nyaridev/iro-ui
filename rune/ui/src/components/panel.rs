//! Panel: a raised card for a region of a page (a settings group, a file's details), with a SectionTitle at its top.
//! Mirrors `web/src/components/panel/Panel.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, col};

use crate::Within;
use crate::paint::{Looks, decorate};

/// A card that holds what `build` is given, drawn in its look.
pub struct Panel {
    padded: bool,
    info: bool,
}

impl Panel {
    pub fn new() -> Panel {
        Panel {
            padded: true,
            info: false,
        }
    }

    /// Inner padding (default on).
    pub fn padded(mut self, on: bool) -> Panel {
        self.padded = on;
        self
    }

    /// Tinted, for what came from somewhere else beside the app's own panels.
    pub fn info(mut self, on: bool) -> Panel {
        self.info = on;
        self
    }

    pub fn build(self, within: &impl Within, content: impl FnOnce(&Rc<Computed>) -> El) -> El {
        let node = Node::new(&["div", "iro-panel"])
            .flag("data-padded", self.padded)
            .attr("data-tone", self.info.then_some("info"));
        let l = Looks::of(within.computed(), node);
        decorate(col(), &l).child(content(&l.rest))
    }
}

impl Default for Panel {
    fn default() -> Panel {
        Panel::new()
    }
}
