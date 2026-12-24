// How the frame's own animations are timed, read from the style it's drawn in.

/** How long something travels in the frame and how it eases, from the style's tokens; 0 when nothing should travel. */
export function timingOf(part: Element, dur = "--iro-dur-slow"): { duration: number; easing: string } {
  const style = getComputedStyle(part);
  const token = style.getPropertyValue(dur).trim();
  const length = Number.parseFloat(token) * (token.endsWith("ms") ? 1 : 1000);
  const travel = Number.parseFloat(style.getPropertyValue("--iro-travel"));
  return { duration: length * travel || 0, easing: style.getPropertyValue("--iro-ease").trim() || "ease" };
}
