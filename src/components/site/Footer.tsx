import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-surface relative overflow-hidden">
      <div className="bg-mesh bg-noise">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-10">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="font-display text-5xl md:text-6xl leading-[0.95] text-balance">
                Every detail.<br />
                <span className="text-brass italic font-serif">Every degree.</span>
              </h2>
              <p className="mt-6 text-surface/70 max-w-md">
                Orbit 360 delivers experience-first home inspections across Tampa Bay — built on decades
                of construction expertise and modern reporting.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 pill bg-brass text-ink pl-6 pr-3 py-3 font-medium hover:bg-brass-soft transition-colors"
              >
                Schedule an inspection
                <span className="h-9 w-9 rounded-full bg-ink text-brass flex items-center justify-center">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-10 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">Explore</p>
                <ul className="space-y-3 text-surface/80">
                  <li><Link to="/services">Services</Link></li>
                  <li><Link to="/pricing">Pricing</Link></li>
                  <li><Link to="/calculator">Estimate</Link></li>
                  <li><Link to="/blog">Journal</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">Studio</p>
                <ul className="space-y-3 text-surface/80">
                  <li><Link to="/about">About</Link></li>
                  <li><Link to="/faq">FAQ</Link></li>
                  <li><Link to="/dashboard">Client portal</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-brass mb-4">Contact</p>
                <ul className="space-y-3 text-surface/80">
                  <li>Tampa, Florida</li>
                  <li>(813) 360-0000</li>
                  <li>hello@orbit360.com</li>
                  <li>Mon–Sat · 7am–7pm</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-20 rounded-[2rem] p-6 md:p-8 glass flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brass">Trusted statewide</p>
              <p className="mt-2 font-display text-2xl">Licensed · Insured · InterNACHI Certified</p>
            </div>
            <div className="flex gap-3">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="h-11 w-11 rounded-full glass flex items-center justify-center hover:bg-brass hover:text-ink transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between text-xs text-surface/60">
            <p>© {new Date().getFullYear()} Orbit 360 Home Inspections. All rights reserved.</p>
            <div className="rounded-full px-4 py-2 bg-gradient-to-r from-brass/30 via-ink-soft to-ink-soft border border-brass/30 text-surface/80">
              Designed by <span className="text-brass font-medium">The Vision AI</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
