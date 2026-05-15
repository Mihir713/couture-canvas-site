import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-noir text-ivory">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Link to="/" className="font-display italic text-3xl">
              Silhouettes <span className="text-gold">by</span> Simii
            </Link>
            <p className="mt-6 text-sm text-ivory/60 leading-relaxed max-w-md">
              Bespoke South Asian fashion, crafted in Brampton. Custom-made with love — every piece tells a story.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href="https://instagram.com/silhouettesbysimii" target="_blank" rel="noreferrer" aria-label="Instagram" className="size-11 inline-flex items-center justify-center border border-border hover:bg-gold hover:text-noir transition-all">
                <Instagram className="size-4" strokeWidth={1.4} />
              </a>
              <a href="#" aria-label="Facebook" className="size-11 inline-flex items-center justify-center border border-border hover:bg-gold hover:text-noir transition-all">
                <Facebook className="size-4" strokeWidth={1.4} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow !text-gold">Explore</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li><Link to="/" className="text-ivory/70 hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/collections" className="text-ivory/70 hover:text-gold transition-colors">Collections</Link></li>
              <li><Link to="/gallery" className="text-ivory/70 hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="text-ivory/70 hover:text-gold transition-colors">About</Link></li>
              <li><Link to="/book" className="text-ivory/70 hover:text-gold transition-colors">Book a Consultation</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow !text-gold">Visit the Atelier</p>
            <ul className="mt-6 space-y-4 text-sm text-ivory/70">
              <li className="flex gap-3">
                <MapPin className="size-4 mt-0.5 text-gold shrink-0" strokeWidth={1.4} />
                <a href="https://maps.google.com/?q=2700+North+Park+Drive+Unit+18+Brampton+ON" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">
                  2700 North Park Drive, Unit 18<br />Brampton, ON
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 mt-0.5 text-gold shrink-0" strokeWidth={1.4} />
                <a href="tel:+14163993168" className="hover:text-gold transition-colors">+1 416-399-3168</a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 mt-0.5 text-gold shrink-0" strokeWidth={1.4} />
                <a href="mailto:silhouettesbysimii@gmail.com" className="hover:text-gold transition-colors">silhouettesbysimii@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-rule mt-16 mb-8 opacity-30" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p>© 2025 Silhouettes by Simii. All rights reserved. Brampton, Ontario.</p>
          <p className="font-accent italic text-gold/80">Custom-made with love. Every piece tells a story.</p>
        </div>
      </div>
    </footer>
  );
}
