import type { ComponentProps, ReactNode } from "react";
import type { AvatarColor } from "../avatar/Avatar";
export interface FallbackFaceProps extends Omit<ComponentProps<"div">, "children" | "color"> {
    /** The icon on the tile, as an element: `<Icon icon={LayersIcon} />`. */
    icon: ReactNode;
    /** A palette color for the squares and the tile (default blue). */
    color?: AvatarColor;
}
/** A tinted checkerboard with an icon, in place of a missing picture. */
export declare function FallbackFace({ icon, color, className, style, ...rest }: FallbackFaceProps): import("react").JSX.Element;
