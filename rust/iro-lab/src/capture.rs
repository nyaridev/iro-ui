//! Capture mode: draws every Lab page in each style's default look to `<dir>/<page>-<style>.png`, in one window that
//! is never shown, then quits (ADR-0024 → Capturing).

// ── Dependencies ──────────────────────────
use std::path::{Path, PathBuf};
use std::time::Duration;

use iro_ui::gpui::base::Root;
use iro_ui::gpui::{
    AnyWindowHandle, App, AppContext, AsyncApp, Bounds, Entity, WindowBounds, WindowOptions, px,
    size,
};
use iro_ui::{Look, Style, set_look, styles};

use crate::lab::Lab;
use crate::pages::{PAGES, Page};

// ── Constants ─────────────────────────────
const WIDTH: f32 = 960.;
const HEIGHT: f32 = 840.;
/// Long enough for fonts and layout to settle before the frame is drawn.
const SETTLE: Duration = Duration::from_millis(300);

// ── Private helpers ───────────────────────
/// The window stays open for every picture: gpui quits when its last window closes.
fn open_hidden(cx: &mut App) -> anyhow::Result<(AnyWindowHandle, Entity<Lab>)> {
    let bounds = Bounds::centered(None, size(px(WIDTH), px(HEIGHT)), cx);
    let options = WindowOptions {
        window_bounds: Some(WindowBounds::Windowed(bounds)),
        show: false,
        focus: false,
        ..Default::default()
    };
    let mut lab = None;
    let window = cx.open_window(options, |window, cx| {
        let entity = cx.new(|_| Lab {
            page: &PAGES[0],
            shell: false,
        });
        lab = Some(entity.clone());
        cx.new(|cx| Root::new(entity, window, cx))
    })?;
    let lab = lab.expect("open_window builds the root");
    // A hidden window keeps a 1×1 px target until it's resized, and gets no frame callbacks, so frames are drawn by
    // hand.
    cx.update_window(window.into(), |_, w, _| {
        w.resize(size(px(WIDTH), px(HEIGHT)))
    })?;
    Ok((window.into(), lab))
}

async fn capture_page(
    (window, lab): &(AnyWindowHandle, Entity<Lab>),
    page: &'static Page,
    style: &Style,
    dir: &Path,
    cx: &mut AsyncApp,
) -> anyhow::Result<PathBuf> {
    cx.update(|cx| {
        lab.update(cx, |lab, _| lab.page = page);
        set_look(Look::new(style.name), cx)
    })?;
    cx.background_executor().timer(SETTLE).await;
    let image = cx.update(|cx| {
        cx.update_window(*window, |_, w, cx| {
            w.draw(cx).clear(cx);
            w.render_to_image()
        })
    })??;
    let path = dir.join(format!("{}-{}.png", page.name.to_lowercase(), style.name));
    image.save(&path)?;
    Ok(path)
}

// ── Public API ────────────────────────────
/// Captures every page in every style into `dir`, prints one line per picture and a summary, and exits non-zero if
/// any failed.
pub fn run(dir: PathBuf, cx: &mut App) {
    cx.spawn(async move |cx| {
        if let Err(e) = std::fs::create_dir_all(&dir) {
            eprintln!("capture: can't create {}: {e}", dir.display());
            std::process::exit(1);
        }
        let window = match cx.update(open_hidden) {
            Ok(window) => window,
            Err(e) => {
                eprintln!("capture: can't open a window: {e:#}");
                std::process::exit(1);
            }
        };
        let (mut count, mut failed) = (0, 0);
        for page in PAGES {
            for style in styles() {
                count += 1;
                match capture_page(&window, page, style, &dir, cx).await {
                    Ok(path) => println!("captured {}", path.display()),
                    Err(e) => {
                        failed += 1;
                        eprintln!("FAILED {} in {}: {e:#}", page.name, style.name);
                    }
                }
            }
        }
        println!("capture: {count} pictures, {failed} failed");
        std::process::exit(if failed == 0 { 0 } else { 1 });
    })
    .detach();
}
