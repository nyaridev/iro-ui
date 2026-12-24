// The status page's emails: an address and the services to hear about, changed or stopped later in the same dialog, and the
// feed for people who'd rather not give one.

// ── Dependencies ──────────────────────────
import { type FormEvent, useEffect, useId, useState } from "react";
import { Button, Checkbox, Dialog, Field, Snippet, TextField } from "../../../src";
import { SERVICES, type ServiceId } from "./data";

// ── Constants ─────────────────────────────
/** How long saving takes, in ms. */
const SAVING = 700;
const EVERYTHING = SERVICES.map(({ id }) => id);

// ── Types ─────────────────────────────────
export interface Following {
  email: string;
  services: ServiceId[];
}

interface FollowDialogProps {
  open: boolean;
  /** What's followed so far, if anything. */
  following: Following | null;
  onClose: () => void;
  onChange: (following: Following | null) => void;
}

// ── Public API ────────────────────────────
/** Follow Harbor's status by email or feed. */
export function FollowDialog({ open, following, onClose, onChange }: FollowDialogProps) {
  const form = useId();
  const [email, setEmail] = useState("");
  const [services, setServices] = useState(EVERYTHING);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setEmail(following?.email ?? "");
    setServices(following?.services ?? EVERYTHING);
    setError("");
  }, [open, following]);

  useEffect(() => {
    if (!saving) return;
    const timer = window.setTimeout(() => {
      setSaving(false);
      onChange({ email, services });
    }, SAVING);
    return () => window.clearTimeout(timer);
  }, [saving, email, services, onChange]);

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) setError("Enter an address like maya@example.com");
    else setSaving(true);
  };
  const toggle = (id: ServiceId, on: boolean) =>
    setServices(EVERYTHING.filter((each) => (each === id ? on : services.includes(each))));

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !next && onClose()}
      title={following ? "Your updates" : "Get updates"}
      description="An email when something breaks, when it's fixed, and a day before planned work"
      footer={
        <>
          {following ? (
            <Button onClick={() => onChange(null)}>Stop emails</Button>
          ) : (
            <Button onClick={onClose}>Cancel</Button>
          )}
          <Button type="submit" form={form} variant="primary" loading={saving} disabled={services.length === 0}>
            {following ? "Save" : "Send me updates"}
          </Button>
        </>
      }
    >
      <form id={form} className="tpl-status-form" onSubmit={save} noValidate>
        <Field label="Email" error={error || undefined}>
          <TextField
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
          />
        </Field>
        <fieldset>
          <legend>About</legend>
          {SERVICES.map(({ id, name }) => (
            <Checkbox
              key={id}
              label={name}
              checked={services.includes(id)}
              onCheckedChange={(checked) => toggle(id, checked)}
            />
          ))}
        </fieldset>
        <div>
          <p>Or read the feed, with no address needed</p>
          <Snippet code="https://status.harbor.example/feed.xml" prompt={false} copyLabel="Copy the feed's address" />
        </div>
      </form>
    </Dialog>
  );
}
