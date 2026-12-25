//! Commit: one commit as a card: its subject and body, the author and when, the short hash to copy, and the files it
//! changed with their added and removed lines, totalled in a five-block bar the way code hosts show a diff's size.
//! Mirrors `web/src/components/commit/Commit.tsx` (Base UI's collapsible for the files).

use iro_style::{Computed, Node};
use rune::{El, col, el, row, text};

use super::collapsible::unfold;
use super::{Avatar, CopyButton, CopyState, glyph};
use crate::paint::{Looks, anim, decorate, font, ink, transition};
use crate::{Within, headless, icons};

const BLOCKS: usize = 5;
const SHORT_HASH: usize = 7;

/// How a file changed: its letter and color.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum FileStatus {
    Added,
    Modified,
    Deleted,
    Renamed,
}

impl FileStatus {
    fn name(self) -> &'static str {
        match self {
            FileStatus::Added => "added",
            FileStatus::Modified => "modified",
            FileStatus::Deleted => "deleted",
            FileStatus::Renamed => "renamed",
        }
    }

    fn mark(self) -> &'static str {
        match self {
            FileStatus::Added => "A",
            FileStatus::Modified => "M",
            FileStatus::Deleted => "D",
            FileStatus::Renamed => "R",
        }
    }
}

/// A file the commit changed: `CommitFile::new("src/export.ts", 18, 6).status(FileStatus::Modified)`.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct CommitFile {
    pub path: String,
    pub additions: u32,
    pub deletions: u32,
    pub status: Option<FileStatus>,
}

impl CommitFile {
    pub fn new(path: impl Into<String>, additions: u32, deletions: u32) -> CommitFile {
        CommitFile {
            path: path.into(),
            additions,
            deletions,
            status: None,
        }
    }

    pub fn status(mut self, s: FileStatus) -> CommitFile {
        self.status = Some(s);
        self
    }
}

/// How many of the five blocks are additions and deletions, as code hosts draw them.
fn blocks(additions: u32, deletions: u32) -> (usize, usize) {
    let total = additions + deletions;
    if total == 0 {
        return (0, 0);
    }
    let filled = ((f64::from(total) + 1.0).log10() * 2.0)
        .ceil()
        .clamp(1.0, BLOCKS as f64) as usize;
    let added = (f64::from(additions) / f64::from(total) * filled as f64).round() as usize;
    (added, filled - added)
}

type Wire<'a> = Box<dyn FnOnce(CopyButton<'a>) -> CopyButton<'a> + 'a>;
type Toggle = Box<dyn FnOnce(headless::Disclosure) -> headless::Disclosure>;

/// A commit's message, author, hash and changed files: `Commit::new("c", hash, message, "Mira Sato", &copy)`.
pub struct Commit<'a> {
    key: String,
    hash: &'a str,
    message: &'a str,
    author: String,
    avatar: Option<El>,
    date: Option<String>,
    files: &'a [CommitFile],
    open: bool,
    copy: &'a CopyState,
    wire: Option<Wire<'a>>,
    toggle: Option<Toggle>,
}

impl<'a> Commit<'a> {
    /// The whole message: the first line is the subject, the rest the body. `copy` is the hash's copy button's state.
    pub fn new(
        key: impl Into<String>,
        hash: &'a str,
        message: &'a str,
        author: impl Into<String>,
        copy: &'a CopyState,
    ) -> Commit<'a> {
        Commit {
            key: key.into(),
            hash,
            message,
            author: author.into(),
            avatar: None,
            date: None,
            files: &[],
            open: false,
            copy,
            wire: None,
            toggle: None,
        }
    }

    /// The author's picture (an image element); their initials show without one.
    pub fn avatar(mut self, picture: El) -> Commit<'a> {
        self.avatar = Some(picture);
        self
    }

    /// When, as the app words it: "2 hours ago", a date.
    pub fn date(mut self, d: impl Into<String>) -> Commit<'a> {
        self.date = Some(d.into());
        self
    }

    /// The files it changed, and whether their list is open.
    pub fn files(mut self, files: &'a [CommitFile], open: bool) -> Commit<'a> {
        self.files = files;
        self.open = open;
        self
    }

    /// Opens and shuts the files' list; the app flips its `open`.
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> Commit<'a> {
        self.toggle = Some(Box::new(move |d| d.on_toggle(f)));
        self
    }

    /// Binds the copy button to its state in the app's.
    pub fn on_copy<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CopyState + Clone + 'static,
    ) -> Commit<'a> {
        self.wire = Some(Box::new(move |b| b.on_copy(state)));
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["article", "iro-commit"]));
        let m = l.part(Node::new(&["div", "iro-commit-main"]));
        let message = self.message.trim();
        let (subject, body) = message.split_once('\n').unwrap_or((message, ""));
        let body = body.trim();

        let sl = m.part(Node::new(&["p", "iro-commit-subject"]));
        let mut main = decorate(col(), &m)
            .items_stretch()
            .child(words(&sl.rest, subject).wrap());
        if !body.is_empty() {
            let bl = m.part(Node::new(&["p", "iro-commit-body"]));
            main = main.child(words(&bl.rest, body).wrap());
        }

        let ml = m.part(Node::new(&["div", "iro-commit-meta"]));
        let mut avatar = Avatar::new(self.author.clone()).size(20.0);
        if let Some(p) = self.avatar.take() {
            avatar = avatar.picture(p);
        }
        let author = ml.part(Node::new(&["span", "iro-commit-author"]));
        let mut meta = decorate(row(), &ml)
            .flex_wrap()
            .child(avatar.build(&ml.rest))
            .child(words(&author.rest, &self.author));
        if let Some(d) = &self.date {
            let dl = ml.part(Node::new(&["span", "iro-commit-date"]));
            meta = meta.child(words(&dl.rest, d));
        }
        let hl = ml.part(Node::new(&["span", "iro-commit-hash"]));
        let code = hl.part(Node::new(&["code"]));
        let mut copy = CopyButton::new(format!("{}-copy", self.key), self.hash, self.copy).label("Copy commit hash");
        if let Some(w) = self.wire.take() {
            copy = w(copy);
        }
        let short: String = self.hash.chars().take(SHORT_HASH).collect();
        // `margin-left: auto`: the hash goes to the end of the row.
        meta = meta.child(el().grow(1.0)).child(
            decorate(row(), &hl)
                .child(words(&code.rest, &short))
                .child(copy.build(&hl.rest)),
        );
        main = main.child(meta);

        let mut card = decorate(col(), &l).items_stretch().role("article").child(main);
        if !self.files.is_empty() {
            card = card.child({
                let toggle = self.toggle.take();
                self.files_part(&l, toggle)
            });
        }
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        card.clip_rounded((radius - border).max(0.0)).key(self.key)
    }

    /// The files' row, folding open to their list.
    fn files_part(&self, l: &Looks, toggle: Option<Toggle>) -> El {
        let additions: u32 = self.files.iter().map(|f| f.additions).sum();
        let deletions: u32 = self.files.iter().map(|f| f.deletions).sum();
        let f = l.part(Node::new(&["div", "iro-commit-files"]));
        let trigger = Node::new(&["button", "iro-commit-files-trigger"]).flag("data-panel-open", self.open);
        let t = Looks::of(&f.rest, trigger);
        let chevron = chevron(&t);
        let n = self.files.len();
        let count = format!("{n} {} changed", if n == 1 { "file" } else { "files" });
        let label = t.part(Node::new(&["span"]));
        let (added, deleted) = blocks(additions, deletions);
        let st = t.part(Node::new(&["span", "iro-commit-stat"]));
        let bl = st.part(Node::new(&["span", "iro-commit-blocks"]));
        let mut bar = decorate(row(), &bl)
            .role("img")
            .label(format!("{additions} added, {deletions} removed"));
        for i in 0..BLOCKS {
            let kind = if i < added {
                Some("added")
            } else if i < added + deleted {
                Some("deleted")
            } else {
                None
            };
            let b = bl.part(Node::new(&["span"]).attr("data-kind", kind).nth(i, BLOCKS));
            bar = bar.child(decorate(el(), &b));
        }
        let face = decorate(row(), &t)
            .self_stretch()
            .child(chevron)
            .child(hovered(&label, &count))
            .child(el().grow(1.0))
            .child(stat(&st, 3, additions, deletions).child(bar));

        let mut d = headless::Disclosure::new(format!("{}-files", self.key), self.open)
            .label(count)
            .trigger(face);
        if self.open {
            let p = f.part(Node::new(&["div", "iro-commit-files-panel"]).flag("data-open", true));
            let list = p.part(Node::new(&["ul", "iro-commit-file-list"]));
            let mut ul = decorate(col(), &list).items_stretch();
            for (i, file) in self.files.iter().enumerate() {
                ul = ul.child(file_row(&list, file, i, n));
            }
            d = d.content(unfold(decorate(col(), &p), &p.rest, ul, &list.rest));
        }
        if let Some(f) = toggle {
            d = f(d);
        }
        let (trigger_el, panel) = d.build_parts();
        decorate(col(), &f).items_stretch().child(trigger_el).children(panel)
    }
}

/// One changed file: its status letter, its path cut to fit, and its lines.
fn file_row(list: &Looks, file: &CommitFile, i: usize, n: usize) -> El {
    let r = list.part(Node::new(&["li", "iro-commit-file"]).nth(i, n));
    let mut e = decorate(row(), &r);
    if let Some(s) = file.status {
        let sl = r.part(Node::new(&["span", "iro-commit-file-status"]).attr("data-status", Some(s.name())));
        e = e.child(
            decorate(row(), &sl)
                .items_center()
                .justify_center()
                .child(words(&sl.rest, s.mark()))
                .label(s.name()),
        );
    }
    let pl = r.part(Node::new(&["span", "iro-commit-file-path"]));
    let st = r.part(Node::new(&["span", "iro-commit-stat"]));
    e.child(words(&pl.rest, &file.path).truncate().grow(1.0).min_w(0.0))
        .child(stat(&st, 2, file.additions, file.deletions))
}

/// `+12 −3`, green and red.
fn stat(st: &Looks, n: usize, additions: u32, deletions: u32) -> El {
    let add = st.part(Node::new(&["span"]).attr("data-kind", Some("added")).nth(0, n));
    let del = st.part(Node::new(&["span"]).attr("data-kind", Some("deleted")).nth(1, n));
    decorate(row(), st)
        .child(words(&add.rest, &format!("+{additions}")))
        .child(words(&del.rest, &format!("\u{2212}{deletions}")))
}

/// A trigger's chevron, turned as its style says (a quarter turn shut, upright open) and turning as it changes, with
/// the margins its style gives it. SchemaView's object rows share it.
pub(super) fn chevron(t: &Looks) -> El {
    let g = t.part(Node::new(&["svg", "iro-icon", "iro-glyph"]));
    let turn = g.rest.get("transform").and_then(|v| degrees(&v)).unwrap_or(0.0);
    let mut e = row()
        .child(glyph(t, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_DOWN, 12.0))
        .rotate(turn.to_radians())
        .rotate_motion(anim(transition(&g.rest, "transform")))
        .a11y_hidden();
    if let Some(m) = g.rest.length("margin-left", 0.0) {
        e = e.ml(m);
    }
    e
}

/// `rotate(-90deg)`.
fn degrees(t: &str) -> Option<f32> {
    let inner = t.trim().strip_prefix("rotate(")?.strip_suffix(')')?.trim();
    inner.strip_suffix("deg")?.trim().parse().ok()
}

/// Text in its part's color, following the trigger's hover.
pub(super) fn hovered(l: &Looks, s: &str) -> El {
    let t = words(&l.rest, s);
    let hover = ink(&l.hover, "color");
    if hover != ink(&l.rest, "color") {
        t.group_color(hover)
    } else {
        t
    }
}

pub(super) fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}

#[cfg(test)]
mod tests {
    #[test]
    fn blocks_grow_with_the_log_of_the_lines() {
        assert_eq!(super::blocks(0, 0), (0, 0));
        assert_eq!(super::blocks(1, 0), (1, 0));
        assert_eq!(super::blocks(60, 37), (2, 2));
        assert_eq!(super::blocks(500, 500), (3, 2));
    }
}
