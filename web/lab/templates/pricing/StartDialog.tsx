// The sign-up of Pricing and the landing page: an email for the picked plan, sent (a fake wait), then where to look for
// the link.

// ── Dependencies ──────────────────────────
import { type FormEvent, useEffect, useId, useState } from "react";
import { Button, Dialog, Field, TextField } from "../../../src";
import { dollars, type Period } from "./bill";

// ── Constants ─────────────────────────────
/** How long sending the link takes, in ms. */
const SENDING = 900;

// ── Types ─────────────────────────────────
interface StartDialogProps {
  /** The plan picked; it stays set while the dialog closes. */
  plan: { name: string; price: number };
  period: Period;
  open: boolean;
  onClose: () => void;
}

// ── Public API ────────────────────────────
/** Starts a workspace on a plan. */
export function StartDialog({ plan, period, open, onClose }: StartDialogProps) {
  const form = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState<"ask" | "sending" | "sent">("ask");

  // It starts over as it opens: starting over as it closes would show the form again while it fades.
  useEffect(() => {
    if (!open) return;
    setStep("ask");
    setError("");
  }, [open]);

  useEffect(() => {
    if (step !== "sending") return;
    const timer = window.setTimeout(() => setStep("sent"), SENDING);
    return () => window.clearTimeout(timer);
  }, [step]);

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter an address like maya@example.com");
      return;
    }
    setStep("sending");
  };

  const price =
    plan.price === 0
      ? "Free for good, with no card"
      : `${dollars(plan.price * (period === "year" ? 10 : 1))} per person a ${period}. Nothing is charged until you add a card.`;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !next && onClose()}
      size="sm"
      title={step === "sent" ? "Check your email" : `Start with ${plan.name}`}
      description={step === "sent" ? undefined : price}
      footer={
        step === "sent" ? (
          <>
            <Button onClick={() => setStep("ask")}>Use another address</Button>
            <Button variant="primary" onClick={onClose}>
              Done
            </Button>
          </>
        ) : (
          <>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" form={form} variant="primary" loading={step === "sending"}>
              Send me a link
            </Button>
          </>
        )
      }
    >
      {step === "sent" ? (
        <p className="tpl-pricing-sent">
          The link we sent to <strong>{email}</strong> opens your {plan.name} workspace. It works for one hour.
        </p>
      ) : (
        <form id={form} onSubmit={send} noValidate>
          <Field label="Work email" error={error || undefined}>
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
        </form>
      )}
    </Dialog>
  );
}
