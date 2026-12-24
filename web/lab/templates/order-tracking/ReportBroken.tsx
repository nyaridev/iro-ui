// Reporting a broken piece: which ones and how many, what happened to them, a photo if there is one, and whether to send
// new ones or the money back.

// ── Dependencies ──────────────────────────
import { type FormEvent, useState } from "react";
import {
  Button,
  Checkbox,
  Chip,
  Dialog,
  DropZone,
  Field,
  Icon,
  NumberField,
  RadioGroup,
  Segmented,
} from "../../../src";
import { ImageIcon } from "../../../src/icons";
import { potShot } from "../shop/pots";
import { type Item, listed, nameOf, type Report, worthOf } from "./data";
import { useLater } from "./useLater";

// ── Constants ─────────────────────────────
const SENDING_MS = 900;
const DAMAGE = [
  { value: "Chipped", label: "Chipped" },
  { value: "Cracked", label: "Cracked" },
  { value: "In pieces", label: "In pieces" },
];

// ── Types ─────────────────────────────────
interface ReportBrokenProps {
  open: boolean;
  onClose: () => void;
  items: Item[];
  onSend: (report: Report) => void;
}

// ── Private helpers ───────────────────────
function Form({ onClose, items, onSend }: Omit<ReportBrokenProps, "open">) {
  /** How many of each item broke, by its place in the order. */
  const [broken, setBroken] = useState<number[]>(items.map(() => 0));
  const [damage, setDamage] = useState(DAMAGE[1].value);
  const [photo, setPhoto] = useState<string>();
  const [fix, setFix] = useState<Report["fix"]>("new");
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const later = useLater();
  const pieces = items.map((item, n) => ({ item, count: broken[n] })).filter(({ count }) => count > 0);
  const setCount = (at: number, count: number) => setBroken(broken.map((each, n) => (n === at ? count : each)));

  const send = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (pieces.length === 0 || sending) return;
    setSending(true);
    later(() => onSend({ pieces, damage, fix }), SENDING_MS);
  };

  return (
    <form className="tpl-tracking-form" onSubmit={send} noValidate>
      <fieldset aria-label="Which pieces broke">
        <ul className="tpl-tracking-broken">
          {items.map((item, n) => (
            <li key={nameOf(item)}>
              <img src={potShot(item.shape, item.glaze)} alt="" />
              <Checkbox
                label={nameOf(item)}
                description={item.count > 1 ? `You bought ${item.count}` : undefined}
                checked={broken[n] > 0}
                onCheckedChange={(on) => setCount(n, on ? 1 : 0)}
              />
              {item.count > 1 && broken[n] > 0 ? (
                <NumberField
                  size="sm"
                  aria-label={`How many broke, ${nameOf(item)}`}
                  value={broken[n]}
                  onValueChange={(to) => to && setCount(n, to)}
                  min={1}
                  max={item.count}
                />
              ) : null}
            </li>
          ))}
        </ul>
        {tried && pieces.length === 0 ? (
          <p className="tpl-tracking-error" role="alert">
            Pick the piece that broke
          </p>
        ) : null}
      </fieldset>
      <Field label="What happened to it">
        <Segmented aria-label="What happened to it" options={DAMAGE} value={damage} onValueChange={setDamage} full />
      </Field>
      {photo ? (
        <div>
          <Chip icon={<Icon icon={ImageIcon} />} onRemove={() => setPhoto(undefined)} removeLabel="Remove the photo">
            {photo}
          </Chip>
        </div>
      ) : (
        <DropZone
          compact
          accept="image/*"
          title="Add a photo"
          hint="Only if you have one at hand"
          onFiles={([file]) => setPhoto(file.name)}
        />
      )}
      <RadioGroup
        aria-label="How we make it good"
        value={fix}
        onValueChange={setFix}
        options={[
          {
            value: "new",
            label: pieces.length ? `Send me ${listed(pieces)}` : "Send me a new one",
            description: "Leaves the studio tomorrow",
          },
          {
            value: "refund",
            label: pieces.length ? `Give me $${worthOf(pieces)} back` : "Give me the money back",
            description: "On your card within three days",
          },
        ]}
      />
      <div className="tpl-tracking-actions">
        <Button onClick={onClose} disabled={sending}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={sending}>
          {sending ? "Sending" : "Send the report"}
        </Button>
      </div>
    </form>
  );
}

// ── Public API ────────────────────────────
/** The dialog that reports broken pieces; it starts empty each time it opens. */
export function ReportBroken({ open, onClose, ...rest }: ReportBrokenProps) {
  return (
    <Dialog
      title="Report a broken piece"
      description="Keep or throw away what broke. You don't need to send it back."
      open={open}
      onOpenChange={(to) => to || onClose()}
    >
      <Form onClose={onClose} {...rest} />
    </Dialog>
  );
}
