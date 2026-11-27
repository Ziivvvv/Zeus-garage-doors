// Every quote request goes two ways at once, so a lead still arrives if one of them is down:
//  1. the Make.com scenario that emails and texts dispatch
//  2. straight to the business inbox through FormSubmit (no Make involved)
// Make accepts webhook calls even while its scenario is switched off (they wait in a queue), so a
// "success" from Make alone does not prove anyone was notified — the direct email covers that case.
const QUOTE_WEBHOOK_URL = "https://hook.us2.make.com/9a2qgfao1orrdhd4e5h8nty15990acz9";
const DIRECT_EMAIL_URL = "https://formsubmit.co/ajax/info@zeusgaragedoorswa.com";
const TIMEOUT_MS = 12_000;

const LABELS: Record<string, string> = {
  name: "Name",
  phone: "Phone",
  service: "Service",
  location: "Location",
  message: "Message",
  submittedAt: "Submitted",
};

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function sendToMake(payload: Record<string, string>): Promise<boolean> {
  const res = await post(QUOTE_WEBHOOK_URL, payload);
  return res?.ok ?? false;
}

async function sendDirectEmail(payload: Record<string, string>): Promise<boolean> {
  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (value) fields[LABELS[key] ?? key] = value;
  }
  const res = await post(
    DIRECT_EMAIL_URL,
    {
      _subject: `New quote request: ${payload.name || "website visitor"}${payload.location ? ` (${payload.location})` : ""}`,
      _template: "table",
      _captcha: "false",
      ...fields,
    },
    { Accept: "application/json" },
  );
  if (!res?.ok) return false;
  // FormSubmit answers 200 even when it did not send (e.g. before the inbox owner activated the form)
  const data = await res.json().catch(() => null);
  return data?.success === true || data?.success === "true";
}

/**
 * Sends a quote request. Resolves to false only when neither route accepted it, so the form can tell
 * the visitor to call instead of showing a success message for a lead that never arrived.
 */
export async function sendQuoteRequest(payload: Record<string, string>): Promise<boolean> {
  const [make, email] = await Promise.all([sendToMake(payload), sendDirectEmail(payload)]);
  return make || email;
}

// ── Timed quote popup ──────────────────────────────────────────────────────────
// Storage can throw (blocked cookies, some private modes); that must never break the page.

const POPUP_DISMISSED_KEY = "zeus_quote_popup_dismissed";

export function isQuotePopupDismissed(): boolean {
  try {
    return localStorage.getItem(POPUP_DISMISSED_KEY) !== null;
  } catch {
    return true;
  }
}

/** Called when the popup is closed or any quote form is sent, so the visitor is not asked again. */
export function dismissQuotePopup(): void {
  try {
    localStorage.setItem(POPUP_DISMISSED_KEY, "1");
  } catch {
    // storage unavailable — the popup simply won't remember
  }
}
