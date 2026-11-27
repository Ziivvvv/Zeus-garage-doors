import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Phone } from "lucide-react";

const STORAGE_KEY = "zeus_exit_popup_seen";

// Storage can throw (blocked cookies, some private modes); treat that as "already seen" rather than crash
function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return true;
  }
}

function markSeen(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // storage unavailable
  }
}

export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (alreadySeen()) return;

    function handleMouseLeave(e: MouseEvent) {
      // Never stack on top of another open dialog (e.g. the quote form)
      if (e.clientY <= 0 && !document.querySelector('[role="dialog"]')) {
        setVisible(true);
        markSeen();
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    }

    // Small delay so it doesn't fire immediately on page load
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 8000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  function close() {
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-navy-deep/60 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-popup-heading"
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="fixed inset-0 z-[201] flex items-center justify-center px-4 pointer-events-none"
          >
            <div className="relative bg-white rounded-3xl shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)] max-w-sm w-full p-8 pointer-events-auto text-center">
              {/* Close */}
              <button
                onClick={close}
                aria-label="Close"
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X size={18} />
              </button>

              {/* Badge */}
              <div className="icon-tile flex h-14 w-14 rounded-2xl mx-auto mb-5">
                <Gift size={26} aria-hidden="true" />
              </div>

              <h2 id="exit-popup-heading" className="text-2xl font-bold text-navy mb-2">
                Wait — Before You Go
              </h2>
              <p className="text-slate-600 mb-1.5">
                First-time customers get <strong className="text-navy">10% off</strong> any service.
              </p>
              <p className="text-slate-500 text-sm mb-6">
                Mention this when you call — no code needed.
              </p>

              <a
                href="tel:+14254486443"
                className="btn btn-gold btn-lg w-full mb-3"
              >
                <Phone size={18} aria-hidden="true" /> Call Now — 425-448-6443
              </a>

              <button
                onClick={close}
                className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
              >
                No thanks
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
