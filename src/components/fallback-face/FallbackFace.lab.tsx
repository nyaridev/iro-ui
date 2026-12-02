// Lab page: FallbackFace in every palette color, at a card's ratio.

import { CubeIcon, FaceScanIcon, FigureIcon, HashIcon, LayersIcon, ScaleUpIcon, WaveIcon } from "../../icons";
import type { AvatarColor } from "../avatar/Avatar";
import { Icon } from "../icon/Icon";
import { FallbackFace } from "./FallbackFace";

const FACES: [AvatarColor, typeof CubeIcon][] = [
  ["red", FaceScanIcon],
  ["orange", ScaleUpIcon],
  ["yellow", HashIcon],
  ["green", WaveIcon],
  ["cyan", CubeIcon],
  ["blue", CubeIcon],
  ["purple", LayersIcon],
  ["pink", FigureIcon],
];

export default function FallbackFaceLab() {
  return (
    <div className="lab-row">
      {FACES.map(([color, icon]) => (
        <div
          key={color}
          style={{ width: 96, aspectRatio: "3 / 4", overflow: "hidden", borderRadius: "var(--iro-radius-lg)" }}
        >
          <FallbackFace icon={<Icon icon={icon} />} color={color} />
        </div>
      ))}
    </div>
  );
}
