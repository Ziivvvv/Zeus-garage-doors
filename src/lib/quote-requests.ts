// Every quote request goes three ways at once, so a lead still arrives if one of them is down:
//  1. the Make.com scenario that emails and texts dispatch
//  2. straight to the business inbox through FormSubmit (no Make involved)
//  3. a new row in the "Zeus Leads" Google Sheet, through the sheet's own Apps Script web app
// Make accepts webhook calls even while its scenario is switched off (they wait in a queue), so a
// "success" from Make alone does not prove anyone was notified — the other two cover that case.
const QUOTE_WEBHOOK_URL = "https://hook.us2.make.com/9a2qgfao1orrdhd4e5h8nty15990acz9";
const DIRECT_EMAIL_URL = "https://formsubmit.co/ajax/info@zeusgaragedoorswa.com";
const LEADS_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyXD5zoi5XwagL6wKlmK-na-MVjp2_NdB4qK0XHm4-6edAu6NgGqaacrws2KZ5aOCBXKw/exec";
const TIMEOUT_MS = 15_000;
// FormSubmit holds each request ~60 s before answering (its delay for forms without a captcha)
const EMAIL_TIMEOUT_MS = 120_000;

const LABELS: Record<string, string> = {
  name: "Name",
  phone: "Phone",
  service: "Service",
  location: "Location",
  message: "Message",
  submittedAt: "Submitted",
  page: "Page",
};

async function post(
  url: string,
  body: BodyInit,
  headers: Record<string, string>,
  { timeoutMs = TIMEOUT_MS, keepalive = false } = {},
): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "POST",
      headers,
      body,
      signal: controller.signal,
      keepalive,
    });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function sendToMake(lead: Record<string, string>): Promise<boolean> {
  const res = await post(QUOTE_WEBHOOK_URL, JSON.stringify(lead), { "Content-Type": "application/json" });
  return res?.ok ?? false;
}

async function sendDirectEmail(lead: Record<string, string>): Promise<boolean> {
  // Form-encoded keeps this a "simple" request (no CORS preflight), which allows keepalive:
  // the email still goes out if the visitor closes the page during FormSubmit's ~60 s wait
  const form = new URLSearchParams();
  form.set("_subject", `New quote request: ${lead.name || "website visitor"}${lead.location ? ` (${lead.location})` : ""}`);
  form.set("_template", "table");
  form.set("_captcha", "false");
  for (const [key, value] of Object.entries(lead)) {
    if (value) form.set(LABELS[key] ?? key, value);
  }
  const res = await post(DIRECT_EMAIL_URL, form, { Accept: "application/json" }, { timeoutMs: EMAIL_TIMEOUT_MS, keepalive: true });
  if (!res?.ok) return false;
  // FormSubmit answers 200 even when it did not send (e.g. before the inbox owner activated the form)
  const data = await res.json().catch(() => null);
  return data?.success === true || data?.success === "true";
}

async function sendToSheet(lead: Record<string, string>): Promise<boolean> {
  // Plain-text body keeps this a "simple" request (no CORS preflight, which Apps Script can't answer)
  const res = await post(LEADS_SHEET_URL, JSON.stringify(lead), { "Content-Type": "text/plain;charset=utf-8" });
  if (!res?.ok) return false;
  const data = await res.json().catch(() => null);
  return data?.ok === true;
}

/** Resolves true as soon as any route confirms delivery; false only when every route failed. */
function anyDelivered(routes: Promise<boolean>[]): Promise<boolean> {
  return new Promise((resolve) => {
    let pending = routes.length;
    for (const route of routes) {
      route.then((ok) => {
        if (ok) resolve(true);
        else if (--pending === 0) resolve(false);
      });
    }
  });
}

/**
 * Sends a quote request. Resolves to false only when no route accepted it, so the form can tell the
 * visitor to call instead of showing a success message for a lead that never arrived. The slower
 * routes keep running in the background after the first one confirms.
 */
export function sendQuoteRequest(payload: Record<string, string>): Promise<boolean> {
  const lead = { ...payload, page: window.location.pathname };
  return anyDelivered([sendToMake(lead), sendDirectEmail(lead), sendToSheet(lead)]);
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
