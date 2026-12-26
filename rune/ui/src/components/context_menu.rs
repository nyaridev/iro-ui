//! ContextMenu: the right-click menu (or Shift+F10, or the Menu key) for an area or an object, with the same rows as a
//! Menu; ↑ ↓ move, Enter acts, Esc and a press outside close it. Mirrors
//! `web/src/components/context-menu/ContextMenu.tsx` (Base UI's context menu).

use iro_style::Node;
use rune::{El, Tx};
use rune_headless::{Dismiss, FloatingPlacement, Placement, scrim_key};

use super::menu::{MenuEntry, opened, popup};
use crate::{Within, headless};

/// Where Base UI puts the menu from the pointer: a little right of it, and its top a little above it (its
/// positioner's `alignOffset` and `sideOffset`).
const ALIGN_OFFSET: f32 = 2.0;
const SIDE_OFFSET: f32 = -5.0;

/// The area with its right-click, and the open menu with its choice and close, once the app's state type is known.
type Wire<'a> = Box<dyn FnOnce(El, Option<headless::Menu>, &mut Vec<El>) -> (El, Option<El>) + 'a>;

/// A menu that opens at the pointer when `area` is right-clicked. The app keeps where it's open (`at`, in window
/// points), and `None` while closed.
pub struct ContextMenu<'a> {
    key: String,
    entries: &'a [MenuEntry],
    at: Option<(f32, f32)>,
    area: El,
    width: Option<f32>,
    wire: Option<Wire<'a>>,
}

impl<'a> ContextMenu<'a> {
    pub fn new(key: impl Into<String>, entries: &'a [MenuEntry], at: Option<(f32, f32)>, area: El) -> ContextMenu<'a> {
        ContextMenu {
            key: key.into(),
            entries,
            at,
            area,
            width: None,
            wire: None,
        }
    }

    /// Its width in points; left out, as wide as its longest row.
    pub fn width(mut self, w: f32) -> ContextMenu<'a> {
        self.width = Some(w);
        self
    }

    /// `open` gets the point a right-click opens it at, and `None` to close it (Esc, a press outside, a choice);
    /// `choose` gets the chosen action's label.
    pub fn on_choose<S: 'static>(
        mut self,
        open: impl Fn(&mut S, Option<(f32, f32)>) + Clone + 'static,
        choose: impl Fn(&mut S, &str) + 'static,
    ) -> ContextMenu<'a> {
        let key = self.key.clone();
        self.wire = Some(Box::new(move |area, menu, layer| {
            let at = open.clone();
            let popup = format!("{key}-menu");
            let area = area.on_secondary_press(move |s: &mut S, p, tx: &mut Tx| {
                at(s, Some((p.x, p.y)));
                opened(tx, &popup);
            });
            let list = menu.map(|m| {
                let (pick, close) = (open.clone(), open);
                let list = m
                    .on_choose(move |s: &mut S, _, id: &str| {
                        pick(s, None);
                        choose(s, id);
                    })
                    .build();
                Dismiss::modal(scrim_key(&key), move |s: &mut S| close(s, None)).mount(list, layer)
            });
            (area, list)
        }));
        self
    }

    /// The area in place, and the menu in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let area_key = format!("{}-area", self.key);
        let area = self.area.key(area_key.clone()).focusable(true);
        let Some(wire) = self.wire else { return area };
        let positioner = within
            .computed()
            .child(Node::new(&["div", "iro-positioner", "iro-positioner-context"]).attr("data-side", Some("bottom")));
        let menu = self
            .at
            .map(|_| popup(&positioner, self.key.clone(), self.entries, self.width));
        let (area, list) = wire(area, menu, layer);
        if let (Some(list), Some((x, y))) = (list, self.at) {
            // The style drops the menu a little below the pointer (`translate` on the positioner).
            let drop = positioner.length("--iro-context-menu-drop", 0.0).unwrap_or(0.0);
            let placed = FloatingPlacement::new(Placement::BottomStart)
                .gap(SIDE_OFFSET + drop)
                .apply_rect(list.focus_return(&area_key), [x + ALIGN_OFFSET, y, 0.0, 0.0]);
            layer.push(placed);
        }
        area
    }
}
