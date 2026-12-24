// Contacts' window for someone new, a new venue, or a change to either: only the fields that kind has, checked when it's
// saved and then as they're corrected.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import { Button, Dialog, Field, NumberField, Segmented, TextArea, TextField } from "../../../src";
import type { Person, Venue } from "../calendar/company";

// ── Types ─────────────────────────────────
export type Contact = Person | Venue;

interface ContactDialogProps {
  contact: Contact;
  isNew: boolean;
  open: boolean;
  onClose: () => void;
  onSave: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

// ── Private helpers ───────────────────────
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d ()-]{7,20}$/;

function errorsOf(contact: Contact): Partial<Record<string, string>> {
  const errors: Partial<Record<string, string>> = {};
  if (!contact.name.trim()) errors.name = "Give a name";
  if (!PHONE.test(contact.phone.trim())) errors.phone = contact.phone.trim() ? "Not a phone number" : "Give a number";
  if (!EMAIL.test(contact.email.trim()))
    errors.email = contact.email.trim() ? "Not an email address" : "Give an address";
  if (isPerson(contact)) {
    if (!contact.role.trim()) errors.role = contact.team === "cast" ? "Give a part" : "Give a job";
  } else {
    if (!contact.town.trim()) errors.town = "Give a town";
    if (!contact.contact.trim()) errors.contact = "Give someone to ask for";
  }
  return errors;
}

// ── Public API ────────────────────────────
/** Whether a contact is a person, not a venue. */
export const isPerson = (contact: Contact): contact is Person => "team" in contact;

/** Someone not filled in yet. */
export const emptyPerson = (id: string): Person => ({
  id,
  name: "",
  team: "cast",
  role: "",
  parts: [],
  color: "blue",
  phone: "",
  email: "",
  town: "",
  note: "",
  past: [],
});

const emptyVenue = (id: string): Venue => ({
  id,
  name: "",
  town: "",
  address: "",
  contact: "",
  phone: "",
  email: "",
  seats: 150,
  stage: "",
  note: "",
});

/** The contact window. Give it a new `key` for each contact, so it starts from that one. */
export function ContactDialog({ contact, isNew, open, onClose, onSave, onDelete }: ContactDialogProps) {
  const [draft, setDraft] = useState(contact);
  const [tried, setTried] = useState(false);
  const errors = errorsOf(draft);
  const shown = tried ? errors : {};
  const set = (change: Partial<Person> & Partial<Venue>) => setDraft((last) => ({ ...last, ...change }) as Contact);
  const text = (key: "name" | "phone" | "email" | "town") => ({
    value: draft[key],
    onChange: (event: { target: { value: string } }) => set({ [key]: event.target.value }),
  });

  const save = () => {
    setTried(true);
    if (Object.keys(errors).length) return;
    onSave({ ...draft, name: draft.name.trim(), phone: draft.phone.trim(), email: draft.email.trim() });
  };

  return (
    <Dialog
      title={isNew ? "New contact" : `Change ${contact.name}`}
      open={open}
      onOpenChange={(next) => next || onClose()}
      footer={
        <>
          {isNew ? null : (
            <Button variant="ghost" className="tpl-contacts-delete" onClick={() => onDelete(contact)}>
              Delete
            </Button>
          )}
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={save}>
            {isNew ? "Add contact" : "Save"}
          </Button>
        </>
      }
    >
      <div className="tpl-contacts-form">
        {isNew ? (
          <Segmented
            aria-label="Kind of contact"
            full
            options={[
              { value: "person", label: "Person" },
              { value: "venue", label: "Venue" },
            ]}
            value={isPerson(draft) ? "person" : "venue"}
            onValueChange={(kind) => {
              // What both kinds have stays as typed.
              const { name, phone, email, town, note } = draft;
              const blank = kind === "person" ? emptyPerson(draft.id) : emptyVenue(draft.id);
              setDraft({ ...blank, name, phone, email, town, note });
              setTried(false);
            }}
          />
        ) : null}
        <Field label="Name" error={shown.name} data-wide>
          <TextField autoComplete="off" {...text("name")} />
        </Field>
        {isPerson(draft) ? (
          <>
            <Field label="Team">
              <Segmented
                full
                options={[
                  { value: "cast", label: "Cast" },
                  { value: "crew", label: "Crew" },
                ]}
                value={draft.team}
                onValueChange={(team) => set({ team })}
              />
            </Field>
            <Field label={draft.team === "cast" ? "Plays" : "Does"} error={shown.role}>
              <TextField value={draft.role} onChange={(event) => set({ role: event.target.value })} />
            </Field>
          </>
        ) : (
          <>
            <Field label="Ask for" error={shown.contact}>
              <TextField value={draft.contact} onChange={(event) => set({ contact: event.target.value })} />
            </Field>
            <Field label="Seats">
              <NumberField
                value={draft.seats}
                onValueChange={(seats) => set({ seats: seats ?? 0 })}
                min={0}
                max={2000}
              />
            </Field>
          </>
        )}
        <Field label="Phone" error={shown.phone}>
          <TextField type="tel" autoComplete="off" {...text("phone")} />
        </Field>
        <Field label="Email" error={shown.email}>
          <TextField type="email" autoComplete="off" {...text("email")} />
        </Field>
        {isPerson(draft) ? null : (
          <Field label="Address">
            <TextField value={draft.address} onChange={(event) => set({ address: event.target.value })} />
          </Field>
        )}
        <Field label="Town" error={shown.town} data-wide={isPerson(draft) || undefined}>
          <TextField autoComplete="off" {...text("town")} />
        </Field>
        <Field label="Note" data-wide>
          <TextArea value={draft.note} onChange={(event) => set({ note: event.target.value })} />
        </Field>
      </div>
    </Dialog>
  );
}
