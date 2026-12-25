"use client";

import { Result, TextArea, TextField } from "./fields";
import { useSend } from "./useSend";

export function PartnerForm() {
  const f = useSend((v) => `Partnership enquiry from ${v["Country of operation"]}`);
  if (f.status === "sent") return <Result status="sent" onAgain={f.reset} />;
  const shared = { errors: f.errors, onLeave: f.onBlur };
  return (
    <form ref={f.form} onSubmit={f.onSubmit} noValidate className="grid gap-5" aria-label="Partner with us">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="Name" label="Name" autoComplete="name" {...shared} />
        <TextField name="Email" label="Email" type="email" autoComplete="email" inputMode="email" {...shared} />
        <TextField name="Mobile" label="Mobile" type="tel" autoComplete="tel" inputMode="tel" {...shared} />
        <TextField name="Country of operation" label="Country of operation" autoComplete="country-name" {...shared} />
      </div>
      <TextArea name="Message" label="Message" rows={5} {...shared} />
      <button className="btn justify-self-start" disabled={f.status === "sending"}>
        {f.status === "sending" ? "Sending" : "Send enquiry"}
      </button>
      <Result status={f.status} />
    </form>
  );
}
