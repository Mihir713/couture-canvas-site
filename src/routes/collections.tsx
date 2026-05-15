import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import lehenga from "@/assets/collection-lehenga.jpg";
import sherwani from "@/assets/collection-sherwani.jpg";
import suit from "@/assets/collection-suit.jpg";
import kurta from "@/assets/collection-kurta.jpg";
import women from "@/assets/collection-women.jpg";
import accessories from "@/assets/collection-accessories.jpg";
import ctaFabric from "@/assets/cta-fabric.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Silhouettes by Simii" },
      { name: "description", content: "Explore our bespoke collections — sherwani, lehenga, suits, kurta-pajama, and women's wedding wear, custom-made in Brampton." },
      { property: "og:title", content: "The Collections — Silhouettes by Simii" },
      { property: "og:description", content: "Couture-level South Asian fashion, made to measure." },
      { property: "og:url", content: "/collections" },
    ],
    links: [{ rel: "canonical", href: "/collections" }],
  }),
  component: CollectionsPage,
});

type Cat = "All" | "Men's" | "Women's" | "Bridal" | "Formal" | "Ethnic";

const items: { img: string; name: string; cat: Exclude<Cat, "All">[] }[] = [
  { img: sherwani, name: "Royal Ivory Sherwani", cat: ["Men's", "Bridal"] },
  { img: lehenga, name: "Crimson Bridal Lehenga", cat: ["Women's", "Bridal"] },
  { img: suit, name: "Midnight Three-Piece Suit", cat: ["Men's", "Formal"] },
  { img: kurta, name: "Blush Kurta-Pajama", cat: ["Men's", "Ethnic"] },
  { img: women, name: "Emerald Party Lehenga", cat: ["Women's", "Ethnic"] },
  { img: accessories, name: "Embroidered Juti & Cuffs", cat: ["Men's", "Ethnic"] },
  { img: lehenga, name: "Heritage Bridal Set", cat: ["Women's", "Bridal"] },
  { img: sherwani, name: "Velvet Wedding Sherwani", cat: ["Men's", "Bridal"] },
  { img: suit, name: "Tailored Tuxedo", cat: ["Men's", "Formal"] },
  { img: women, name: "Saree Couture", cat: ["Women's", "Ethnic"] },
  { img: kurta, name: "Festive Kurta Set", cat: ["Men's", "Ethnic"] },
  { img: accessories, name: "Bespoke Accessories", cat: ["Men's", "Women's"] },
];

const cats: Cat[] = ["All", "Men's", "Women's", "Bridal", "Formal", "Ethnic"];

function CollectionsPage() {
  const [active, setActive] = useState<Cat>("All");
  const filtered = active === "All" ? items : items.filter((i) => i.cat.includes(active as Exclude<Cat, "All">));

  return (
    <>
      <PageHero />
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-6 py-3 text-xs uppercase tracking-[0.24em] border transition-all ${
                  active === c
                    ? "bg-gold text-espresso border-gold"
                    : "border-gold/40 text-espresso hover:border-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {filtered.map((it, i) => (
              <motion.div
                key={`${active}-${i}`}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-noir">
                  <img src={it.img} alt={it.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <Link to="/book" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-gold">
                      Inquire <ArrowRight className="size-3" />
                    </Link>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="eyebrow !text-muted-foreground">{it.cat[0]}</p>
                  <h3 className="mt-2 font-display text-xl text-espresso">{it.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <Reveal className="mt-24 text-center max-w-2xl mx-auto">
            <p className="font-accent italic text-2xl lg:text-3xl text-espresso">
              Don't see what you're looking for? Let's create it together.
            </p>
            <div className="mt-8">
              <Link to="/book" className="btn-gold">Book a Consultation <ArrowRight className="size-4" /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function PageHero() {
  return (
    <section className="relative h-[60vh] min-h-[460px] flex items-end pb-16 overflow-hidden bg-noir">
      <img src={ctaFabric} alt="" className="absolute inset-0 size-full object-cover opacity-50 animate-ken-burns" />
      <div className="absolute inset-0 bg-gradient-to-t from-noir to-noir/30" />
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
        <p className="eyebrow">The Atelier</p>
        <h1 className="mt-4 font-display italic text-ivory text-5xl lg:text-8xl">The Collections</h1>
      </div>
    </section>
  );
}
