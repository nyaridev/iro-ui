//! The Lab window's root: a sidebar of pages and a header that picks the style, theme and accent, around one page.
//! Captures leave the shell out, so their pictures hold only the page.

// ── Dependencies ──────────────────────────
use iro_ui::button::{Size, Variant};
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{App, Context, Div, FontWeight, IntoElement, Render, Window, div, px};
use iro_ui::{Button, IroExt, Look, Toaster, set_look, styles};

use crate::pages::{PAGES, Page};

// ── Constants ─────────────────────────────
const SIDEBAR_WIDTH: f32 = 180.;
const PAD: f32 = 24.;
const TITLE_GAP: f32 = 8.;

// ── Types ─────────────────────────────────
/// A window showing one Lab page, with the shell around it or not.
pub struct Lab {
    pub page: &'static Page,
    pub shell: bool,
}

// ── Private helpers ───────────────────────
/// One picker: a button per name, the current one pressed; `pick` builds the look a click sets.
fn picker(
    group: &str,
    names: &[&'static str],
    current: &str,
    pick: impl Fn(&Look, &'static str) -> Look + Copy + 'static,
) -> Div {
    div().flex().gap(px(4.)).children(names.iter().map(|&name| {
        Button::new(format!("{group}-{name}"), name)
            .size(Size::Small)
            .variant(Variant::Ghost)
            .pressed(name == current)
            .on_click(move |_, _, cx| {
                let look = pick(cx.iro().look(), name);
                set_look(look, cx).expect("the Lab offers only the design's names");
            })
    }))
}

fn header(cx: &App) -> Div {
    let look = cx.iro().look();
    let style = styles()
        .iter()
        .find(|style| look.style == style.name)
        .expect("the current style");
    let names: Vec<&'static str> = styles().iter().map(|style| style.name).collect();
    div()
        .flex()
        .flex_wrap()
        .gap(px(16.))
        .px(px(PAD))
        .py(px(8.))
        .border_b_1()
        .border_color(cx.tokens().line)
        .child(picker("style", &names, &look.style, |_, name| {
            Look::new(name)
        }))
        .child(picker(
            "theme",
            &style.themes,
            look.theme.as_deref().unwrap_or_default(),
            |look, name| Look {
                theme: Some(name.into()),
                ..look.clone()
            },
        ))
        .child(picker(
            "accent",
            &style.accents,
            look.accent.as_deref().unwrap_or_default(),
            |look, name| Look {
                accent: Some(name.into()),
                ..look.clone()
            },
        ))
}

// ── Public API ────────────────────────────
impl Render for Lab {
    fn render(&mut self, window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let page = (self.page.render)(window, cx);
        let tokens = cx.tokens();
        let sidebar = div()
            .w(px(SIDEBAR_WIDTH))
            .flex_none()
            .flex()
            .flex_col()
            .gap(px(2.))
            .p(px(12.))
            .bg(tokens.surface)
            .border_r_1()
            .border_color(tokens.line)
            .children(PAGES.iter().map(|each| {
                Button::new(format!("page-{}", each.name), each.name)
                    .variant(Variant::Ghost)
                    .pressed(each.name == self.page.name)
                    .w_full()
                    .justify_start()
                    .on_click(cx.listener(move |lab, _, _, cx| {
                        lab.page = each;
                        cx.notify();
                    }))
            }));
        div()
            .size_full()
            .flex()
            .bg(tokens.bg)
            .text_color(tokens.fg)
            .text_size(tokens.text_base)
            .font_family(cx.iro().fonts().ui.clone())
            .when(self.shell, |lab| lab.child(sidebar))
            .child(
                div()
                    .flex_1()
                    .min_w_0()
                    .flex()
                    .flex_col()
                    .when(self.shell, |main| main.child(header(cx)))
                    .child(
                        // The padded box scrolls, so a first-column control's focus ring isn't clipped.
                        div()
                            .id("page")
                            .flex_1()
                            .min_h_0()
                            .overflow_y_scroll()
                            .flex()
                            .flex_col()
                            .gap(px(TITLE_GAP))
                            .p(px(PAD))
                            .child(
                                // The web Lab's page heading: an `h2`, bold by default.
                                div()
                                    .font_family(cx.iro().fonts().display.clone())
                                    .font_weight(FontWeight::BOLD)
                                    .text_size(tokens.text_2xl)
                                    .child(self.page.name),
                            )
                            .child(page),
                    ),
            )
            .child(Toaster::new())
    }
}
