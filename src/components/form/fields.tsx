"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { SITE } from "@/content/site";
import type { Errors } from "./useSend";

type Base = { name: string; label: string; errors: Errors; onLeave: (name: string, value: string) => void };

function Shell({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ name, label, errors, onLeave, ...rest }: Base & Omit<InputHTMLAttributes<HTMLInputElement>, "name">) {
  const id = useId();
  const error = errors[name];
  return (
    <Shell id={id} label={label} error={error}>
      <input id={id} name={name} className="field" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onBlur={(e) => onLeave(name, e.target.value)} {...rest} />
    </Shell>
  );
}

export function TextArea({ name, label, errors, onLeave, ...rest }: Base & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name">) {
  const id = useId();
  const error = errors[name];
  return (
    <Shell id={id} label={label} error={error}>
      <textarea id={id} name={name} className="field" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onBlur={(e) => onLeave(name, e.target.value)} {...rest} />
    </Shell>
  );
}

export function SelectField({ label, children, ...rest }: { label: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <Shell id={id} label={label}>
      <div className="relative">
        <select id={id} className="field appearance-none pr-11" {...rest}>
          {children}
        </select>
        <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" width="14" height="9" viewBox="0 0 14 9" aria-hidden>
          <path d="m1.5 1.5 5.5 5.5 5.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Shell>
  );
}

/** Says plainly what happened after the button was pressed. */
export function Result({ status, onAgain }: { status: string; onAgain?: () => void }) {
  const mail = (
    <a className="link" href={`mailto:${SITE.email}`}>
      {SITE.email}
    </a>
  );
  return (
    <div aria-live="polite">
      {status === "sent" && (
        <p className="t-h3">Thank you for your enquiry. We will contact you shortly.</p>
      )}
      {status === "mail-app" && (
        <p className="rounded-md bg-mist px-5 py-4">
          Your email app should now be open with everything filled in. Press send there and it reaches us at {mail}.
        </p>
      )}
      {status === "failed" && (
        <p className="rounded-md px-5 py-4 text-error shadow-[inset_0_0_0_1.5px_currentColor]">
          Your message was not sent. Check your connection and try again, or write to {mail}.
        </p>
      )}
      {status === "sent" && onAgain && (
        <button type="button" className="link mt-5" onClick={onAgain}>
          Send another enquiry
        </button>
      )}
    </div>
  );
}
