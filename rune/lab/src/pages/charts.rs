//! The state of the charts pages: BarChart, CurveChart, DonutChart, LineChart, ShareBar, Sparkline, UsageMeter, StatStrip, RunBar. What's done in one column shows in all of them.

use std::collections::HashMap;

use iro_ui::rune::Tx;

use crate::Lab;

pub struct State {
    /// The point, bar or part each chart shows, by the chart's key: the pointer is in one column at a time.
    pub active: HashMap<String, usize>,
    /// CurveChart's page: how smooth the loss is, and whether the value axis is a log one.
    pub smoothing: f32,
    pub log: bool,
}

impl Default for State {
    fn default() -> State {
        State {
            active: HashMap::new(),
            smoothing: 0.6,
            log: false,
        }
    }
}

/// The point the chart keyed `key` shows.
pub fn shown(s: &Lab, key: &str) -> Option<usize> {
    s.charts.active.get(key).copied()
}

/// What moves the shown point of the chart keyed `key`.
pub fn show(key: String) -> impl Fn(&mut Lab, Option<usize>) + 'static {
    move |s: &mut Lab, i| match i {
        Some(i) => {
            s.charts.active.insert(key.clone(), i);
        }
        None => {
            s.charts.active.remove(&key);
        }
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
