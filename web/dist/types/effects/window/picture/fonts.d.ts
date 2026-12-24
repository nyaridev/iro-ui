export declare const familyOf: (name: string) => string;
/** Any file as a `data:` URL, read once. */
export declare function dataUrl(url: string): Promise<string>;
/** The `@font-face` rules for `used`, a font family → the characters set in it, with their files inside. */
export declare function fontRules(used: Map<string, Set<number>>): Promise<string>;
