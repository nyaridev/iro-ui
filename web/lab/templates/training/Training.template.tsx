// Template: a model's training run, as kohya_ss logs it and TensorBoard charts it. The runs beside the picked one: how far
// it is, its loss (raw and smoothed, on a plain or log axis, or against the other runs), samples per checkpoint, the
// learning rate, and loss per epoch in training and validation. Resume lets the newest run go on.

// ── Dependencies ──────────────────────────
import { useEffect, useState } from "react";
import {
  Button,
  CurveChart,
  Icon,
  LineChart,
  ListItem,
  Panel,
  PropertyList,
  RunBar,
  SectionTitle,
  Slider,
  StatStrip,
  StatusDot,
  Switch,
  Toaster,
  toast,
} from "../../../src";
import { DownloadIcon, PauseIcon, PlayIcon } from "../../../src/icons";
import { CHECKPOINTS, EPOCHS, EVERY, PER_EPOCH, RUNS, SPEED, STEPS, smoothed } from "./data";
import { Samples } from "./Samples";

// ── Constants ─────────────────────────────
/** While it trains: a new value this often, in ms, and how many steps it stands for. */
const TICK = 500;
const LEAD = "var(--iro-chart-1)";
const REST = ["var(--iro-fg-3)", "color-mix(in oklab, var(--iro-fg-3) 55%, var(--iro-track))"];
/** The runs are compared at every hundredth step, so the axis reads in whole hundreds. */
const MARK = 100;
const LABELS = Array.from({ length: STEPS / MARK + 1 }, (_, at) => (at * MARK).toLocaleString("en-US"));
const loss = (value: number) => value.toFixed(3);

// ── Public API ────────────────────────────
/** The training screen. */
export default function Training() {
  const [pickedId, setPickedId] = useState(RUNS[0].id);
  const [step, setStep] = useState(RUNS[0].stopped);
  const [going, setGoing] = useState(false);
  const [smoothing, setSmoothing] = useState(0.9);
  const [log, setLog] = useState(false);
  const [compared, setCompared] = useState(false);
  /** The checkpoint pressed; until then it's the latest. */
  const [chosen, setChosen] = useState<number | null>(null);
  const run = RUNS.find(({ id }) => id === pickedId) ?? RUNS[0];
  const newest = run === RUNS[0];
  const done = step >= STEPS;

  useEffect(() => {
    if (!going) return;
    if (done) {
      setGoing(false);
      toast({ title: `${RUNS[0].name} is done`, description: "Checkpoint saved at step 2,000", tone: "success" });
      return;
    }
    const next = setTimeout(() => setStep(step + EVERY), TICK);
    return () => clearTimeout(next);
  }, [going, done, step]);

  /** How far a run has come. */
  const reachedBy = (each: (typeof RUNS)[number]) => (each === RUNS[0] ? step : each.stopped);
  const reached = reachedBy(run);
  const count = reached / EVERY;
  const latest = CHECKPOINTS.filter((each) => each <= reached).at(-1) ?? 0;
  const checkpoint = chosen ?? latest;
  const averages = smoothed(run.loss.slice(0, count), smoothing);
  const epochsDone = Math.floor(reached / PER_EPOCH);
  const minutes = Math.ceil((STEPS - reached) / SPEED / 60);
  const upTo = (values: number[]) => values.map((value, index) => (index < epochsDone ? value : null));
  const state = !newest ? (reached < STEPS ? "Stopped" : "Done") : done ? "Done" : going ? "Training" : "Paused";
  /** The run shown leads in color; the others keep their order in gray. */
  const others = RUNS.filter((each) => each !== run);

  const pick = (id: string) => {
    setPickedId(id);
    setChosen(null);
  };

  return (
    <div className="tpl-training">
      <div className="tpl-training-body">
        <aside className="tpl-training-side">
          <section aria-label="Runs">
            <h2>
              Runs <span>Loss</span>
            </h2>
            <ul className="tpl-slides">
              {RUNS.map((each) => (
                <ListItem
                  key={each.id}
                  as="li"
                  title={each.name}
                  description={each.about}
                  meta={
                    <span className="tpl-training-mono">
                      {loss(smoothed(each.loss.slice(0, reachedBy(each) / EVERY), 0.9).at(-1) ?? 0)}
                    </span>
                  }
                  selected={each === run}
                  onClick={() => pick(each.id)}
                />
              ))}
            </ul>
          </section>
          <section aria-label="Settings">
            <h2>Settings</h2>
            <PropertyList
              properties={[
                { label: "Model", value: "SDXL 1.0" },
                { label: "Network", value: "LoRA" },
                { label: "Rank / alpha", value: run.rank, mono: true },
                { label: "Optimizer", value: run.optimizer },
                { label: "Learning rate", value: run.rate, mono: true },
                { label: "Schedule", value: "Cosine, 3 restarts" },
                { label: "Photos", value: "40 × 10" },
                { label: "Batch", value: "2 at 1024 px" },
                { label: "Precision", value: "bf16", mono: true },
              ]}
            />
          </section>
        </aside>

        <div key={run.id} className="tpl-training-main tpl-turn">
          <header className="tpl-training-top">
            <div>
              <h1>{run.name}</h1>
              <p>
                <StatusDot tone={state === "Training" ? "success" : state === "Stopped" ? "danger" : "neutral"} />{" "}
                {state} at step {reached.toLocaleString("en-US")} of {STEPS.toLocaleString("en-US")}
              </p>
            </div>
            {newest && !done ? (
              <Button
                variant={going ? "secondary" : "primary"}
                icon={<Icon icon={going ? PauseIcon : PlayIcon} />}
                onClick={() => setGoing(!going)}
              >
                {going ? "Pause" : "Resume"}
              </Button>
            ) : null}
          </header>

          <RunBar
            value={reached / STEPS}
            label={`Epoch ${Math.min(EPOCHS, epochsDone + 1)} of ${EPOCHS}`}
            parts={Array.from({ length: EPOCHS }, (_, index) => `Epoch ${index + 1}`)}
          />

          <StatStrip
            stats={[
              { label: "Loss, smoothed", value: loss(averages.at(-1) ?? 0) },
              { label: "Learning rate", value: (run.learning[count - 1]?.[1] ?? 0).toExponential(1) },
              { label: "Speed", value: `${SPEED} it/s` },
              { label: "Time left", value: state === "Paused" || state === "Training" ? `${minutes} min` : "None" },
            ]}
          />

          <Panel padded className="tpl-training-chart">
            {/* Over the chart, so the switches stay put when it changes. */}
            <div className="tpl-training-tune">
              <Slider
                label="Smoothing"
                min={0}
                max={0.99}
                step={0.01}
                value={smoothing}
                resetValue={0.9}
                format={(value) => value.toFixed(2)}
                onValueChange={setSmoothing}
              />
              <Switch label="Compare runs" checked={compared} onCheckedChange={setCompared} />
              <Switch label="Log scale" checked={log && !compared} disabled={compared} onCheckedChange={setLog} />
            </div>
            {compared ? (
              <LineChart
                label="Smoothed loss of every run"
                labels={LABELS}
                height={280}
                format={loss}
                axis={{ min: 0.05, max: 0.25, step: 0.05, format: (value) => value.toFixed(2) }}
                series={[run, ...others].map((each, index) => {
                  const values = smoothed(each.loss.slice(0, reachedBy(each) / EVERY), smoothing);
                  return {
                    name: each.name,
                    color: index === 0 ? LEAD : REST[index - 1],
                    values: LABELS.map((_, at) => values[(at * MARK) / EVERY - 1] ?? null),
                  };
                })}
              />
            ) : (
              <CurveChart
                label="Loss per step"
                points={run.loss.slice(0, count)}
                smoothing={smoothing}
                log={log}
                color={LEAD}
                height={280}
                format={loss}
              />
            )}
          </Panel>

          <Panel padded className="tpl-training-chart">
            <SectionTitle
              level={2}
              actions={
                <Button
                  size="sm"
                  icon={<Icon icon={DownloadIcon} />}
                  onClick={() =>
                    toast({ title: "Copied to models", description: `${run.name}-${checkpoint}.safetensors` })
                  }
                >
                  Copy step {checkpoint.toLocaleString("en-US")} to models
                </Button>
              }
            >
              Samples
            </SectionTitle>
            <Samples run={run} step={latest} picked={checkpoint} onPick={setChosen} />
          </Panel>

          <div className="tpl-training-pair">
            <Panel padded className="tpl-training-chart">
              <CurveChart
                label="Learning rate"
                points={run.learning.slice(0, count)}
                color="var(--iro-fg-3)"
                height={180}
                format={(value) => value.toExponential(1)}
              />
            </Panel>
            <Panel padded className="tpl-training-chart">
              <SectionTitle level={2}>Loss per epoch</SectionTitle>
              <LineChart
                label="Loss per epoch, validation and training"
                labels={run.train.map((_, index) => String(index + 1))}
                height={180}
                points
                format={loss}
                axis={{ min: 0.05, max: 0.25, step: 0.05, format: (value) => value.toFixed(2) }}
                series={[
                  { name: "Validation", color: LEAD, values: upTo(run.held) },
                  { name: "Training", color: "var(--iro-fg-3)", values: upTo(run.train) },
                ]}
              />
            </Panel>
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
}
