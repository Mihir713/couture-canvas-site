import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import lehenga from "@/assets/collection-lehenga.jpg";
import sherwani from "@/assets/collection-sherwani.jpg";
import suit from "@/assets/collection-suit.jpg";
import kurta from "@/assets/collection-kurta.jpg";
import women from "@/assets/collection-women.jpg";
import accessories from "@/assets/collection-accessories.jpg";
import hero from "@/assets/hero-sherwani.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Silhouettes by Simii" },
      { name: "description", content: "A visual archive of bespoke garments crafted at Silhouettes by Simii in Brampton, Ontario." },
      { property: "og:title", content: "Gallery — Silhouettes by Simii" },
      { property: "og:description", content: "Sherwani, lehenga, suits, kurta and accessories — handmade in Brampton." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

type Cat = "All" | "Sherwani" | "Lehenga" | "Suits" | "Kurta" | "Accessories";

const items: { img: string; cat: Exclude<Cat, "All">; name: string }[] = [
  { img: hero, cat: "Sherwani", name: "Embroidered Maroon Sherwani" },
  { img: lehenga, cat: "Lehenga", name: "Crimson Bridal Lehenga" },
  { img: sherwani, cat: "Sherwani", name: "Royal Ivory Sherwani" },
  { img: suit, cat: "Suits", name: "Midnight Three-Piece" },
  { img: women, cat: "Lehenga", name: "Emerald Party Lehenga" },
  { img: kurta, cat: "Kurta", name: "Blush Kurta-Pajama" },
  { img: accessories, cat: "Accessories", name: "Embroidered Juti" },
  { img: lehenga, cat: "Lehenga", name: "Heritage Bridal Set" },
  { img: sherwani, cat: "Sherwani", name: "Velvet Wedding Sherwani" },
  { img: suit, cat: "Suits", name: "Tailored Tuxedo" },
  { img: women, cat: "Lehenga", name: "Saree Couture" },
  { img: kurta, cat: "Kurta", name: "Festive Kurta Set" },
];

const cats: Cat[] = ["All", "Sherwani", "Lehenga", "Suits", "Kurta", "Accessories"];

function GalleryPage() {
  const [active, setActive] = useState<Cat>("All");
  const [open, setOpen] = useState<number | null>(null);
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((p) => (p === null ? null : (p + 1) % filtered.length));
      if (e.key === "ArrowLeft") setOpen((p) => (p === null ? null : (p - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered.length]);

  return (
    <>
      <section className="bg-noir text-ivory pt-32 lg:pt-40 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <p className="eyebrow">The Archive</p>
          <h1 className="mt-4 font-display italic text-5xl lg:text-8xl">Gallery</h1>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.24em] border transition-all ${
                  active === c ? "bg-gold text-noir border-gold" : "border-gold/30 text-ivory hover:border-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-noir pb-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 lg:gap-5 [column-fill:_balance]">
            {filtered.map((it, i) => (
              <motion.button
                key={`${active}-${i}`}
                onClick={() => setOpen(i)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.04 }}
                className={`group relative w-full mb-4 lg:mb-5 break-inside-avoid overflow-hidden block ${
                  i % 5 === 0 ? "aspect-[3/5]" : i % 4 === 0 ? "aspect-[4/3]" : "aspect-[3/4]"
                }`}
              >
                <img src={it.img} alt={it.name} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-noir/60 transition-all duration-500 flex items-end p-5 opacity-0 group-hover:opacity-100">
                  <p className="font-display italic text-gold text-xl">{it.name}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-noir/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpen(null)}
          >
            <button aria-label="Close" onClick={() => setOpen(null)} className="absolute top-6 right-6 size-12 inline-flex items-center justify-center text-ivory hover:text-gold border border-gold/30">
              <X className="size-5" />
            </button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((p) => (p! - 1 + filtered.length) % filtered.length); }} className="absolute left-6 top-1/2 -translate-y-1/2 size-12 inline-flex items-center justify-center text-ivory hover:text-gold border border-gold/30">
              <ChevronLeft className="size-5" />
            </button>
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((p) => (p! + 1) % filtered.length); }} className="absolute right-6 top-1/2 -translate-y-1/2 size-12 inline-flex items-center justify-center text-ivory hover:text-gold border border-gold/30">
              <ChevronRight className="size-5" />
            </button>
            <motion.div key={open} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-5xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <img src={filtered[open].img} alt={filtered[open].name} className="max-h-[78vh] w-auto object-contain" />
              <p className="mt-4 text-center font-accent italic text-ivory text-lg">
                {filtered[open].name} <span className="text-ivory/50">— Made at Silhouettes by Simii, Brampton</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
