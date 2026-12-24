// Template: an account's settings. A section list beside a column of panels (profile, preferences, notifications,
// security, billing, a danger zone); the list scrolls to a section and follows the one in view. On a narrow column a
// select jumps between sections instead. Switches and pickers act at once; only the profile's words wait for its Save.

// ── Dependencies ──────────────────────────
import { useEffect, useId, useRef, useState } from "react";
import {
  Checkbox,
  Field,
  Icon,
  NativeSelect,
  Panel,
  SectionTitle,
  Segmented,
  Select,
  Slider,
  Switch,
  Toaster,
  TreeRow,
} from "../../../src";
import { glideTo, onScrollByHand } from "../glide";
import { Billing } from "./Billing";
import { DangerZone } from "./DangerZone";
import { LANGUAGES, NOTIFICATIONS, PROFILE, SECTIONS, SETTINGS, THEMES, type Values } from "./data";
import { Profile } from "./Profile";
import { Security } from "./Security";

// ── Public API ────────────────────────────
/** The settings screen. */
export default function Settings() {
  /** The section jumped to stays marked until the reader scrolls, wherever the page's end stops the jump. */
  const jumped = useRef(false);
  const uid = useId();
  const [profile, setProfile] = useState(PROFILE);
  const [values, setValues] = useState(SETTINGS);
  const [active, setActive] = useState(SECTIONS[0].id);
  const idOf = (section: string) => `${uid}-${section}`;
  const set = <K extends keyof Values>(key: K, value: Values[K]) => setValues((all) => ({ ...all, [key]: value }));

  // The list follows the last section reaching into the top third of the screen, below the strip a sticky header
  // covers (the same strip the sections' scroll margin keeps clear), so a sliver of the one before doesn't win.
  useEffect(() => {
    const showing = new Map<string, boolean>();
    const first = document.getElementById(`${uid}-${SECTIONS[0].id}`);
    const covered = first ? getComputedStyle(first).scrollMarginTop : "0px";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) showing.set(entry.target.id, entry.isIntersecting);
        const top = SECTIONS.filter(({ id }) => showing.get(`${uid}-${id}`)).at(-1);
        if (top && !jumped.current) setActive(top.id);
      },
      { rootMargin: `-${covered} 0px -66% 0px` },
    );
    for (const { id } of SECTIONS) {
      const section = document.getElementById(`${uid}-${id}`);
      if (section) observer.observe(section);
    }
    const letGo = onScrollByHand(() => {
      jumped.current = false;
    });
    return () => {
      observer.disconnect();
      letGo();
    };
  }, [uid]);

  const jump = (section: string) => {
    jumped.current = true;
    setActive(section);
    glideTo(document.getElementById(idOf(section)));
  };

  return (
    <div className="tpl-settings">
      <nav className="tpl-settings-nav tpl-slides" aria-label="Settings">
        <h1>Settings</h1>
        {SECTIONS.map(({ id, label, icon }) => (
          <TreeRow
            key={id}
            size="lg"
            label={label}
            icon={<Icon icon={icon} />}
            selected={id === active}
            onClick={() => jump(id)}
          />
        ))}
      </nav>

      <div className="tpl-settings-panels">
        <div className="tpl-settings-jump">
          <h1>Settings</h1>
          <NativeSelect aria-label="Section" size="sm" value={active} onChange={(event) => jump(event.target.value)}>
            {SECTIONS.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </NativeSelect>
        </div>

        <Profile id={idOf("profile")} saved={profile} onSave={setProfile} />

        <Panel as="section" padded id={idOf("preferences")} className="tpl-settings-panel">
          <SectionTitle level={2}>Preferences</SectionTitle>
          <div className="tpl-settings-pair">
            <Field label="Theme">
              <Segmented
                aria-label="Theme"
                options={[...THEMES]}
                value={values.theme}
                onValueChange={(theme) => set("theme", theme)}
                full
              />
            </Field>
            <Field label="Language">
              <Select
                aria-label="Language"
                options={LANGUAGES}
                value={values.language}
                onValueChange={(language) => set("language", language)}
              />
            </Field>
          </div>
          <Slider
            label="Text size"
            value={values.textSize}
            onValueChange={(size) => set("textSize", size)}
            min={12}
            max={20}
            format={(value) => `${value} px`}
          />
          <Checkbox
            checked={values.compact}
            onCheckedChange={(compact) => set("compact", compact)}
            label="Compact lists"
            description="Show more rows on each screen"
          />
        </Panel>

        <Panel as="section" padded id={idOf("notifications")} className="tpl-settings-panel">
          <SectionTitle level={2}>Notifications</SectionTitle>
          {NOTIFICATIONS.map(({ id, title, text }) => (
            <div key={id} className="tpl-settings-toggle">
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
              <Switch
                checked={values.notify[id]}
                onCheckedChange={(on) => set("notify", { ...values.notify, [id]: on })}
                aria-label={title}
              />
            </div>
          ))}
        </Panel>

        <Security id={idOf("security")} />
        <Billing id={idOf("billing")} />
        <DangerZone id={idOf("danger")} email={profile.email} />
      </div>
      <Toaster />
    </div>
  );
}
