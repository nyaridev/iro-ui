// Lab page: Notice in every tone, with a title, actions and a custom icon.

import { DownloadIcon, ExternalLinkIcon, GlobeIcon, RefreshIcon, StopIcon, StoreIcon } from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { ProgressBar } from "../progress-bar/ProgressBar";
import { CheckGlyph } from "../shared/glyphs";
import { Notice } from "./Notice";

export default function NoticeLab() {
  return (
    <div className="lab-stack" style={{ maxWidth: 520 }}>
      <Notice
        tone="info"
        actions={
          <Button size="sm" icon={<Icon icon={StoreIcon} />}>
            Find in Manager
          </Button>
        }
      >
        ADetailer · Face: pick a detector.
      </Notice>
      <Notice
        tone="warning"
        actions={
          <>
            <Button size="sm" icon={<Icon icon={ExternalLinkIcon} />}>
              Open ComfyUI
            </Button>
            <Button size="sm" variant="ghost" icon={<Icon icon={RefreshIcon} />}>
              Check again
            </Button>
          </>
        }
      >
        ADetailer needs FaceDetailer (ComfyUI Impact Pack). Install the missing custom nodes in ComfyUI, then restart
        ComfyUI.
      </Notice>
      <Notice
        tone="warning"
        actions={
          <>
            <Button size="sm" variant="primary" icon={<Icon icon={DownloadIcon} />}>
              Install
            </Button>
            <Button size="sm" variant="ghost" icon={<Icon icon={GlobeIcon} />}>
              ComfyUI Impact Pack
            </Button>
            <Button size="sm" variant="ghost" icon={<Icon icon={RefreshIcon} />}>
              Check again
            </Button>
          </>
        }
      >
        ADetailer needs FaceDetailer (ComfyUI Impact Pack). Install adds them to this ComfyUI and restarts it.
      </Notice>
      <Notice
        tone="info"
        title="Installing custom nodes · 4 of 7"
        actions={
          <Button size="sm" variant="ghost" icon={<Icon icon={StopIcon} />}>
            Stop
          </Button>
        }
      >
        <span style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span>Install ComfyUI Impact Pack's packages</span>
          <ProgressBar value={0.4} label="Installing packages" size="sm" />
          <span style={{ color: "var(--iro-fg-3)", fontFamily: "var(--iro-font-mono)", fontSize: 11 }}>
            Downloading ultralytics (1.0MiB)
          </span>
        </span>
      </Notice>
      <Notice
        tone="danger"
        title="Install failed"
        actions={
          <Button size="sm" variant="primary" icon={<Icon icon={DownloadIcon} />}>
            Install again
          </Button>
        }
      >
        ComfyUI didn't load ComfyUI Impact Subpack. Open ComfyUI's log from the status menu to see why (often a package
        that failed to install), then install again.
      </Notice>
      <Notice tone="danger" title="Couldn't read the list">
        Use one tag per line: name, category, count, aliases.
      </Notice>
      <Notice>Pick a folder to see the files in it.</Notice>
      <Notice tone="success" title="Update installed">
        Restart the app to finish.
      </Notice>
      <Notice
        tone="warning"
        title="2 files missing"
        actions={
          <>
            <Button size="sm" variant="primary">
              Find them
            </Button>
            <Button size="sm" variant="ghost">
              Details
            </Button>
          </>
        }
      >
        This project links to cover.png and logo.svg.
      </Notice>
      <Notice tone="danger" title="Sync stopped">
        The server answered with an error. The log has the reason.
      </Notice>
      <Notice tone="info" icon={<CheckGlyph />}>
        A custom icon replaces the tone's.
      </Notice>
    </div>
  );
}
