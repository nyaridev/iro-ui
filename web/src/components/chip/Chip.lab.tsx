// Lab page: Chip plain, as filter toggles with counts, removable, at every size, and picked with icons.

import { useState } from "react";
import { CubeIcon, EyeOffIcon, HeartIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { InfoGlyph } from "../shared/glyphs";
import { Chip } from "./Chip";

const KINDS = [
  { name: "Documents", count: 128 },
  { name: "Images", count: 12 },
  { name: "Videos", count: 3 },
];

export default function ChipLab() {
  const [filters, setFilters] = useState(["Documents"]);
  const [tags, setTags] = useState(["travel", "family", "summer"]);
  const [detail, setDetail] = useState(true);

  return (
    <div className="lab-stack">
      <div className="lab-row">
        <Chip size="sm">small</Chip>
        <Chip>medium</Chip>
        <Chip size="lg" icon={<InfoGlyph />}>
          large
        </Chip>
      </div>
      <div className="lab-row">
        {KINDS.map(({ name, count }) => (
          <Chip
            key={name}
            count={count}
            selected={filters.includes(name)}
            onClick={() =>
              setFilters(filters.includes(name) ? filters.filter((other) => other !== name) : [...filters, name])
            }
          >
            {name}
          </Chip>
        ))}
      </div>
      <div className="lab-row">
        <Chip selected icon={<Icon icon={HeartIcon} />}>
          Favorites
        </Chip>
        <Chip icon={<Icon icon={CubeIcon} />} count={64}>
          Models
        </Chip>
        {detail && (
          <Chip size="sm" onRemove={() => setDetail(false)} removeLabel="Remove detail">
            detail
          </Chip>
        )}
        <Chip size="lg" selected icon={<Icon icon={EyeOffIcon} />}>
          Large, beside fields
        </Chip>
      </div>
      <div className="lab-row">
        {tags.map((tag) => (
          <Chip key={tag} onRemove={() => setTags(tags.filter((other) => other !== tag))} removeLabel={`Remove ${tag}`}>
            {tag}
          </Chip>
        ))}
      </div>
    </div>
  );
}
