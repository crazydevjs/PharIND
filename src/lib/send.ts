import { SITE } from "@/content/site";

/**
 * Where forms go. Set NEXT_PUBLIC_FORM_ENDPOINT to any address that accepts a JSON POST and the forms send there.
 * Without it they open the visitor's own email app with everything filled in, addressed to PharInd.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export type Outcome = "sent" | "mail-app";

export async function send(subject: string, fields: Record<string, string>): Promise<Outcome> {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ subject, ...fields }),
    });
    if (!res.ok) throw new Error(`Form endpoint answered ${res.status}`);
    return "sent";
  }
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")
    .replace(/\r?\n/g, "\r\n");
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "mail-app";
}
