// Training's samples: every prompt at every checkpoint, so the step where a run is best shows at a glance. A press on a
// step picks its checkpoint, one on a picture opens it large.

// ── Dependencies ──────────────────────────
import { memo, useMemo, useState } from "react";
import { Lightbox } from "../../../src";
import { harborPhoto } from "../harborPhoto";
import { CHECKPOINTS, PROMPTS, type Run, sampleLook } from "./data";

// ── Types ─────────────────────────────────
interface SamplesProps {
  run: Run;
  /** The run's latest checkpoint; later ones have no pictures yet. */
  step: number;
  picked: number;
  onPick: (checkpoint: number) => void;
}

// ── Public API ────────────────────────────
/** The grid of samples: prompts down, checkpoints across. Its pictures are costly, so it's drawn again only when they
 *  change. */
export const Samples = memo(function Samples({ run, step, picked, onPick }: SamplesProps) {
  const [shown, setShown] = useState({ row: 0, at: 0, open: false });
  // One prompt's pictures, a checkpoint after the other, as the large view steps through them.
  const pictures = useMemo(
    () =>
      PROMPTS.map(({ text, hour }) =>
        CHECKPOINTS.filter((checkpoint) => checkpoint <= step).map((checkpoint) => ({
          src: harborPhoto(hour, sampleLook(checkpoint, run)),
          alt: `${text}, step ${checkpoint}`,
          caption: `Step ${checkpoint.toLocaleString("en-US")}`,
        })),
      ),
    [run, step],
  );

  return (
    <div className="tpl-training-samples">
      <table>
        <thead>
          <tr>
            <th scope="col">Prompt</th>
            {CHECKPOINTS.map((checkpoint) => (
              <th key={checkpoint} scope="col">
                <button
                  type="button"
                  className="tpl-training-pick"
                  aria-pressed={checkpoint === picked}
                  disabled={checkpoint > step}
                  onClick={() => onPick(checkpoint)}
                >
                  Step {checkpoint.toLocaleString("en-US")}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PROMPTS.map(({ text, hour }, row) => (
            <tr key={hour}>
              <th scope="row">{text}</th>
              {CHECKPOINTS.map((checkpoint, at) => (
                <td key={checkpoint} data-picked={checkpoint === picked || undefined}>
                  {checkpoint <= step ? (
                    <button
                      type="button"
                      data-lab-state={row === 0 && at === 0 ? "click" : undefined}
                      onClick={() => setShown({ row, at, open: true })}
                    >
                      <img src={pictures[row][at].src} alt={pictures[row][at].alt} />
                    </button>
                  ) : (
                    <span>{checkpoint > run.stopped && run.stopped < 1000 ? "Stopped before" : "Not yet"}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Lightbox
        images={pictures[shown.row]}
        open={shown.open}
        onOpenChange={(open) => setShown({ ...shown, open })}
        index={shown.at}
        onIndexChange={(at) => setShown({ ...shown, at })}
      />
    </div>
  );
});
