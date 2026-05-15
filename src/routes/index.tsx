import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useInView, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  Instagram, ArrowRight, MapPin, Phone, Languages, Star,
  Scissors, Crown, Heart, ChevronLeft, ChevronRight,
} from "lucide-react";
import heroSherwani from "@/assets/hero-sherwani.jpg";
import lehenga from "@/assets/collection-lehenga.jpg";
import sherwani from "@/assets/collection-sherwani.jpg";
import suit from "@/assets/collection-suit.jpg";
import kurta from "@/assets/collection-kurta.jpg";
import women from "@/assets/collection-women.jpg";
import accessories from "@/assets/collection-accessories.jpg";
import ctaFabric from "@/assets/cta-fabric.jpg";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Silhouettes by Simii — Bespoke South Asian Fashion · Brampton" },
      { name: "description", content: "Luxury custom sherwani, lehenga, suits, and bridal wear — made to measure in Brampton, Ontario." },
      { property: "og:title", content: "Silhouettes by Simii — Bespoke South Asian Fashion" },
      { property: "og:description", content: "Tailored elegance, uniquely you." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const collections = [
  { img: sherwani, title: "Sherwani", tag: "Men's Wedding Wear", span: "lg:row-span-2" },
  { img: lehenga, title: "Bridal Lehenga", tag: "Bridal Collections", span: "lg:row-span-2" },
  { img: suit, title: "Custom Suits", tag: "Formal & Party Suits", span: "" },
  { img: kurta, title: "Kurta-Pajama", tag: "Ethnic Casual Wear", span: "" },
  { img: women, title: "Women's Occasion Wear", tag: "Party & Event Looks", span: "" },
  { img: accessories, title: "Accessories", tag: "Customized Shoes & More", span: "" },
];

const testimonials = [
  { q: "The sherwani Simii made for my wedding was beyond anything I imagined. Every guest asked where it was from. Truly masterful work.", n: "Arjun S.", c: "Brampton" },
  { q: "My bridal lehenga was everything — the embroidery, the fit, the color. I cried when I saw it. Thank you Silhouettes by Simii.", n: "Priya K.", c: "Mississauga" },
  { q: "I've had suits made in India, Pakistan, and the UK. Nothing comes close to what Simii does right here in Brampton.", n: "Harpreet M.", c: "Vaughan" },
];

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Difference />
      <Collections />
      <Process />
      <SocialProof />
      <Testimonials />
      <BookingCTA />
      <ContactStrip />
    </>
  );
}

function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-noir">
      <div className="absolute inset-0 animate-ken-burns">
        <img src={heroSherwani} alt="Hand-embroidered sherwani by Silhouettes by Simii" className="size-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-noir/30 to-noir/85" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="eyebrow !text-gold">
          Bespoke South Asian Fashion · Brampton, ON
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.5 }}
          className="mt-6 font-display italic text-ivory text-[44px] sm:text-6xl lg:text-[88px] leading-[1.05] max-w-5xl"
        >
          Where Tradition <br className="hidden sm:block" />Meets Couture
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 max-w-xl text-base sm:text-lg text-ivory/80 font-light leading-relaxed"
        >
          Custom sherwani, lehenga, suits & bridal wear — made to measure, made for you.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.05 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link to="/book" className="btn-gold">Book a Consultation <ArrowRight className="size-4" /></Link>
          <Link to="/collections" className="btn-ghost-light">View Our Collections</Link>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-10 left-6 lg:left-12 hidden md:flex flex-col items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.32em] text-ivory/60 [writing-mode:vertical-rl] rotate-180">Scroll</span>
        <div className="relative h-16 w-px bg-ivory/30 overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 h-6 bg-gold"
            animate={{ y: [-24, 64] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Instagram badge */}
      <a
        href="https://instagram.com/silhouettesbysimii" target="_blank" rel="noreferrer"
        className="absolute bottom-10 right-6 lg:right-12 hidden md:flex items-center gap-3 px-4 py-3 bg-noir/60 backdrop-blur-md border border-gold/30 hover:border-gold transition-colors"
      >
        <Instagram className="size-4 text-gold" strokeWidth={1.4} />
        <div className="text-left">
          <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/70">14K followers</p>
          <p className="text-xs text-ivory">@silhouettesbysimii</p>
        </div>
      </a>
    </section>
  );
}

function Difference() {
  const items = [
    { Icon: Scissors, title: "Made to Measure", body: "Every stitch is cut to your exact measurements. No off-the-rack. No compromises." },
    { Icon: Crown, title: "Heritage Meets Modern", body: "We blend centuries-old South Asian craft with contemporary fashion design." },
    { Icon: Heart, title: "14,000 Satisfied Clients", body: "Our Instagram community of 14K speaks to the trust our clients place in us." },
  ];
  return (
    <section className="bg-ivory py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <p className="eyebrow">Why Choose Us</p>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="mt-6 font-display italic text-4xl lg:text-6xl text-espresso">
            "Crafted with Intention.<br />Worn with Pride."
          </h2>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-3 gap-6 lg:gap-8">
          {items.map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <div className="group relative h-full bg-noir text-ivory p-10 lg:p-12 border border-gold/20 transition-all duration-500 hover:border-gold hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgba(201,168,76,0.35)]">
                <div className="size-14 border border-gold/40 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-noir transition-all duration-500">
                  <Icon className="size-6" strokeWidth={1.2} />
                </div>
                <h3 className="mt-8 font-display text-3xl">{title}</h3>
                <p className="mt-5 text-ivory/65 leading-relaxed">{body}</p>
                <span className="absolute top-6 right-6 font-display italic text-gold/30 text-2xl">0{i + 1}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section className="bg-noir text-ivory py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <p className="eyebrow">The Atelier</p>
            <h2 className="mt-4 font-display italic text-5xl lg:text-7xl">The Collections</h2>
          </div>
          <Link to="/collections" className="text-sm uppercase tracking-[0.24em] text-gold inline-flex items-center gap-2 hover:gap-4 transition-all">
            Explore All <ArrowRight className="size-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[280px] gap-5">
          {collections.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05} className={c.span}>
              <Link to="/collections" className="group relative block h-full min-h-[420px] overflow-hidden">
                <img src={c.img} alt={c.title} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 p-7 lg:p-8 flex flex-col justify-end">
                  <p className="eyebrow !text-gold">{c.tag}</p>
                  <h3 className="mt-3 font-display italic text-3xl lg:text-4xl text-ivory group-hover:text-gold transition-colors">{c.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-ivory/70 group-hover:text-gold transition-all">
                    Discover <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Book a Consultation", d: "Tell us your vision, occasion, and style preferences." },
    { n: "02", t: "Measurements & Design", d: "We take precise measurements and design your custom piece." },
    { n: "03", t: "Crafting Your Garment", d: "Skilled artisans bring your design to life stitch by stitch." },
    { n: "04", t: "Perfect Fit Delivery", d: "Try on, refine, and walk out looking like royalty." },
  ];
  return (
    <section className="bg-ivory py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">The Process</p>
          <h2 className="mt-4 font-display italic text-4xl lg:text-6xl text-espresso">
            Your Journey to the Perfect Fit
          </h2>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 relative">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="relative">
                <span className="font-display italic text-gold text-7xl lg:text-8xl leading-none">{s.n}</span>
                {i < steps.length - 1 && (
                  <span className="hidden lg:block absolute top-10 left-[140px] right-[-30px] h-px bg-gradient-to-r from-gold/60 to-gold/0" />
                )}
                <h3 className="mt-6 font-display text-2xl text-espresso">{s.t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed text-sm">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const tiles = [lehenga, sherwani, women, suit, kurta, accessories];
  return (
    <section className="bg-noir text-ivory py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal className="text-center">
          <p className="eyebrow">Social Proof</p>
          <h2 className="mt-4 font-display italic text-4xl lg:text-6xl">"14,000 Followers Can't Be Wrong"</h2>
          <p className="mt-6 text-ivory/65 max-w-xl mx-auto">
            Join our community of clients who chose bespoke. Follow us @silhouettesbysimii.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              ["14K", "Followers"], ["913", "Posts"], ["130", "Following"],
            ].map(([n, l]) => (
              <span key={l} className="px-5 py-2 border border-gold/40 text-sm">
                <span className="text-gold font-medium">{n}</span> <span className="text-ivory/60">{l}</span>
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {tiles.map((t, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <a href="https://instagram.com/silhouettesbysimii" target="_blank" rel="noreferrer" className="group relative aspect-square block overflow-hidden">
                <img src={t} alt="Instagram post" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/80 transition-all duration-500 flex items-center justify-center text-noir opacity-0 group-hover:opacity-100">
                  <Instagram className="size-7" strokeWidth={1.4} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a href="https://instagram.com/silhouettesbysimii" target="_blank" rel="noreferrer" className="btn-gold">
            <Instagram className="size-4" /> Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, []);
  const t = testimonials[i];
  return (
    <section className="bg-noir text-ivory py-28 lg:py-40 border-t border-gold/15">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="eyebrow">Client Stories</p>
          <h2 className="mt-4 font-display italic text-4xl lg:text-6xl text-gold">What Our Clients Say</h2>
        </Reveal>

        <div className="mt-16 relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex justify-center gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-accent italic text-2xl lg:text-3xl leading-relaxed text-ivory/90">
                "{t.q}"
              </p>
              <p className="mt-8 text-sm uppercase tracking-[0.24em] text-gold">
                {t.n} <span className="text-ivory/40">— {t.c}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button onClick={() => setI((p) => (p - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial" className="size-11 border border-gold/40 inline-flex items-center justify-center text-gold hover:bg-gold hover:text-noir transition-all">
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={`h-1 transition-all ${i === k ? "w-8 bg-gold" : "w-4 bg-gold/30"}`} />
            ))}
          </div>
          <button onClick={() => setI((p) => (p + 1) % testimonials.length)} aria-label="Next testimonial" className="size-11 border border-gold/40 inline-flex items-center justify-center text-gold hover:bg-gold hover:text-noir transition-all">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function BookingCTA() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <img src={ctaFabric} alt="Hand-embroidered fabric detail" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-noir/75" />
      <div className="relative text-center px-6 max-w-3xl">
        <Reveal>
          <h2 className="font-display italic text-4xl lg:text-6xl text-ivory leading-[1.1]">
            Your Perfect Outfit Starts<br />with One Conversation
          </h2>
          <p className="mt-6 text-ivory/75 max-w-xl mx-auto">
            Every piece we create begins with understanding you — your style, your occasion, your story.
          </p>
          <div className="mt-10">
            <Link to="/book" className="btn-gold">Book Your Free Consultation <ArrowRight className="size-4" /></Link>
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.24em] text-ivory/50">
            In-store appointments · 2700 North Park Drive, Unit 18, Brampton, ON
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ContactStrip() {
  const items = [
    { Icon: MapPin, label: "Visit", value: "2700 North Park Drive, Unit 18, Brampton, ON", href: "https://maps.google.com/?q=2700+North+Park+Drive+Unit+18+Brampton+ON" },
    { Icon: Phone, label: "Call", value: "+1 416-399-3168", href: "tel:+14163993168" },
    { Icon: Languages, label: "Languages", value: "English · Hindi · Punjabi" },
  ];
  return (
    <section className="bg-ivory py-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid md:grid-cols-3 gap-10">
        {items.map(({ Icon, label, value, href }) => (
          <div key={label} className="flex flex-col items-center text-center md:items-start md:text-left gap-3">
            <div className="size-12 border border-gold/40 flex items-center justify-center text-gold">
              <Icon className="size-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow">{label}</p>
            {href ? (
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-espresso hover:text-gold transition-colors">{value}</a>
            ) : (
              <p className="text-espresso">{value}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
