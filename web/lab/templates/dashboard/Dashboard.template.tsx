// Template: an app's overview screen. An AppSidebar (in a Sheet behind a menu button on phones) switches pages:
// Overview with the day's figures and requests, activity, services and usage; the others as lists the search filters.
// The bell's notifications lead to the page they're about, and New project adds one and confirms with a toast.

// ── Dependencies ──────────────────────────
import { useRef, useState } from "react";
import {
  AppSidebar,
  Avatar,
  Banner,
  Button,
  EmptyState,
  Icon,
  IconButton,
  Menu,
  Sheet,
  TextField,
  Toaster,
  toast,
} from "../../../src";
import { LogOutIcon, MenuIcon, PlusIcon, SearchIcon } from "../../../src/icons";
import { glideTo } from "../glide";
import { HarborMark } from "../Harbor";
import { Databases } from "./Databases";
import { Deployments } from "./Deployments";
import { DATABASES, PAGES, type PageId, PEOPLE, PROJECTS } from "./data";
import { NewProject } from "./NewProject";
import { Notifications } from "./Notifications";
import { Overview } from "./Overview";
import { Projects } from "./Projects";
import { Team } from "./Team";

// ── Constants ─────────────────────────────
const ME = PEOPLE[0];

// ── Public API ────────────────────────────
/** The overview screen. */
export default function Dashboard() {
  const [page, setPage] = useState<PageId>("overview");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [projects, setProjects] = useState(PROJECTS);
  const [newsSeen, setNewsSeen] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const current = PAGES.find(({ id }) => id === page) ?? PAGES[0];

  const go = (id: PageId) => {
    setPage(id);
    setQuery("");
    setMenu(false);
    glideTo(root.current);
  };
  const create = (name: string, description: string) => {
    setProjects((all) => [{ name, description, healthy: true, updated: "Just now" }, ...all]);
    go("projects");
    toast({ title: "Project created", description: `${name} is ready for its first deploy.`, tone: "success" });
  };
  const counts: Partial<Record<PageId, number>> = {
    projects: projects.length,
    databases: DATABASES.length,
    team: PEOPLE.length,
  };
  const nav = (inSheet: boolean) => (
    <AppSidebar
      className={inSheet ? "tpl-dash-sheet-nav" : "tpl-dash-nav"}
      current={page}
      header={
        inSheet ? undefined : (
          <div className="tpl-dash-brand">
            <HarborMark />
            Harbor
          </div>
        )
      }
      sections={[
        {
          items: PAGES.map(({ id, label, icon }) => ({
            id,
            label,
            icon: <Icon icon={icon} />,
            badge: counts[id],
            onClick: () => go(id),
          })),
        },
      ]}
    />
  );

  if (signedOut)
    return (
      <div className="tpl-dash tpl-dash-out tpl-turn">
        <EmptyState
          icon={<HarborMark size={28} />}
          title="You're signed out"
          action={
            <Button variant="primary" onClick={() => setSignedOut(false)}>
              Sign in again
            </Button>
          }
        />
      </div>
    );

  return (
    <div ref={root} className="tpl-dash">
      <div className="tpl-dash-aside">{nav(false)}</div>

      <div className="tpl-dash-main">
        <div className="tpl-dash-news" data-gone={newsSeen || undefined} inert={newsSeen}>
          <div>
            <Banner tone="warning" onDismiss={() => setNewsSeen(true)}>
              The database cluster restarts on Sunday from 02:00 to 02:30 UTC.
            </Banner>
          </div>
        </div>

        <header className="tpl-dash-top">
          <Sheet
            title="Harbor"
            side="left"
            open={menu}
            onOpenChange={setMenu}
            className="tpl-dash-sheet"
            trigger={
              <IconButton
                className="tpl-dash-menu"
                icon={<Icon icon={MenuIcon} />}
                label="Open the menu"
                data-lab-state="click"
              />
            }
          >
            {nav(true)}
          </Sheet>
          <div className="tpl-dash-title">
            <h1>{current.label}</h1>
            <span>{current.subtitle}</span>
          </div>
          {page === "overview" ? null : (
            <TextField
              className="tpl-dash-search"
              size="sm"
              type="search"
              placeholder={`Search ${current.label.toLowerCase()}`}
              aria-label="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              start={<Icon icon={SearchIcon} />}
            />
          )}
          <Notifications onOpen={go} />
          <Button
            className="tpl-dash-new"
            variant="primary"
            size="sm"
            icon={<Icon icon={PlusIcon} />}
            onClick={() => setCreating(true)}
          >
            New project
          </Button>
          <IconButton
            className="tpl-dash-new-icon"
            variant="primary"
            size="sm"
            icon={<Icon icon={PlusIcon} />}
            label="New project"
            onClick={() => setCreating(true)}
          />
          <Menu
            align="end"
            header={
              <div className="tpl-dash-me">
                <strong>{ME.name}</strong>
                <span>{ME.email}</span>
              </div>
            }
            items={[{ label: "Sign out", icon: <Icon icon={LogOutIcon} />, onSelect: () => setSignedOut(true) }]}
            trigger={
              // Named by its avatar, the person's name: a label of its own would hide the initials it shows.
              <button type="button" className="tpl-dash-account" data-lab-state="click">
                <Avatar name={ME.name} color={ME.color} size={30} />
              </button>
            }
          />
        </header>

        <div key={page} className="tpl-dash-body tpl-turn">
          {page === "overview" ? (
            <Overview />
          ) : page === "projects" ? (
            <Projects projects={projects} query={query} />
          ) : page === "deployments" ? (
            <Deployments query={query} />
          ) : page === "databases" ? (
            <Databases query={query} />
          ) : (
            <Team query={query} />
          )}
        </div>
      </div>

      <NewProject
        open={creating}
        onOpenChange={setCreating}
        taken={projects.map(({ name }) => name)}
        onCreate={create}
      />
      <Toaster />
    </div>
  );
}
