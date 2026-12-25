//! AppSidebar's page: a sidebar with a header, sections, counts and a footer, folding to its icons, beside the page
//! it shows (`web/src/components/app-sidebar/AppSidebar.lab.tsx`).

use std::rc::Rc;
use std::sync::LazyLock;

use iro_ui::paint::{font, ink};
use iro_ui::rune::{El, row, text};
use iro_ui::style::Look;
use iro_ui::{AppSidebar, AppSidebarItem, AppSidebarSection, Computed, icons, paint};

use super::hint;
use super::hover_card::avatar;
use crate::Lab;

static SECTIONS: LazyLock<Vec<AppSidebarSection>> = LazyLock::new(|| {
    vec![
        AppSidebarSection::new(vec![
            AppSidebarItem::new("overview", "Overview", &icons::HOME),
            AppSidebarItem::new("inbox", "Inbox", &icons::INBOX).badge("4"),
        ]),
        AppSidebarSection::new(vec![
            AppSidebarItem::new("projects", "Projects", &icons::FOLDER).badge("12"),
            AppSidebarItem::new("deploys", "Deployments", &icons::ROCKET),
            AppSidebarItem::new("databases", "Databases", &icons::DATABASE),
            AppSidebarItem::new("team", "Team", &icons::USERS).badge("8"),
        ])
        .title("Workspace"),
        AppSidebarSection::new(vec![AppSidebarItem::new("settings", "Settings", &icons::SETTINGS)]).title("Account"),
    ]
});

/// The brand: a 22-point accent square with rounded corners, and the name unless folded.
fn brand(c: &Rc<Computed>, folded: bool) -> El {
    let mark = row().w(22.0).h(22.0).radius(6.0).fill(ink(c, "--iro-accent"));
    let mut strong = font(c);
    strong.weight = 700.0;
    let e = row()
        .gap(c.length("column-gap", 0.0).unwrap_or(8.0))
        .items_center()
        .child(mark);
    if folded {
        e
    } else {
        e.child(text("Harbor").font(strong).color(ink(c, "color")))
    }
}

/// The account: an avatar and the name unless folded, 8 apart with 4 at the sides.
fn account(c: &Rc<Computed>, folded: bool) -> El {
    let e = row()
        .gap(8.0)
        .items_center()
        .pl(4.0)
        .pr(4.0)
        .child(avatar(c, "Maya Chen", "blue", 28.0));
    if folded {
        e
    } else {
        e.child(text("Maya Chen").font(font(c)).color(ink(c, "color")))
    }
}

pub fn page(s: &Lab, c: usize, look: &Look, _: &mut Vec<El>) -> El {
    let folded = s.floating.folded[c];
    let sidebar = AppSidebar::new(format!("c{c}-sidebar"), &SECTIONS)
        .current(s.floating.sidebar_page.clone())
        .collapsed(folded)
        .header(move |c| brand(c, folded))
        .footer(move |c| account(c, folded))
        .on_change_folding(
            |s: &mut Lab, id: &str| s.floating.sidebar_page = id.to_string(),
            move |s: &mut Lab, f| s.floating.folded[c] = f,
        )
        .build(look);
    let root = look.root();
    // The web Lab's box: 480 tall inside its line (a content box), rounded, its content clipped.
    let radius = root.length("--iro-radius-lg", 0.0).unwrap_or(8.0);
    row()
        .h(482.0)
        .w_full()
        .border(1.0, paint::ink(root, "--iro-line"))
        .border_layout()
        .radius(radius)
        .clip_rounded(radius)
        .child(sidebar)
        .child(
            row()
                .grow(1.0)
                .padding(24.0)
                .items_start()
                .child(hint(look, &format!("Showing: {}", s.floating.sidebar_page))),
        )
}
