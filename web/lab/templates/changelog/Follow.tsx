// Following the changelog: a popover that takes an address and what to hear about, then says so and can stop it. The feed's
// address is there for readers.

// ── Dependencies ──────────────────────────
import { type FormEvent, useState } from "react";
import { Button, Field, Icon, Popover, RadioGroup, Snippet, TextField, toast } from "../../../src";
import { RssIcon } from "../../../src/icons";

// ── Constants ─────────────────────────────
const OFTEN = [
  { value: "weekly", label: "Every release", description: "One email on Thursdays, when there is one" },
  { value: "new", label: "Only what's new", description: "No fixes, about one email a month" },
];

// ── Public API ────────────────────────────
/** The button that follows, and its popover. */
export function Follow() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [often, setOften] = useState("weekly");
  const [error, setError] = useState("");
  const [following, setFollowing] = useState(false);

  const follow = (event: FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter an address like maya@example.com");
      return;
    }
    setFollowing(true);
    setOpen(false);
    toast({ title: "You're following the changelog", description: `The next email goes to ${email}`, tone: "success" });
  };
  const stop = () => {
    setFollowing(false);
    setOpen(false);
    toast({ title: "You've stopped following" });
  };

  return (
    <Popover
      align="end"
      title={following ? "You're following" : "Follow the changelog"}
      open={open}
      onOpenChange={setOpen}
      className="tpl-changelog-follow"
      trigger={
        <Button size="sm" icon={<Icon icon={RssIcon} />} pressed={following} data-lab-state="click">
          {following ? "Following" : "Follow"}
        </Button>
      }
    >
      <form onSubmit={follow} noValidate>
        {following ? (
          <p>
            {OFTEN.find(({ value }) => value === often)?.label} goes to {email}
          </p>
        ) : (
          <>
            <Field label="Email" error={error || undefined}>
              <TextField
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
              />
            </Field>
            <RadioGroup aria-label="How much" options={OFTEN} value={often} onValueChange={setOften} />
          </>
        )}
        {following ? (
          <Button onClick={stop}>Stop following</Button>
        ) : (
          <Button type="submit" variant="primary">
            Follow
          </Button>
        )}
        <Snippet code="https://harbor.example/changelog.xml" prompt={false} copyLabel="Copy the feed's address" />
      </form>
    </Popover>
  );
}
