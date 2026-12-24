// Template: one deployment in a hosting app. The recent deployments beside the picked one: its commit, the build's
// steps and log, the test run and the variables. Redeploy runs a fake build that streams its log step by step;
// a rollback asks first, then moves what's live. On narrow screens the list moves into a sheet.

// ── Dependencies ──────────────────────────
import { useEffect, useState } from "react";
import {
  AlertDialog,
  Badge,
  Button,
  Commit,
  EmptyState,
  EnvironmentVariables,
  Icon,
  IconButton,
  ListItem,
  Panel,
  PropertyList,
  Sheet,
  Spinner,
  StackTrace,
  StatusDot,
  Tabs,
  Terminal,
  TestResults,
  type TestSuite,
  Timeline,
  type TimelineItem,
  Toaster,
  toast,
} from "../../../src";
import { FlaskIcon, MenuIcon, RefreshIcon, UndoIcon } from "../../../src/icons";
import { Route } from "../Harbor";
import {
  DEPLOYMENTS,
  type Deployment,
  type DeployStatus,
  FAILED_SUITES,
  PASSED_SUITES,
  SCRIPT,
  STEPS,
  VARIABLES,
} from "./data";

// ── Constants ─────────────────────────────
/** How fast the fake build writes its log, in ms per line. */
const LINE = 260;

const STATUS: Record<DeployStatus | "live", { label: string; tone: "success" | "danger" | "accent" | "neutral" }> = {
  live: { label: "Live", tone: "success" },
  ready: { label: "Ready", tone: "neutral" },
  failed: { label: "Failed", tone: "danger" },
  building: { label: "Building", tone: "accent" },
  canceled: { label: "Canceled", tone: "neutral" },
};

/** Lines in the log once each step is over. */
const STEP_ENDS = STEPS.map((_, step) => SCRIPT.filter((line) => line.step <= step).length);

const withTraces = (suites: TestSuite[]): TestSuite[] =>
  suites.map((suite) => ({
    ...suite,
    tests: suite.tests.map((test) =>
      typeof test.error === "string" ? { ...test, error: <StackTrace stack={test.error} /> } : test,
    ),
  }));

const FAILED = withTraces(FAILED_SUITES);

type Tab = "build" | "tests" | "variables";

// ── Private helpers ───────────────────────
/** The build's steps as a timeline: done, running, failed or waiting. */
function stepsOf({ status, done }: Deployment): TimelineItem[] {
  return STEPS.map((step, index) => {
    const id = step.title;
    if (index < done) return { id, ...step, tone: "success" };
    if (index === done && status === "building")
      return { id, ...step, time: "Running", tone: "accent", icon: <Spinner label={`${step.title} running`} /> };
    if (index === done && status === "failed") return { id, ...step, time: "Failed", tone: "danger" };
    return { id, ...step, time: status === "building" ? "Waiting" : "Skipped", tone: "neutral" };
  });
}

/** The tests tab: nothing before the test step ends, then the run. */
function testsOf(deploy: Deployment) {
  if (deploy.status === "failed") return <TestResults title="Unit tests" suites={FAILED} />;
  if (deploy.done < 3) return <EmptyState icon={<Icon icon={FlaskIcon} />} title="The tests haven't run yet" />;
  return <TestResults title="Unit tests" suites={PASSED_SUITES} />;
}

// ── Public API ────────────────────────────
/** The deployment screen. */
export default function Deploys() {
  const [deploys, setDeploys] = useState(DEPLOYMENTS);
  const [pickedId, setPickedId] = useState(DEPLOYMENTS[0].id);
  const [tab, setTab] = useState<Tab>("build");
  const [listOpen, setListOpen] = useState(false);
  const [variables, setVariables] = useState(VARIABLES);
  /** The one production deployment that gets the traffic. */
  const [live, setLive] = useState(DEPLOYMENTS[0].id);
  const deploy = deploys.find(({ id }) => id === pickedId) ?? deploys[0];
  const building = deploys.find(({ status }) => status === "building");
  const finished = deploy.status === "ready";
  const isLive = deploy.id === live;
  /** What a rollback brings back: the picked one, or, from the live one, the last before it. */
  const target = !isLive
    ? deploy
    : deploys.find(({ id, env, status }) => Number(id) < Number(live) && env === "Production" && status === "ready");
  const statusOf = ({ id, status }: Deployment) => STATUS[id === live ? "live" : status];

  const update = (id: string, change: (deploy: Deployment) => Deployment) =>
    setDeploys((all) => all.map((item) => (item.id === id ? change(item) : item)));

  // The fake build: one log line per tick; a step ends when its last line is out.
  useEffect(() => {
    if (!building) return;
    const timer = window.setTimeout(() => {
      const log = [...building.log, SCRIPT[building.log.length].line];
      const done = STEP_ENDS.filter((end) => log.length >= end).length;
      const over = done === STEPS.length;
      const next: Deployment = {
        ...building,
        log,
        done,
        status: over ? "ready" : "building",
        duration: over ? "1m 21s" : undefined,
      };
      setDeploys((all) => all.map((item) => (item.id === next.id ? next : item)));
      if (!over) return;
      const production = building.env === "Production";
      if (production) setLive(building.id);
      toast({ title: `Deployment #${building.id} is ${production ? "live" : "ready"}`, tone: "success" });
    }, LINE);
    return () => window.clearTimeout(timer);
  }, [building]);

  const pick = (id: string) => {
    setPickedId(id);
    setListOpen(false);
  };
  /** Builds the picked commit again, for `env`. */
  const run = (env: Deployment["env"]) => {
    const id = String(Math.max(...deploys.map((item) => Number(item.id))) + 1);
    const next: Deployment = {
      ...deploy,
      id,
      env,
      status: "building",
      done: 0,
      log: [],
      time: "Just now",
      duration: undefined,
    };
    setDeploys((all) => [next, ...all]);
    setPickedId(id);
    setTab("build");
  };
  const cancel = () => {
    update(deploy.id, (item) => ({
      ...item,
      status: "canceled",
      log: [...item.log, { text: "Canceled", kind: "muted" }],
    }));
    toast({ title: `Deployment #${deploy.id} canceled` });
  };
  const rollback = () =>
    new Promise<void>((done) => window.setTimeout(done, 900)).then(() => {
      if (!target) return;
      setLive(target.id);
      toast({
        title: `Deployment #${target.id} is live`,
        tone: "success",
        action: { label: "Undo", onClick: () => setLive(live) },
      });
    });
  const host = `${isLive ? "harbor-web" : `harbor-web-${deploy.id}`}.example.com`;

  const list = (
    <ul className="tpl-deploys-items tpl-slides" aria-label="Deployments">
      {deploys.map((item) => (
        <ListItem
          key={item.id}
          as="li"
          start={
            <StatusDot
              tone={statusOf(item).tone}
              label={statusOf(item).label}
              pulse={item.status === "building" ? "steady" : undefined}
            />
          }
          title={item.commit.message.split("\n")[0]}
          description={`#${item.id} · ${item.branch} · ${item.env}`}
          meta={item.time}
          selected={item.id === deploy.id}
          onClick={() => pick(item.id)}
        />
      ))}
    </ul>
  );

  return (
    <div className="tpl-deploys">
      <aside className="tpl-deploys-list">
        <h2>Deployments</h2>
        {list}
      </aside>

      <div className="tpl-deploys-main">
        <header className="tpl-deploys-top">
          <Sheet
            side="left"
            title="Deployments"
            open={listOpen}
            onOpenChange={setListOpen}
            trigger={
              <IconButton
                className="tpl-deploys-menu"
                icon={<Icon icon={MenuIcon} />}
                label="Deployments"
                data-lab-state="click"
              />
            }
          >
            {list}
          </Sheet>
          <div className="tpl-deploys-title">
            <span>harbor-web</span>
            <div className="tpl-deploys-heading">
              <h1>Deployment #{deploy.id}</h1>
              {isLive ? (
                <Route stage="live" />
              ) : deploy.status === "building" || deploy.status === "failed" ? (
                <Route stage={deploy.status} />
              ) : (
                <Badge>{statusOf(deploy).label}</Badge>
              )}
            </div>
          </div>
          <div className="tpl-deploys-actions">
            {deploy.status === "building" ? (
              <Button size="sm" onClick={cancel}>
                Cancel
              </Button>
            ) : finished && deploy.env === "Preview" ? (
              <Button size="sm" disabled={Boolean(building)} onClick={() => run("Production")}>
                Promote to production
              </Button>
            ) : finished && target ? (
              <AlertDialog
                title={`Send production traffic to #${target.id}?`}
                description={`It replaces #${live} at once. You can switch back at any time.`}
                confirmLabel={Number(target.id) < Number(live) ? "Roll back" : "Make live"}
                tone="accent"
                onConfirm={rollback}
                trigger={
                  <Button size="sm" icon={<Icon icon={UndoIcon} />} data-lab-state="click">
                    {isLive ? "Roll back" : Number(target.id) < Number(live) ? "Roll back to this" : "Make live"}
                  </Button>
                }
              />
            ) : null}
            <Button
              size="sm"
              variant="primary"
              icon={<Icon icon={RefreshIcon} />}
              loading={deploy.status === "building"}
              disabled={Boolean(building) && deploy.status !== "building"}
              onClick={() => run(deploy.env)}
            >
              Redeploy
            </Button>
          </div>
        </header>

        <div key={deploy.id} className="tpl-deploys-body tpl-turn">
          <div className="tpl-deploys-summary">
            <Commit
              hash={deploy.commit.hash}
              message={deploy.commit.message}
              author={{ name: deploy.commit.author }}
              date={deploy.commit.date}
              files={deploy.commit.files}
            />
            <Panel padded>
              <PropertyList
                properties={[
                  {
                    label: "URL",
                    value: finished ? (
                      <a className="tpl-deploys-url" href={`https://${host}`} target="_blank" rel="noreferrer">
                        {host}
                      </a>
                    ) : (
                      "None"
                    ),
                    copy: finished ? `https://${host}` : undefined,
                  },
                  { label: "Branch", value: deploy.branch, mono: true },
                  { label: "Environment", value: deploy.env },
                  { label: "Duration", value: deploy.duration ?? "Not finished" },
                  { label: "Started", value: deploy.time },
                ]}
              />
            </Panel>
          </div>

          <Tabs
            aria-label="Deployment"
            value={tab}
            onValueChange={setTab}
            tabs={[
              {
                value: "build",
                label: "Build",
                content: (
                  <div className="tpl-deploys-build">
                    <Timeline items={stepsOf(deploy)} />
                    <Terminal
                      title={`build #${deploy.id}`}
                      lines={deploy.log}
                      running={deploy.status === "building"}
                      maxHeight={300}
                    />
                  </div>
                ),
              },
              {
                value: "tests",
                label: "Tests",
                badge: deploy.status === "failed" ? <Badge tone="danger">1</Badge> : undefined,
                content: testsOf(deploy),
              },
              {
                value: "variables",
                label: "Variables",
                content: (
                  <div className="tpl-deploys-variables">
                    <p>Changes apply from the next deployment.</p>
                    <EnvironmentVariables title={deploy.env} variables={variables} onChange={setVariables} />
                  </div>
                ),
              },
            ]}
          />
        </div>
      </div>
      <Toaster />
    </div>
  );
}
