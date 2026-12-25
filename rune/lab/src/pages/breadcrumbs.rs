//! Breadcrumbs' page: a short path with an icon on its first step, a long one whose middle folds into a menu (a step
//! goes back up), and plain steps three at most (`web/src/components/breadcrumbs/Breadcrumbs.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{BreadcrumbItem, Breadcrumbs, icons};

use super::floating::section;
use super::lab_stack;
use crate::Lab;

const PATH: [&str; 6] = ["Workspace", "Projects", "Website", "Pages", "Pricing", "Hero section"];

fn items(names: &[&str]) -> Vec<BreadcrumbItem> {
    names
        .iter()
        .enumerate()
        .map(|(i, name)| {
            let item = BreadcrumbItem::new(*name);
            if i == 0 { item.icon(&icons::HOME) } else { item }
        })
        .collect()
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let short = items(&PATH[..3]);
    let long = items(&PATH[..s.floating.depth]);
    let links: Vec<BreadcrumbItem> = ["Docs", "Components", "Display", "Breadcrumbs"]
        .into_iter()
        .map(BreadcrumbItem::new)
        .collect();
    let go = |s: &mut Lab, i: usize| s.floating.depth = i + 1;
    lab_stack([
        section(look, "Short"),
        Breadcrumbs::new(format!("c{c}-crumbs-short"), &short)
            .on_change(|_: &mut Lab, _| {}, go)
            .build(look, layer),
        section(look, "Long: the middle folds (pick a step to go back up)"),
        Breadcrumbs::new(format!("c{c}-crumbs-long"), &long)
            .more_open(s.floating.crumbs_more[c])
            .on_change(move |s: &mut Lab, open| s.floating.crumbs_more[c] = open, go)
            .build(look, layer),
        section(look, "Links, three at most"),
        Breadcrumbs::new(format!("c{c}-crumbs-links"), &links)
            .max(3)
            .build(look, layer),
    ])
}
