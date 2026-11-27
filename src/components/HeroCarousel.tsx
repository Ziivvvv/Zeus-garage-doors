import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
// @ts-expect-error — swiper css module has no type declarations
import "swiper/css";
// @ts-expect-error — swiper css module has no type declarations
import "swiper/css/effect-fade";
// @ts-expect-error — swiper css module has no type declarations
import "swiper/css/pagination";
import { Phone, FileText, Tag } from "lucide-react";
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

export default function HeroCarousel() {
  return (
    <section className="relative h-[90vh] min-h-[600px] hero-swiper">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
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
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
              <div className="relative z-10 h-full flex items-center pb-16">
                <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
                  <p
                    className="animate-fade-up text-amber-400 font-semibold text-sm uppercase tracking-widest mb-4"
                    style={{ animationDelay: "0.2s" }}
                  >
                    Zeus Garage Doors
                  </p>
                  {i === 0 ? (
                    <h1
                      className="animate-fade-up font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-6 drop-shadow-lg"
                      style={{ textWrap: "balance", animationDelay: "0.35s", animationDuration: "0.7s" }}
                    >
                      {slide.headline}
                    </h1>
                  ) : (
                    <h2
                      className="animate-fade-up font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-6 drop-shadow-lg"
                      style={{ textWrap: "balance", animationDelay: "0.35s", animationDuration: "0.7s" }}
                    >
                      {slide.headline}
                    </h2>
                  )}
                  <p
                    className="animate-fade-up text-white/85 text-lg mb-8 max-w-xl drop-shadow"
                    style={{ animationDelay: "0.5s" }}
                  >
                    {slide.sub}
                  </p>
                  <div
                    className="animate-fade-up flex flex-col gap-4"
                    style={{ animationDelay: "0.65s" }}
                  >
                    <div className="flex flex-wrap gap-4">
                      <Link to="/quote" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-semibold shadow-lg transition-all active:scale-[0.97]">
                        <FileText size={18} /> Book Your Repair Now
                      </Link>
                      <a href="tel:+14254486443" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-semibold shadow-lg transition-all active:scale-[0.97]">
                        <Phone size={18} /> Call 425-448-6443 (Emergency Service Available)
                      </a>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 self-start">
                      <Tag size={12} className="text-gold flex-shrink-0" />
                      <span className="text-gold-light text-xs font-semibold tracking-wide">
                        10% OFF for First-Time Customers — mention this offer when booking
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
