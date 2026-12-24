// MultiSelect: pick any number of options from a list you can type into. It opens and searches like Select, stays
// open while picking, and the field shows the picks joined with commas. An optional first row clears every pick.

// ── Dependencies ──────────────────────────
import { Combobox } from "@base-ui/react/combobox";
import { type MouseEvent, useRef, useState } from "react";
import { useIroLayer } from "../../root/IroRoot";
import { firstTyped, groupOptions, matchesAllWords, type OptionGroup, type SelectOption } from "../select/options";
import { cx } from "../shared/cx";
import { CheckGlyph, ChevronDownGlyph, SearchGlyph } from "../shared/glyphs";
import { KEEP_HIGHLIGHT } from "../shared/keepHighlight";

// ── Constants ─────────────────────────────
const OFFSET = 4;
/** The clear row's value; no option can have it. */
const CLEAR = "\u0000clear";

// ── Types ─────────────────────────────────
export interface MultiSelectProps<T extends string> {
  options: SelectOption<T>[];
  value: T[];
  onValueChange: (value: T[]) => void;
  /** Shown while nothing is picked. */
  placeholder?: string;
  /** A first row that clears every pick ("All base models"), checked while nothing is picked. */
  clearLabel?: string;
  /** Shown when typing matches nothing. */
  emptyText?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  /** Marks it wrong; inside a Field, `error` does this already. */
  invalid?: boolean;
  id?: string;
  className?: string;
  /** The accessible name when it isn't inside a Field. */
  "aria-label"?: string;
  /** Accessible name of the arrow button. */
  openLabel?: string;
}

// ── Private helpers ───────────────────────
/** One row: the label, then a check slot (where the style puts it). */
function OptionRow<T extends string>({ option }: { option: SelectOption<T> }) {
  return (
    <Combobox.Item
      value={option}
      disabled={option.disabled}
      className="iro-option"
      data-clear={option.value === CLEAR || undefined}
    >
      <span className="iro-option-slot">
        <Combobox.ItemIndicator className="iro-option-check">
          <CheckGlyph />
        </Combobox.ItemIndicator>
      </span>
      {option.icon ? <span className="iro-option-icon">{option.icon}</span> : null}
      <span className="iro-option-label">{option.label}</span>
      {option.hint ? <span className="iro-option-end">{option.hint}</span> : null}
    </Combobox.Item>
  );
}

// ── Public API ────────────────────────────
/** A searchable dropdown that picks several options. */
export function MultiSelect<T extends string>({
  options,
  value,
  onValueChange,
  placeholder = "None",
  clearLabel,
  emptyText = "No matches",
  size = "md",
  disabled,
  invalid,
  id,
  className,
  "aria-label": ariaLabel,
  openLabel = "Show options",
}: MultiSelectProps<T>) {
  const layer = useIroLayer();
  const clearRow = clearLabel ? { value: CLEAR as T, label: clearLabel } : null;
  const rows = clearRow ? [clearRow, ...options] : options;
  const groups = groupOptions(rows);
  const picked = options.filter((option) => value.includes(option.value));
  const shown = picked.length ? picked.map((option) => option.label).join(", ") : (clearLabel ?? "");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  // The search stays while picking and is emptied as the list closes, not as it opens: a key typed into the closed field
  // opens it and is already the search.
  const show = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery("");
  };
  // The arrow button toggles on its own; anywhere else on the field toggles here, keeping focus in the input.
  const toggle = (event: MouseEvent) => {
    if (disabled || event.button !== 0 || (event.target as Element).closest(".iro-select-icon")) return;
    if (event.target !== input.current) event.preventDefault();
    input.current?.focus();
    show(!open);
  };

  return (
    <Combobox.Root
      multiple
      items={groups ?? rows}
      // The clear row reads as checked while nothing is picked.
      value={picked.length || !clearRow ? picked : [clearRow]}
      onValueChange={(next: SelectOption<T>[]) => {
        const values = next.map((option) => option.value);
        const cleared = picked.length > 0 && values.includes(CLEAR as T);
        onValueChange(cleared ? [] : values.filter((each) => each !== CLEAR));
      }}
      itemToStringLabel={(option: SelectOption<T>) => option.label}
      isItemEqualToValue={(option: SelectOption<T>, other: SelectOption<T>) => option.value === other.value}
      filter={(option: SelectOption<T>, text: string) => matchesAllWords(option.label, text)}
      autoHighlight
      {...KEEP_HIGHLIGHT}
      disabled={disabled}
      open={open}
      // Picking keeps the list open, so several can be picked in a row; so does emptying the search.
      onOpenChange={(next, details) =>
        details.reason !== "item-press" && details.reason !== "input-clear" && show(next)
      }
      openOnInputClick={false}
      inputValue={open ? query : shown}
      // Base UI clears the text after a pick; the search stays instead, like the list.
      onInputValueChange={(next, details) => {
        if (details.reason !== "input-change") return;
        setQuery(open ? next : firstTyped(next, details.event));
        setOpen(true);
      }}
    >
      <Combobox.InputGroup
        className={cx("iro-select", className)}
        data-size={size}
        data-invalid={invalid || undefined}
        onMouseDown={toggle}
        title={open ? undefined : shown || undefined}
      >
        {open ? (
          <span className="iro-select-search">
            <SearchGlyph />
          </span>
        ) : null}
        <Combobox.Input
          ref={input}
          className="iro-select-input"
          placeholder={open ? shown || placeholder : placeholder}
          id={id}
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
        />
        <Combobox.Trigger className="iro-select-icon" aria-label={openLabel}>
          <ChevronDownGlyph />
        </Combobox.Trigger>
      </Combobox.InputGroup>
      <Combobox.Portal container={layer}>
        <Combobox.Positioner sideOffset={OFFSET} align="start" className="iro-positioner">
          <Combobox.Popup className="iro-popup" data-multiple="">
            <Combobox.Empty>
              <div className="iro-popup-empty">{emptyText}</div>
            </Combobox.Empty>
            <Combobox.List className="iro-popup-list">
              {groups
                ? (group: OptionGroup<T>) => (
                    <Combobox.Group key={group.value} items={group.items} className="iro-popup-group">
                      {group.value ? (
                        <Combobox.GroupLabel className="iro-popup-label">{group.value}</Combobox.GroupLabel>
                      ) : null}
                      <Combobox.Collection>
                        {(option: SelectOption<T>) => <OptionRow key={option.value} option={option} />}
                      </Combobox.Collection>
                    </Combobox.Group>
                  )
                : (option: SelectOption<T>) => <OptionRow key={option.value} option={option} />}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
