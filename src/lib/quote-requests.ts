// Quote requests go to the Make.com scenario that notifies dispatch.
const QUOTE_WEBHOOK_URL = "https://hook.us2.make.com/9a2qgfao1orrdhd4e5h8nty15990acz9";

/**
 * Sends a quote request. Resolves to false when it was not delivered (network error or a non-2xx
 * reply, e.g. the webhook was removed or its queue is full) so the form can tell the visitor to call
 * instead of showing a success message for a lead that never arrived.
 */
export async function sendQuoteRequest(payload: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(QUOTE_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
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
