import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, DESIGN_CONCEPTS } from '../data/brandData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.to('.hero-bg-parallax', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.editorial-reveal').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.image-curtain').forEach((el) => {
        gsap.from(el, {
          scale: 1.06,
          opacity: 0,
          duration: 1.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      {/* 1. CINEMATIC FULL-BLEED HERO (Navbar sits directly over bright, clear epoxy photography) */}
      <section className="hero-section relative min-h-screen flex items-end pb-16 sm:pb-24 pt-36 bg-[#25282D] overflow-hidden">
        <div className="hero-bg-parallax absolute inset-0 -top-[10%] h-[118%] w-full">
          <ResilientImage
            src="/src/assets/images/hero_metallic_epoxy_garage_1795771067405.jpg"
            alt="Illustrative architectural garage showcase featuring seamless metallic charcoal and silver epoxy floor"
            label="Black Diamond Epoxy · Metallic Garage Concept"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Measured bottom-left gradient scrim only so photography stays bright and readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#25282D]/90 via-[#25282D]/35 to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <p className="hero-stagger text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#C2A16A]">
              Black Diamond Epoxy · {BRAND.handle}
            </p>

            <h1 className="hero-stagger font-display text-4xl sm:text-6xl lg:text-[64px] font-extrabold text-white leading-[1.04] tracking-tight">
              Epoxy Floors.
              <br />
              Built to Make a Statement.
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              Professional epoxy work, decorative flake floors, metallic epoxy
              designs, and cement grinding for garages, homes, backyards, and
              mancaves.
            </p>

            <div className="hero-stagger pt-2 flex flex-wrap items-center gap-x-10 gap-y-4">
              <Link
                to="/projects"
                className="cta-editorial text-white hover:text-[#C2A16A]"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-editorial text-[#C2C8CE] hover:text-white"
              >
                <Instagram className="w-4 h-4" />
                <span>DM Us for More Information</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND IDENTITY & LARGE CREST ANCHOR — PEARL WHITE (#F8F8F6) */}
      <section className="bg-[#F8F8F6] text-[#29323C] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col items-start editorial-reveal">
              <img
                src={BRAND.logoSrc}
                alt="Official Black Diamond Epoxy Design Logo"
                className="w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 object-contain"
              />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#424950]">
                Official Brand Identity · {BRAND.category} · {BRAND.handle}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6 editorial-reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#356DD8]">
                Artistic Surface Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-[#29323C]">
                Every concrete slab deserves a finish with presence.
              </h2>
              <p className="text-base sm:text-lg text-[#424950] leading-relaxed max-w-2xl">
                Black Diamond Epoxy approaches flooring as functional architectural
                art. From crisp multi-tonal flake broadcasts to hand-worked metallic
                resin pours and precision cement grinding, each surface is shaped
                to transform everyday garages, residences, backyards, and mancaves.
              </p>

              <div className="pt-4 border-t hairline-dark grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div>
                  <p className="font-display text-sm font-bold text-[#29323C]">
                    Epoxy with Flakes
                  </p>
                  <p className="text-xs text-[#424950] mt-1">Textured broadcast</p>
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#29323C]">
                    Metallic Designs
                  </p>
                  <p className="text-xs text-[#424950] mt-1">Flowing pigment depth</p>
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#29323C]">
                    Cement Grinding
                  </p>
                  <p className="text-xs text-[#424950] mt-1">Clean slab profiling</p>
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#29323C]">
                    Custom Spaces
                  </p>
                  <p className="text-xs text-[#424950] mt-1">
                    Garages to mancaves
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/services"
                  className="cta-editorial text-[#356DD8] hover:text-[#29323C]"
                >
                  <span>Explore Epoxy Flooring</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC SPLIT: FLAKE EPOXY FLOORING — SOFT CONCRETE (#E9EAEB) */}
      <section className="bg-[#E9EAEB] text-[#29323C] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6 editorial-reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#424950]">
                01. Decorative Flake Flooring
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]">
                Epoxy with Flakes for crisp, clean garage architecture.
              </h2>
              <p className="text-base text-[#424950] leading-relaxed">
                Layered charcoal, slate, and platinum flake blends deliver rich
                tactile character and a unified, easy-to-live-with floor surface
                suited to active garages, workspaces, and covered patios.
              </p>
              <div className="pt-2">
                <Link
                  to="/services#flake-epoxy"
                  className="cta-editorial text-[#29323C] hover:text-[#356DD8]"
                >
                  <span>Discover Flake Designs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden">
              <div className="image-curtain relative">
                <ResilientImage
                  src="/src/assets/images/flake_epoxy_garage_finish_1795771068914.jpg"
                  alt="Illustrative concept of decorative black and silver epoxy flake garage flooring"
                  className="w-full aspect-[4/3] object-cover"
                />
                <p className="mt-3 text-xs text-[#424950]">
                  Illustrative Design Concept · Monochrome Flake Garage Finish
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH STATEMENT: METALLIC EPOXY DESIGNS — DEEP GRAPHITE (#343941) */}
      <section className="bg-[#343941] text-white py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 lg:order-1 order-2 overflow-hidden">
              <div className="image-curtain">
                <ResilientImage
                  src="/src/assets/images/metallic_resin_living_floor_1795771068803.jpg"
                  alt="Illustrative concept of flowing charcoal, platinum silver, and bronze metallic epoxy living floor"
                  className="w-full aspect-[4/3] object-cover"
                />
                <p className="mt-3 text-xs text-[#C2C8CE]">
                  Illustrative Design Concept · Flowing Metallic Resin Living Space
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:order-2 order-1 space-y-6 editorial-reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2A16A]">
                02. Metallic Epoxy Designs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-white">
                Fluid metallic movement beneath a mirror gloss surface.
              </h2>
              <p className="text-base text-[#C2C8CE] leading-relaxed">
                Pigmented metallic resin turns interior concrete into a
                one-of-one visual centerpiece—combining deep graphite shadows,
                silver veins, and subtle champagne warmth that respond to every
                shift in daylight.
              </p>
              <div className="pt-2">
                <Link
                  to="/services#metallic-epoxy"
                  className="cta-editorial text-[#C2A16A] hover:text-white"
                >
                  <span>View Metallic Epoxy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CEMENT GRINDING & SPACES EDITORIAL STRIP — WARM IVORY (#F7F4EF) */}
      <section className="bg-[#F7F4EF] text-[#29323C] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end editorial-reveal">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#356DD8]">
                03. Preparation &amp; Architectural Environments
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
                Cement grinding meets bespoke spaces.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#424950] leading-relaxed">
                From bare slab preparation through final resin finishing for
                garages, residential homes, backyards, and custom mancaves.
              </p>
            </div>
          </div>

          {/* Open borderless asymmetric visual trio (NO cards, NO borders, NO boxes) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-4 editorial-reveal">
              <ResilientImage
                src="/src/assets/images/cement_grinding_concrete_prep_1795771069431.jpg"
                alt="Illustrative concept of precision cement grinding surface preparation"
                className="w-full aspect-[4/3] object-cover"
              />
              <h3 className="font-display text-xl font-bold text-[#29323C]">
                Cement Grinding
              </h3>
              <p className="text-sm text-[#424950] leading-relaxed">
                Clean mechanical concrete profiling that levels and prepares raw
                slabs prior to coating.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4 editorial-reveal">
              <ResilientImage
                src="/src/assets/images/backyard_patio_surface_1795771071811.jpg"
                alt="Illustrative concept of contemporary backyard patio with decorative resin-flake finish"
                className="w-full aspect-[4/3] object-cover"
              />
              <h3 className="font-display text-xl font-bold text-[#29323C]">
                Homes &amp; Backyards
              </h3>
              <p className="text-sm text-[#424950] leading-relaxed">
                Seamless residential interiors and clean covered outdoor patio
                surfaces designed around natural light.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4 editorial-reveal">
              <ResilientImage
                src="/src/assets/images/mancave_epoxy_lounge_1795771070519.jpg"
                alt="Illustrative concept of luxury garage mancave with metallic black and silver epoxy flooring"
                className="w-full aspect-[4/3] object-cover"
              />
              <h3 className="font-display text-xl font-bold text-[#29323C]">
                Garages &amp; Mancaves
              </h3>
              <p className="text-sm text-[#424950] leading-relaxed">
                Showroom-grade finishes turning everyday garages and private
                mancaves into unforgettable spaces.
              </p>
            </div>
          </div>

          <div className="pt-2 border-t hairline-dark flex flex-wrap items-center justify-between gap-6">
            <p className="text-xs text-[#424950]">
              Images above are illustrative design concepts. Real completed
              projects are showcased on our official Instagram.
            </p>
            <Link
              to="/projects"
              className="cta-editorial text-[#29323C] hover:text-[#356DD8]"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. DESIGN CONCEPTS PREVIEW STRIP — SILVER GREY (#EFF1F2) */}
      <section className="bg-[#EFF1F2] text-[#29323C] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 editorial-reveal">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#356DD8]">
                Visual Inspiration
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
                Curated Epoxy Design Concepts
              </h2>
            </div>
            <Link
              to="/projects#designs"
              className="cta-editorial text-[#29323C] hover:text-[#356DD8]"
            >
              <span>View Full Design Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Full-bleed asymmetric 2-photo showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <ResilientImage
                src={DESIGN_CONCEPTS[3].image}
                alt={DESIGN_CONCEPTS[3].caption}
                className="w-full h-[320px] sm:h-[440px] object-cover"
              />
              <div className="pt-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-lg font-bold text-[#29323C]">
                  {DESIGN_CONCEPTS[3].title}
                </p>
                <p className="text-xs text-[#424950]">
                  {DESIGN_CONCEPTS[3].spaceTag} · Illustrative Visual
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <ResilientImage
                src={DESIGN_CONCEPTS[2].image}
                alt={DESIGN_CONCEPTS[2].caption}
                className="w-full h-[320px] sm:h-[440px] object-cover"
              />
              <div className="pt-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-lg font-bold text-[#29323C]">
                  {DESIGN_CONCEPTS[2].title}
                </p>
                <p className="text-xs text-[#424950]">
                  {DESIGN_CONCEPTS[2].spaceTag} · Illustrative Visual
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INSTAGRAM DIRECT MESSAGE CONVERSION BAND — DIAMOND CHARCOAL (#25282D) */}
      <section className="bg-[#25282D] text-white py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center editorial-reveal">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2A16A]">
                Start Your Project · {BRAND.handle}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                Have a garage, home, backyard, or mancave in mind?
              </h2>
              <p className="text-base sm:text-lg text-[#C2C8CE] max-w-2xl leading-relaxed">
                Message Black Diamond Epoxy directly on Instagram to discuss your
                surface, share photos of your concrete slab, and explore design
                directions.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-editorial text-white hover:text-[#C2A16A] text-base"
              >
                <Instagram className="w-5 h-5" />
                <span>DM Us for More Information</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <Link
                to="/contact"
                className="cta-editorial text-[#C2C8CE] hover:text-white"
              >
                <span>Prepare a Project Brief</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
