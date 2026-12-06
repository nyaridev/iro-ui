import { type ComponentProps } from "react";
export interface CurveChartProps extends Omit<ComponentProps<"figure">, "children"> {
    /** The measure's name, shown above the chart. */
    label: string;
    /** [step, value] pairs in step order. */
    points: [number, number][];
    /** How smooth the line is, 0 (the raw values) to 0.99; above 0 the raw values are drawn faint underneath. */
    smoothing?: number;
    /** A log value axis (values at or below 0 are left out). */
    log?: boolean;
    /** Height in pixels, step labels included (default 200). */
    height?: number;
    /** The line's color (default the accent). */
    color?: string;
    /** How values read on the axis, in the caption and the readout (default: 3 significant digits, 1.2e-4). */
    format?: (value: number) => string;
}
/** A learning curve: one measure over steps, smoothed, on a linear or log axis. */
export declare function CurveChart({ label, points, smoothing, log, height, color, format, ...rest }: CurveChartProps): import("react").JSX.Element;
