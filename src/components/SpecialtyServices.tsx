import { Check, Phone } from "lucide-react";

const specialties = [
  "Custom Garage Door Installation",
  "Garage Door Roller & Hinge Replacement",
  "Garage Door Gear & Sprocket Repair",
  "Garage Door Drum & Pulley System Repair",
  "Garage Door Track Alignment & Repair",
  "Garage Door Weather Seal & Panel Replacement",
  "Garage Door Insulation Upgrades",
  "Manual to Automatic Garage Door Conversion",
  "Smart Garage Door System Setup",
  "Commercial Garage Door Repair",
];

export default function SpecialtyServices() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-labelledby="specialty-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">
            Full Service Capabilities
          </p>
          <h2 id="specialty-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.1]">
            The Complete Range of Garage Door Services
          </h2>
          <p className="mt-5 text-slate-600 text-lg">
            From routine tune-ups to complex mechanical overhauls, Zeus Garage Doors handles every aspect of garage door service across the Eastside — one trusted team, one call.
          </p>
        </div>

        <ul className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {specialties.map((service) => (
            <li
              key={service}
              className="flex items-center gap-3 rounded-xl bg-offwhite ring-1 ring-inset ring-slate-200/70 px-4 py-3.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy" aria-hidden="true">
                <Check size={13} strokeWidth={3} className="text-gold" />
              </span>
              <span className="text-navy font-medium text-[15px]">{service}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-slate-600 max-w-lg mx-auto">
          Not sure which service you need? Our Eastside technicians diagnose every issue on the first visit —{" "}
          <a href="tel:+14254486443" className="inline-flex items-center gap-1 text-navy font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-ink">
            <Phone size={14} aria-hidden="true" />call for a free same-day estimate
          </a>
          .
        </p>

      </div>
    </section>
  );
}
