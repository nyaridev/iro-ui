export interface RunBarProps {
    /** Done so far, 0–1. */
    value: number;
    /** The text in the fill; also the bar's name for screen readers. */
    label: string;
    /** The run's stages, in order: a line between each, and each one's name as its tooltip. */
    parts?: string[];
    className?: string;
}
/** A run's progress strip with its text in the fill. */
export declare function RunBar({ value, label, parts, className }: RunBarProps): import("react").JSX.Element;
