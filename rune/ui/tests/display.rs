//! The display and layout components' behavior, driven headless: tabs pick by press and by arrow keys, a tab's
//! checkbox toggles without picking it, chips toggle and remove, a counter takes each new value, an avatar group counts
//! the people past its max, a collapsible opens from its header, an accordion opens one or many, a splitter and a
//! resize grip follow drags and keys, a folder row opens, stars set and clear, a carousel pages, in each style this
//! build has.

use std::sync::LazyLock;

use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, col, el, row, text};
use iro_ui::{
    Accordion, AccordionItem, Avatar, AvatarGroup, Button, Carousel, CarouselState, Chip, Collapsible, CountBubble,
    Counter, Resize, ResizeAxis, ResizeGrip, Settings, ShareChange, ShareLimits, Splitter, StarRating, Style, Tab,
    Tabs, TabsVariant, TreeRow,
};

struct App {
    tab: String,
    hires: bool,
    pass: String,
    picked: bool,
    removed: bool,
}

impl Default for App {
    fn default() -> App {
        App {
            tab: "a".into(),
            hires: false,
            pass: "first".into(),
            picked: false,
            removed: false,
        }
    }
}

static TABS: LazyLock<Vec<Tab>> = LazyLock::new(|| {
    vec![
        Tab::new("a", "Alpha"),
        Tab::new("b", "Beta"),
        Tab::new("c", "Gamma").disabled(true),
        Tab::new("d", "Delta"),
    ]
});

thread_local! {
    static STYLE: std::cell::Cell<usize> = const { std::cell::Cell::new(0) };
}

fn view(s: &App, _: &mut Cx<App>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let checks = [
        Tab::new("first", "First pass"),
        Tab::new("hires", "Hires fix").checked(s.hires),
    ];
    let body = col()
        .gap(8.0)
        .child(
            Tabs::new("tabs", &TABS, &s.tab)
                .label("Panels")
                .on_pick(|s: &mut App, v: &str| s.tab = v.to_string())
                .build(&*look, &mut layer),
        )
        .child(
            Tabs::new("passes", &checks, &s.pass)
                .label("Passes")
                .variant(TabsVariant::Chip)
                .on_pick(|s: &mut App, v: &str| s.pass = v.to_string())
                .on_check(|s: &mut App, v: &str, on| {
                    if v == "hires" {
                        s.hires = on
                    }
                })
                .build(&*look, &mut layer),
        )
        .child(
            Chip::new("Images")
                .key("filter")
                .selected(s.picked)
                .on_press(|s: &mut App| s.picked = !s.picked)
                .build(&*look),
        )
        .child(
            Chip::new("travel")
                .key("tag")
                .on_remove("Remove travel", |s: &mut App| s.removed = true)
                .build(&*look),
        );
    iro_ui::root(&look, body, layer)
}

fn runtime(style: usize) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(App::default(), view, (480.0, 360.0), env);
    rt.frame(0.0);
    rt
}

fn key(rt: &mut Runtime<App>, k: Key) {
    rt.key(KeyEvent {
        key: k,
        mods: Mods::default(),
    });
    rt.frame(1.0 / 60.0);
}

#[test]
fn tabs_pick_by_press_and_arrow_keys() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("tabs-b");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.tab, "b", "{style:?}: a press picks the tab");
        key(&mut rt, Key::Right);
        assert_eq!(
            rt.state.tab, "d",
            "{style:?}: → picks the next tab, past a disabled one"
        );
        key(&mut rt, Key::Left);
        assert_eq!(rt.state.tab, "b", "{style:?}: ← picks the one before");
        rt.click("tabs-c");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.tab, "b", "{style:?}: a disabled tab can't be picked");
    }
}

#[test]
fn a_tabs_checkbox_toggles_without_picking_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("passes-hires-check");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.hires, "{style:?}: the tab's checkbox turns it on");
        assert_eq!(rt.state.pass, "first", "{style:?}: without picking the tab");
        rt.click("passes-hires-check");
        rt.frame(1.0 / 60.0);
        assert!(!rt.state.hires, "{style:?}: and off again");
    }
}

#[test]
fn chips_toggle_and_remove() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("filter");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.picked, "{style:?}: a press picks the filter chip");
        rt.click("filter");
        rt.frame(1.0 / 60.0);
        assert!(!rt.state.picked, "{style:?}: a second press lets it go");
        rt.click("tag-remove");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.removed, "{style:?}: the × removes the chip");
    }
}

fn counted(n: &f64, _: &mut Cx<f64>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let body = col()
        .child(Counter::new("n", *n).build(&*look))
        .child(
            Button::new("Add")
                .key("add")
                .on_press(|n: &mut f64| *n += 137.0)
                .build(&*look),
        )
        .children(
            CountBubble::new(*n as i64 - 1240)
                .build(&*look)
                .map(|b| b.key("bubble")),
        );
    iro_ui::root(&look, body, Vec::new())
}

#[test]
fn a_counter_takes_each_new_value_and_a_bubble_shows_only_a_positive_count() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env {
            system_dark: false,
            scale: 1.0,
        };
        let mut rt = Runtime::new(1240.0, counted, (320.0, 200.0), env);
        rt.frame(0.0);
        assert!(
            rt.find("n-1,240").is_some(),
            "{style:?}: the first value, with its separator"
        );
        assert!(rt.find("bubble").is_none(), "{style:?}: no bubble at zero");
        rt.click("add");
        rt.frame(1.0);
        assert!(rt.find("n-1,377").is_some(), "{style:?}: the new value takes its place");
        assert!(rt.find("n-1,240").is_none(), "{style:?}: and the old one is gone");
        assert!(rt.find("bubble").is_some(), "{style:?}: a positive count shows");
    }
}

fn grouped(n: &usize, _: &mut Cx<usize>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let people = [
        "Maya Chen",
        "Leo Park",
        "Sara Novak",
        "Tom Reyes",
        "Ines Ferreira",
        "Ravi Shah",
    ];
    let group = AvatarGroup::new(people.iter().take(*n).map(|p| Avatar::new(*p))).build(&*look);
    iro_ui::root(&look, group, Vec::new())
}

#[test]
fn an_avatar_group_shows_a_count_only_for_two_or_more_hidden() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env {
            system_dark: false,
            scale: 1.0,
        };
        // Five past a max of four: the fifth takes the count's room, so it shows.
        let mut rt = Runtime::new(5, grouped, (320.0, 120.0), env);
        rt.frame(0.0);
        assert!(
            rt.find_by_role("img", "Ines Ferreira").is_ok(),
            "{style:?}: one past the max shows"
        );
        assert!(
            rt.find_all_by_role("img", "1 more").is_empty(),
            "{style:?}: no count for one"
        );
        let names = "Maya Chen, Leo Park, Sara Novak, Tom Reyes, Ines Ferreira, Ravi Shah";
        let mut rt = Runtime::new(6, grouped, (320.0, 120.0), env);
        rt.frame(0.0);
        assert!(
            rt.find_by_role("img", "2 more").is_ok(),
            "{style:?}: two hidden make a count"
        );
        assert!(
            rt.find_all_by_role("img", "Ines Ferreira").is_empty(),
            "{style:?}: and leave the avatars"
        );
        assert!(
            rt.find_by_role("group", names).is_ok(),
            "{style:?}: the group still names everyone"
        );
    }
}

#[derive(Default)]
struct Folds {
    open: bool,
    on: bool,
    one: Vec<String>,
    many: Vec<String>,
}

static ITEMS: LazyLock<Vec<AccordionItem>> = LazyLock::new(|| {
    vec![
        AccordionItem::new("a", "Alpha", "First"),
        AccordionItem::new("b", "Beta", "Second"),
        AccordionItem::new("c", "Gamma", "Third").disabled(true),
    ]
});

fn folds(s: &Folds, _: &mut Cx<Folds>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let body = col()
        .child(
            Collapsible::new("fold", "Advanced", s.open)
                .enabled(s.on, "Enable", |s: &mut Folds| s.on = !s.on)
                .on_toggle(|s: &mut Folds| s.open = !s.open)
                .body(|_| text("Inside").key("inside"))
                .build(&*look),
        )
        .child(
            Accordion::new("one", &ITEMS, &s.one)
                .on_change(|s: &mut Folds, open| s.one = open)
                .build(&*look),
        )
        .child(
            Accordion::new("many", &ITEMS, &s.many)
                .multiple(true)
                .on_change(|s: &mut Folds, open| s.many = open)
                .build(&*look),
        );
    iro_ui::root(&look, body, Vec::new())
}

#[test]
fn a_collapsible_opens_from_its_header_and_its_switch_leaves_it_be() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env {
            system_dark: false,
            scale: 1.0,
        };
        let mut rt = Runtime::new(Folds::default(), folds, (480.0, 640.0), env);
        rt.frame(0.0);
        assert!(rt.find("inside").is_none(), "{style:?}: shut at first");
        rt.click("fold-trigger");
        rt.frame(1.0);
        assert!(rt.state.open, "{style:?}: the header opens it");
        assert!(rt.find("inside").is_some(), "{style:?}: and shows what's inside");
        rt.click("fold-switch");
        rt.frame(1.0);
        assert!(
            rt.state.on && rt.state.open,
            "{style:?}: the switch turns it on and leaves it open"
        );
        rt.click("fold-trigger");
        rt.frame(2.0);
        assert!(!rt.state.open, "{style:?}: the header shuts it again");
    }
}

#[test]
fn an_accordion_opens_one_at_a_time_or_many_and_skips_a_turned_off_section() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env {
            system_dark: false,
            scale: 1.0,
        };
        let mut rt = Runtime::new(Folds::default(), folds, (480.0, 640.0), env);
        rt.frame(0.0);
        rt.click("one-a-trigger");
        rt.frame(1.0);
        rt.click("one-b-trigger");
        rt.frame(2.0);
        assert_eq!(rt.state.one, ["b"], "{style:?}: opening one shuts the other");
        rt.click("many-a-trigger");
        rt.frame(3.0);
        rt.click("many-b-trigger");
        rt.frame(4.0);
        assert_eq!(rt.state.many, ["a", "b"], "{style:?}: many stay open");
        let _ = rt.try_click("many-c-trigger");
        rt.frame(5.0);
        assert_eq!(
            rt.state.many,
            ["a", "b"],
            "{style:?}: a turned-off section doesn't open"
        );
        rt.click("many-a-trigger");
        rt.frame(6.0);
        assert_eq!(rt.state.many, ["b"], "{style:?}: pressing an open one shuts it");
    }
}

// ── Splitter, ResizeGrip and TreeRow ──────

#[derive(Default)]
struct Layout {
    share: f32,
    saved: f32,
    resets: usize,
    size: [Option<f32>; 2],
    fitted: bool,
    open: bool,
}

fn layout(s: &Layout, _: &mut Cx<Layout>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let [w, h] = s.size;
    let panes = row()
        .key("panes")
        .w(500.0)
        .h(100.0)
        .child(el().w_frac(s.share).h_full())
        .child(
            Splitter::new("panes", s.share)
                .limits(ShareLimits {
                    min_start: 150.0,
                    ..ShareLimits::default()
                })
                .on_change(|s: &mut Layout, e| match e {
                    ShareChange::Moved(v) => s.share = v,
                    ShareChange::Committed(v) => s.saved = v,
                    ShareChange::Reset => {
                        s.resets += 1;
                        s.share = 0.5;
                    }
                })
                .build(&*look)
                .key("split"),
        )
        .child(el().grow(1.0).h_full());
    let grip = ResizeGrip::new("box", ResizeAxis::Both)
        .fit([300.0, 60.0], [200.0, 100.0])
        .on_resize(|s: &mut Layout, r| match r {
            Resize::To { width, height } => {
                s.size = [width.or(s.size[0]), height.or(s.size[1])];
                s.fitted = false;
            }
            Resize::Fit { width, height } => {
                s.size = [width, height];
                s.fitted = true;
            }
        })
        .build(&*look)
        .key("grip");
    let sized = col().key("box").w(w.unwrap_or(200.0)).h(h.unwrap_or(100.0)).child(grip);
    let tree = TreeRow::new("folder")
        .open(s.open)
        .key("folder")
        .on_press(|s: &mut Layout| s.open = !s.open)
        .build(&*look);
    iro_ui::root(&look, col().child(panes).child(sized).child(tree), Vec::new())
}

fn layouts(style: usize) -> Runtime<Layout> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let start = Layout {
        share: 0.5,
        saved: 0.5,
        ..Layout::default()
    };
    let mut rt = Runtime::new(start, layout, (640.0, 480.0), env);
    rt.frame(0.0);
    rt
}

fn press(rt: &mut Runtime<Layout>, k: Key, shift: bool) {
    rt.key(KeyEvent {
        key: k,
        mods: Mods {
            shift,
            ..Mods::default()
        },
    });
    rt.frame(1.0);
}

#[test]
fn a_splitter_follows_a_drag_and_the_arrow_keys_within_its_limits() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = layouts(i);
        let (x, y) = rt.find("split").expect("the splitter is drawn");
        rt.pointer_down(x, y);
        rt.pointer_move(x + 50.0, y);
        rt.frame(0.1);
        assert!(
            (rt.state.share - 0.6).abs() < 1e-3,
            "{style:?}: 50 of 500 is a tenth more"
        );
        assert_eq!(rt.state.saved, 0.5, "{style:?}: nothing's saved mid-drag");
        rt.pointer_move(x - 200.0, y);
        rt.pointer_up(x - 200.0, y);
        rt.frame(0.2);
        assert!(
            (rt.state.share - 0.3).abs() < 1e-3,
            "{style:?}: the start pane keeps 150 of 500"
        );
        assert_eq!(rt.state.saved, rt.state.share, "{style:?}: the drag's end is saved");
        // The press has focused it: the keys step by 2%, 5% with Shift.
        press(&mut rt, Key::Right, false);
        assert!((rt.state.share - 0.32).abs() < 1e-3, "{style:?}: → steps 2%");
        press(&mut rt, Key::Right, true);
        assert!((rt.state.share - 0.37).abs() < 1e-3, "{style:?}: Shift → steps 5%");
        assert_eq!(rt.state.saved, rt.state.share, "{style:?}: each key is saved");
        let (x, y) = rt.find("split").expect("the splitter is drawn");
        rt.pointer_down(x, y);
        rt.pointer_up(x, y);
        rt.pointer_down(x, y);
        rt.pointer_up(x, y);
        rt.frame(1.5);
        assert_eq!(rt.state.resets, 1, "{style:?}: a double-click resets it once");
        assert_eq!(rt.state.share, 0.5, "{style:?}: back to the default");
    }
}

#[test]
fn a_resize_grip_resizes_its_box_and_fits_it_to_its_content() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = layouts(i);
        let (x, y) = rt.find("grip").expect("the grip is drawn");
        rt.pointer_down(x, y);
        rt.pointer_move(x + 30.0, y + 20.0);
        rt.frame(0.1);
        rt.pointer_up(x + 30.0, y + 20.0);
        rt.frame(0.2);
        assert_eq!(
            rt.state.size,
            [Some(230.0), Some(120.0)],
            "{style:?}: the corner follows the drag"
        );
        press(&mut rt, Key::Down, true);
        assert_eq!(
            rt.state.size,
            [Some(230.0), Some(184.0)],
            "{style:?}: Shift ↓ grows it 64"
        );
        press(&mut rt, Key::Enter, false);
        assert!(rt.state.fitted, "{style:?}: Enter fits it");
        assert_eq!(
            rt.state.size,
            [Some(300.0), None],
            "{style:?}: wider to its content, its own height where the content is shorter"
        );
    }
}

#[derive(Default)]
struct Rated {
    rating: u8,
    slides: CarouselState,
}

fn rated(s: &Rated, _: &mut Cx<Rated>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let body = col()
        .child(
            StarRating::new("stars", s.rating)
                .on_change(|s: &mut Rated, v| s.rating = v)
                .build(&*look),
        )
        .child(
            Carousel::new("news", &s.slides, 4)
                .label("News")
                .state(|s: &mut Rated| &mut s.slides)
                .build(&*look, |_, i| el().key(format!("slide-{i}")).h(40.0)),
        );
    iro_ui::root(&look, body, Vec::new())
}

fn ratings(style: usize) -> Runtime<Rated> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(Rated::default(), rated, (400.0, 300.0), env);
    rt.frame(0.0);
    rt.frame(1.0 / 60.0);
    rt
}

fn rect<S: 'static>(rt: &Runtime<S>, key: &str) -> [f32; 4] {
    rt.elements()
        .into_iter()
        .find(|e| e.key.as_deref() == Some(key))
        .map(|e| e.rect)
        .unwrap_or_else(|| panic!("{key} is drawn"))
}

#[test]
fn a_star_rating_sets_clears_and_takes_its_number_keys() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = ratings(i);
        rt.click_by_role("radio", "3 stars");
        rt.frame(1.0);
        assert_eq!(rt.state.rating, 3, "{style:?}: a press sets the rating");
        rt.click_by_role("radio", "3 stars");
        rt.frame(2.0);
        assert_eq!(rt.state.rating, 0, "{style:?}: the same star clears it");
        rt.click_by_role("radio", "2 stars");
        rt.frame(3.0);
        rt.key(KeyEvent {
            key: Key::Text("5".into()),
            mods: Mods::default(),
        });
        rt.frame(4.0);
        assert_eq!(rt.state.rating, 5, "{style:?}: a number key sets it");
        rt.key(KeyEvent {
            key: Key::Delete,
            mods: Mods::default(),
        });
        rt.frame(5.0);
        assert_eq!(rt.state.rating, 0, "{style:?}: Delete clears it");
    }
}

#[test]
fn a_carousel_fills_its_row_and_pages_from_its_arrows_dots_and_keys() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = ratings(i);
        let track = rect(&rt, "news-track");
        let first = rect(&rt, "news-slide-0");
        assert!(
            (first[2] - track[2]).abs() < 0.5,
            "{style:?}: one slide fills the row ({} of {}, {:?})",
            first[2],
            track[2],
            rt.state.slides
        );
        rt.set_viewport((300.0, 300.0), 1.0);
        rt.frame(1.0 / 60.0);
        let (track, first) = (rect(&rt, "news-track"), rect(&rt, "news-slide-0"));
        assert!(
            track[2] <= 300.0 && (first[2] - track[2]).abs() < 0.5,
            "{style:?}: and still does in the frame the window is resized in ({} of {})",
            first[2],
            track[2]
        );
        rt.click_by_role("button", "Next slide");
        rt.frame(1.0);
        assert_eq!(rt.state.slides.index, 1, "{style:?}: the arrow moves on one");
        rt.frame(3.0);
        let second = rect(&rt, "news-slide-1");
        assert!(
            (second[0] - track[0]).abs() < 1.0,
            "{style:?}: and scrolls the next slide into place ({} vs {})",
            second[0],
            track[0]
        );
        rt.click_by_role("button", "Go to slide 4");
        rt.frame(4.0);
        assert_eq!(rt.state.slides.index, 3, "{style:?}: a dot goes straight to its slide");
        rt.click("news-track");
        rt.frame(5.0);
        rt.key(KeyEvent {
            key: Key::Left,
            mods: Mods::default(),
        });
        rt.frame(6.0);
        assert_eq!(rt.state.slides.index, 2, "{style:?}: ← goes back one");
    }
}

#[test]
fn a_folder_row_opens_and_shuts_from_a_press() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = layouts(i);
        rt.click("folder");
        rt.frame(1.0);
        assert!(rt.state.open, "{style:?}: a press opens it");
        rt.click("folder");
        rt.frame(2.0);
        assert!(!rt.state.open, "{style:?}: and shuts it");
    }
}
