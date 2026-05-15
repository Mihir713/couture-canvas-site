import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import tailor from "@/assets/about-tailor.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Silhouettes by Simii" },
      { name: "description", content: "Born from a passion for precision and South Asian heritage, Silhouettes by Simii crafts bespoke couture in Brampton, Ontario." },
      { property: "og:title", content: "About — Silhouettes by Simii" },
      { property: "og:description", content: "The art of bespoke. Brampton's premier South Asian couture house." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const services = [
  "Custom Suits & Tuxedos",
  "Sherwani — Men's Wedding Wear",
  "Bridal Lehenga",
  "Kurta-Pajama Sets",
  "Women's Wedding Outfits",
  "Party & Occasion Wear",
  "Designer Formal Wear",
  "Customized Shoes & Accessories",
];

function AboutPage() {
  return (
    <>
      <section className="bg-ivory pt-32 lg:pt-40 pb-20 lg:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={tailor} alt="The atelier at work" className="size-full object-cover" />
              <div className="absolute inset-0 ring-1 ring-gold/20" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow">Our Story</p>
            <h1 className="mt-4 font-display italic text-5xl lg:text-7xl text-espresso leading-[1.05]">
              The Art of Bespoke
            </h1>
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Silhouettes by Simii was born from a passion for precision and a deep love of South Asian heritage. Founded in Brampton, Ontario, we serve clients across the GTA who demand more than what off-the-rack fashion can offer.
              </p>
              <p>
                Every garment we create is a collaboration — between your vision and our craft. We blend centuries-old techniques with contemporary design to make pieces that are unmistakably yours.
              </p>
              <p className="text-espresso">
                We speak your language — literally. <span className="text-gold">English, Hindi, and Punjabi.</span>
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3">
              {services.map((s) => (
                <div key={s} className="flex items-start gap-3 text-sm text-espresso">
                  <Check className="size-4 mt-0.5 text-gold shrink-0" strokeWidth={2} />
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link to="/book" className="btn-gold">Book a Consultation <ArrowRight className="size-4" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Stats />
    </>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

function Stats() {
  const stats = [
    { v: 14000, s: "+", l: "Instagram Followers" },
    { v: 913, s: "", l: "Instagram Posts" },
    { v: 500, s: "+", l: "Happy Clients" },
    { v: 100, s: "%", l: "Custom Made" },
  ];
  return (
    <section className="bg-noir text-ivory py-24 lg:py-32 border-t border-gold/15">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {stats.map((st) => (
          <div key={st.l} className="text-center">
            <p className="font-display italic text-gold text-5xl lg:text-7xl">
              <Counter to={st.v} suffix={st.s} />
            </p>
            <div className="gold-rule mx-auto mt-4 w-12" />
            <p className="mt-4 text-xs uppercase tracking-[0.24em] text-ivory/60">{st.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
