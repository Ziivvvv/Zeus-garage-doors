const brands: { name: string; url: string; logo: string; alt: string }[] = [
  {
    name: "LiftMaster",
    url: "https://www.liftmaster.com/",
    logo: "/liftmaster-garage-door-opener-logo.webp",
    alt: "LiftMaster garage door opener brand logo - Zeus Garage Doors Washington",
  },
  {
    name: "Genie",
    url: "https://www.geniecompany.com/",
    logo: "/genie-garage-door-openers-logo.webp",
    alt: "Genie garage door openers logo - Zeus Garage Doors WA",
  },
  {
    name: "Amarr",
    url: "https://www.amarr.com/",
    logo: "/amarr-residential-garage-doors-logo.webp",
    alt: "Amarr residential garage doors logo - Zeus Garage Doors",
  },
  {
    name: "Clopay",
    url: "https://www.clopaydoor.com/",
    logo: "/clopay-garage-doors-logo.webp",
    alt: "Clopay garage doors logo - Zeus Garage Doors Washington",
  },
  {
    name: "Craftsman",
    url: "https://www.craftsman.com/",
    logo: "/craftsman-garage-door-opener-logo.webp",
    alt: "Craftsman garage door opener logo - Zeus Garage Doors",
  },
  {
    name: "Wayne Dalton",
    url: "https://www.wayne-dalton.com/",
    logo: "/wayne-dalton-garage-doors-logo.webp",
    alt: "Wayne Dalton garage doors logo - Washington State",
  },
];

function BrandLogo({ url, logo, alt, hidden }: { url: string; logo: string; alt: string; hidden: boolean }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      // Only the first copy is real content; the repeats exist for the seamless loop
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      // The logos are solid colour badges, so they stay in colour (greyed out they read as grey boxes)
      className="flex-shrink-0 mx-6 lg:mx-9 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100"
    >
      <img
        src={logo}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-9 lg:h-10 w-auto object-contain rounded-md"
      />
    </a>
  );
}

export default function TrustMarquee() {
  const doubled = [...brands, ...brands, ...brands, ...brands];
  return (
    <section className="py-12 lg:py-14 bg-white border-y border-slate-200/70" aria-labelledby="brands-heading">
      <p id="brands-heading" className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-8">
        Brands we install &amp; service
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex items-center animate-marquee" style={{ width: "max-content" }}>
          {doubled.map((b, i) => (
            <BrandLogo key={i} url={b.url} logo={b.logo} alt={b.alt} hidden={i >= brands.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
