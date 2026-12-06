//! The Tokens page: every token of the current look, grouped as in the contract, each drawn by its kind, as on the
//! web Lab's Tokens page.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Div, FontWeight, Rgba, SharedString, Window, div, px};
use iro_ui::{Easing, Fonts, IroExt, Measure, Paint, Token, TokenValue, Tokens};

// ── Constants ─────────────────────────────
const FIGURE_WIDTH: f32 = 150.;
const SAMPLE_HEIGHT: f32 = 48.;

// ── Private helpers ───────────────────────
/// The family a font token picks, in the weights the styles use (400, 500, 600): they show the weight axis works.
fn font_sample(token: &Token, fonts: &Fonts, tokens: &Tokens) -> Option<Div> {
    let family: &SharedString = match token.name {
        "font-ui" => &fonts.ui,
        "font-mono" => &fonts.mono,
        "font-display" => &fonts.display,
        _ => return None,
    };
    let weight = |weight: f32| div().font_weight(FontWeight(weight)).child("Ag");
    Some(
        div()
            .flex()
            .gap(px(8.))
            .font_family(family.clone())
            .text_size(tokens.text_lg)
            .items_baseline()
            .children([400., 500., 600.].map(weight))
            // The family the font list resolved to on this machine: the first one installed.
            .child(div().text_size(tokens.text_xs).child(family.clone())),
    )
}

fn hex(color: iro_ui::gpui::Hsla) -> String {
    let Rgba { r, g, b, a } = color.into();
    let byte = |channel: f32| (channel * 255.).round() as u8;
    format!(
        "#{:02x}{:02x}{:02x}{:02x}",
        byte(r),
        byte(g),
        byte(b),
        byte(a)
    )
}

/// The value as the web Lab's captions write it.
fn describe(value: &TokenValue) -> String {
    match value {
        TokenValue::Color(color) | TokenValue::Paint(Paint::Color(color)) => hex(*color),
        TokenValue::Paint(Paint::Css(css)) => css.to_string(),
        TokenValue::Shadow([]) => "none".into(),
        TokenValue::Shadow(shadows) => format!("{} shadow(s)", shadows.len()),
        TokenValue::Length(length) => format!("{}px", length.as_f32()),
        TokenValue::EmLength(length) => format!("{}em + {}px", length.em, length.px.as_f32()),
        TokenValue::Percent(fraction) => format!("{}%", fraction * 100.),
        TokenValue::Number(n) => n.to_string(),
        TokenValue::Edges(edges) => {
            let sides = [edges.top, edges.right, edges.bottom, edges.left];
            sides.map(|side| side.as_f32().to_string()).join(" ")
        }
        TokenValue::Measure(Measure::Length(length)) => {
            format!("{}em + {}px", length.em, length.px.as_f32())
        }
        TokenValue::Measure(Measure::Number(n)) => n.to_string(),
        TokenValue::Measure(Measure::Fraction(fraction)) => format!("{}%", fraction * 100.),
        TokenValue::Measure(Measure::Keyword(keyword)) => keyword.to_string(),
        TokenValue::Duration(duration) => format!("{}ms", duration.as_millis()),
        TokenValue::Easing(Easing::Bezier([x1, y1, x2, y2])) => {
            format!("cubic-bezier({x1}, {y1}, {x2}, {y2})")
        }
        TokenValue::Easing(Easing::Linear(stops)) => format!("linear({} stops)", stops.len()),
        TokenValue::Text(text) => text.to_string(),
    }
}

/// A picture of the value, when it has one: a swatch, a corner, a shadow, a bar.
fn sample(token: &Token, fonts: &Fonts, tokens: &Tokens) -> Option<Div> {
    if let Some(sample) = font_sample(token, fonts, tokens) {
        return Some(sample);
    }
    let tile = || {
        div()
            .w_full()
            .h(px(SAMPLE_HEIGHT))
            .rounded(tokens.radius_sm)
            .border_1()
            .border_color(tokens.line)
    };
    match token.value {
        TokenValue::Color(color) | TokenValue::Paint(&Paint::Color(color)) => {
            Some(tile().bg(color))
        }
        TokenValue::Shadow(shadows) => Some(tile().bg(tokens.surface).shadow(shadows.to_vec())),
        TokenValue::Length(length) if token.group == "shape" => {
            Some(tile().rounded(length).bg(tokens.surface_2))
        }
        TokenValue::Length(length) => Some(
            div()
                .w(length.min(px(FIGURE_WIDTH)))
                .h(px(8.))
                .bg(tokens.accent),
        ),
        TokenValue::EmLength(length) => Some(
            div()
                .w(length.at(tokens.text_base).min(px(FIGURE_WIDTH)))
                .h(px(8.))
                .bg(tokens.accent),
        ),
        _ => None,
    }
}

fn figure(token: &Token, fonts: &Fonts, tokens: &Tokens) -> Div {
    div()
        .w(px(FIGURE_WIDTH))
        .flex()
        .flex_col()
        .gap(px(4.))
        .children(sample(token, fonts, tokens).map(|sample| {
            div()
                .h(px(SAMPLE_HEIGHT))
                .flex()
                .items_center()
                .child(sample)
        }))
        .child(
            div()
                .font_family(fonts.mono.clone())
                .text_color(tokens.fg)
                .truncate()
                .child(token.name),
        )
        .child(
            div()
                .text_color(tokens.fg_3)
                .text_size(tokens.text_xs)
                .child(token.description),
        )
        .child(
            div()
                .text_color(tokens.fg_4)
                .text_size(tokens.text_xs)
                .truncate()
                .child(describe(&token.value)),
        )
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, cx: &mut App) -> AnyElement {
    let tokens = cx.tokens();
    let fonts = cx.iro().fonts();
    let each = tokens.each();
    let mut groups: Vec<&str> = each.iter().map(|token| token.group).collect();
    groups.dedup();
    let look = cx.iro().look();
    let caption = format!(
        "{} · {} · {}",
        look.style,
        look.theme.as_deref().unwrap_or(""),
        look.accent.as_deref().unwrap_or("")
    );
    div()
        .id("tokens")
        .size_full()
        .overflow_y_scroll()
        .flex()
        .flex_col()
        .gap(px(16.))
        .child(div().text_color(tokens.fg_2).child(caption))
        .children(groups.into_iter().map(|group| {
            div()
                .flex()
                .flex_col()
                .gap(px(8.))
                .child(
                    div()
                        .text_size(tokens.text_xs)
                        .text_color(tokens.fg_3)
                        .child(group.to_uppercase()),
                )
                .child(
                    div().flex().flex_wrap().gap(px(16.)).children(
                        each.iter()
                            .filter(|token| token.group == group)
                            .map(|token| figure(token, fonts, tokens)),
                    ),
                )
        }))
        .into_any_element()
}
