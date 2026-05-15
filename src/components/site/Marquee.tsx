const items = [
  "Custom Suits",
  "Bridal Lehenga",
  "Sherwani",
  "Kurta-Pajama",
  "Wedding Wear",
  "Tailored to Perfection",
  "Bespoke Luxury",
  "Brampton's Premier Boutique",
];

export function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="bg-gold text-espresso overflow-hidden border-y border-espresso/10">
      <div className="flex animate-marquee whitespace-nowrap py-5">
        {loop.map((it, i) => (
          <span key={i} className="flex items-center mx-8 text-sm tracking-[0.28em] uppercase font-medium">
            {it}
            <span className="ml-16 inline-block size-1.5 rotate-45 bg-espresso/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
