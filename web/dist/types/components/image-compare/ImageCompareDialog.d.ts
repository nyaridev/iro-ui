import { type ReactElement } from "react";
import { type ImageCompareSide } from "./ImageCompare";
export interface ImageCompareDialogProps {
    a: ImageCompareSide;
    b: ImageCompareSide;
    /** The element that opens it; leave it out and control `open` instead. */
    trigger?: ReactElement;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: string;
}
/** Two pictures to compare, in a dialog with a choice of how. */
export declare function ImageCompareDialog({ a, b, trigger, open, onOpenChange, title, }: ImageCompareDialogProps): import("react").JSX.Element;
