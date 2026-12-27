//! CSS values after `var()` substitution: lengths, numbers, times and angles, `calc()` and its friends, easings,
//! shadows and transitions, read the way a browser reads them.

use crate::color::{Rgba, color};

// ── Splitting ─────────────────────────────

/// Splits on `sep` outside parentheses and quotes; `None` splits on whitespace.
pub fn split(s: &str, sep: Option<char>) -> Vec<&str> {
    let mut out = Vec::new();
    let (mut depth, mut quote, mut start) = (0i32, None, 0usize);
    for (i, ch) in s.char_indices() {
        match (quote, ch) {
            (Some(q), _) if ch == q => quote = None,
            (Some(_), _) => {}
            (None, '"' | '\'') => quote = Some(ch),
            (None, '(') => depth += 1,
            (None, ')') => depth -= 1,
            (None, _) if depth == 0 && (sep == Some(ch) || (sep.is_none() && ch.is_whitespace())) => {
                let part = s[start..i].trim();
                if !part.is_empty() || sep.is_some() {
                    out.push(part);
                }
                start = i + ch.len_utf8();
            }
            _ => {}
        }
    }
    let last = s[start..].trim();
    if !last.is_empty() || (sep.is_some() && !out.is_empty()) {
        out.push(last);
    }
    out
}

/// A side of a shorthand whose four values came in one `var()`: `-iro-side(1, 8px 10px)` is `10px`, spread as CSS
/// spreads one to four values (the sync writes these). Anything else stays as it is.
pub fn side(v: &str) -> std::borrow::Cow<'_, str> {
    let Some(("-iro-side", args)) = call(v) else {
        return v.into();
    };
    let parts = split(args, Some(','));
    let (Some(i), Some(rest)) = (parts.first().and_then(|i| i.parse::<usize>().ok()), parts.get(1)) else {
        return v.into();
    };
    let w = split(rest, None);
    let pick = match (w.len(), i) {
        (1, _) => 0,
        (2, i) => i % 2,
        (3, 3) => 1,
        (3, i) => i,
        (_, i) => i.min(w.len().saturating_sub(1)),
    };
    w.get(pick).map_or_else(|| v.into(), |s| s.to_string().into())
}

/// `name(args)` as `(name, args)`, when the whole value is one function call.
pub fn call(s: &str) -> Option<(&str, &str)> {
    let s = s.trim();
    let open = s.find('(')?;
    if !s.ends_with(')') || !s[..open].chars().all(|c| c.is_ascii_alphanumeric() || c == '-') {
        return None;
    }
    let args = &s[open + 1..s.len() - 1];
    // `a(1) b(2)` isn't one call.
    let mut depth = 0;
    for ch in args.chars() {
        depth += match ch {
            '(' => 1,
            ')' => -1,
            _ => 0,
        };
        if depth < 0 {
            return None;
        }
    }
    Some((&s[..open], args))
}

// ── Dimensions ────────────────────────────

/// A value as a sum of its units, so `calc(100% - 2px)` keeps both until the box it measures is known.
#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct Dim {
    pub num: f32,
    pub px: f32,
    pub pct: f32,
    pub em: f32,
    pub sec: f32,
    pub deg: f32,
}

impl Dim {
    fn scale(self, k: f32) -> Dim {
        Dim {
            num: self.num * k,
            px: self.px * k,
            pct: self.pct * k,
            em: self.em * k,
            sec: self.sec * k,
            deg: self.deg * k,
        }
    }

    fn add(self, o: Dim) -> Dim {
        Dim {
            num: self.num + o.num,
            px: self.px + o.px,
            pct: self.pct + o.pct,
            em: self.em + o.em,
            sec: self.sec + o.sec,
            deg: self.deg + o.deg,
        }
    }

    /// Only a plain number, no units.
    fn plain(self) -> Option<f32> {
        (self.px == 0.0 && self.pct == 0.0 && self.em == 0.0 && self.sec == 0.0 && self.deg == 0.0).then_some(self.num)
    }

    /// A plain number, or a percentage as a fraction.
    pub fn number(self) -> Option<f32> {
        if self.pct != 0.0 && self.num == 0.0 && self.px == 0.0 {
            return Some(self.pct / 100.0);
        }
        self.plain()
    }

    /// In points, with `em` and `%` resolved against `font` and `basis`; a bare number counts as points.
    pub fn px(self, font: f32, basis: f32) -> f32 {
        self.px + self.num + self.em * font + self.pct / 100.0 * basis
    }
}

/// A character-level reader for `calc()` expressions and plain dimensions.
struct Reader<'a> {
    s: &'a [u8],
    i: usize,
}

impl Reader<'_> {
    fn ws(&mut self) {
        while self.i < self.s.len() && self.s[self.i].is_ascii_whitespace() {
            self.i += 1;
        }
    }

    fn peek(&self) -> Option<u8> {
        self.s.get(self.i).copied()
    }

    fn word(&mut self) -> &str {
        let start = self.i;
        while self.i < self.s.len()
            && (self.s[self.i].is_ascii_alphanumeric() || self.s[self.i] == b'-' || self.s[self.i] == b'%')
        {
            self.i += 1;
        }
        std::str::from_utf8(&self.s[start..self.i]).unwrap_or("")
    }

    fn sum(&mut self) -> Option<Dim> {
        let mut v = self.product()?;
        loop {
            self.ws();
            match self.peek() {
                Some(b'+') => {
                    self.i += 1;
                    v = v.add(self.product()?);
                }
                Some(b'-') => {
                    self.i += 1;
                    v = v.add(self.product()?.scale(-1.0));
                }
                _ => return Some(v),
            }
        }
    }

    fn product(&mut self) -> Option<Dim> {
        let mut v = self.atom()?;
        loop {
            self.ws();
            match self.peek() {
                Some(b'*') => {
                    self.i += 1;
                    let o = self.atom()?;
                    v = match (v.plain(), o.plain()) {
                        (_, Some(k)) => v.scale(k),
                        (Some(k), None) => o.scale(k),
                        (None, None) => return None,
                    };
                }
                Some(b'/') => {
                    self.i += 1;
                    let k = self.atom()?.plain()?;
                    if k == 0.0 {
                        return None;
                    }
                    v = v.scale(1.0 / k);
                }
                _ => return Some(v),
            }
        }
    }

    fn atom(&mut self) -> Option<Dim> {
        self.ws();
        match self.peek()? {
            b'(' => {
                self.i += 1;
                let v = self.sum()?;
                self.ws();
                (self.peek() == Some(b')')).then(|| self.i += 1)?;
                Some(v)
            }
            b'-' if !self.s.get(self.i + 1).is_some_and(|c| c.is_ascii_digit() || *c == b'.') => {
                self.i += 1;
                Some(self.atom()?.scale(-1.0))
            }
            c if c.is_ascii_digit() || c == b'.' || c == b'-' || c == b'+' => {
                let start = self.i;
                self.i += 1;
                while self.i < self.s.len() && (self.s[self.i].is_ascii_digit() || self.s[self.i] == b'.') {
                    self.i += 1;
                }
                // An exponent (`1e-3`), never the `e` of `em`.
                if self.peek() == Some(b'e') && self.s.get(self.i + 1).is_some_and(|c| c.is_ascii_digit() || *c == b'-')
                {
                    self.i += 2;
                    while self.i < self.s.len() && self.s[self.i].is_ascii_digit() {
                        self.i += 1;
                    }
                }
                let n: f32 = std::str::from_utf8(&self.s[start..self.i]).ok()?.parse().ok()?;
                let unit = self.word();
                unit_dim(n, unit)
            }
            c if c.is_ascii_alphabetic() => {
                let name = self.word().to_string();
                if self.peek() != Some(b'(') {
                    return None;
                }
                self.i += 1;
                let mut args = vec![self.sum()?];
                loop {
                    self.ws();
                    match self.peek()? {
                        b',' => {
                            self.i += 1;
                            args.push(self.sum()?);
                        }
                        b')' => {
                            self.i += 1;
                            break;
                        }
                        _ => return None,
                    }
                }
                func(&name, &args)
            }
            _ => None,
        }
    }
}

thread_local! {
    /// The window's size in points, for `vw` and `vh`: lengths resolve when they're read, so a resize needs no new
    /// look.
    static VIEWPORT: std::cell::Cell<(f32, f32)> = const { std::cell::Cell::new((1280.0, 800.0)) };
    /// Whether a `vw` or `vh` was read since `by_window` last looked.
    static READ: std::cell::Cell<bool> = const { std::cell::Cell::new(false) };
}

/// Sets the window's size, for `vw` and `vh` (`100vw - 32px`); call it as the view starts.
pub fn set_viewport(width: f32, height: f32) {
    VIEWPORT.set((width, height));
    READ.set(false);
}

/// Whether anything built since `set_viewport` is measured by the window (`vw`, `vh`): only then does a resize need
/// the view again.
pub fn sized_by_viewport() -> bool {
    READ.get()
}

/// Runs `read`, with the window's size if anything in it was measured by that (`vw`, `vh`): a value kept from it
/// holds only while the window has that size.
pub(crate) fn by_window<T>(read: impl FnOnce() -> T) -> (T, Option<(f32, f32)>) {
    let before = READ.replace(false);
    let value = read();
    let used = READ.get();
    READ.set(before || used);
    (value, used.then(|| VIEWPORT.get()))
}

/// Whether a value `by_window` gave with this size still holds. One that depends on the window counts as read again.
pub(crate) fn holds(size: Option<(f32, f32)>) -> bool {
    let Some(size) = size else { return true };
    READ.set(true);
    size == VIEWPORT.get()
}

fn unit_dim(n: f32, unit: &str) -> Option<Dim> {
    let d = Dim::default();
    let (vw, vh) = VIEWPORT.get();
    if unit.ends_with("vw") || unit.ends_with("vh") {
        READ.set(true);
    }
    Some(match unit {
        "" => Dim { num: n, ..d },
        "px" => Dim { px: n, ..d },
        "vw" | "dvw" | "svw" | "lvw" => Dim {
            px: n * vw / 100.0,
            ..d
        },
        "vh" | "dvh" | "svh" | "lvh" => Dim {
            px: n * vh / 100.0,
            ..d
        },
        "%" => Dim { pct: n, ..d },
        "rem" => Dim { px: n * 16.0, ..d },
        "em" => Dim { em: n, ..d },
        "ms" => Dim { sec: n / 1000.0, ..d },
        "s" => Dim { sec: n, ..d },
        "deg" => Dim { deg: n, ..d },
        "turn" => Dim { deg: n * 360.0, ..d },
        "rad" => Dim {
            deg: n.to_degrees(),
            ..d
        },
        _ => return None,
    })
}

/// `min()`, `max()` and `clamp()` compare like units only; `calc()` is its one argument.
fn func(name: &str, args: &[Dim]) -> Option<Dim> {
    let pick = |pick_max: bool| {
        let same = args.iter().all(|a| a.pct == 0.0 && a.em == 0.0);
        same.then(|| {
            args.iter().copied().reduce(|a, b| {
                let (x, y) = (a.px + a.num + a.sec + a.deg, b.px + b.num + b.sec + b.deg);
                if (y > x) == pick_max { b } else { a }
            })
        })?
    };
    match (name, args.len()) {
        ("calc", 1) => Some(args[0]),
        ("min", _) => pick(false),
        ("max", _) => pick(true),
        ("clamp", 3) => {
            let lo_hi = [args[0], args[2]];
            let v = func("max", &[args[0], args[1]])?;
            func("min", &[v, lo_hi[1]])
        }
        _ => None,
    }
}

/// One dimension: `12px`, `calc(100% - 2px)`, `var(...)`-free.
pub fn dim(s: &str) -> Option<Dim> {
    let mut r = Reader {
        s: s.trim().as_bytes(),
        i: 0,
    };
    let v = r.sum()?;
    r.ws();
    (r.i == r.s.len()).then_some(v)
}

/// A length in points, `None` for `auto`, keywords or what doesn't parse.
pub fn length(s: &str, font: f32, basis: f32) -> Option<f32> {
    dim(s).map(|d| d.px(font, basis))
}

/// A plain number (`0.97`, `calc(1 * 0.5)`), or a percentage as a fraction when `pct` allows it.
pub fn number(s: &str) -> Option<f32> {
    dim(s)?.number()
}

/// A time in seconds.
pub fn time(s: &str) -> Option<f32> {
    let d = dim(s)?;
    (d.px == 0.0 && d.pct == 0.0).then_some(d.sec + d.num / 1000.0)
}

// ── Easing ────────────────────────────────

/// A CSS timing function.
#[derive(Clone, Debug, PartialEq)]
pub enum Ease {
    Linear,
    Cubic(f32, f32, f32, f32),
    /// `linear()` stops as `[x, y]`.
    Stops(Vec<[f32; 2]>),
    Steps(u16, bool),
}

/// Reads `ease`, `cubic-bezier()`, `linear()` and `steps()`.
pub fn easing(s: &str) -> Option<Ease> {
    let s = s.trim();
    Some(match s {
        "linear" => Ease::Linear,
        "ease" => Ease::Cubic(0.25, 0.1, 0.25, 1.0),
        "ease-in" => Ease::Cubic(0.42, 0.0, 1.0, 1.0),
        "ease-out" => Ease::Cubic(0.0, 0.0, 0.58, 1.0),
        "ease-in-out" => Ease::Cubic(0.42, 0.0, 0.58, 1.0),
        "step-start" => Ease::Steps(1, true),
        "step-end" => Ease::Steps(1, false),
        _ => {
            let (name, args) = call(s)?;
            let parts = split(args, Some(','));
            match name {
                "cubic-bezier" => {
                    let v: Vec<f32> = parts.iter().filter_map(|p| number(p)).collect();
                    (v.len() == 4).then(|| Ease::Cubic(v[0], v[1], v[2], v[3]))?
                }
                "steps" => {
                    let n = number(parts.first()?)? as u16;
                    let start = parts.get(1).is_some_and(|p| matches!(*p, "start" | "jump-start"));
                    Ease::Steps(n, start)
                }
                "linear" => linear_stops(&parts)?,
                _ => return None,
            }
        }
    })
}

/// `linear(0, 0.25 40%, 1)`: values with optional positions, the missing ones spread evenly between known ones.
fn linear_stops(parts: &[&str]) -> Option<Ease> {
    let mut stops: Vec<(f32, Option<f32>)> = Vec::new();
    for p in parts {
        let w = split(p, None);
        let y = number(w.first()?)?;
        let xs: Vec<f32> = w[1..].iter().filter_map(|x| dim(x).map(|d| d.pct / 100.0)).collect();
        if xs.is_empty() {
            stops.push((y, None));
        }
        for x in xs {
            stops.push((y, Some(x)));
        }
    }
    let n = stops.len();
    if n < 2 {
        return None;
    }
    if stops[0].1.is_none() {
        stops[0].1 = Some(0.0);
    }
    if stops[n - 1].1.is_none() {
        stops[n - 1].1 = Some(1.0);
    }
    let mut out: Vec<[f32; 2]> = Vec::with_capacity(n);
    let mut i = 0;
    while i < n {
        let x0 = stops[i].1.unwrap_or(0.0).max(out.last().map_or(0.0, |s| s[0]));
        out.push([x0, stops[i].0]);
        let mut j = i + 1;
        while j < n && stops[j].1.is_none() {
            j += 1;
        }
        if j < n {
            let x1 = stops[j].1.unwrap_or(1.0);
            for (k, stop) in stops.iter().enumerate().take(j).skip(i + 1) {
                let t = (k - i) as f32 / (j - i) as f32;
                out.push([x0 + (x1 - x0) * t, stop.0]);
            }
        }
        i = j;
    }
    Some(Ease::Stops(out))
}

// ── Shadows ───────────────────────────────

/// One `box-shadow` layer.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Shadow {
    pub x: f32,
    pub y: f32,
    pub blur: f32,
    pub spread: f32,
    pub color: Rgba,
    pub inset: bool,
}

/// A `box-shadow` list; `none` is empty. Colors that aren't given take `current`.
pub fn shadows(s: &str, current: Rgba) -> Option<Vec<Shadow>> {
    if s.trim() == "none" {
        return Some(Vec::new());
    }
    split(s, Some(','))
        .into_iter()
        .map(|layer| {
            let mut lens = Vec::new();
            let (mut col, mut inset) = (None, false);
            for w in split(layer, None) {
                if w == "inset" {
                    inset = true;
                } else if let Some(l) = length(w, 16.0, 0.0) {
                    lens.push(l);
                } else {
                    col = Some(color(w, current)?);
                }
            }
            (lens.len() >= 2).then(|| Shadow {
                x: lens[0],
                y: lens[1],
                blur: lens.get(2).copied().unwrap_or(0.0),
                spread: lens.get(3).copied().unwrap_or(0.0),
                color: col.unwrap_or(current),
                inset,
            })
        })
        .collect()
}

// ── Transitions ───────────────────────────

/// One `transition` entry.
#[derive(Clone, Debug, PartialEq)]
pub struct Transition {
    pub property: String,
    pub duration: f32,
    pub ease: Ease,
    pub delay: f32,
}

/// A `transition` list. A later `transition-duration` (all entries at once, as the styles write it) goes in
/// `duration`.
pub fn transitions(s: &str, duration: Option<&str>) -> Vec<Transition> {
    let durations: Vec<f32> = duration
        .map(|d| split(d, Some(',')).iter().filter_map(|t| time(t)).collect())
        .unwrap_or_default();
    split(s, Some(','))
        .into_iter()
        .enumerate()
        .filter_map(|(i, entry)| {
            let mut t = Transition {
                property: "all".into(),
                duration: 0.0,
                ease: Ease::Cubic(0.25, 0.1, 0.25, 1.0),
                delay: 0.0,
            };
            let mut times = 0;
            for w in split(entry, None) {
                if let Some(sec) = time(w).filter(|_| w != "0" || times > 0) {
                    if times == 0 {
                        t.duration = sec
                    } else {
                        t.delay = sec
                    }
                    times += 1;
                } else if let Some(e) = easing(w) {
                    t.ease = e;
                } else if w == "none" {
                    return None;
                } else {
                    t.property = w.to_string();
                }
            }
            if let Some(d) = durations.get(i % durations.len().max(1)) {
                t.duration = *d;
            }
            Some(t)
        })
        .collect()
}

/// A transition list written as longhands: `transition-property`, with `transition-duration`, `-timing-function`
/// and `-delay` lists that repeat to its length, as CSS repeats them.
pub fn transition_longhands(
    property: &str,
    duration: Option<&str>,
    ease: Option<&str>,
    delay: Option<&str>,
) -> Vec<Transition> {
    fn list(s: Option<&str>) -> Vec<&str> {
        s.map(|s| split(s, Some(','))).unwrap_or_default()
    }
    fn at<'s>(l: &[&'s str], i: usize) -> Option<&'s str> {
        l.get(i % l.len().max(1)).copied()
    }
    let (durations, eases, delays) = (list(duration), list(ease), list(delay));
    split(property, Some(','))
        .into_iter()
        .enumerate()
        .filter(|(_, p)| p.trim() != "none")
        .map(|(i, p)| Transition {
            property: p.trim().to_string(),
            duration: at(&durations, i).and_then(time).unwrap_or(0.0),
            ease: at(&eases, i)
                .and_then(easing)
                .unwrap_or(Ease::Cubic(0.25, 0.1, 0.25, 1.0)),
            delay: at(&delays, i).and_then(time).unwrap_or(0.0),
        })
        .collect()
}

// ── Animations ────────────────────────────

/// One `animation` entry: which keyframes, how long, on what curve, after how long, and whether it repeats.
#[derive(Clone, Debug, PartialEq)]
pub struct Animation {
    pub name: String,
    pub duration: f32,
    pub ease: Ease,
    pub delay: f32,
    pub infinite: bool,
}

/// An `animation` list. Its fill, direction and play-state words are read past; a name is the word left over.
pub fn animations(s: &str) -> Vec<Animation> {
    const SKIP: [&str; 9] = [
        "both",
        "forwards",
        "backwards",
        "normal",
        "reverse",
        "alternate",
        "alternate-reverse",
        "running",
        "paused",
    ];
    split(s, Some(','))
        .into_iter()
        .filter_map(|entry| {
            let mut a = Animation {
                name: String::new(),
                duration: 0.0,
                ease: Ease::Cubic(0.25, 0.1, 0.25, 1.0),
                delay: 0.0,
                infinite: false,
            };
            let mut times = 0;
            for w in split(entry, None) {
                if let Some(sec) = time(w).filter(|_| w != "0" || times > 0) {
                    if times == 0 {
                        a.duration = sec
                    } else {
                        a.delay = sec
                    }
                    times += 1;
                } else if let Some(e) = easing(w) {
                    a.ease = e;
                } else if w == "infinite" {
                    a.infinite = true;
                } else if !SKIP.contains(&w) && number(w).is_none() {
                    a.name = w.to_string();
                }
            }
            (!a.name.is_empty() && a.name != "none").then_some(a)
        })
        .collect()
}

#[cfg(test)]
#[path = "value_tests.rs"]
mod tests;
