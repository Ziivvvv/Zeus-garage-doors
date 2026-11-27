import { useState } from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

/**
 * Floating "Free quote" button — desktop only, bottom-right corner.
 * (Phones get a Quote button in the StickyMobileFooter bar instead, so nothing floats over the text.)
 */
export default function StickyQuoteCTA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        aria-label="Get a free quote"
        initial={{ opacity: 0, scale: 0.85, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 280, damping: 22 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="hidden lg:inline-flex fixed z-40 right-6 bottom-6 items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-gold/40 shadow-[0_16px_40px_-12px_rgba(13,22,34,0.7)] hover:bg-navy-light transition-colors"
      >
        <FileText size={16} className="text-gold shrink-0" aria-hidden="true" />
        Free Quote
      </motion.button>

      <QuoteModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
