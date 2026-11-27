import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND } from '../data/brandData';

const SERVICE_LINKS = [
  { label: 'Professional Epoxy Work', to: '/services#professional-epoxy' },
  { label: 'Epoxy with Flakes', to: '/services#flake-epoxy' },
  { label: 'Metallic Epoxy Designs', to: '/services#metallic-epoxy' },
  { label: 'Cement Grinding', to: '/services#cement-grinding' },
  { label: 'Garages, Homes & Mancaves', to: '/services#spaces' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownTimerRef = useRef<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname, location.hash]);

  const openDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const closeDropdownDelayed = () => {
    dropdownTimerRef.current = window.setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 120);
  };

  const navTextClass = isScrolled
    ? 'text-[#29323C] hover:text-[#356DD8]'
    : 'text-white/95 hover:text-[#C2A16A]';

  const isActive = (path: string) =>
    location.pathname === path && !location.hash;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F8F6]/95 backdrop-blur-md border-b border-[#29323C]/12 py-2.5'
          : 'bg-gradient-to-b from-[#25282D]/60 via-[#25282D]/20 to-transparent py-4'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Large Official Black Diamond Crest + Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#356DD8]"
          aria-label="Black Diamond Epoxy Home"
        >
          <img
            src={BRAND.logoSrc}
            alt="Black Diamond Epoxy Design Crest"
            className={`object-contain shrink-0 transition-all duration-300 ${
              isScrolled
                ? 'w-12 h-12 sm:w-14 sm:h-14'
                : 'w-14 h-14 sm:w-16 sm:h-16 lg:w-[68px] lg:h-[68px]'
            }`}
          />
          <span
            className={`font-display font-extrabold tracking-tight text-base sm:text-lg lg:text-xl transition-colors ${
              isScrolled ? 'text-[#29323C]' : 'text-white'
            }`}
          >
            BLACK DIAMOND EPOXY
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8"
        >
          <Link
            to="/"
            className={`text-[13px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors py-2 ${navTextClass} ${
              isActive('/') ? 'underline underline-offset-8 decoration-2' : ''
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown with seamless hover bridge */}
          <div
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdownDelayed}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services"
                onFocus={openDropdown}
                className={`text-[13px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors py-2 inline-flex items-center gap-1 ${navTextClass} ${
                  location.pathname === '/services'
                    ? 'underline underline-offset-8 decoration-2'
                    : ''
                }`}
              >
                <span>Epoxy Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            </div>

            {servicesDropdownOpen && (
              <div
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdownDelayed}
                className="absolute left-0 top-full pt-2 w-64 z-50"
              >
                <div className="bg-[#25282D] text-white py-3 px-1 border-t-2 border-[#356DD8] shadow-2xl">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setServicesDropdownOpen(false)}
                      className="block px-4 py-2.5 text-[13px] font-medium text-[#C2C8CE] hover:text-white hover:bg-[#343941] transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/projects"
            className={`text-[13px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors py-2 ${navTextClass} ${
              location.pathname === '/projects' && location.hash !== '#designs'
                ? 'underline underline-offset-8 decoration-2'
                : ''
            }`}
          >
            Projects
          </Link>

          <Link
            to="/projects#designs"
            className={`text-[13px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors py-2 ${navTextClass} ${
              location.pathname === '/projects' && location.hash === '#designs'
                ? 'underline underline-offset-8 decoration-2'
                : ''
            }`}
          >
            Our Designs
          </Link>

          <Link
            to="/contact"
            className={`text-[13px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors py-2 ${navTextClass} ${
              isActive('/contact')
                ? 'underline underline-offset-8 decoration-2'
                : ''
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single Primary Borderless CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            to="/contact"
            className={`hidden sm:inline-flex cta-editorial text-[13px] ${
              isScrolled
                ? 'text-[#356DD8] hover:text-[#29323C]'
                : 'text-white hover:text-[#C2A16A]'
            }`}
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center transition-colors ${
              isScrolled ? 'text-[#29323C]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#25282D] text-white border-t border-white/10 px-6 py-8">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-[#C2A16A] transition-colors"
            >
              Home
            </Link>
            <div className="border-t border-white/10 pt-4">
              <Link
                to="/services"
                onClick={() => setMobileOpen(false)}
                className="font-display text-xl font-bold tracking-tight text-white hover:text-[#C2A16A] transition-colors block mb-3"
              >
                Epoxy Services
              </Link>
              <div className="flex flex-col gap-2 pl-4 border-l border-white/15">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm text-[#C2C8CE] hover:text-white py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-[#C2A16A] transition-colors border-t border-white/10 pt-4"
            >
              Projects
            </Link>
            <Link
              to="/projects#designs"
              onClick={() => setMobileOpen(false)}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-[#C2A16A] transition-colors border-t border-white/10 pt-4"
            >
              Our Designs
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-[#C2A16A] transition-colors border-t border-white/10 pt-4"
            >
              Contact
            </Link>
            <div className="pt-4 border-t border-white/10 flex flex-col items-start gap-4">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="cta-editorial text-[#C2A16A] hover:text-white"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-editorial text-white hover:text-[#356DD8]"
              >
                <span>DM Us on Instagram</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
