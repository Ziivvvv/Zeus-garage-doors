import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import QuoteModal from "@/components/QuoteModal";
import { isQuotePopupDismissed, dismissQuotePopup } from "@/lib/quote-requests";

const DELAY_MS      = 45_000; // time on the site — keeps counting across in-site page changes
const RETRY_MS      = 5_000;  // re-check interval while the visitor is busy
const AUTO_CLOSE_MS = 4000;
// Visitors on these pages are already filling in a quote or contact form
const FORM_PAGES = ["/quote", "/contact"];

/**
 * Offers the quote form once a visitor has spent DELAY_MS on the site. Mounted in AppShell, so the
 * timer survives navigation between pages. Never opens on a form page or while the visitor is typing
 * in a form, and never again after it is closed or any quote form has been sent.
 */
export default function QuotePopup() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isQuotePopupDismissed()) return;
    let timer: ReturnType<typeof setTimeout>;
    const tryOpen = () => {
      if (isQuotePopupDismissed()) return;
      const onFormPage = FORM_PAGES.includes(pathnameRef.current.replace(/\/+$/, ""));
      const typingInForm = document.activeElement?.closest("form") != null;
      if (onFormPage || typingInForm) {
        timer = setTimeout(tryOpen, RETRY_MS);
        return;
      }
      setOpen(true);
    };
    timer = setTimeout(tryOpen, DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); };
  }, []);

  function dismiss() {
    dismissQuotePopup();
    setOpen(false);
  }

  function handleFormSuccess() {
    dismissQuotePopup();
    closeTimerRef.current = setTimeout(() => setOpen(false), AUTO_CLOSE_MS);
  }

  return (
    <QuoteModal
      isOpen={open}
      onClose={dismiss}
      onFormSuccess={handleFormSuccess}
    />
  );
}
