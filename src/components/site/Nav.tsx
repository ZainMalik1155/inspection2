import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
  { to: "/calculator", label: "Estimate" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Solid ink chrome on light pages OR after scroll — guarantees contrast everywhere.
  const solid = variant === "light" || scrolled;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(96%,1200px)]"
    >
      <div
        className={`${solid ? "bg-ink text-surface border border-white/10 shadow-elevated" : "glass text-surface"} pill flex items-center justify-between pl-3 pr-2 py-2 transition-colors duration-300`}
      >
        <Link to="/" className="flex items-center gap-3 pr-4 group">
          <span className="relative h-9 w-9 rounded-full bg-brass flex items-center justify-center overflow-hidden shadow-brass">
            <span className="absolute inset-0.5 rounded-full bg-ink" />
            <span className="relative font-display text-brass text-[15px]">O</span>
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-[15px] tracking-tight">Orbit 360</span>
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">Inspections</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm">
          {links.map((l) => {
            const active = location.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`pill px-4 py-2 transition-colors ${
                  active ? "bg-brass text-surface" : "text-surface/80 hover:bg-white/10 hover:text-surface"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden sm:inline-flex pill bg-brass text-surface px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Schedule
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen((s) => !s)}
            className="lg:hidden h-10 w-10 rounded-full flex items-center justify-center hover:bg-white/10 text-surface"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 bg-ink text-surface rounded-3xl p-4 lg:hidden border border-white/10 shadow-elevated"
        >
          <div className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl hover:bg-white/10 text-sm"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
