// Lab page: FloatingBar in place (it floats at the window's bottom in use): a count, then its buttons.

import { TrashIcon } from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { FloatingBar } from "./FloatingBar";

export default function FloatingBarLab() {
  return (
    <div className="lab-row">
      <FloatingBar inline>
        <span style={{ whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>3 images picked</span>
        <span style={{ display: "flex", gap: 6, alignItems: "center", marginLeft: 8 }}>
          <Button size="sm" variant="ghost">
            Clear
          </Button>
          <Button size="sm" variant="danger" icon={<Icon icon={TrashIcon} />}>
            Move to trash
          </Button>
        </span>
      </FloatingBar>
    </div>
  );
}
