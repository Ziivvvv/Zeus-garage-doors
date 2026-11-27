import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { Phone, ArrowRight, Tag, ShieldCheck, BadgeCheck, Clock, MapPin, Siren } from "lucide-react";
import { Link } from "react-router-dom";
import hero1 from "@/assets/hero-1.webp";
import hero2 from "@/assets/hero-2.webp";
// Centre 9:16 crops of the same photos: on a portrait phone, object-cover shows only this strip anyway
import hero1Mobile from "@/assets/hero-1-mobile.webp";
import hero2Mobile from "@/assets/hero-2-mobile.webp";

const slides = [
  { img: hero1, mobileImg: hero1Mobile, headline: "Kirkland & Eastside's Trusted Garage Door Repair", sub: "Same-day emergency service across Kirkland, Bellevue & Mercer Island." },
  { img: hero2, mobileImg: hero2Mobile, headline: "Premium Garage Door Installation & Repair", sub: "Certified technicians. LiftMaster, Amarr & Clopay specialist." },
];

const TRUST = [
  { icon: ShieldCheck, text: "Licensed, bonded & insured" },
  { icon: BadgeCheck, text: "5-year parts & labor warranty" },
  { icon: Clock, text: "Same-day service" },
];

export default function HeroCarousel() {
  return (
    <section className="relative h-[700px] sm:h-[660px] lg:h-[calc(100vh-120px)] lg:min-h-[640px] lg:max-h-[860px] bg-navy-deep hero-swiper">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full w-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full w-full">
              {/* Only the first slide is visible on load; the second must not compete with it for bandwidth */}
              <picture>
                <source media="(max-width: 767px)" srcSet={slide.mobileImg} />
                <img
                  src={slide.img}
                  alt={slide.headline}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "low"}
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </picture>
              {/* Dark on the text side so the copy reads cleanly; the photo stays visible on the right */}
              <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/75 to-navy-deep/20" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-navy-deep/40" aria-hidden="true" />

              <div className="relative z-10 h-full flex items-center pb-10">
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-2xl">
                    <p
                      className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-inset ring-white/15 backdrop-blur-md px-3.5 py-1.5 text-[13px] font-medium text-white/90 mb-6"
                      style={{ animationDelay: "0.1s" }}
                    >
                      <MapPin size={14} className="text-gold" aria-hidden="true" />
                      Zeus Garage Doors · Kirkland, WA
                    </p>
                    {i === 0 ? (
                      <h1
                        className="animate-fade-up text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-7xl font-extrabold text-white tracking-[-0.035em] mb-6"
                        style={{ animationDelay: "0.2s", animationDuration: "0.7s" }}
                      >
                        {slide.headline}
                      </h1>
                    ) : (
                      <h2
                        className="animate-fade-up text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-7xl font-extrabold text-white tracking-[-0.035em] mb-6"
                        style={{ animationDelay: "0.2s", animationDuration: "0.7s" }}
                      >
                        {slide.headline}
                      </h2>
                    )}
                    <p
                      className="animate-fade-up text-white/75 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
                      style={{ animationDelay: "0.35s" }}
                    >
                      {slide.sub}
                    </p>

                    <div
                      className="animate-fade-up flex flex-col sm:flex-row gap-3 mb-8"
                      style={{ animationDelay: "0.5s" }}
                    >
                      <Link to="/quote" className="btn btn-gold btn-lg">
                        Book Your Repair Now <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                      <a href="tel:+14254486443" className="btn btn-glass btn-lg" aria-label="Call 425-448-6443 — emergency service available">
                        <Phone size={18} aria-hidden="true" /> Call 425-448-6443
                      </a>
                    </div>

                    <div className="animate-fade-up space-y-4" style={{ animationDelay: "0.65s" }}>
                      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
                        {TRUST.map(({ icon: Icon, text }) => (
                          <li key={text} className="flex items-center gap-1.5">
                            <Icon size={16} className="text-gold shrink-0" aria-hidden="true" />
                            {text}
                          </li>
                        ))}
                      </ul>
                      <p className="inline-flex items-center gap-2 rounded-full bg-gold/15 ring-1 ring-inset ring-gold/35 px-3.5 py-1.5 text-[13px] font-medium text-gold-light">
                        <Tag size={13} className="shrink-0" aria-hidden="true" />
                        <span>
                          10% off for first-time customers<span className="hidden sm:inline"> — mention this offer when booking</span>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Service hours card — wide screens only, where it sits clear of the headline */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden xl:block">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-end px-8 pb-10">
          <aside
            className="pointer-events-auto card-glass w-80 p-6 text-white animate-fade-up"
            style={{ animationDelay: "0.8s" }}
            aria-label="Service hours"
          >
            <p className="text-gold text-xs font-semibold uppercase tracking-[0.18em]">Service hours</p>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-white/65">Sunday – Thursday</dt>
                <dd className="font-semibold">6 AM – 10 PM</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/65">Friday</dt>
                <dd className="font-semibold">6 AM – 6 PM</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/65">Saturday</dt>
                <dd className="text-white/50">Closed</dd>
              </div>
            </dl>
            <p className="mt-5 flex gap-2.5 rounded-xl bg-white/[0.06] ring-1 ring-inset ring-white/10 p-3.5 text-[13px] leading-snug text-white/75">
              <Siren size={16} className="mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
              Night emergency dispatch available Sun–Thu after hours.
            </p>
            <a href="tel:+14254486443" className="btn btn-gold w-full mt-5">
              <Phone size={17} aria-hidden="true" /> 425-448-6443
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
