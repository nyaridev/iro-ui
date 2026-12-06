// Rates in e-notation (1e-4): the short form shown beside a number field, and stepping by the leading digit.

// ── Private helpers ───────────────────────
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

// ── Public API ────────────────────────────
/** A typed rate, e-notation too ("1.5e-5", "0,0001"); null when it isn't a number. */
export function parseExp(text: string): number | null {
  const source = text.trim().replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(source)) return null;
  const value = Number(source);
  return Number.isFinite(value) ? value : null;
}

/** A rate written out in full: six significant digits, no grouping ("0.0001", not "1e-4"). */
export function formatPlain(value: number): string {
  return Number(value.toPrecision(6)).toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 20 });
}

/** What a rate box keeps of what's typed: digits, one dot (a comma becomes one), one "e" after a digit with a sign
 *  right after it, and a minus at the start when the range goes below zero. */
export function cleanExpText(text: string, min: number): string {
  let out = "";
  for (const char of text.replace(/,/g, ".").replace(/E/g, "e")) {
    const mantissa = !out.includes("e");
    if (char >= "0" && char <= "9") out += char;
    else if (char === "." && mantissa && !out.includes(".")) out += char;
    else if (char === "-" && min < 0 && out === "") out += char;
    else if (char === "e" && mantissa && /\d\.?$/.test(out)) out += char;
    else if ((char === "-" || char === "+") && out.endsWith("e")) out += char;
  }
  return out;
}

/** The value as people write a rate ("1e-4", "1.5e-4"), up to four significant digits; null for 0 and from 1 up. */
export function formatExp(value: number): string | null {
  const rounded = Number(value.toPrecision(4));
  return rounded === 0 || Math.abs(rounded) >= 1 ? null : rounded.toExponential();
}

/** One step of a rate: its leading digit up or down at its own power (2e-4 → 3e-4, 1e-4 → 9e-5), or ×10 / ÷10 with
 *  `big`; kept inside min and max. */
export function bumpExp(value: number, dir: 1 | -1, min: number, max: number, big = false): number {
  if (big) return clamp(Number((value * (dir > 0 ? 10 : 0.1)).toPrecision(4)), min, max);
  if (value <= 0) return clamp(dir > 0 ? Math.max(min, 1e-6) : 0, min, max);
  let power = Math.floor(Math.log10(value) + 1e-9);
  // A value between whole digits goes to the next one either way (1.5e-4 → 2e-4 or 1e-4).
  const mantissa = value / 10 ** power;
  let digit = dir > 0 ? Math.floor(mantissa + 1e-9) + 1 : Math.ceil(mantissa - 1e-9) - 1;
  if (digit >= 10) {
    digit = 1;
    power += 1;
  } else if (digit < 1) {
    digit = 9;
    power -= 1;
  }
  return clamp(Number((digit * 10 ** power).toPrecision(4)), min, max);
}
