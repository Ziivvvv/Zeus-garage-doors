/**
 * pages/LocalFAQPage.tsx — Zeus Garage Doors
 * Target: Localized FAQ for Eastside WA (Kirkland, Bellevue, Redmond)
 */

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import SEOHead from "../components/SEOHead";
import { UNIVERSAL_FAQS, type FAQItem } from "../components/FAQAccordion";

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const LOCAL_FAQS: FAQItem[] = [
  {
    question: "How fast can you reach Totem Lake or Juanita in Kirkland?",
    answer:
      "Since our technicians are based right here in Kirkland, we typically provide same-day service to neighborhoods like Totem Lake, Juanita, and Finn Hill. Exact timing depends on traffic and the calls ahead of yours, so we give you a real arrival estimate when you call.",
  },
  {
    question:
      "Do you service the heavy custom wood doors common on Mercer Island?",
    answer:
      "Yes. Mercer Island homes often feature heavy, custom-designed wood garage doors that require specialized high-torque springs and heavy-duty openers. We carry the specific hardware needed to balance these larger systems safely.",
  },
  {
    question:
      "Why do garage door springs rust faster near Lake Washington and Lake Sammamish?",
    answer:
      "The higher humidity levels near the lakes accelerate oxidation on standard steel springs. For homes in Bellevue and Redmond near the water, we recommend galvanized or oil-tempered springs which offer superior rust resistance against the PNW moisture.",
  },
  {
    question:
      "Are your technicians familiar with the steep driveways in the Issaquah Highlands and Somerset?",
    answer:
      "Absolutely. We operate fully equipped service trucks capable of navigating the steeper terrain of the Eastside highlands. We ensure your door is perfectly balanced to handle the extra vibration that sometimes comes with home movement in these hilly areas.",
  },
  {
    question:
      "What happens if my garage door fails during a major PNW winter storm?",
    answer:
      "Power outages are common during our wind and snow storms. We install and service battery-backup openers (like LiftMaster) that allow you to operate your door even when the grid is down. We also prioritize emergency repairs during extreme weather for King and Snohomish County residents.",
  },
];

const ALL_FAQS = [...LOCAL_FAQS, ...UNIVERSAL_FAQS];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.schemaAnswer || faq.answer,
    },
  })),
};

export default function LocalFAQPage() {
  return (
    <>
      <SEOHead
        title="Garage Door Repair FAQ | Complete Homeowner Guide"
        description="Complete garage door repair FAQ — springs, openers, cables, maintenance, noise, cold weather, insurance coverage, and panel replacement. Plain answers."
        canonical="/local-faq"
        pageType="about"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main id="main-content">
        <PageHero
          eyebrow="Complete Resource"
          title="Garage Door Repair — Complete FAQ"
          lead={
            <>
              <p>Straightforward answers to the questions homeowners in Seattle, Kirkland, Bellevue, and across the Eastside search for most often. No fluff, no upsells.</p>
              <p className="mt-4 text-sm text-white/55">
                Covers: troubleshooting · springs · openers · cables · panels · maintenance · cold weather · insurance · noise · and more.
              </p>
            </>
          }
        />

        <div className="bg-offwhite py-16 lg:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {[
              { title: "Troubleshooting & General Questions", items: UNIVERSAL_FAQS, html: true },
              { title: "Pacific Northwest & Local Service Questions", items: LOCAL_FAQS, html: false },
            ].map((group, gi) => (
              <FadeIn key={group.title} delay={gi * 0.05}>
                <h2 className="text-2xl lg:text-3xl font-bold text-navy leading-tight mb-6">{group.title}</h2>
                {/* Native <details>: every answer is in the HTML for search engines and AI assistants */}
                <div className="space-y-3">
                  {group.items.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-slate-200/80 bg-white open:border-gold/40 open:shadow-[0_12px_32px_-18px_rgba(13,22,34,0.25)] transition-colors"
                    >
                      <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-5 cursor-pointer list-none font-semibold text-navy text-base lg:text-lg [&::-webkit-details-marker]:hidden">
                        {faq.question}
                        <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 text-navy transition-all duration-300 group-open:rotate-45 group-open:bg-gold group-open:text-navy-deep" aria-hidden="true">
                          <Plus size={16} strokeWidth={2.5} />
                        </span>
                      </summary>
                      {group.html ? (
                        <div
                          className="px-5 sm:px-6 pb-6 text-slate-600 leading-relaxed [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:decoration-gold [&_a]:decoration-2 [&_a]:underline-offset-4 [&_strong]:text-navy"
                          dangerouslySetInnerHTML={{ __html: faq.answer }}
                        />
                      ) : (
                        <p className="px-5 sm:px-6 pb-6 text-slate-600 leading-relaxed">{faq.answer}</p>
                      )}
                    </details>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <CtaBand
          id="local-faq-cta"
          title="Have a specific question about your neighborhood?"
          body="We've likely worked on a home just down the street from you. Contact us for a local expert's opinion."
          callLabel="Call Now"
          linkTo="/contact"
          linkLabel="Request an Estimate"
          surface="white"
        />
      </main>
    </>
  );
}
