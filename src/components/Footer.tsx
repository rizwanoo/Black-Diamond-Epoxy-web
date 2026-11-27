import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND } from '../data/brandData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#25282D] text-[#C2C8CE] border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Large Official Brand Crest & Bio */}
          <div className="lg:col-span-5 space-y-6">
            <Link
              to="/"
              className="inline-flex items-center gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#356DD8]"
            >
              <img
                src={BRAND.logoSrc}
                alt="Black Diamond Epoxy Design Crest"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0"
              />
              <div>
                <p className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  BLACK DIAMOND EPOXY
                </p>
                <p className="text-xs tracking-[0.12em] uppercase text-[#C2A16A] mt-1">
                  {BRAND.handle} · {BRAND.category}
                </p>
              </div>
            </Link>

            <p className="text-sm sm:text-base text-[#C2C8CE] leading-relaxed max-w-md">
              Professional Epoxy Work · Epoxy with Flakes · Metallic Epoxy Designs ·
              Cement Grinding · Garages, Homes, Backyards &amp; Mancaves.
            </p>

            <div>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-editorial text-white hover:text-[#C2A16A]"
              >
                <Instagram className="w-4 h-4" />
                <span>DM Us for More Information</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Columns (Open, Borderless) */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Navigation
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Epoxy Flooring &amp; Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects &amp; Instagram Showcase
                </Link>
              </li>
              <li>
                <Link
                  to="/projects#designs"
                  className="hover:text-white transition-colors"
                >
                  Epoxy Design Inspiration
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Confirmed Specialties */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Confirmed Specialties
            </p>
            <ul className="space-y-2.5 text-sm text-[#C2C8CE]">
              <li>Professional Epoxy Work</li>
              <li>Epoxy with Flakes</li>
              <li>Metallic Epoxy Designs</li>
              <li>Cement Grinding</li>
              <li>Garages · Homes · Backyards · Mancaves</li>
            </ul>
            <p className="text-xs text-white/50 pt-3 leading-relaxed">
              Primary Contact: Instagram Direct Message at{' '}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 underline underline-offset-4 hover:text-white"
              >
                {BRAND.handle}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>© {year} Black Diamond Epoxy. All rights reserved.</p>
          <p>
            Official Instagram:{' '}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C2C8CE] hover:text-white transition-colors"
            >
              instagram.com/blackdiamond_epoxydesign
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
