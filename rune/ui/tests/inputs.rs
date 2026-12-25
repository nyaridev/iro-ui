//! The input components' behavior, driven headless: steppers and keys move a number and keep it in its limits, typing
//! commits, in each style this build has.

use iro_ui::headless::NumberFieldState;
use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, TextEdit, col};
use iro_ui::{
    ButtonGroup, ColorPicker, ColorState, CopyButton, CopyState, DropState, DropZone, IconButton, InlineInput,
    MultiSegmented, NumberField, OtpField, OtpState, ScrubField, ScrubState, SegmentedOption, Settings, Style,
    WindowDrop, WindowDropState, icons,
};

struct App {
    count: Option<f64>,
    count_typing: NumberFieldState,
    share: Option<f64>,
    share_typing: NumberFieldState,
    rate: Option<f64>,
    rate_typing: NumberFieldState,
    off: Option<f64>,
    off_typing: NumberFieldState,
    zoom: f64,
    zoom_scrub: ScrubState,
    locked: f64,
    locked_scrub: ScrubState,
    view: &'static str,
    copy: CopyState,
    kinds: Vec<String>,
    line: TextEdit,
    otp: OtpState,
    otp_done: Option<String>,
    drop: DropState,
    drop_off: bool,
    files: Vec<std::path::PathBuf>,
    window: WindowDropState,
    window_files: Vec<std::path::PathBuf>,
    color: String,
    picker: ColorState,
}

impl Default for App {
    fn default() -> App {
        App {
            count: Some(149.0),
            count_typing: NumberFieldState::empty(),
            share: Some(0.35),
            share_typing: NumberFieldState::empty(),
            rate: Some(2e-4),
            rate_typing: NumberFieldState::empty(),
            off: Some(8.0),
            off_typing: NumberFieldState::empty(),
            zoom: 100.0,
            zoom_scrub: ScrubState::default(),
            locked: 20.0,
            locked_scrub: ScrubState::default(),
            view: "list",
            copy: CopyState::default(),
            kinds: vec!["images".into()],
            line: TextEdit::new("Buy groceries"),
            otp: OtpState::default(),
            otp_done: None,
            drop: DropState::default(),
            drop_off: false,
            files: Vec::new(),
            window: WindowDropState::default(),
            window_files: Vec::new(),
            color: "#ff0000".into(),
            picker: ColorState::default(),
        }
    }
}

static KINDS: std::sync::LazyLock<Vec<SegmentedOption>> = std::sync::LazyLock::new(|| {
    vec![
        SegmentedOption::new("images", "Images"),
        SegmentedOption::new("audio", "Audio"),
    ]
});

thread_local! {
    static STYLE: std::cell::Cell<usize> = const { std::cell::Cell::new(0) };
}

fn view(s: &App, _: &mut Cx<App>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let color = ColorPicker::new("color", &s.color, &s.picker)
        .label("Tint")
        .swatches(&["#eb6834", "#1baf7a"])
        .on_change(|s: &mut App| &mut s.picker, |s: &mut App, v| s.color = v)
        .build(&*look, &mut layer);
    let body = col()
        .gap(8.0)
        .child(color)
        .child(
            DropZone::new("drop", "Add files", &s.drop)
                .compact(true)
                .disabled(s.drop_off)
                .on_files(|s: &mut App| &mut s.drop, |s: &mut App, f| s.files = f)
                .build(&*look),
        )
        .child(
            NumberField::new("count", &s.count_typing)
                .label("Count")
                .range(1.0, 150.0)
                .value(s.count)
                .on_change(|s: &mut App| &mut s.count_typing, |s: &mut App, v| s.count = v)
                .build(&*look),
        )
        .child(
            NumberField::new("share", &s.share_typing)
                .label("Share")
                .step(0.05)
                .percent()
                .value(s.share)
                .on_change(|s: &mut App| &mut s.share_typing, |s: &mut App, v| s.share = v)
                .build(&*look),
        )
        .child(
            NumberField::new("rate", &s.rate_typing)
                .label("Rate")
                .range(1e-6, 1.0)
                .exp()
                .value(s.rate)
                .on_change(|s: &mut App| &mut s.rate_typing, |s: &mut App, v| s.rate = v)
                .build(&*look),
        )
        .child(
            NumberField::new("off", &s.off_typing)
                .label("Off")
                .disabled(true)
                .value(s.off)
                .on_change(|s: &mut App| &mut s.off_typing, |s: &mut App, v| s.off = v)
                .build(&*look),
        )
        .child(
            ScrubField::new("zoom", s.zoom, 25.0, 400.0, &s.zoom_scrub)
                .label("Zoom")
                .unit("%")
                .step(5.0)
                .default_value(100.0)
                .on_change(|s: &mut App| &mut s.zoom_scrub, |s: &mut App, v| s.zoom = v)
                .build(&*look),
        )
        .child(
            ScrubField::new("locked", s.locked, 1.0, 50.0, &s.locked_scrub)
                .label("Locked")
                .disabled(true)
                .on_change(|s: &mut App| &mut s.locked_scrub, |s: &mut App, v| s.locked = v)
                .build(&*look),
        )
        .child(ButtonGroup::new().label("View").build(&*look, 2, |i, slot| {
            let (name, icon) = [("list", &icons::LIST), ("grid", &icons::GRID)][i];
            IconButton::new(icon, name)
                .key(name)
                .active(s.view == name)
                .on_press(move |s: &mut App| s.view = name)
                .build(slot)
        }))
        .child(
            CopyButton::new("copy", "8c7f2a91d4e3", &s.copy)
                .label("Copy the hash")
                .on_copy(|s: &mut App| &mut s.copy)
                .build(&*look),
        )
        .child(
            MultiSegmented::new("kinds", &KINDS, &s.kinds)
                .label("Kinds")
                .all_label("Any")
                .on_change(|s: &mut App, v| s.kinds = v)
                .build(&*look),
        )
        .child(
            InlineInput::new("line", &s.line)
                .mono(true)
                .label("Line 1")
                .on_edit(|s: &mut App| &mut s.line)
                .build(&*look),
        )
        .child(
            OtpField::new("otp", &s.otp)
                .label("Code")
                .length(4)
                .group(2)
                .on_change(|s: &mut App| &mut s.otp, |s: &mut App, v| s.otp_done = Some(v))
                .build(&*look),
        );
    let body = WindowDrop::new(&s.window)
        .on_files(|s: &mut App| &mut s.window, |s: &mut App, f| s.window_files = f)
        .build(&*look, body, &mut layer);
    iro_ui::root(&look, body, layer)
}

fn runtime(style: usize) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(App::default(), view, (480.0, 640.0), env);
    rt.frame(0.0);
    rt
}

fn press(rt: &mut Runtime<App>, key: Key) {
    rt.key(KeyEvent {
        key,
        mods: Mods::default(),
    });
    rt.frame(1.0 / 60.0);
}

fn select_all(rt: &mut Runtime<App>) {
    rt.key(KeyEvent {
        key: Key::Text("a".into()),
        mods: Mods {
            cmd: true,
            ctrl: true,
            ..Mods::default()
        },
    });
    rt.frame(1.0 / 60.0);
}

#[test]
fn number_fields_step_and_stay_in_their_limits() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("count-inc");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.count, Some(150.0), "{style:?}: + steps up");
        rt.click("count-inc");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.count, Some(150.0), "{style:?}: and stops at the top");
        rt.click("count-dec");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.count, Some(149.0), "{style:?}: − steps down");
        rt.click("share-inc");
        rt.frame(1.0 / 60.0);
        assert!(
            rt.state.share.is_some_and(|v| (v - 0.4).abs() < 1e-9),
            "{style:?}: a percent steps by its step, {:?}",
            rt.state.share
        );
        rt.click("rate-inc");
        rt.frame(1.0 / 60.0);
        assert!(
            rt.state.rate.is_some_and(|v| (v - 3e-4).abs() < 1e-12),
            "{style:?}: a rate steps by its leading digit, {:?}",
            rt.state.rate
        );
        rt.click("off-inc");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.off, Some(8.0), "{style:?}: a disabled field stays put");
    }
}

#[test]
fn number_fields_take_typing_and_keys() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("count");
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Down);
        assert_eq!(rt.state.count, Some(148.0), "{style:?}: ↓ steps down");
        select_all(&mut rt);
        rt.paste("1000");
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Enter);
        assert_eq!(
            rt.state.count,
            Some(150.0),
            "{style:?}: a typed number is kept in its limits"
        );
        rt.click("rate");
        rt.frame(1.0 / 60.0);
        select_all(&mut rt);
        rt.paste("1.5e-5");
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Enter);
        assert!(
            rt.state.rate.is_some_and(|v| (v - 1.5e-5).abs() < 1e-12),
            "{style:?}: a rate takes e-notation, {:?}",
            rt.state.rate
        );
    }
}

#[test]
fn button_groups_join_their_parts_and_keep_them_pressable() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let rect = |rt: &Runtime<App>, key: &str| {
            rt.elements()
                .into_iter()
                .find(|e| e.key.as_deref() == Some(key))
                .map(|e| e.rect)
                .unwrap_or_else(|| panic!("{key}"))
        };
        let (list, grid) = (rect(&rt, "list"), rect(&rt, "grid"));
        // The parts share a border: the second starts on the first's last pixel.
        assert_eq!(
            grid[0],
            list[0] + list[2] - 1.0,
            "{style:?}: the parts overlap by their border"
        );
        rt.click("grid");
        tick(&mut rt);
        assert_eq!(rt.state.view, "grid", "{style:?}: a part presses as on its own");
        assert!(
            rt.elements()
                .iter()
                .any(|e| e.role == "group" && e.label.as_deref() == Some("View")),
            "{style:?}: the group is named"
        );
    }
}

#[test]
fn copy_buttons_copy_and_show_a_check_for_a_moment() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let board = iro_ui::rune::clipboard::memory();
        rt.use_clipboard(&board);
        rt.click("copy");
        tick(&mut rt);
        assert!(rt.state.copy.copied(), "{style:?}: a press copies and shows the check");
        assert_eq!(
            board.text().map(|t| t.to_string()).as_deref(),
            Some("8c7f2a91d4e3"),
            "{style:?}: the text is on the clipboard"
        );
        assert!(
            rt.elements().iter().any(|e| e.label.as_deref() == Some("Copied")),
            "{style:?}: and says so"
        );
        assert!(!rt.state.copy.poll(0.5), "{style:?}: for a moment");
        assert!(rt.state.copy.poll(10.0), "{style:?}: then goes back");
        assert!(!rt.state.copy.copied());
    }
}

#[test]
fn multi_segmented_picks_several_and_any_clears_them() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("kinds-2");
        tick(&mut rt);
        assert_eq!(rt.state.kinds, ["images", "audio"], "{style:?}: a press adds its pick");
        rt.click("kinds-1");
        tick(&mut rt);
        assert_eq!(rt.state.kinds, ["audio"], "{style:?}: a second press takes it away");
        rt.click("kinds-0");
        tick(&mut rt);
        assert!(rt.state.kinds.is_empty(), "{style:?}: Any clears the picks");
    }
}

#[test]
fn inline_inputs_edit_in_place() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("line");
        tick(&mut rt);
        select_all(&mut rt);
        rt.paste("Call the dentist");
        tick(&mut rt);
        assert_eq!(
            rt.state.line.text, "Call the dentist",
            "{style:?}: typing changes the line"
        );
    }
}

#[test]
fn otp_fields_move_between_boxes_and_take_a_paste() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        // A press past what's typed lands on the first box.
        rt.click("otp-3");
        tick(&mut rt);
        for c in ["1", "x", "2"] {
            press(&mut rt, Key::Text(c.into()));
        }
        assert_eq!(rt.state.otp.value, "12", "{style:?}: digits go in, letters don't");
        press(&mut rt, Key::Backspace);
        assert_eq!(rt.state.otp.value, "1", "{style:?}: Backspace takes the one before");
        for c in ["7", "8", "9"] {
            press(&mut rt, Key::Text(c.into()));
        }
        assert_eq!(
            rt.state.otp_done.as_deref(),
            Some("1789"),
            "{style:?}: the last box completes it"
        );
        rt.state.otp_done = None;
        let board = iro_ui::rune::clipboard::memory();
        rt.use_clipboard(&board);
        rt.update(|_, tx| tx.copy("55-66"));
        tick(&mut rt);
        rt.key(KeyEvent {
            key: Key::Text("v".into()),
            mods: Mods {
                ctrl: true,
                ..Mods::default()
            },
        });
        tick(&mut rt);
        tick(&mut rt);
        assert_eq!(rt.state.otp.value, "5566", "{style:?}: a paste fills every box");
        assert_eq!(rt.state.otp_done.as_deref(), Some("5566"));
    }
}

#[test]
fn drop_zones_light_up_take_drops_and_pick() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let (x, y, _) = spot(&rt, "drop");
        rt.drag_files(vec!["a.png".into(), "b.png".into()], Some((x, y)));
        tick(&mut rt);
        assert!(rt.state.drop.over, "{style:?}: files over it light it up");
        rt.drop_files(vec!["a.png".into(), "b.png".into()], Some((x, y)));
        tick(&mut rt);
        assert!(!rt.state.drop.over);
        assert_eq!(
            rt.state.files,
            vec![std::path::PathBuf::from("a.png")],
            "{style:?}: one file unless multiple"
        );
        rt.click("drop");
        tick(&mut rt);
        rt.resolve_file_dialog(Some("c.png".into()))
            .expect("a press opens the picker");
        tick(&mut rt);
        assert_eq!(
            rt.state.files,
            vec![std::path::PathBuf::from("c.png")],
            "{style:?}: the picked file"
        );
        rt.update(|s, _| s.drop_off = true);
        tick(&mut rt);
        rt.drop_files(vec!["d.png".into()], Some((x, y)));
        tick(&mut rt);
        assert_eq!(
            rt.state.files,
            vec![std::path::PathBuf::from("c.png")],
            "{style:?}: busy, it takes nothing"
        );
    }
}

#[test]
fn window_drops_cover_the_window_while_files_are_over_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let (x, y, _) = spot(&rt, "otp-0");
        let shown = |rt: &Runtime<App>| rt.elements().iter().any(|e| e.label.as_deref() == Some("Drop to add"));
        rt.drag_files(vec!["a.png".into(), "b.png".into()], Some((x, y)));
        tick(&mut rt);
        tick(&mut rt);
        assert!(
            rt.state.window.dragging && shown(&rt),
            "{style:?}: files over the app show the overlay"
        );
        rt.drag_files_to(Some((x + 4.0, y + 4.0)));
        tick(&mut rt);
        assert!(
            rt.state.window.dragging,
            "{style:?}: the overlay doesn't take the drag from the app"
        );
        rt.drop_files(vec!["a.png".into(), "b.png".into()], Some((x + 4.0, y + 4.0)));
        tick(&mut rt);
        // Past the overlay's exit.
        rt.frame(2.0);
        assert!(!rt.state.window.dragging && !shown(&rt), "{style:?}: a drop hides it");
        assert_eq!(rt.state.window_files.len(), 2, "{style:?}: every file");
        rt.drag_files(vec!["c.png".into()], Some((x, y)));
        tick(&mut rt);
        rt.drag_files_leave();
        tick(&mut rt);
        assert!(!rt.state.window.dragging, "{style:?}: leaving hides it");
    }
}

#[test]
fn color_pickers_pick_by_square_strip_preset_and_hex() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("color");
        tick(&mut rt);
        assert!(rt.state.picker.is_open(), "{style:?}: a press opens the picker");
        // The square's middle: half saturation, half brightness, on red's hue.
        let (x, y, _) = spot(&rt, "color-square");
        rt.pointer_move(x, y);
        rt.pointer_down(x, y);
        tick(&mut rt);
        rt.pointer_up(x, y);
        tick(&mut rt);
        assert_eq!(rt.state.color, "#804040", "{style:?}: a press on the square");
        press(&mut rt, Key::Up);
        assert_eq!(rt.state.color, "#824141", "{style:?}: Up is a little brighter");
        rt.update(|_, tx| tx.focus("color-strip".to_string(), true));
        tick(&mut rt);
        rt.key(KeyEvent {
            key: Key::Right,
            mods: Mods {
                shift: true,
                ..Mods::default()
            },
        });
        tick(&mut rt);
        assert_eq!(
            rt.state.color, "#826841",
            "{style:?}: Shift+Right turns the hue a tenth"
        );
        rt.click("color-preset-1");
        tick(&mut rt);
        assert_eq!(rt.state.color, "#1baf7a", "{style:?}: a preset");
        rt.click("color-hex");
        tick(&mut rt);
        select_all(&mut rt);
        rt.paste("ABC");
        tick(&mut rt);
        press(&mut rt, Key::Enter);
        assert_eq!(rt.state.color, "#aabbcc", "{style:?}: hex is taken on Enter");
        select_all(&mut rt);
        rt.paste("blue");
        tick(&mut rt);
        press(&mut rt, Key::Enter);
        assert_eq!(rt.state.color, "#aabbcc", "{style:?}: what isn't hex is refused");
        let hex = rt
            .elements()
            .into_iter()
            .find(|e| e.key.as_deref() == Some("color-hex"));
        assert_eq!(
            hex.and_then(|e| e.text).as_deref(),
            Some("#aabbcc"),
            "{style:?}: and the field goes back"
        );
    }
}

/// The middle of the element keyed `key`, and its width.
fn spot(rt: &Runtime<App>, key: &str) -> (f32, f32, f32) {
    let e = rt
        .elements()
        .into_iter()
        .find(|e| e.key.as_deref() == Some(key))
        .unwrap_or_else(|| panic!("{key}"));
    (e.rect[0] + e.rect[2] / 2.0, e.rect[1] + e.rect[3] / 2.0, e.rect[2])
}

fn tick(rt: &mut Runtime<App>) {
    rt.frame(1.0 / 60.0);
}

#[test]
fn scrub_fields_step_and_drag() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("zoom");
        tick(&mut rt);
        // The click opened typing: Escape leaves it with the value as it was.
        assert!(rt.state.zoom_scrub.typing, "{style:?}: a click types");
        press(&mut rt, Key::Escape);
        assert!(!rt.state.zoom_scrub.typing, "{style:?}: Escape stops typing");
        assert_eq!(rt.state.zoom, 100.0, "{style:?}: and keeps the value");
        press(&mut rt, Key::Right);
        assert_eq!(rt.state.zoom, 105.0, "{style:?}: → steps up");
        press(&mut rt, Key::PageDown);
        assert_eq!(rt.state.zoom, 55.0, "{style:?}: Page Down steps ten");
        press(&mut rt, Key::End);
        assert_eq!(rt.state.zoom, 400.0, "{style:?}: End goes to the top");

        // A quarter of the field's width is a quarter of the range, snapped to the step.
        let (x, y, w) = spot(&rt, "zoom");
        rt.pointer_move(x, y);
        rt.pointer_down(x, y);
        tick(&mut rt);
        for k in 1..=4 {
            rt.pointer_move(x - w / 4.0 * k as f32 / 4.0, y);
            tick(&mut rt);
        }
        rt.pointer_up(x - w / 4.0, y);
        tick(&mut rt);
        assert_eq!(
            rt.state.zoom, 305.0,
            "{style:?}: a drag moves it by its share of the range"
        );
        assert!(!rt.state.zoom_scrub.typing, "{style:?}: and doesn't type");

        let (x, y, _) = spot(&rt, "locked");
        rt.pointer_move(x, y);
        rt.pointer_down(x, y);
        tick(&mut rt);
        rt.pointer_move(x + 80.0, y);
        tick(&mut rt);
        rt.pointer_up(x + 80.0, y);
        tick(&mut rt);
        assert_eq!(rt.state.locked, 20.0, "{style:?}: a disabled field stays put");
        assert!(!rt.state.locked_scrub.typing, "{style:?}: and isn't typed in");
    }
}

#[test]
fn scrub_fields_take_typing_and_reset() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("zoom");
        tick(&mut rt);
        select_all(&mut rt);
        rt.paste("252");
        tick(&mut rt);
        press(&mut rt, Key::Enter);
        assert_eq!(rt.state.zoom, 250.0, "{style:?}: a typed number snaps to the step");
        assert!(!rt.state.zoom_scrub.typing, "{style:?}: Enter stops typing");
        press(&mut rt, Key::Enter);
        assert!(rt.state.zoom_scrub.typing, "{style:?}: Enter on the field types");
        press(&mut rt, Key::Escape);

        // A double-click: the first click opens typing, the second lands on its input.
        let (x, y, _) = spot(&rt, "zoom");
        rt.pointer_move(x, y);
        rt.pointer_down(x, y);
        rt.pointer_up(x, y);
        tick(&mut rt);
        rt.pointer_down(x, y);
        rt.pointer_up(x, y);
        tick(&mut rt);
        assert_eq!(rt.state.zoom, 100.0, "{style:?}: a double-click resets it");
        assert!(!rt.state.zoom_scrub.typing, "{style:?}: and stops typing");
    }
}
