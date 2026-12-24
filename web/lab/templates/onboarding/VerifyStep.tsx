// Onboarding, step 1: the code from the email, checked as its last digit goes in, with a resend that waits out its
// countdown and a way to correct the address.

// ── Dependencies ──────────────────────────
import { useRef, useState } from "react";
import { Button, Field, OtpField, TextField } from "../../../src";
import { isEmail, type StepProps } from "./setup";

// ── Types ─────────────────────────────────
interface VerifyStepProps extends StepProps {
  /** Why the last code was turned down. */
  error: string;
  /** Seconds until another code can be sent. */
  resendIn: number;
  /** Sends a new code, to `email`. */
  onResend: (email: string) => void;
  /** The last digit went in. */
  onComplete: (code: string) => void;
}

// ── Public API ────────────────────────────
/** The verification code, its resend button and another address. */
export function VerifyStep({ setup, update, error, resendIn, onResend, onComplete }: VerifyStepProps) {
  /** The address being corrected; null shows the code. */
  const [email, setEmail] = useState<string | null>(null);
  const [emailError, setEmailError] = useState("");
  const code = useRef<HTMLDivElement>(null);

  if (email !== null) {
    const send = () => {
      if (!isEmail(email.trim())) {
        setEmailError("Enter an address like maya@example.com");
        return;
      }
      onResend(email.trim());
      setEmail(null);
    };
    return (
      <div className="tpl-onboarding-address" data-iro-animate="fade-up">
        <Field label="Email" error={emailError || undefined}>
          <TextField
            autoFocus
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setEmailError("");
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              send();
            }}
          />
        </Field>
        <div>
          <Button onClick={send}>Send the code here</Button>
          <Button variant="ghost" onClick={() => setEmail(null)}>
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Field
        label="Verification code"
        hint="Any six digits work; 000000 shows a wrong code."
        error={error || undefined}
      >
        <div ref={code}>
          <OtpField
            groupSize={3}
            value={setup.code}
            onValueChange={(code) => update({ code })}
            onComplete={onComplete}
          />
        </div>
      </Field>
      <p className="tpl-onboarding-resend">
        Didn't get it?{" "}
        <Button
          variant="ghost"
          size="sm"
          disabled={resendIn > 0}
          onClick={() => {
            onResend(setup.email);
            code.current?.querySelector("input")?.focus();
          }}
        >
          {resendIn > 0 ? `Resend in 0:${String(resendIn).padStart(2, "0")}` : "Resend code"}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setEmailError("");
            setEmail(setup.email);
          }}
        >
          Use another address
        </Button>
      </p>
    </>
  );
}
