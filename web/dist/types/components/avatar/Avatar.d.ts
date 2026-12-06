export type AvatarColor = "red" | "orange" | "yellow" | "green" | "cyan" | "blue" | "purple" | "pink";
export interface AvatarProps {
    /** Whose it is: the initials come from it, and screen readers hear it. */
    name: string;
    src?: string | null;
    /** A palette color for the initials and the ring (default blue). */
    color?: AvatarColor;
    /** Width and height in px (default 32); as a card, only the initials' scale. */
    size?: number;
    /** Circle it in its color (circles only). */
    ring?: boolean;
    /** `card` fills the nearest positioned container edge to edge, square-cornered (its container rounds it). */
    shape?: "circle" | "card";
    className?: string;
}
/** A round avatar with an initials fallback. */
export declare function Avatar({ name, src, color, size, ring, shape, className }: AvatarProps): import("react").JSX.Element;
