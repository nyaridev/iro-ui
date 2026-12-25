//! Chart number helpers (`web/src/components/chart/scale.ts`): a value axis rounded out to clean ticks (whole,
//! decimal or a fixed step), how tick labels and values are written, and each series' color.

use super::{AxisTicks, ChartAxis, Format};

/// Tick steps tried within each power of ten; 2.5 keeps quarters (0, 25, 50…) available.
const STEPS: [f64; 5] = [1.0, 2.0, 2.5, 5.0, 10.0];
/// A fixed step that would draw more ticks than this falls back to the automatic one.
const MAX_TICKS: f64 = 50.0;
/// Series past the eighth fall back to a muted grey; a ninth hue would be too close to one of the eight.
const SLOTS: usize = 8;
/// About how wide one character of axis text is, to size the y gutter and thin out x labels that would touch.
pub(crate) const CHAR: f32 = 7.0;

/// A y range rounded out to clean numbers, and the ticks inside it.
#[derive(Clone, Debug, PartialEq)]
pub(crate) struct Scale {
    pub min: f64,
    pub max: f64,
    pub ticks: Vec<f64>,
}

/// The cleanest step at least `rough`: 1, 2, 2.5 or 5 times a power of ten (no 2.5, and at least 1, when `whole`).
fn clean_step(rough: f64, whole: bool) -> f64 {
    let power = 10f64.powf(rough.log10().floor());
    let step = STEPS
        .iter()
        .map(|each| each * power)
        .filter(|each| !whole || each.fract() == 0.0)
        .find(|each| *each >= rough)
        .unwrap_or(10.0 * power);
    if whole { step.max(1.0) } else { step }
}

/// Rounds off float noise like 0.30000000000000004 to `decimals` places.
fn fixed(value: f64, decimals: i32) -> f64 {
    let k = 10f64.powi(decimals);
    (value * k).round() / k
}

/// The range from `low` to `high` widened to clean ticks, about `count` steps apart, or `step` apart.
pub(crate) fn nice_scale(low: f64, high: f64, count: usize, whole: bool, step: Option<f64>) -> Scale {
    let top = if high > low { high } else { low + 1.0 };
    let step = match step {
        Some(s) if s > 0.0 && (top - low) / s <= MAX_TICKS => s,
        _ => clean_step((top - low) / count.max(1) as f64, whole),
    };
    let min = (low / step).floor() * step;
    let max = (top / step).ceil() * step;
    let decimals = (-step.log10().floor() as i32 + 1).max(0);
    let mut ticks = Vec::new();
    let mut value = min;
    while value <= max + step / 2.0 {
        ticks.push(fixed(value, decimals));
        value += step;
    }
    Scale {
        min,
        max: ticks.last().copied().unwrap_or(max),
        ticks,
    }
}

/// How an axis writes its ticks: in full, or compact (10K, 2.5M) once the axis reaches 10,000.
pub(crate) fn tick_format(scale: &Scale) -> Format {
    if scale.min.abs().max(scale.max.abs()) >= 10_000.0 {
        compact
    } else {
        format_plain
    }
}

/// A chart's value axis: its data runs from `low` to `high` (`values` are every value drawn), shaped by the app's
/// `axis`. The scale and how its ticks read.
pub(crate) fn value_axis(low: f64, high: f64, values: &[f64], axis: &ChartAxis) -> (Scale, Format) {
    let whole = match axis.ticks {
        AxisTicks::Whole => true,
        AxisTicks::Decimal => false,
        AxisTicks::Auto => values.iter().all(|v| v.fract() == 0.0),
    };
    let scale = nice_scale(
        axis.min.unwrap_or(low),
        axis.max.unwrap_or(high),
        axis.count.unwrap_or(4),
        whole,
        axis.step,
    );
    let tick = axis.format.unwrap_or_else(|| tick_format(&scale));
    (scale, tick)
}

/// About how wide a piece of axis text is.
pub(crate) fn text_width(text: &str) -> f32 {
    text.chars().count() as f32 * CHAR
}

/// The width of the y axis's gutter: room for its longest tick label.
pub(crate) fn gutter_for(ticks: &[String]) -> f32 {
    ticks.iter().map(|t| text_width(t)).fold(0.0, f32::max) + 10.0
}

/// Show every nth x label, so labels `step` points apart don't touch.
pub(crate) fn label_every(labels: &[String], step: f32) -> usize {
    let widest = labels.iter().map(|l| text_width(l)).fold(0.0, f32::max);
    let step = if step == 0.0 { 1.0 } else { step };
    (((widest + 12.0) / step).ceil() as usize).max(1)
}

/// A series' color as CSS: its own, else its slot's chart token in order.
pub(crate) fn series_color(index: usize, own: Option<&str>) -> String {
    match own {
        Some(c) => c.to_string(),
        None if index < SLOTS => format!("var(--iro-chart-{})", index + 1),
        None => "var(--iro-fg-4)".into(),
    }
}

/// `share` of a whole as a rounded percentage: 0.234 → "23%"; a sliver that would round to 0 reads "<1%".
pub fn percent(share: f64) -> String {
    if share > 0.0 && share < 0.005 {
        "<1%".into()
    } else {
        format!("{}%", (share * 100.0).round())
    }
}

/// A value as the readout and the table say it: a dash for none.
pub(crate) fn cell_of(value: Option<f64>, format: Format) -> String {
    value.map_or_else(|| "–".into(), format)
}

/// Digits grouped by threes: "18240" → "18,240".
fn grouped(int: &str) -> String {
    let mut out = String::with_capacity(int.len() + int.len() / 3);
    for (i, ch) in int.chars().enumerate() {
        if i > 0 && (int.len() - i).is_multiple_of(3) {
            out.push(',');
        }
        out.push(ch);
    }
    out
}

/// `value` to at most `decimals` places, trailing zeros dropped, the whole part grouped (as `Intl.NumberFormat`).
pub(crate) fn decimal(value: f64, decimals: usize) -> String {
    let shown = format!("{:.*}", decimals, value.abs());
    let (int, frac) = shown.split_once('.').unwrap_or((&shown, ""));
    let frac = frac.trim_end_matches('0');
    let sign = if value < 0.0 && shown.bytes().any(|b| (b'1'..=b'9').contains(&b)) {
        "-"
    } else {
        ""
    };
    match frac {
        "" => format!("{sign}{}", grouped(int)),
        f => format!("{sign}{}.{f}", grouped(int)),
    }
}

/// A value written in full, the default for readouts and legends: "18,240", "0.25".
pub fn format_plain(value: f64) -> String {
    decimal(value, 3)
}

/// A value compact, to one decimal: "15K", "2.5M".
pub fn compact(value: f64) -> String {
    const UNITS: [(f64, &str); 5] = [(1.0, ""), (1e3, "K"), (1e6, "M"), (1e9, "B"), (1e12, "T")];
    let size = value.abs();
    // The largest unit the value reaches once rounded to a tenth of it: 999,960 reads "1M", as the browser writes it.
    let (unit, name) = UNITS
        .iter()
        .rev()
        .find(|(unit, _)| fixed(size / unit, 1) >= 1.0 && (*unit == 1e12 || fixed(size / unit, 1) < 1000.0))
        .copied()
        .unwrap_or((1.0, ""));
    format!("{}{name}", decimal(value.signum() * fixed(size / unit, 1), 1))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rounds_out_to_clean_steps() {
        let s = nice_scale(0.0, 87.0, 4, false, None);
        assert_eq!(
            (s.min, s.max, s.ticks),
            (0.0, 100.0, vec![0.0, 25.0, 50.0, 75.0, 100.0])
        );
        assert_eq!(nice_scale(0.0, 0.3, 4, false, None).ticks, vec![0.0, 0.1, 0.2, 0.3]);
        assert_eq!(
            nice_scale(-12.0, 40.0, 4, false, None).ticks,
            vec![-20.0, 0.0, 20.0, 40.0]
        );
        assert!(nice_scale(0.0, 0.0, 4, false, None).ticks.len() > 1);
    }

    #[test]
    fn whole_and_fixed_steps() {
        assert_eq!(nice_scale(0.0, 1.0, 4, true, None).ticks, vec![0.0, 1.0]);
        assert_eq!(nice_scale(0.0, 9.0, 4, true, None).ticks, vec![0.0, 5.0, 10.0]);
        assert_eq!(
            nice_scale(0.0, 7.0, 4, false, Some(2.0)).ticks,
            vec![0.0, 2.0, 4.0, 6.0, 8.0]
        );
        assert_eq!(
            nice_scale(0.0, 1.0, 4, false, Some(0.2)).ticks,
            vec![0.0, 0.2, 0.4, 0.6, 0.8, 1.0]
        );
        assert_eq!(nice_scale(0.0, 100.0, 2, false, None).ticks, vec![0.0, 50.0, 100.0]);
        assert!(nice_scale(0.0, 100_000.0, 4, false, Some(1.0)).ticks.len() < 10);
    }

    #[test]
    fn numbers_read_as_the_browser_writes_them() {
        assert_eq!(format_plain(18_240.0), "18,240");
        assert_eq!(format_plain(0.25), "0.25");
        assert_eq!(format_plain(-1_250_000.5), "-1,250,000.5");
        assert_eq!(compact(15_000.0), "15K");
        assert_eq!(compact(2_500_000.0), "2.5M");
        assert_eq!(compact(999_960.0), "1M");
        assert_eq!(compact(500.0), "500");
        assert_eq!(percent(3.0 / 928.0), "<1%");
        assert_eq!(percent(0.234), "23%");
        assert_eq!(series_color(8, None), "var(--iro-fg-4)");
    }
}
