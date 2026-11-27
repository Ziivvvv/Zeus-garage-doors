import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2, MapPin, Phone } from "lucide-react";
import { sendQuoteRequest, dismissQuotePopup } from "@/lib/quote-requests";

// ─── Constants ────────────────────────────────────────────────────────────────

export const SERVICES = [
  "Broken Spring Replacement",
  "Broken Cable Replacement",
  "Off-Track Door Repair",
  "Damaged Panel Replacement",
  "Roller & Hinge Replacement",
  "Opener Motor Repair / Installation",
  "New Door Installation",
  "General Repair",
  "Other",
];

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  phone: string;
  zip: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  zip?: string;
}

export interface QuoteFormProps {
  /** Called after a successful dispatch — popup uses this to trigger auto-close. */
  onSuccess?: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function QuoteForm({ onSuccess }: QuoteFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "", phone: "", zip: "", service: "", message: "",
  });

  const [cityName, setCityName]         = useState("");
  const [zipLookup, setZipLookup]       = useState<"idle" | "loading" | "found" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted]       = useState(false);
  const [sendFailed, setSendFailed]     = useState(false);
  const [errors, setErrors]             = useState<FormErrors>({});

  // ── Zip → city lookup ──────────────────────────────────────────────────────
  useEffect(() => {
    const zip = form.zip;
    if (zip.length !== 5) {
      if (zip.length === 0) setZipLookup("idle");
      setCityName("");
      return;
    }

    let cancelled = false;
    setZipLookup("loading");
    setCityName("");

    fetch(`https://api.zippopotam.us/us/${zip}`)
      .then((res) => { if (!res.ok) throw new Error(); return res.json(); })
      .then((data) => {
        if (cancelled) return;
        const city: string = data.places?.[0]?.["place name"] ?? "";
        setCityName(city);
        setZipLookup(city ? "found" : "error");
      })
      .catch(() => { if (!cancelled) setZipLookup("error"); });

    return () => { cancelled = true; };
  }, [form.zip]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  function field(key: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
    };
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (!form.name.trim())     next.name  = "Full name is required.";
    if (!form.phone.trim())    next.phone = "Phone number is required.";
    if (form.zip.length !== 5) next.zip   = "Enter a valid 5-digit zip code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSendFailed(false);

    const location = cityName ? `${cityName}, ${form.zip}` : form.zip;
    const payload: Record<string, string> = {
      name:        form.name.trim(),
      phone:       form.phone.trim(),
      service:     form.service,
      message:     form.message.trim(),
      location,                         // "Kirkland, 98033" format for dispatchers
      submittedAt: new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }) + " PT",
    };

    const delivered = await sendQuoteRequest(payload);
    setIsSubmitting(false);
    if (!delivered) {
      // Keep what they typed and tell them to call — never show success for a lead that didn't arrive
      setSendFailed(true);
      return;
    }

    dismissQuotePopup();
    setSubmitted(true);
    onSuccess?.();
  }

  // ── Style helper ───────────────────────────────────────────────────────────

  // 16px text: anything smaller makes iPhones zoom into the page when a field is tapped
  const inputCls = (error?: string) =>
    `w-full px-4 py-3 rounded-xl bg-white border text-navy placeholder:text-slate-400 text-[16px] leading-6 focus:outline-none focus:ring-4 transition disabled:opacity-60 ${
      error
        ? "border-red-400 focus:border-red-400 focus:ring-red-100"
        : "border-slate-200 hover:border-slate-300 focus:border-gold focus:ring-gold/15"
    }`;

  // ── Success state ──────────────────────────────────────────────────────────

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="flex flex-col items-center justify-center py-10 text-center gap-4"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
          <CheckCircle size={40} className="text-emerald-500" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-navy mb-2">
            Success!
          </h3>
          <p className="text-slate-700 font-medium">
            Our dispatch team will call you shortly.
          </p>
          {cityName && (
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))] flex items-center justify-center gap-1">
              <MapPin size={13} />
              Dispatching a technician to&nbsp;<strong>{cityName}</strong>
            </p>
          )}
        </div>
      </motion.div>
    );
  }

  // ── Form ───────────────────────────────────────────────────────────────────

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">

      {/* Row 1 — Full Name + Phone Number (side-by-side, both required) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

        {/* Full Name */}
        <div>
          <input
            value={form.name}
            onChange={field("name")}
            disabled={isSubmitting}
            placeholder="Full Name *"
            aria-label="Full name (required)"
            autoComplete="name"
            className={inputCls(errors.name)}
          />
          {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
        </div>

        {/* Phone Number — most critical dispatcher field */}
        <div>
          <div className="relative">
            <Phone
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              aria-hidden="true"
            />
            <input
              value={form.phone}
              onChange={field("phone")}
              disabled={isSubmitting}
              type="tel"
              placeholder="Phone Number *"
              aria-label="Phone number (required)"
              autoComplete="tel"
              className={`${inputCls(errors.phone)} pl-9`}
            />
          </div>
          {errors.phone && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>}
        </div>

      </div>

      {/* Zip Code — full width, with live city autodetect */}
      <div>
        <div className="relative">
          <input
            value={form.zip}
            onChange={field("zip")}
            disabled={isSubmitting}
            placeholder="Zip Code *"
            aria-label="Zip code (required)"
            inputMode="numeric"
            pattern="[0-9]{5}"
            maxLength={5}
            autoComplete="postal-code"
            className={`${inputCls(errors.zip)} pr-9`}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            {zipLookup === "loading" && (
              <Loader2 size={14} className="animate-spin text-[hsl(var(--muted-foreground))]" />
            )}
            {zipLookup === "found" && <MapPin size={14} className="text-emerald-500" />}
            {zipLookup === "error"  && <MapPin size={14} className="text-red-400" />}
          </span>
        </div>
        {cityName && (
          <p className="mt-1 text-xs text-emerald-600 font-medium flex items-center gap-1">
            <MapPin size={11} /> {cityName}
          </p>
        )}
        {errors.zip && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.zip}</p>}
      </div>

      {/* Service dropdown */}
      <select
        value={form.service}
        onChange={field("service")}
        disabled={isSubmitting}
        aria-label="Service needed"
        className={inputCls().replace("text-navy", form.service ? "text-navy" : "text-slate-400")}
      >
        <option value="">Select Service Needed</option>
        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      {/* Optional message */}
      <textarea
        value={form.message}
        onChange={field("message")}
        disabled={isSubmitting}
        placeholder="Describe the issue... (optional)"
        aria-label="Describe the issue (optional)"
        rows={3}
        className={`${inputCls()} resize-none`}
      />

      {sendFailed && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          We couldn't send your request. Please call{" "}
          <a href="tel:+14254486443" className="font-bold underline">425-448-6443</a>{" "}
          — or try again.
        </div>
      )}

      {/* CTA button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-gold btn-lg w-full disabled:cursor-not-allowed"
      >
        {isSubmitting
          ? <><Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…</>
          : <><Send size={18} aria-hidden="true" /> Send Quote Request</>
        }
      </button>

      <p className="text-center text-xs text-slate-500">
        No spam. No commitment. We'll call you back promptly during business hours.
      </p>
    </form>
  );
}
