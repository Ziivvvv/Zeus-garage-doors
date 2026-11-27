import { useState } from "react";
import { Phone, MessageSquare, FileText } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

/** Phones and tablets: call / text / quote bar fixed to the bottom of the screen */
export default function StickyMobileFooter() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <div
        className="fixed bottom-0 left-0 right-0 w-full z-50 lg:hidden border-t border-white/10 bg-navy-deep/95 backdrop-blur-xl"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-2 px-3 py-2.5">
          <a
            href="tel:+14254486443"
            className="btn btn-gold px-3 py-3"
            aria-label="Call Zeus Garage Doors"
          >
            <Phone size={18} aria-hidden="true" /> Call Now
          </a>
          <a
            href="sms:+14254486443"
            className="btn btn-glass px-3 py-3"
            aria-label="Text Zeus Garage Doors"
          >
            <MessageSquare size={18} aria-hidden="true" /> Text
          </a>
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="btn btn-glass px-3 py-3"
            aria-label="Get a free quote"
          >
            <FileText size={18} aria-hidden="true" /> Quote
          </button>
        </div>
      </div>

      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
