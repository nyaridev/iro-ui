// Logs' filters: levels and services to show, each with how many lines it holds, and the saved searches. The rail shows
// them, and a sheet where there's no room for a rail.

// ── Dependencies ──────────────────────────
import { type ReactNode, useState } from "react";
import { Button, Checkbox, Field, Icon, IconButton, ListItem, Popover, TextField } from "../../../src";
import { BookmarkPlusIcon, CloseIcon } from "../../../src/icons";
import { LEVELS, type Level, type SavedSearch, SERVICES, type Search, type Service } from "./data";

// ── Types ─────────────────────────────────
interface FiltersProps {
  search: Search;
  levelCounts: Record<Level, number>;
  serviceCounts: Record<Service, number>;
  saved: SavedSearch[];
  onSearchChange: (search: Search) => void;
  onSavedChange: (saved: SavedSearch[]) => void;
  /** After a saved search is picked: for the sheet to close. */
  onSavedPick: () => void;
}

interface ChoiceProps<T extends string> {
  id: T;
  /** Every value there is. */
  all: readonly T[];
  picked: T[];
  count: number;
  onPick: (picked: T[]) => void;
  children: ReactNode;
}

// ── Private helpers ───────────────────────
const without = <T,>(list: T[], item: T) => list.filter((each) => each !== item);

const same = (a: Search, b: Search) =>
  a.text.trim().toLowerCase() === b.text.trim().toLowerCase() &&
  [...a.levels].sort().join() === [...b.levels].sort().join() &&
  [...a.services].sort().join() === [...b.services].sort().join();

/** One value to show or leave out, with how many lines hold it, and a shortcut to show it alone. */
function Choice<T extends string>({ id, all, picked, count, onPick, children }: ChoiceProps<T>) {
  const alone = picked.length === 1 && picked[0] === id;
  return (
    <div className="tpl-logs-pick">
      <Checkbox
        checked={picked.includes(id)}
        onCheckedChange={(on) => onPick(on ? [...picked, id] : without(picked, id))}
        label={
          <span className="tpl-logs-choice">
            {children}
            <span>{count.toLocaleString("en-US")}</span>
          </span>
        }
      />
      <button
        type="button"
        aria-label={alone ? "Show all" : `Only ${id}`}
        onClick={() => onPick(alone ? [...all] : [id])}
      >
        {alone ? "All" : "Only"}
      </button>
    </div>
  );
}

/** Names the search as it stands and keeps it. */
function SaveSearch({ names, onSave }: { names: string[]; onSave: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const taken = names.some((each) => each.toLowerCase() === name.trim().toLowerCase());
  return (
    <Popover
      title="Save this search"
      align="start"
      open={open}
      onOpenChange={setOpen}
      trigger={
        <Button size="sm" variant="ghost" icon={<Icon icon={BookmarkPlusIcon} />} data-lab-state="click">
          Save this search
        </Button>
      }
    >
      <form
        className="tpl-logs-save"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim() || taken) return;
          onSave(name.trim());
          setName("");
          setOpen(false);
        }}
      >
        <Field label="Name" error={taken ? "There is a search with this name" : undefined}>
          <TextField value={name} maxLength={32} onChange={(event) => setName(event.target.value)} />
        </Field>
        <Button type="submit" variant="primary" disabled={!name.trim() || taken}>
          Save
        </Button>
      </form>
    </Popover>
  );
}

// ── Public API ────────────────────────────
/** Levels, services and saved searches. */
export function Filters({
  search,
  levelCounts,
  serviceCounts,
  saved,
  onSearchChange,
  onSavedChange,
  onSavedPick,
}: FiltersProps) {
  const { levels, services } = search;
  return (
    <div className="tpl-logs-filters">
      <fieldset>
        <legend>Level</legend>
        {LEVELS.map(({ id, label }) => (
          <Choice
            key={id}
            id={id}
            all={LEVELS.map((level) => level.id)}
            picked={levels}
            count={levelCounts[id]}
            onPick={(next) => onSearchChange({ ...search, levels: next })}
          >
            <i data-level={id} />
            {label}
          </Choice>
        ))}
      </fieldset>
      <fieldset>
        <legend>Service</legend>
        {SERVICES.map((id) => (
          <Choice
            key={id}
            id={id}
            all={SERVICES}
            picked={services}
            count={serviceCounts[id]}
            onPick={(next) => onSearchChange({ ...search, services: next })}
          >
            {id}
          </Choice>
        ))}
      </fieldset>
      <section>
        <h2>Saved searches</h2>
        <ul className="tpl-slides">
          {saved.map((each) => (
            <ListItem
              key={each.name}
              as="li"
              title={each.name}
              selected={same(each, search)}
              onClick={() => {
                onSearchChange({ text: each.text, levels: each.levels, services: each.services });
                onSavedPick();
              }}
              actions={
                <IconButton
                  size="xs"
                  icon={<Icon icon={CloseIcon} />}
                  label={`Remove ${each.name}`}
                  onClick={() => onSavedChange(without(saved, each))}
                />
              }
            />
          ))}
        </ul>
        <SaveSearch
          names={saved.map(({ name }) => name)}
          onSave={(name) => onSavedChange([...saved, { ...search, name }])}
        />
      </section>
    </div>
  );
}
