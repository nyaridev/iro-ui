//! The Lab's header, as `web/lab/shell/Header.tsx` and `shell.css` draw it: the sidebar toggle and the brand at the
//! left, the sun/moon that switches the frame between light and dark at the right. It's the window's title bar too:
//! the system's is gone, the header moves the window, and the minimize, maximize and close buttons follow the
//! sun/moon, and a right-click opens a menu of the same three. Shaders takes the place of Templates in the web Lab's
//! view tabs.

use std::rc::Rc;

use iro_ui::paint::{font, ink};
use iro_ui::rune::{El, Icon, TextStyle, Tx, icon, row, text};
use iro_ui::style::Look;
use iro_ui::{Computed, ContextMenu, IconButton, MenuAction, MenuEntry, Node, Tab, Tabs, TabsVariant, icons};

use crate::Lab;

/// The header's height with its bottom line: the window's title bar band.
pub const HEIGHT: f32 = 49.0;

/// The brand mark (`Header.tsx`'s `lab-mark`): three bars fanned from the bottom. Its dot is drawn over it, in the
/// surface color.
static MARK: Icon = Icon {
    name: "lab-mark",
    view: 160.0,
    body: "<g fill=\"currentColor\"><rect x=\"57\" y=\"8\" width=\"46\" height=\"140\" rx=\"14\" fill-opacity=\"0.4\" \
           transform=\"rotate(-24 80 148)\"/><rect x=\"57\" y=\"8\" width=\"46\" height=\"140\" rx=\"14\" \
           fill-opacity=\"0.4\" transform=\"rotate(24 80 148)\"/><rect x=\"57\" y=\"8\" width=\"46\" height=\"140\" \
           rx=\"14\"/></g>",
};

/// The window buttons' drawings: outlines in any style, as a title bar's are, all 13 units across so the three stand
/// the same height (the set's minus, square and cross are 15, 17 and 12). Their names aren't the set's, so a style
/// that fills icons keeps these as lines.
macro_rules! caption {
    ($name:literal, $parts:literal) => {
        Icon {
            name: $name,
            view: 24.0,
            body: concat!(
                "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" ",
                "stroke-linejoin=\"round\">",
                $parts,
                "</g>"
            ),
        }
    };
}
static MINIMIZE: Icon = caption!("lab-window-minimize", "<path d=\"M5.5 12h13\"/>");
static MAXIMIZE: Icon = caption!(
    "lab-window-maximize",
    "<rect x=\"5.5\" y=\"5.5\" width=\"13\" height=\"13\" rx=\"2\"/>"
);
static RESTORE: Icon = caption!(
    "lab-window-restore",
    "<rect x=\"5.5\" y=\"8.5\" width=\"10\" height=\"10\" rx=\"2\"/><path d=\"M8.5 5.5h8a2 2 0 0 1 2 2v8\"/>"
);
static CLOSE: Icon = caption!("lab-window-close", "<path d=\"m6 6 12 12M18 6 6 18\"/>");

/// A token's length in points.
pub fn px(c: &Computed, name: &str) -> f32 {
    c.length(name, 0.0).unwrap_or(0.0)
}

/// The font of a `<span>` in `c` with these `font-*` values (`var()` allowed), as the frame's CSS gives them.
pub fn face(c: &Rc<Computed>, decls: &[(&'static str, &'static str)]) -> TextStyle {
    let node = decls
        .iter()
        .fold(Node::new(&["span"]), |n, (prop, value)| n.style(prop, *value));
    font(&c.child(node))
}

/// Text in a `--iro-text-*` size, a weight and a color token.
pub fn words(c: &Rc<Computed>, s: impl Into<String>, size: &'static str, weight: &'static str, color: &str) -> El {
    let f = face(c, &[("font-size", size), ("font-weight", weight)]);
    text(s.into()).font(f).color(ink(c, color))
}

/// Each view comes back to the page it was on.
pub fn switch(s: &mut Lab, view: &str) {
    if s.page.shader() != (view == "shaders") {
        std::mem::swap(&mut s.page, &mut s.other_page);
        s.shaders.rest();
    }
}

/// The window's width from which the bar names the Lab.
pub const BREAK: f32 = 800.0;

/// The bar across the top. `dark` is the frame's scheme now and `system` the system's, so a click back to it follows
/// the system again (`scheme.ts`).
pub fn header(s: &Lab, frame: &Look, dark: bool, system: bool, maximized: bool, width: f32, layer: &mut Vec<El>) -> El {
    let c = frame.root();
    let nav = IconButton::new(
        &icons::SIDEBAR,
        if s.nav_open {
            "Hide the page list"
        } else {
            "Show the page list"
        },
    )
    .key("lab-nav-toggle")
    .on_press(|s: &mut Lab| s.nav_open = !s.nav_open)
    .build(frame);
    // The dot: `<circle cx="80" cy="128" r="8">` of the 160 view, at 22 points.
    let dot = row()
        .w(2.2)
        .h(2.2)
        .radius(1.1)
        .fill(ink(c, "--iro-surface"))
        .pin(Some(9.9), Some(16.5), None, None);
    let mark = row()
        .w(22.0)
        .h(22.0)
        .child(icon(&MARK, 22.0).color(ink(c, "--iro-fg")))
        .child(dot);
    // `lab-title`: the name in the display face, then "Design Lab", on one baseline.
    let name = face(
        c,
        &[
            ("font-family", "var(--iro-font-display)"),
            ("font-size", "var(--iro-text-lg)"),
            ("font-weight", "600"),
        ],
    );
    let title = row()
        .gap(px(c, "--iro-space-2"))
        .items_baseline()
        .child(text("iro-ui").font(name).color(ink(c, "--iro-fg")))
        .child(words(c, "Design Lab", "var(--iro-text-sm)", "400", "--iro-fg-3"));
    let version = face(
        c,
        &[
            ("font-family", "var(--iro-font-mono)"),
            ("font-size", "var(--iro-text-xs)"),
        ],
    );
    let mut brand = row().gap(px(c, "--iro-space-3")).items_center().child(nav);
    if width >= BREAK {
        brand = brand.child(mark).child(title).child(
            text(env!("CARGO_PKG_VERSION"))
                .font(version)
                .color(ink(c, "--iro-fg-3")),
        );
    }
    let views = [
        Tab::new("components", "Components").icon(&icons::GRID),
        Tab::new("shaders", "Shaders").icon(&icons::SPARKLES),
    ];
    let selected = if s.page.shader() { "shaders" } else { "components" };
    let tabs = Tabs::new("lab-view", &views, selected)
        .label("Lab view")
        .variant(TabsVariant::Nav)
        .on_pick(switch)
        .build(frame, &mut Vec::new());

    let next = !dark;
    let scheme = IconButton::new(
        if dark { &icons::SUN } else { &icons::MOON },
        if dark {
            "Switch the Lab to light"
        } else {
            "Switch the Lab to dark"
        },
    )
    .key("lab-scheme")
    .on_press(move |s: &mut Lab| s.dark = (next != system).then_some(next))
    .build(frame);
    let window = |i: &'static Icon, label: &str, key: &str, act: fn(&mut Tx)| {
        IconButton::new(i, label)
            .key(key)
            .on_press(move |_: &mut Lab, tx: &mut Tx| act(tx))
            .build(frame)
    };
    let end = row()
        .gap(px(c, "--iro-space-2"))
        .items_center()
        .child(scheme)
        .child(window(&MINIMIZE, "Minimize", "lab-minimize", |tx| tx.minimize()))
        .child(if maximized {
            window(&RESTORE, "Restore", "lab-maximize", |tx| tx.toggle_maximized())
        } else {
            window(&MAXIMIZE, "Maximize", "lab-maximize", |tx| tx.toggle_maximized())
        })
        .child(window(&CLOSE, "Close", "lab-close", |tx| tx.close_window()));

    let bar = row()
        .w_full()
        .h(HEIGHT)
        .items_center()
        .px(px(c, "--iro-space-3"))
        // Centered in the 48 above the line, as the web's padding puts it.
        .pb(1.0)
        .fill(ink(c, "--iro-surface"))
        .border_sides([0.0, 0.0, 1.0, 0.0], ink(c, "--iro-line"))
        .window_drag()
        .child(brand.flex_basis(0.0).grow(1.0).min_w(px(c, "--iro-control-md")))
        .child(tabs)
        .child(end.flex_basis(0.0).grow(1.0).min_w(160.0).justify_end());
    let resize = if maximized {
        MenuAction::new("Restore").icon(&RESTORE)
    } else {
        MenuAction::new("Maximize").icon(&MAXIMIZE)
    };
    let entries = [
        MenuEntry::Action(resize),
        MenuEntry::Action(MenuAction::new("Minimize").icon(&MINIMIZE)),
        MenuEntry::Separator,
        MenuEntry::Action(MenuAction::new("Close").icon(&CLOSE).shortcut("Alt F4")),
    ];
    ContextMenu::new("lab-top", &entries, s.window_menu, bar)
        .on_choose(
            |s: &mut Lab, at| s.window_menu = at,
            |s: &mut Lab, picked| {
                s.window_act = Some(match picked {
                    "Minimize" => |tx| tx.minimize(),
                    "Close" => |tx| tx.close_window(),
                    _ => |tx| tx.toggle_maximized(),
                });
            },
        )
        .build(frame, layer)
        // The header moves the window; Tab goes past it to its buttons.
        .focusable(false)
}

#[cfg(test)]
mod tests {
    use iro_ui::rune::{Env, Runtime, TitlebarAction};

    use super::*;

    #[test]
    fn a_right_click_opens_our_menu_and_a_press_still_moves_the_window() {
        let mut rt = Runtime::new(Lab::default(), crate::view, (1200.0, 800.0), Env::new(false, 1.0));
        rt.frame(0.0);
        // Bare header, between the brand and the tabs.
        let (x, y) = (400.0, 24.0);
        rt.secondary_down(x, y);
        rt.secondary_up(x, y);
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.window_menu, Some((x, y)));
        rt.click_by_role("menuitem", "Minimize");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.window_act.is_some() && rt.state.window_menu.is_none());
        rt.frame(1.0);
        rt.take_titlebar_action();
        rt.pointer_move(x, y);
        rt.pointer_down(x, y);
        // Some systems wait for the pointer to move first.
        rt.pointer_move(x + 20.0, y);
        assert!(matches!(rt.take_titlebar_action(), Some(TitlebarAction::Drag)));
    }
}
