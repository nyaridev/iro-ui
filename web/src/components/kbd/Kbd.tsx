// Kbd: a keyboard key, for shortcuts in menus, tooltips and help text.

import type { ComponentProps } from "react";
import { cx } from "../shared/cx";

export interface KbdProps extends ComponentProps<"kbd"> {
  /** On a filled button (the main action): drawn in that button's text color. */
  onFill?: boolean;
}

/** A key cap: `<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>`. */
export function Kbd({ onFill, className, ...rest }: KbdProps) {
  return <kbd className={cx("iro-kbd", className)} data-on-fill={onFill || undefined} {...rest} />;
}
