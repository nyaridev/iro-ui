// Lab page: TextField at every size, with start and end content, invalid and disabled; then BlomboUI's Lab rows: an
// icon, invalid and valid paths, a token before the text, and a clear button.

import { useState } from "react";
import { SearchIcon, UserIcon } from "../../icons";
import { Chip } from "../chip/Chip";
import { Field } from "../field/Field";
import { Icon } from "../icon/Icon";
import { CloseGlyph, InfoGlyph } from "../shared/glyphs";
import { TextField } from "./TextField";

export default function TextFieldLab() {
  const [query, setQuery] = useState("landscape");
  const [owner, setOwner] = useState(true);

  return (
    <div className="lab-stack">
      <div className="lab-stack" style={{ width: "100%", maxWidth: 360 }}>
        <TextField size="sm" placeholder="Small" aria-label="Small" />
        <TextField placeholder="Medium" aria-label="Medium" />
        <TextField size="lg" placeholder="Large" aria-label="Large" />
        <TextField start={<InfoGlyph />} end={<CloseGlyph />} placeholder="Search files" aria-label="Search" />
        <TextField end="px" defaultValue="1024" aria-label="Width" />
        <TextField invalid defaultValue="Not a path" aria-label="Invalid" />
        <TextField disabled defaultValue="Disabled" aria-label="Disabled" />
      </div>

      <div
        className="lab-grid"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", maxWidth: 720 }}
      >
        <Field label="Text field" hint="Hint text explains the value.">
          <TextField start={<Icon icon={SearchIcon} />} placeholder="Placeholder" />
        </Field>
        <Field label="Invalid" error="That folder doesn't exist.">
          <TextField value="D:\Nope" invalid mono readOnly />
        </Field>
        <Field label="Valid" hint="A folder that exists.">
          <TextField value="D:\Projects" valid mono readOnly />
        </Field>
        <Field label="With a token" hint="Backspace at the start removes it.">
          <TextField
            start={
              <>
                <Icon icon={SearchIcon} />
                {owner ? (
                  <Chip size="sm" icon={<Icon icon={UserIcon} />} selected onRemove={() => setOwner(false)}>
                    studio
                  </Chip>
                ) : null}
              </>
            }
            placeholder={owner ? "Search studio's files" : "Search files"}
            onKeyDown={(event) => {
              if (event.key === "Backspace" && event.currentTarget.selectionStart === 0) setOwner(false);
            }}
          />
        </Field>
        <Field label="With a clear button">
          <TextField
            start={<Icon icon={SearchIcon} />}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search"
          />
        </Field>
      </div>
    </div>
  );
}
