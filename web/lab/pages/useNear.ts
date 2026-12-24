// Lets a long page draw its heavy parts only where the Lab shows them. A part keeps its size meanwhile, or everything
// under it would jump.

import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";

/** A ref for a part of the page, and whether any of it is in the part the Lab shows, or about to be. */
export function useNear<T extends HTMLElement>(): [RefObject<T | null>, boolean] {
  const part = useRef<T>(null);
  const [near, setNear] = useState(false);
  // What's on the first screen is known before the page is painted.
  useLayoutEffect(() => {
    const stage = part.current?.closest(".lab-stage")?.getBoundingClientRect();
    const own = part.current?.getBoundingClientRect();
    if (stage && own) setNear(own.top < stage.bottom && own.bottom > stage.top);
  }, []);
  useEffect(() => {
    if (!part.current) return;
    const watch = new IntersectionObserver((seen) => setNear(seen.at(-1)?.isIntersecting ?? false), {
      root: part.current.closest(".lab-stage"),
      rootMargin: "10% 0px",
    });
    watch.observe(part.current);
    return () => watch.disconnect();
  }, []);
  return [part, near];
}
