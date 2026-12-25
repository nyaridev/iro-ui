//! CurveChart's page: a made-up learning curve (a falling, noisy loss, and a learning rate that warms up and decays),
//! driven by a smoothing slider and a log scale switch, and an empty chart before the first step
//! (`web/src/components/curve-chart/CurveChart.lab.tsx`).

use std::f64::consts::PI;
use std::sync::OnceLock;

use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;
use iro_ui::{CurveChart, Panel, Slider, Switch};

use super::charts::{show, shown};
use crate::Lab;

/// A seeded random (mulberry32), so the curve is the same on every run.
fn seeded(seed: u32) -> impl FnMut() -> f64 {
    let mut state = seed;
    move || {
        state = state.wrapping_add(0x6d2b_79f5);
        let mut t = (state ^ (state >> 15)).wrapping_mul(1 | state);
        t = t.wrapping_add((t ^ (t >> 7)).wrapping_mul(61 | t)) ^ t;
        (t ^ (t >> 14)) as f64 / 4_294_967_296.0
    }
}

/// The loss and the learning rate over 3000 steps.
type Curves = (Vec<[f64; 2]>, Vec<[f64; 2]>);

fn curves() -> &'static Curves {
    static CURVES: OnceLock<Curves> = OnceLock::new();
    CURVES.get_or_init(|| {
        let mut random = seeded(7);
        (1..=3000)
            .map(|step| {
                let at = step as f64;
                let loss = 0.04 + 0.12 * (-at / 700.0).exp() + (random() - 0.5) * 0.06;
                let rate = 1e-4 * (at / 200.0).min(1.0) * (0.5 + 0.5 * (PI * at / 3000.0).cos());
                ([at, loss], [at, rate])
            })
            .unzip()
    })
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let st = &s.charts;
    let (loss, rate) = curves();
    let chart = |name: &str, label: &str, points: &[[f64; 2]]| {
        let key = format!("c{c}-{name}");
        CurveChart::new(key.clone(), label, points.to_vec())
            .active(shown(s, &key))
            .on_active(show(key))
    };
    let controls = row()
        .flex_wrap()
        .gap(24.0)
        .items_center()
        .self_stretch()
        .child(
            Slider::new(format!("c{c}-smoothing"), st.smoothing)
                .label("Smoothing")
                .range(0.0, 0.99)
                .step(0.01)
                .format(|v| format!("{v:.2}"))
                .on_change(|s: &mut Lab, v| s.charts.smoothing = v)
                .build(look)
                .w(256.0)
                .min_w(0.0),
        )
        .child(
            Switch::new(st.log)
                .key(format!("c{c}-log"))
                .label("Log scale")
                .on_toggle(|s: &mut Lab| s.charts.log = !s.charts.log)
                .build(look),
        );
    let smoothing = (st.smoothing * 100.0).round() as f64 / 100.0;
    let panels = col().auto_fit_columns(352.0).gap(20.0).self_stretch().children([
        Panel::new().build(look, |p| {
            chart("loss", "Loss", loss).smoothing(smoothing).log(st.log).build(p)
        }),
        Panel::new().build(look, |p| chart("rate", "Learning rate", rate).log(st.log).build(p)),
        Panel::new().build(look, |p| chart("empty", "Empty (before the first step)", &[]).build(p)),
    ]);
    col().gap(12.0).items_start().w_full().child(controls).child(panels)
}
