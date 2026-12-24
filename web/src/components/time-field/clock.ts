// Whether the browser's time input reads "2:05 PM" or "14:05". It follows the system's clock setting, which no API
// tells and which can differ from the language's own clock, so the input is measured instead.

/** The most characters "14:05" is wide in a monospace font, with the browser's padding; " PM" adds three more. */
const WIDEST = 6.5;

/** Whether the browser's time input has a place for AM and PM. */
export function twelveHourClock(): boolean {
  const box = document.createElement("span");
  // The class hides the browser's clock icon, which would count too.
  box.className = "iro-time-field";
  box.style.cssText = "position: fixed; visibility: hidden; font: 16px monospace";
  const ruler = document.createElement("span");
  ruler.textContent = "0".repeat(10);
  const input = document.createElement("input");
  input.type = "time";
  input.className = "iro-text-field-input";
  input.style.cssText = "flex: none; width: max-content; padding: 0; border: 0; font: inherit";
  box.append(ruler, input);
  document.body.append(box);
  const character = ruler.getBoundingClientRect().width / 10;
  const width = input.getBoundingClientRect().width;
  box.remove();
  return width > character * WIDEST;
}
