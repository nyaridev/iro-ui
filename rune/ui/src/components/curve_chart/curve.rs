//! Curve maths for CurveChart: the moving average that smooths a noisy curve, round and log axis ticks, how values and
//! steps read, and the point nearest an x. Mirrors `web/src/components/curve-chart/curve.ts`.

use crate::components::{compact, format_plain};

/// Drops float noise like 0.30000000000000004 (`toPrecision(12)`).
fn clean(value: f64) -> f64 {
    format!("{value:.11e}").parse().unwrap_or(value)
}

/// An exponential moving average, debiased so the curve doesn't start at 0. `weight` 0 is the raw curve, 0.99 very
/// smooth (the smoothing training dashboards use).
pub(super) fn smooth(values: &[f64], weight: f64) -> Vec<f64> {
    if weight <= 0.0 {
        return values.to_vec();
    }
    let mut last = 0.0;
    values
        .iter()
        .enumerate()
        .map(|(i, v)| {
            last = last * weight + (1.0 - weight) * v;
            last / (1.0 - weight.powi(i as i32 + 1))
        })
        .collect()
}

/// About `count` round ticks from `min` to `max`: 1, 2 or 5 × 10ⁿ apart, whichever count comes closest.
pub(super) fn round_ticks(min: f64, max: f64, count: usize) -> Vec<f64> {
    // NaN ends count as no range too.
    if max.partial_cmp(&min) != Some(std::cmp::Ordering::Greater) {
        return vec![clean(min)];
    }
    let want = count.max(1) as f64;
    let power = 10f64.powf(((max - min) / want).log10().floor());
    let off = |step: f64| ((max - min) / step - want).abs();
    let step = [1.0, 2.0, 5.0, 10.0]
        .map(|e| e * power)
        .into_iter()
        .reduce(|best, e| if off(e) < off(best) { e } else { best })
        .unwrap_or(power);
    let mut ticks = Vec::new();
    let mut tick = (min / step).ceil() * step;
    while tick <= max + step * 1e-9 {
        ticks.push(clean(tick));
        tick += step;
    }
    ticks
}

/// Ticks for a log axis (`min` > 0): powers of ten, or 1, 2 and 5 × 10ⁿ when the range spans less than two.
pub(super) fn log_ticks(min: f64, max: f64) -> Vec<f64> {
    let (lo, hi) = (min.log10(), max.log10());
    let decades: Vec<f64> = (lo.ceil() as i32..=hi.floor() as i32)
        .map(|p| clean(10f64.powi(p)))
        .collect();
    if decades.len() >= 2 {
        return decades;
    }
    let ticks: Vec<f64> = (lo.floor() as i32..=hi.ceil() as i32)
        .flat_map(|p| [1.0, 2.0, 5.0].map(|e| clean(e * 10f64.powi(p))))
        .filter(|t| *t >= min && *t <= max)
        .collect();
    if ticks.len() >= 2 {
        ticks
    } else {
        vec![clean(min), clean(max)]
    }
}

/// A value in 3 significant digits; tiny or huge ones as 1.2e-4.
pub fn format_significant(value: f64) -> String {
    if value == 0.0 {
        return "0".into();
    }
    let size = value.abs();
    if !(0.001..1e6).contains(&size) {
        return format!("{value:.1e}");
    }
    let three: f64 = format!("{value:.2e}").parse().unwrap_or(value);
    format!("{three}")
}

/// A step in full under 10,000 (1,250), compact above (12K).
pub(super) fn format_step(step: f64) -> String {
    if step < 10_000.0 {
        format_plain(step)
    } else {
        compact(step)
    }
}

/// The index in `xs` (ascending) closest to `x`; None for an empty list.
pub(super) fn nearest_index(xs: &[f64], x: f64) -> Option<usize> {
    if xs.is_empty() {
        return None;
    }
    let (mut low, mut high) = (0, xs.len() - 1);
    while high - low > 1 {
        let middle = (low + high) / 2;
        if xs[middle] <= x {
            low = middle;
        } else {
            high = middle;
        }
    }
    Some(if (xs[high] - x).abs() < (xs[low] - x).abs() {
        high
    } else {
        low
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn smoothing_starts_at_the_first_value() {
        let s = smooth(&[1.0, 3.0], 0.5);
        assert_eq!(s[0], 1.0);
        assert!((s[1] - 7.0 / 3.0).abs() < 1e-12);
        assert_eq!(smooth(&[1.0, 3.0], 0.0), vec![1.0, 3.0]);
    }

    #[test]
    fn ticks_are_round() {
        assert_eq!(round_ticks(0.0, 1.0, 5), vec![0.0, 0.2, 0.4, 0.6, 0.8, 1.0]);
        assert_eq!(round_ticks(3.0, 3.0, 5), vec![3.0]);
        assert_eq!(log_ticks(1e-6, 1e-4), vec![1e-6, 1e-5, 1e-4]);
        assert_eq!(log_ticks(0.03, 0.15), vec![0.05, 0.1]);
    }

    #[test]
    fn values_and_steps_read_short() {
        assert_eq!(format_significant(0.123456), "0.123");
        assert_eq!(format_significant(0.00012), "1.2e-4");
        assert_eq!(format_significant(2_500_000.0), "2.5e6");
        assert_eq!(format_significant(1234.0), "1230");
        assert_eq!(format_step(1250.0), "1,250");
        assert_eq!(format_step(12_000.0), "12K");
    }

    #[test]
    fn the_nearest_step_is_picked() {
        let xs = [1.0, 2.0, 4.0];
        assert_eq!(nearest_index(&xs, 3.1), Some(2));
        assert_eq!(nearest_index(&xs, 2.9), Some(1));
        assert_eq!(nearest_index(&[], 1.0), None);
    }
}
