// What keeps the row last pointed at marked while the pointer is between rows or off the list; the first one would
// flicker in. Base UI's Combobox passes it on to the list but leaves it out of its types, so it's spread in.

/** Props for a `Combobox.Root`. */
export const KEEP_HIGHLIGHT = { keepHighlight: true };
