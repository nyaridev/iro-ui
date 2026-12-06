// useSharp: fetch an image's large picture only when it's near the screen and its box needs more pixels than the small
// one has, decode it off the main thread, and say when it's ready; leaving or unmounting cancels the download.

// ── Dependencies ──────────────────────────
import { type RefObject, useEffect, useState } from "react";

// ── Types ─────────────────────────────────
export interface PictureSize {
  width: number;
  height: number;
}

// ── Public API ────────────────────────────
/** True when a box of `box` CSS pixels shows more device pixels than `small` has. */
export function needsLarge(box: PictureSize, ratio: number, small: PictureSize): boolean {
  return box.width * ratio > small.width || box.height * ratio > small.height;
}

/** True once `src` is loaded and decoded; `src` undefined or `small` null (its size not known yet) waits. */
export function useSharp(
  src: string | undefined,
  el: RefObject<HTMLElement | null>,
  small: PictureSize | null,
): boolean {
  const [ready, setReady] = useState<string | null>(null);
  const smallW = small?.width ?? null;
  const smallH = small?.height ?? null;
  useEffect(() => {
    const node = el.current;
    if (!node || !src || smallW === null || smallH === null) return;
    const box = { width: node.clientWidth, height: node.clientHeight };
    if (!needsLarge(box, window.devicePixelRatio, { width: smallW, height: smallH })) return;
    let img: HTMLImageElement | null = null;
    let live = true;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || img) return;
        io.disconnect();
        img = new Image();
        img.decoding = "async";
        img.src = src;
        img
          .decode()
          .then(() => live && setReady(src))
          .catch(() => undefined);
      },
      { rootMargin: "200px" },
    );
    io.observe(node);
    return () => {
      live = false;
      io.disconnect();
      // Stops a download that hasn't finished.
      if (img && !img.complete) img.src = "";
    };
  }, [src, el, smallW, smallH]);
  return ready === src;
}
