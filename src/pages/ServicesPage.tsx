import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, CONFIRMED_SERVICES } from '../data/brandData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

const METALLIC_PALETTE_DIRECTIONS = [
  {
    name: 'Diamond Charcoal & Platinum',
    swatch: 'linear-gradient(135deg, #25282D 0%, #5B636E 50%, #C2C8CE 100%)',
    notes:
      'High-contrast monochrome depth pairing obsidian shadows with bright silver movement.',
  },
  {
    name: 'Graphite & Champagne Bronze',
    swatch: 'linear-gradient(135deg, #343941 0%, #7C6A4E 52%, #C2A16A 100%)',
    notes:
      'Architectural warmth combining dark slate tones with subtle champagne bronze ribbons.',
  },
  {
    name: 'Liquid Silver & Slate Marble',
    swatch: 'linear-gradient(135deg, #8B939D 0%, #D5DAE0 55%, #424950 100%)',
    notes:
      'Bright marble-inspired metallic flow designed to amplify natural daylight in living spaces.',
  },
];

export function ServicesPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedPaletteIdx, setSelectedPaletteIdx] = useState(0);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.service-band').forEach((band) => {
        gsap.from(band.querySelectorAll('.band-animate'), {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: band,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const themeBg = (theme: 'light' | 'concrete' | 'charcoal' | 'ivory') => {
    switch (theme) {
      case 'light':
        return 'bg-[#F8F8F6] text-[#29323C]';
      case 'concrete':
        return 'bg-[#E9EAEB] text-[#29323C]';
      case 'charcoal':
        return 'bg-[#25282D] text-white';
      case 'ivory':
        return 'bg-[#F7F4EF] text-[#29323C]';
    }
  };

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      {/* PAGE 2 HERO HEADER — DEEP GRAPHITE WITH OVERLAY IMAGE */}
      <section className="relative bg-[#25282D] text-white pt-36 sm:pt-44 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <ResilientImage
            src="/src/assets/images/flake_epoxy_garage_finish_1795771068914.jpg"
            alt="Decorative epoxy flake flooring detail"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#25282D] via-[#25282D]/85 to-[#25282D]/55"
        />

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2A16A]">
              Confirmed Offerings · {BRAND.name}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08]">
              Epoxy Flooring &amp; Surface Craftsmanship
            </h1>
            <p className="text-base sm:text-lg text-[#C2C8CE] leading-relaxed max-w-2xl">
              Every service presented below comes directly from Black Diamond
              Epoxy&apos;s confirmed specialties: professional epoxy work,
              decorative flake floors, metallic epoxy designs, and cement
              grinding across garages, homes, backyards, and mancaves.
            </p>

            {/* Quick Section Jump Links (clean unboxed text) */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.1em]">
              {CONFIRMED_SERVICES.map((svc) => (
                <a
                  key={svc.id}
                  href={`#${svc.id}`}
                  className="text-[#C2C8CE] hover:text-white transition-colors whitespace-nowrap"
                >
                  {svc.number}. {svc.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED EDITORIAL SERVICE BANDS (ZERO CARDS, ALTERNATING COLOR ARCHITECTURE) */}
      {CONFIRMED_SERVICES.map((service, idx) => {
        const isDark = service.accentTheme === 'charcoal';
        const imageLeft = idx % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`service-band scroll-mt-24 py-20 lg:py-28 ${themeBg(
              service.accentTheme
            )}`}
          >
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                {/* Text Column */}
                <div
                  className={`lg:col-span-5 space-y-6 band-animate ${
                    imageLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                      isDark ? 'text-[#C2A16A]' : 'text-[#356DD8]'
                    }`}
                  >
                    {service.number}. {service.kicker}
                  </p>

                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
                    {service.title}
                  </h2>

                  <p
                    className={`text-base leading-relaxed ${
                      isDark ? 'text-[#C2C8CE]' : 'text-[#424950]'
                    }`}
                  >
                    {service.description}
                  </p>

                  <ul
                    className={`space-y-3 pt-4 border-t ${
                      isDark ? 'hairline-light' : 'hairline-dark'
                    }`}
                  >
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className={`text-sm flex items-start gap-3 ${
                          isDark ? 'text-white/90' : 'text-[#29323C]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2 w-2 h-px shrink-0 ${
                            isDark ? 'bg-[#C2A16A]' : 'bg-[#356DD8]'
                          }`}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Metallic Tone Explorer inside Section 03 (no cards!) */}
                  {service.id === 'metallic-epoxy' && (
                    <div className="pt-4 border-t border-white/15 space-y-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C2C8CE]">
                        Illustrative Metallic Palette Directions
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {METALLIC_PALETTE_DIRECTIONS.map((dir, pIdx) => (
                          <button
                            key={dir.name}
                            type="button"
                            onClick={() => setSelectedPaletteIdx(pIdx)}
                            className={`text-xs font-semibold py-2 px-0 border-b-2 transition-colors cursor-pointer ${
                              selectedPaletteIdx === pIdx
                                ? 'border-[#C2A16A] text-white'
                                : 'border-transparent text-[#C2C8CE] hover:text-white'
                            }`}
                          >
                            {dir.name}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 pt-1">
                        <span
                          aria-hidden="true"
                          className="w-10 h-10 shrink-0"
                          style={{
                            background:
                              METALLIC_PALETTE_DIRECTIONS[selectedPaletteIdx]
                                .swatch,
                          }}
                        />
                        <p className="text-xs text-[#C2C8CE] leading-relaxed">
                          {
                            METALLIC_PALETTE_DIRECTIONS[selectedPaletteIdx]
                              .notes
                          }
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="pt-3 flex flex-wrap items-center gap-x-8 gap-y-3">
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`cta-editorial ${
                        isDark
                          ? 'text-[#C2A16A] hover:text-white'
                          : 'text-[#356DD8] hover:text-[#29323C]'
                      }`}
                    >
                      <Instagram className="w-4 h-4" />
                      <span>DM About {service.title.split(' ')[0]}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <Link
                      to="/contact"
                      className={`cta-editorial ${
                        isDark
                          ? 'text-white/80 hover:text-white'
                          : 'text-[#29323C] hover:text-[#356DD8]'
                      }`}
                    >
                      <span>Create Project Brief</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Large Visual Column */}
                <div
                  className={`lg:col-span-7 band-animate ${
                    imageLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    label={service.imageLabel}
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <p
                    className={`mt-3 text-xs ${
                      isDark ? 'text-[#C2C8CE]/80' : 'text-[#424950]'
                    }`}
                  >
                    {service.imageLabel} (Illustrative Visual)
                  </p>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* DEDICATED BACKYARD & MANCAVE FULL-BLEED COMPARISON — DEEP GRAPHITE */}
      <section className="bg-[#343941] text-white py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2A16A]">
              Environments We Transform
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Indoor Lounges &amp; Outdoor Spaces
            </h2>
            <p className="text-base text-[#C2C8CE] leading-relaxed">
              Every project is planned around lighting, daily foot or vehicle
              traffic, and aesthetic preference. Reach out directly on Instagram
              to discuss your specific space.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-3">
              <ResilientImage
                src="/src/assets/images/backyard_patio_surface_1795771071811.jpg"
                alt="Illustrative concept of backyard patio floor coating"
                className="w-full aspect-[4/3] object-cover"
              />
              <p className="font-display text-lg font-bold text-white pt-2">
                Backyard Surfaces
              </p>
              <p className="text-sm text-[#C2C8CE]">
                Illustrative outdoor patio design concept. Confirm outdoor slab
                suitability directly via Instagram DM.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <ResilientImage
                src="/src/assets/images/mancave_epoxy_lounge_1795771070519.jpg"
                alt="Illustrative concept of garage mancave metallic epoxy floor"
                className="w-full aspect-[16/9] object-cover"
              />
              <p className="font-display text-lg font-bold text-white pt-2">
                Mancaves &amp; Entertainment Garages
              </p>
              <p className="text-sm text-[#C2C8CE]">
                Illustrative garage-mancave metallic floor concept designed for
                warm evening architecture.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
