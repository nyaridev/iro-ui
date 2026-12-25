//! NavigationMenu's page: a product site's navigation, with two panels of links (one with lines under them), a panel
//! of its own and plain links (`web/src/components/navigation-menu/NavigationMenu.lab.tsx`).

use std::rc::Rc;

use iro_ui::rune::{El, TextStyle, col, text};
use iro_ui::style::{Computed, Look};
use iro_ui::{NavigationItem, NavigationLink, NavigationMenu, icons, paint};

use super::{hint, lab_stack};
use crate::Lab;

/// The Company panel: a bold line over a `lab-hint`, 260 wide with 8 around (the web Lab's inline style).
fn hiring(c: &Rc<Computed>) -> El {
    let mut strong = paint::font(c);
    strong.weight = 700.0;
    let small = TextStyle::new(c.length("--iro-text-2xs", 0.0).unwrap_or(11.0), 400.0);
    col()
        .gap(6.0)
        .w(260.0)
        .padding(8.0)
        .child(text("We're hiring").font(strong).color(paint::ink(c, "color")))
        .child(
            text("Eight open roles, remote across Europe.")
                .font(small)
                .color(paint::ink(c, "--iro-fg-3")),
        )
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let product = vec![
        NavigationLink::new("Deploys")
            .icon(&icons::ROCKET)
            .description("Ship from any branch in a click."),
        NavigationLink::new("Analytics")
            .icon(&icons::CHART)
            .description("Traffic, errors and speed."),
        NavigationLink::new("Teams")
            .icon(&icons::USERS)
            .description("Roles, invites and reviews."),
        NavigationLink::new("Security")
            .icon(&icons::LOCK)
            .description("Single sign-on and audit logs."),
    ];
    let docs = vec![
        NavigationLink::new("Getting started").icon(&icons::BOOK),
        NavigationLink::new("Guides").icon(&icons::FILE_TEXT),
        NavigationLink::new("Reference").icon(&icons::FILE_TEXT),
    ];
    let nav = NavigationMenu::new(format!("c{c}-nav"), s.floating.nav[c])
        .item(NavigationItem::links("Product", product))
        .item(NavigationItem::links("Docs", docs))
        .item(NavigationItem::content("Company", hiring))
        .item(NavigationItem::link("Pricing").current(true))
        .item(NavigationItem::link("Blog"))
        .on_change(
            move |s: &mut Lab| &mut s.floating.nav[c],
            |s: &mut Lab, label: &str| s.floating.nav_last = label.to_string(),
        );
    // `min-height: 360px`, so the open panel has room on the page.
    lab_stack([
        nav.build(look, layer),
        hint(
            look,
            "Point at Product, then move to Docs: the panel follows and resizes.",
        ),
        // Not on the web page, which follows its links' addresses instead.
        hint(look, &format!("Last link: {}", s.floating.nav_last)),
    ])
    .min_h(360.0)
}
