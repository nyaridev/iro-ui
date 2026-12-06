// useZoom: the viewer's zoom and drag. The wheel on the picture zooms around the pointer; while zoomed in, the wheel
// anywhere on `root`s zooms, and a drag moves the picture; a double click fits it again. Other wheel turns go to
// `elsewhere` (stepping through pictures). Roots are given as ref callbacks, so they can mount after the hook.

// ── Dependencies ──────────────────────────
import { type CSSProperties, type PointerEvent, type RefObject, useCallback, useRef, useState } from "react";
import { FIT, type ZoomView, zoomAt } from "./zoom";

// ── Public API ────────────────────────────
/** Zoom and drag for `target`; spread `handlers` and `style` on it and pass `root` as the ref of the areas around it. */
export function useZoom(target: RefObject<HTMLElement | null>, elsewhere: (event: WheelEvent) => void) {
  const [view, setView] = useState<ZoomView>(FIT);
  const [dragging, setDragging] = useState(false);
  // The wheel listener is native (it must preventDefault), so it reads the latest values here.
  const live = useRef({ view, elsewhere });
  live.current = { view, elsewhere };
  const drag = useRef<{ id: number; x: number; y: number; from: ZoomView } | null>(null);

  const root = useCallback(
    (node: HTMLElement | null) => {
      if (!node) return;
      const onWheel = (event: WheelEvent) => {
        event.preventDefault();
        const picture = target.current;
        const current = live.current.view;
        const onPicture = Boolean(picture && event.target instanceof Node && picture.contains(event.target));
        if (!picture || !(onPicture || current.scale > 1)) {
          live.current.elsewhere(event);
          return;
        }
        // The transform scales around the box's center; read it from the layout (the on-screen box is mid-animation
        // while the zoom eases).
        const parent = (picture.offsetParent as HTMLElement | null)?.getBoundingClientRect();
        if (!parent) return;
        const cx = parent.left + picture.offsetLeft + picture.offsetWidth / 2;
        const cy = parent.top + picture.offsetTop + picture.offsetHeight / 2;
        setView(zoomAt(current, event.deltaY, event.clientX - cx, event.clientY - cy));
      };
      node.addEventListener("wheel", onWheel, { passive: false });
      return () => node.removeEventListener("wheel", onWheel);
    },
    [target],
  );

  const zoomed = view.scale > 1;
  const end = () => {
    drag.current = null;
    setDragging(false);
  };
  const handlers = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (!zoomed || event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, from: view };
      setDragging(true);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const from = drag.current;
      if (!from || from.id !== event.pointerId) return;
      setView({ ...from.from, x: from.from.x + event.clientX - from.x, y: from.from.y + event.clientY - from.y });
    },
    onPointerUp: end,
    onPointerCancel: end,
    onDoubleClick: () => setView(FIT),
  };
  const style: CSSProperties = { transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` };
  return { view, setView, zoomed, dragging, root, handlers, style };
}
