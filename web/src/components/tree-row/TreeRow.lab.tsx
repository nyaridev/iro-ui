// Lab page: a file tree in a box (an open folder, a selected file with unsaved changes and a menu, a file with its
// size) and the larger picker-sidebar rows; then a bare tree with folders open and closed, actions and meta.

import { useState } from "react";
import { CodeIcon, FileTextIcon, FolderIcon, MoreHorizontalIcon, StackIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { CloseGlyph, InfoGlyph, PlusGlyph } from "../shared/glyphs";
import { TreeRow } from "./TreeRow";

export default function TreeRowLab() {
  const [open, setOpen] = useState({ characters: true, places: false });
  const [selected, setSelected] = useState("hero.txt");
  const remove = <IconButton icon={<CloseGlyph />} label="Remove" size="sm" tooltip={false} />;
  const [outfits, setOutfits] = useState(true);
  const [file, setFile] = useState("fantasy.txt");
  const [shelf, setShelf] = useState("All");
  const box = {
    padding: 6,
    background: "var(--iro-surface)",
    border: "1px solid var(--iro-line)",
    borderRadius: "var(--iro-radius-md)",
  };

  return (
    <div className="lab-stack">
      <div style={{ ...box, width: "100%", maxWidth: 256, boxSizing: "border-box" }}>
        <TreeRow
          label="outfits"
          icon={<Icon icon={FolderIcon} />}
          open={outfits}
          onClick={() => setOutfits(!outfits)}
        />
        {outfits ? (
          <>
            <TreeRow
              depth={1}
              label="fantasy.txt"
              icon={<Icon icon={FileTextIcon} />}
              selected={file === "fantasy.txt"}
              dirty
              onClick={() => setFile("fantasy.txt")}
              actions={
                <IconButton icon={<Icon icon={MoreHorizontalIcon} />} label="Options" size="xs" tooltip={false} />
              }
            />
            <TreeRow
              depth={1}
              label="packs.yaml"
              icon={<Icon icon={CodeIcon} />}
              meta="2 KB"
              selected={file === "packs.yaml"}
              onClick={() => setFile("packs.yaml")}
            />
          </>
        ) : null}
      </div>
      <div
        style={{
          ...box,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          width: "100%",
          maxWidth: 288,
          boxSizing: "border-box",
        }}
      >
        <TreeRow
          size="lg"
          label="All"
          icon={<Icon icon={StackIcon} />}
          meta="128"
          selected={shelf === "All"}
          onClick={() => setShelf("All")}
        />
        <TreeRow
          size="lg"
          label="styles"
          icon={<Icon icon={FolderIcon} />}
          open={false}
          meta="42"
          selected={shelf === "styles"}
          onClick={() => setShelf("styles")}
        />
      </div>
      <div className="lab-stack" style={{ width: "100%", maxWidth: 300, gap: 4, alignItems: "stretch" }}>
        <TreeRow
          label="characters"
          icon={<PlusGlyph />}
          open={open.characters}
          meta="3"
          onClick={() => setOpen({ ...open, characters: !open.characters })}
        />
        {open.characters
          ? ["hero.txt", "villain.txt", "sidekick.txt"].map((name) => (
              <TreeRow
                key={name}
                depth={1}
                label={name}
                icon={<InfoGlyph />}
                selected={selected === name}
                dirty={name === "hero.txt"}
                actions={remove}
                onClick={() => setSelected(name)}
              />
            ))
          : null}
        <TreeRow
          label="places"
          icon={<PlusGlyph />}
          open={open.places}
          meta="12"
          onClick={() => setOpen({ ...open, places: !open.places })}
        />
        <TreeRow
          size="lg"
          label="A roomier sidebar row"
          icon={<InfoGlyph />}
          meta="lg"
          selected={selected === "roomier"}
          onClick={() => setSelected("roomier")}
        />
      </div>
    </div>
  );
}
