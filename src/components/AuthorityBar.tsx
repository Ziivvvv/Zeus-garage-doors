import { MapPin, Wrench, ShieldCheck, BadgeCheck } from "lucide-react";

const ITEMS = [
  { icon: MapPin, title: "Locally Owned", body: "Based in Kirkland, WA" },
  { icon: Wrench, title: "Same-Day Parts & Labor", body: "Fully stocked truck on every call" },
  { icon: ShieldCheck, title: "Licensed · Bonded · Insured", body: "Washington State contractor" },
  { icon: BadgeCheck, title: "Satisfaction Guaranteed", body: "We'll make it right, every time" },
];

export default function AuthorityBar() {
  return (
    <section className="bg-navy-deep border-y border-white/[0.06]" aria-label="Why homeowners trust Zeus">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {ITEMS.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="flex items-center gap-4 rounded-2xl bg-white/[0.03] ring-1 ring-inset ring-white/[0.08] p-4"
            >
              <span className="icon-tile-dark" aria-hidden="true">
                <Icon size={20} />
              </span>
              <div>
                <p className="text-white font-semibold text-[15px] leading-tight">{title}</p>
                <p className="text-white/60 text-[13px] mt-1">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
