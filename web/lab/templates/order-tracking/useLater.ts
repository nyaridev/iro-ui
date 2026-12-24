// Runs something after a wait, as an answer from a server would, unless the component is gone by then.

import { useEffect, useRef } from "react";

/** A `setTimeout` that ends with its component. */
export function useLater() {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (run: () => void, ms: number) => {
    timer.current = setTimeout(run, ms);
  };
}
