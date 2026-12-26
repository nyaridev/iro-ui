// Icons page (ADR-0008): every icon in the style's drawing, grouped by category, with a filter, a category picker, a
// size picker and a variant picker that can show all four side by side. Clicking a tile copies the icon's export name.

// ── Dependencies ──────────────────────────
import { useCallback, useMemo, useState } from "react";
import { Icon, Segmented, Select, TextField } from "../../src";
import { SearchIcon } from "../../src/icons";
import { iconCategories } from "../../src/icons/all";
import { IconShelf } from "./IconShelf";

// ── Constants ─────────────────────────────
const SIZES = ["16", "20", "24", "32"] as const;
const ALL = "all";
const CATEGORY_OPTIONS = [
  { value: ALL, label: "All categories" },
  ...iconCategories.map(({ name, icons }) => ({ value: name, label: name, hint: String(icons.length) })),
];
const TOTAL = iconCategories.reduce((sum, { icons }) => sum + icons.length, 0);
const VARIANTS = ["normal", "bold", "fill", "fill-bold"] as const;
const STYLE = "style";
const VARIANT_OPTIONS = [
  { value: STYLE, label: "The style's own" },
  { value: "normal", label: "Normal" },
  { value: "bold", label: "Bold" },
  { value: "fill", label: "Fill" },
  { value: "fill-bold", label: "Fill bold" },
  { value: ALL, label: "All four" },
];

// ── Private helpers ───────────────────────
/** `chevron-down` → `ChevronDownIcon`, the name apps import. */
const exportName = (name: string) =>
  `${name.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())}Icon`;

// ── Public API ────────────────────────────
/** The icon set, by category. */
export function IconsPage() {
  const [filter, setFilter] = useState("");
  const [category, setCategory] = useState(ALL);
  const [size, setSize] = useState<(typeof SIZES)[number]>("24");
  const [variant, setVariant] = useState(STYLE);
  const [copied, setCopied] = useState("");
  // Each tile's icons: one in the style's own look, or one per variant shown.
  const looks = useMemo(
    () => (variant === STYLE ? [undefined] : VARIANTS.filter((each) => variant === ALL || each === variant)),
    [variant],
  );
  const query = filter.trim().toLowerCase();
  // Typing a category's name shows all of it; otherwise the filter matches icon names.
  const shown = useMemo(
    () =>
      iconCategories
        .filter(({ name }) => category === ALL || name === category)
        .map(({ name, icons }) => ({
          name,
          icons: name.toLowerCase().includes(query) ? icons : icons.filter((icon) => icon.name.includes(query)),
        }))
        .filter(({ icons }) => icons.length > 0),
    [category, query],
  );

  const copy = useCallback((name: string) => {
    const text = exportName(name);
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(text);
  }, []);

  return (
    <section className="lab-page">
      <h2>Icons</h2>
      <p className="lab-hint">
        {TOTAL} icons in {iconCategories.length} categories from <code>iro-ui/icons</code>, drawn with{" "}
        <code>&lt;Icon icon={"{FolderIcon}"} /&gt;</code>. Each style shows its own drawing; <code>variant</code> picks
        another. Click an icon to copy its name
        {copied ? (
          <>
            : <code>{copied}</code> copied
          </>
        ) : null}
        .
      </p>
      <div className="lab-row lab-icons-tools">
        <TextField
          size="sm"
          type="search"
          aria-label="Filter icons"
          placeholder="Filter icons"
          start={<Icon icon={SearchIcon} size="1em" />}
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
        <Select
          size="sm"
          className="lab-icons-category"
          aria-label="Category"
          openLabel="Show categories"
          options={CATEGORY_OPTIONS}
          value={category}
          onValueChange={(next) => setCategory(next ?? ALL)}
        />
        <Segmented
          size="sm"
          aria-label="Icon size"
          options={SIZES.map((value) => ({ value, label: `${value} px` }))}
          value={size}
          onValueChange={setSize}
        />
        <Select
          size="sm"
          className="lab-icons-variant"
          aria-label="Variant"
          openLabel="Show variants"
          options={VARIANT_OPTIONS}
          value={variant}
          onValueChange={(next) => setVariant(next ?? STYLE)}
        />
      </div>
      <IconShelf categories={shown} looks={looks} size={Number(size)} onPick={copy} />
      {shown.length === 0 && <p className="lab-empty">No icon matches "{filter}".</p>}
    </section>
  );
}
