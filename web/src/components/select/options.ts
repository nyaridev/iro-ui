// Select options: their shape, grouping them under headings, and the type-to-filter match. Shared by Select,
// SingleSelect and MultiSelect.

// ── Dependencies ──────────────────────────
import type { ReactNode } from "react";

// ── Types ─────────────────────────────────
/** One choice in a Select, SingleSelect or MultiSelect. */
export interface SelectOption<T extends string> {
  value: T;
  label: string;
  /** Drawn before the label, in the list and (Select, SingleSelect) in the field once picked. */
  icon?: ReactNode;
  /** A short note at the row's end: a size, a count, a shortcut. Typing doesn't match it. */
  hint?: string;
  /** A heading to list it under. Options with the same group are shown together, in order of first appearance. */
  group?: string;
  disabled?: boolean;
}

/** Options under one heading. */
export interface OptionGroup<T extends string> {
  value: string;
  items: SelectOption<T>[];
}

// ── Public API ────────────────────────────
/** The options split by `group`, or null when none has a group. Ungrouped options go under an empty heading. */
export function groupOptions<T extends string>(options: SelectOption<T>[]): OptionGroup<T>[] | null {
  if (!options.some((option) => option.group)) return null;
  const groups = new Map<string, SelectOption<T>[]>();
  for (const option of options) {
    const name = option.group ?? "";
    groups.set(name, [...(groups.get(name) ?? []), option]);
  }
  return [...groups].map(([value, items]) => ({ value, items }));
}

/** What the first key typed into a closed field searches for. The field still shows the pick, so `text`, what it holds
 *  after the key, can be the pick with the key at its end. */
export function firstTyped(text: string, event: Event): string {
  const { data, inputType } = event as InputEvent;
  return inputType?.startsWith("delete") ? "" : (data ?? text);
}

/** Whether `label` contains every word of `query`, in any order and case: "wan 2.2" matches "Wan Video 2.2 T2V". */
export function matchesAllWords(label: string, query: string): boolean {
  const text = label.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word));
}
