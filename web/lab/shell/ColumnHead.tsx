// A Lab column's header: one line with that column's look, picked in Style, Theme and Accent, then how it behaves in
// Motion, Contrast and Font, and the buttons that show it in fullscreen, remove it or add another beside it. Drawn in the Lab's own
// look; themes and accents carry a swatch of their real color.

// ── Dependencies ──────────────────────────
import type { ReactNode } from "react";
import { Icon, IconButton, Select } from "../../src";
import { CloseIcon, FullscreenIcon, PlusIcon } from "../../src/icons";
import { styles } from "./discover";
import { CONTRASTS, FONTS, type Look, MOTIONS, STYLE_NAMES, withPick, withStyle } from "./looks";

// ── Types ─────────────────────────────────
interface ColumnHeadProps {
  look: Look;
  onChange: (look: Look) => void;
  /** Left out where the page isn't a whole screen. */
  onFullscreen?: () => void;
  /** Left out when it's the only column. */
  onRemove?: () => void;
  /** Left out except on the last column, while there's room for another. */
  onAdd?: () => void;
}

interface PickerProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  /** A swatch before an option's name. */
  swatchOf?: (option: string) => ReactNode;
  /** The value that changes nothing: it stays gray, so one that does stands out. */
  usual?: string;
}

// ── Private helpers ───────────────────────
/** A theme's page color or an accent, read from the style itself: the span inside is a scope of that look. */
function Swatch({
  of,
  style,
  theme,
  accent,
}: {
  of: "theme" | "accent";
  style: string;
  theme: string;
  accent: string;
}) {
  return (
    <span className="lab-picker-swatch" data-of={of} aria-hidden="true">
      <span data-iro-style={style} data-iro-theme={theme} data-iro-accent={accent} />
    </span>
  );
}

/** A name and its value in the line; the value opens the list. */
function Picker({ label, value, options, onChange, swatchOf, usual }: PickerProps) {
  return (
    <div className="lab-picker" data-usual={value === usual || undefined}>
      <span aria-hidden="true">{label}</span>
      {/* `data-value` gives the field the width of its value (CSS). */}
      <div data-value={value} data-swatch={swatchOf ? "" : undefined}>
        <Select
          size="sm"
          aria-label={label}
          openLabel={`Show ${label.toLowerCase()}s`}
          value={value}
          options={options.map((option) => ({ value: option, label: option, icon: swatchOf?.(option) }))}
          onValueChange={(next) => next && onChange(next)}
        />
      </div>
    </div>
  );
}

// ── Public API ────────────────────────────
/** The pickers and buttons above one column. */
export function ColumnHead({ look, onChange, onFullscreen, onRemove, onAdd }: ColumnHeadProps) {
  const style = styles.find(({ name }) => name === look.style);
  return (
    <div className="lab-column-head" data-look={look.id}>
      <div className="lab-pickers">
        <Picker
          label="Style"
          value={look.style}
          options={STYLE_NAMES}
          onChange={(name) => onChange(withStyle(look, name))}
        />
        <Picker
          label="Theme"
          value={look.theme}
          options={style?.themes ?? []}
          onChange={(theme) => onChange(withPick(look, { theme }))}
          swatchOf={(theme) => <Swatch of="theme" style={look.style} theme={theme} accent={look.accent} />}
        />
        <Picker
          label="Accent"
          value={look.accent}
          options={style?.accents ?? []}
          onChange={(accent) => onChange(withPick(look, { accent }))}
          swatchOf={(accent) => <Swatch of="accent" style={look.style} theme={look.theme} accent={accent} />}
        />
        <Picker
          label="Motion"
          value={look.motion}
          options={MOTIONS}
          onChange={(motion) => onChange({ ...look, motion })}
          usual={MOTIONS[0]}
        />
        <Picker
          label="Contrast"
          value={look.contrast}
          options={CONTRASTS}
          onChange={(contrast) => onChange({ ...look, contrast })}
          usual={CONTRASTS[0]}
        />
        <Picker
          label="Font"
          value={look.font}
          options={Object.keys(FONTS)}
          onChange={(font) => onChange({ ...look, font })}
          usual="style"
        />
      </div>
      <div className="lab-column-actions">
        {onFullscreen && (
          <IconButton
            size="xs"
            icon={<Icon icon={FullscreenIcon} />}
            label="Show in fullscreen"
            data-fullscreen=""
            onClick={onFullscreen}
          />
        )}
        {onRemove && (
          <IconButton size="xs" icon={<Icon icon={CloseIcon} />} label="Remove this column" onClick={onRemove} />
        )}
        {onAdd && (
          <IconButton size="xs" icon={<Icon icon={PlusIcon} />} label="Add a column to compare" onClick={onAdd} />
        )}
      </div>
    </div>
  );
}
