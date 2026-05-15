import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Instagram, Menu, X } from "lucide-react";

const navLinks = [
  { to: "/collections", label: "Collections" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/book", label: "Book a Consultation" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-noir/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <Link
          to="/"
          className="font-display italic text-2xl lg:text-[26px] text-ivory tracking-tight"
          onClick={() => setOpen(false)}
        >
          Silhouettes <span className="text-gold">by</span> Simii
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[11px] uppercase tracking-[0.24em] text-ivory/85 hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href="https://instagram.com/silhouettesbysimii"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-ivory/85 hover:text-gold transition-colors"
          >
            <Instagram className="size-4" strokeWidth={1.4} />
          </a>
          <Link to="/book" className="btn-gold !py-3 !px-6 !text-[10px]">
            Book Now
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="lg:hidden text-ivory min-h-11 min-w-11 inline-flex items-center justify-center"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`lg:hidden fixed inset-0 top-20 bg-noir transition-opacity duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-start gap-8 px-8 pt-16">
          {navLinks.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-display italic text-4xl text-ivory hover:text-gold transition-colors"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.5s cubic-bezier(0.22,1,0.36,1) ${0.1 + i * 0.08}s`,
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://instagram.com/silhouettesbysimii"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-3 text-gold text-sm tracking-[0.2em] uppercase"
          >
            <Instagram className="size-4" /> @silhouettesbysimii
          </a>
        </div>
      </div>
    </header>
  );
}
