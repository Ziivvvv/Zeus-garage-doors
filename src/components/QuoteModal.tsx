import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Override what happens after form submission — defaults to onClose. */
  onFormSuccess?: () => void;
}

export default function QuoteModal({ isOpen, onClose, onFormSuccess }: QuoteModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  // Parents pass a new onClose function on every render; read the latest one without re-running the effect
  // (re-running would pull focus out of the field the visitor is typing in)
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Escape closes; focus moves into the dialog so keyboard and screen-reader users land in it
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCloseRef.current(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9998] bg-navy-deep/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 24 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              ref={panelRef}
              tabIndex={-1}
              className="relative w-full max-w-lg pointer-events-auto rounded-3xl overflow-hidden bg-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)] outline-none"
            >

              {/* Header */}
              <div className="bg-navy-mesh px-6 py-6 pr-16">
                <p className="text-gold text-xs font-semibold uppercase tracking-[0.18em] mb-1.5">
                  Free Estimate — No Obligation
                </p>
                <h2 id="quote-modal-title" className="text-white text-2xl font-bold leading-tight">
                  Get Your Free Quote Today
                </h2>
                <a href="tel:+14254486443" className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors">
                  <Phone size={14} className="text-gold" aria-hidden="true" /> Prefer to talk? 425-448-6443
                </a>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center text-white/80 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-6 max-h-[75vh] overflow-y-auto">
                <QuoteForm onSuccess={onFormSuccess ?? onClose} />
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
