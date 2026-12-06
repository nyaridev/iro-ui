//! The Rust Design Lab: `cargo run -p iro-lab` opens it; with the `capture` feature,
//! `cargo run -p iro-lab --features capture -- --capture <dir>` draws every page to PNGs without showing a window.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::base::Root;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{App, Bounds, WindowBounds, WindowOptions, px, size};

#[cfg(feature = "capture")]
mod capture;
mod lab;
mod pages;

// ── Private helpers ───────────────────────
fn open_lab(cx: &mut App) {
    let bounds = Bounds::centered(None, size(px(960.), px(640.)), cx);
    let options = WindowOptions {
        window_bounds: Some(WindowBounds::Windowed(bounds)),
        ..Default::default()
    };
    // gpui-base's Root gives the window Tab and Shift-Tab between controls.
    cx.open_window(options, |window, cx| {
        let lab = cx.new(|_| lab::Lab {
            page: &pages::PAGES[0],
            shell: true,
        });
        cx.new(|cx| Root::new(lab, window, cx))
    })
    .expect("open the Lab window");
}

// ── Entry point ───────────────────────────
fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let capture_dir = match args.as_slice() {
        [] => None,
        [flag, dir] if flag == "--capture" => Some(std::path::PathBuf::from(dir)),
        _ => {
            eprintln!("usage: iro-lab [--capture <dir>]");
            std::process::exit(2);
        }
    };
    let app = iro_ui::gpui::application().with_assets(iro_ui::Assets::default());
    app.run(move |cx| {
        iro_ui::init(cx);
        match capture_dir {
            None => open_lab(cx),
            #[cfg(feature = "capture")]
            Some(dir) => capture::run(dir, cx),
            #[cfg(not(feature = "capture"))]
            Some(_) => {
                eprintln!("iro-lab was built without the `capture` feature");
                std::process::exit(2);
            }
        }
    });
}
