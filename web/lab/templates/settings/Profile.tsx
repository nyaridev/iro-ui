// Template part: Settings' profile panel. The photo shows as soon as it's picked; the words wait for Save, which is on
// once one changed, and Cancel puts the saved ones back.

// ── Dependencies ──────────────────────────
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Avatar, Button, Field, Panel, SectionTitle, TextArea, TextField, toast } from "../../../src";
import type { PROFILE } from "./data";

// ── Types ─────────────────────────────────
type Words = typeof PROFILE;

interface ProfileProps {
  id: string;
  saved: Words;
  onSave: (words: Words) => void;
}

// ── Public API ────────────────────────────
/** The profile panel. */
export function Profile({ id, saved, onSave }: ProfileProps) {
  const [words, setWords] = useState(saved);
  const [photo, setPhoto] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const dirty = JSON.stringify(words) !== JSON.stringify(saved);
  const set = (change: Partial<Words>) => setWords((all) => ({ ...all, ...change }));

  useEffect(() => {
    if (photo) return () => URL.revokeObjectURL(photo);
  }, [photo]);

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!dirty || !words.name.trim()) return;
    onSave(words);
    toast({ title: "Profile saved", tone: "success" });
  };

  return (
    <form onSubmit={save}>
      <Panel as="section" padded id={id} className="tpl-settings-panel">
        <SectionTitle level={2}>Profile</SectionTitle>
        <div className="tpl-settings-photo">
          <Avatar name={words.name || "?"} src={photo} color="blue" size={56} />
          <input
            ref={file}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => {
              const [picked] = event.target.files ?? [];
              if (picked) setPhoto(URL.createObjectURL(picked));
              event.target.value = "";
            }}
          />
          <Button size="sm" onClick={() => file.current?.click()}>
            {photo ? "Change photo" : "Upload photo"}
          </Button>
          {photo && (
            <Button size="sm" variant="ghost" onClick={() => setPhoto(null)}>
              Remove
            </Button>
          )}
        </div>
        <div className="tpl-settings-pair">
          <Field label="Name" error={words.name.trim() ? undefined : "Enter a name."}>
            <TextField value={words.name} onChange={(event) => set({ name: event.target.value })} autoComplete="name" />
          </Field>
          <Field label="Email" hint="We send receipts and sign-in links here">
            <TextField
              type="email"
              value={words.email}
              onChange={(event) => set({ email: event.target.value })}
              autoComplete="email"
            />
          </Field>
        </div>
        <Field label="Bio">
          <TextArea value={words.bio} onChange={(event) => set({ bio: event.target.value })} rows={3} />
        </Field>
        <div className="tpl-settings-end">
          <Button size="sm" variant="ghost" disabled={!dirty} onClick={() => setWords(saved)}>
            Cancel
          </Button>
          <Button type="submit" size="sm" variant="primary" disabled={!dirty || !words.name.trim()}>
            Save profile
          </Button>
        </div>
      </Panel>
    </form>
  );
}
