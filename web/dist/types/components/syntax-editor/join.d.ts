/** The text to insert between `before` and `after`: "a" + "b" → ", b"; "a," + "b" → " b"; "a" + "b" + " c" → ", b, ". */
export declare function joinAtCursor(before: string, text: string, after: string): string;
