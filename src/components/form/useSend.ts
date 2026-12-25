"use client";

import { useRef, useState, type FormEvent } from "react";
import { send, type Outcome } from "@/lib/send";

export type Errors = Record<string, string | undefined>;

const RULES: Record<string, (v: string) => string | undefined> = {
  Name: (v) => (v ? undefined : "Enter your name."),
  Email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? undefined : "Enter an email address we can reply to, like name@company.com."),
  Mobile: (v) => (v.replace(/\D/g, "").length >= 7 ? undefined : "Enter your mobile number with the country code."),
  "Country of operation": (v) => (v ? undefined : "Enter the country you work in."),
  Message: (v) => (v ? undefined : "Write a short message so we know how to help."),
};

/** Shared by the enquiry and partner forms: checks the fields, sends, and reports what happened. */
export function useSend(subject: (f: Record<string, string>) => string) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | Outcome>("idle");

  const read = () => {
    const out: Record<string, string> = {};
    for (const [k, v] of new FormData(form.current!)) out[k] = String(v).trim();
    return out;
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const f = read();
    const found: Errors = {};
    for (const k of Object.keys(f)) found[k] = RULES[k]?.(f[k]);
    setErrors(found);
    const first = Object.keys(f).find((k) => found[k]);
    if (first) {
      form.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      setStatus(await send(subject(f), f));
    } catch {
      setStatus("failed");
    }
  }

  /** Once a field has shown an error, clear it as soon as it is right. */
  function onBlur(name: string, value: string) {
    if (errors[name]) setErrors((x) => ({ ...x, [name]: RULES[name]?.(value.trim()) }));
  }

  return { form, errors, status, onSubmit, onBlur, reset: () => setStatus("idle") };
}
