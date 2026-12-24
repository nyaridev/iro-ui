// Design Lab shell: a header with the view tabs (Components, Templates), the view's pages in a sidebar that can be
// hidden, and the picked page in up to four columns, each in its own look so styles can be compared side by side. Only
// the page scrolls. The shell itself is always drawn in clean, light or dark as the header's sun/moon says (ADR-0005).
// Its parts are roots of their own beside the columns, never around them: a style's component rules reach every root
// inside it, so clean's would reshape the other styles' columns.

// ── Dependencies ──────────────────────────
import { Tooltip } from "@base-ui/react/tooltip";
import { type ComponentType, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { IroRoot, type IroRootProps } from "../../src";
import { BasePage } from "../pages/BasePage";
import { EffectsPage } from "../pages/EffectsPage";
import { IconsPage } from "../pages/IconsPage";
import { MotionPage } from "../pages/MotionPage";
import { TokensPage } from "../pages/TokensPage";
import { ColumnHead } from "./ColumnHead";
import { pages, templates } from "./discover";
import { FullscreenBar } from "./FullscreenBar";
import { GROUPS, type NavSection, section, sectionsOf, TEMPLATE_GROUPS } from "./groups";
import { Header } from "./Header";
import {
  DEFAULT_STYLE,
  FONTS,
  type Look,
  looksFrom,
  MAX_COLUMNS,
  nextLook,
  queryOf,
  type View,
  viewFrom,
} from "./looks";
import { startMirror } from "./mirror";
import { Sidebar } from "./Sidebar";
import { useScheme } from "./scheme";
import { useFullscreen } from "./useFullscreen";

// ── Constants ─────────────────────────────
/** The starting view, from the URL: `?style=clean,cobalt&theme=light,light&view=components&page=Button`. */
const START = new URLSearchParams(location.search);
const TOKENS = "Tokens";
/** The Lab's own pages, before the component pages in the bar. */
const LAB_PAGES: Record<string, ComponentType> = {
  [TOKENS]: TokensPage,
  Base: BasePage,
  Motion: MotionPage,
  Effects: EffectsPage,
  Icons: IconsPage,
};
/** Each view's sidebar. */
const SECTIONS: Record<View, NavSection[]> = {
  components: [
    section("Foundations", Object.keys(LAB_PAGES)),
    ...sectionsOf(
      GROUPS,
      pages.map(({ name }) => ({ id: name, label: name })),
    ),
  ],
  templates: sectionsOf(
    TEMPLATE_GROUPS,
    templates.map(({ id, title }) => ({ id, label: title })),
  ),
};
/** Below this width the sidebar floats over the page (matches lab.css). */
const NARROW = "(max-width: 900px)";
const NAV_KEY = "iro-lab-nav";

// ── Private helpers ───────────────────────
/** Whether the sidebar starts open: closed on narrow windows, otherwise as this browser last left it. */
function navStartsOpen(): boolean {
  if (matchMedia(NARROW).matches) return false;
  try {
    return localStorage.getItem(NAV_KEY) !== "closed";
  } catch {
    return true;
  }
}

/** A column's IroRoot props, named as the pickers show them; `system` motion, `normal` contrast and the `style` font
 *  leave theirs out. */
const rootOf = ({ style, theme, accent, motion, contrast, font }: Look) => ({
  styleName: style,
  theme,
  accent,
  motion: motion === "system" ? undefined : (motion as IroRootProps["motion"]),
  contrast: contrast === "more" ? ("more" as const) : undefined,
  font: FONTS[font],
});

// ── Public API ────────────────────────────
/** The Lab: header and sidebar in the default style, and the picked page once per column. */
export function App() {
  const [looks, setLooks] = useState(() => looksFrom(START));
  const [view, setView] = useState(() => viewFrom(START));
  // Each view remembers its own page; the URL names the current view's.
  const [picked, setPicked] = useState<Record<View, string>>(() => ({
    components: TOKENS,
    templates: templates[0]?.id ?? "",
    [viewFrom(START)]: START.get("page") ?? "",
  }));
  const [navOpen, setNavOpen] = useState(navStartsOpen);
  const [scheme, toggleScheme] = useScheme();
  const stage = useRef<HTMLElement>(null);
  const { full, open, close, step } = useFullscreen(looks, stage);
  const page = pages.find(({ name }) => name === picked.components);
  const component = page || LAB_PAGES[picked.components] ? picked.components : TOKENS;
  const template = templates.find(({ id }) => id === picked.templates) ?? templates[0];
  const shown = view === "components" ? component : (template?.id ?? "");
  // The same element until another page is picked, so opening the sidebar doesn't draw the page again.
  const picture = useMemo(() => {
    if (view === "templates") return template ? <template.Page /> : <p className="lab-empty">No templates yet.</p>;
    if (page)
      return (
        <section className="lab-page">
          <h2>{page.name}</h2>
          <page.Page />
        </section>
      );
    const LabPage = LAB_PAGES[component] ?? TokensPage;
    return <LabPage />;
  }, [view, template, page, component]);
  const wanted = useMemo(() => ({ view, picture }), [view, picture]);
  // A click answers in the sidebar first; the page, which can be heavy, is drawn right after.
  const drawn = useDeferredValue(wanted);
  // biome-ignore lint/correctness/useExhaustiveDependencies: every page starts at its top.
  useLayoutEffect(() => {
    stage.current?.scrollTo({ top: 0 });
  }, [drawn]);

  // What a template sticks to the top goes under the pickers, whose height changes with a column's width; one that fills
  // the screen takes the room under them.
  useLayoutEffect(() => {
    const room = stage.current;
    const head = room?.querySelector<HTMLElement>(".lab-column-head");
    if (!room || !head) return;
    // Only a new value: any set would restyle the page, on every frame the sidebar moves.
    const put = (name: string, value: string) => {
      if (room.style.getPropertyValue(name) !== value) room.style.setProperty(name, value);
    };
    const measure = () => {
      put("--lab-head", `${head.offsetHeight}px`);
      put("--lab-room", `${room.clientHeight - head.offsetHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(head);
    observer.observe(room);
    return () => observer.disconnect();
  }, []);

  // The scrollbar's room carries on the last column, its pickers and its page.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the colors come from the looks and the frame's scheme.
  useLayoutEffect(() => {
    const room = stage.current;
    const [head, column] = [".lab-column-head", ".lab-column"].map((part) => {
      const last = [...(room?.querySelectorAll(part) ?? [])].at(-1);
      return last && getComputedStyle(last);
    });
    if (!room || !head || !column) return;
    room.style.background = `linear-gradient(${head.backgroundColor} var(--lab-head), ${column.backgroundColor} 0)`;
    room.style.colorScheme = column.colorScheme;
  }, [looks, scheme]);

  /** The columns' pickers: drawn again for a new look, never for the sidebar. */
  const heads = useMemo(
    () =>
      looks.map((look, index) => (
        <ColumnHead
          key={look.id}
          look={look}
          onChange={(next) => setLooks(looks.map((each) => (each.id === look.id ? next : each)))}
          onFullscreen={view === "templates" ? () => open(look.id) : undefined}
          onRemove={looks.length > 1 ? () => setLooks(looks.filter(({ id }) => id !== look.id)) : undefined}
          onAdd={
            index === looks.length - 1 && looks.length < MAX_COLUMNS
              ? () => setLooks([...looks, nextLook(looks)])
              : undefined
          }
        />
      )),
    [looks, view, open],
  );

  // What's done in one column is done in the others.
  useEffect(startMirror, []);

  // The URL mirrors the view, so it can be linked (the screenshot tests open pages this way).
  useEffect(() => history.replaceState(null, "", queryOf(looks, view, shown)), [looks, view, shown]);

  // Escape closes the sidebar where it floats over the page.
  useEffect(() => {
    if (!navOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && matchMedia(NARROW).matches) setNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navOpen]);

  function pickPage(id: string) {
    setPicked((current) => ({ ...current, [view]: id }));
    if (matchMedia(NARROW).matches) setNavOpen(false);
  }

  function toggleNav() {
    const next = !navOpen;
    setNavOpen(next);
    // Remembered per browser; storage can be blocked, and then it just isn't remembered.
    try {
      if (!matchMedia(NARROW).matches) localStorage.setItem(NAV_KEY, next ? "open" : "closed");
    } catch {}
  }

  const frame = { className: "lab-frame", styleName: DEFAULT_STYLE, theme: scheme === "dark" ? "dark" : undefined };

  return (
    <div className="lab" data-full={full?.phase} style={{ colorScheme: scheme }}>
      <IroRoot {...frame}>
        <Header
          view={view}
          onViewChange={setView}
          navOpen={navOpen}
          onToggleNav={toggleNav}
          scheme={scheme}
          onToggleScheme={toggleScheme}
        />
        <FullscreenBar
          open={full !== null && full.phase !== "closing"}
          look={looks.find(({ id }) => id === full?.id)}
          onStep={looks.length > 1 ? step : undefined}
          onClose={close}
        />
      </IroRoot>
      <div className="lab-body">
        <IroRoot {...frame}>
          <Sidebar
            open={navOpen}
            view={view}
            sections={SECTIONS[view]}
            shown={shown}
            onPick={pickPage}
            onClose={() => setNavOpen(false)}
          />
        </IroRoot>
        {/* In no style, but marked as one: base.css then draws its scrollbar, with the values in shell.css. */}
        <main ref={stage} className="lab-stage" data-iro-style="" aria-busy={drawn !== wanted || undefined}>
          <div className="lab-compare" style={{ gridTemplateColumns: `repeat(${looks.length}, minmax(18rem, 1fr))` }}>
            <IroRoot {...frame}>{heads}</IroRoot>
            {looks.map((look, index) => (
              <IroRoot
                key={look.id}
                className="lab-column"
                data-view={drawn.view}
                data-look={look.id}
                data-full={look.id === full?.id ? "" : look.id === full?.under ? "under" : undefined}
                style={{ gridColumn: index + 1 }}
                {...rootOf(look)}
              >
                {/* Base UI opens one tooltip at a time in a group: each column has its own, so all show the same one. */}
                <Tooltip.Provider timeout={0}>{drawn.picture}</Tooltip.Provider>
              </IroRoot>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
