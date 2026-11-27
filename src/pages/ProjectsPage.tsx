import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Instagram,
  X,
} from 'lucide-react';
import { BRAND, DESIGN_CONCEPTS, DesignConcept } from '../data/brandData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

type FilterCategory = 'All' | DesignConcept['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Metallic',
  'Flake',
  'Cement Grinding',
  'Spaces',
];

export function ProjectsPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const location = useLocation();

  const filteredConcepts =
    activeFilter === 'All'
      ? DESIGN_CONCEPTS
      : DESIGN_CONCEPTS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (location.hash === '#designs') {
      const el = document.getElementById('designs');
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
      gsap.utils.toArray<HTMLElement>('.gallery-reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [activeFilter]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredConcepts.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredConcepts.length) % filteredConcepts.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filteredConcepts.length]);

  const activeLightboxItem =
    lightboxIdx !== null ? filteredConcepts[lightboxIdx] : null;

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      {/* PAGE 3 HERO — CINEMATIC MANCAVE BACKDROP */}
      <section className="relative bg-[#25282D] text-white pt-36 sm:pt-44 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <ResilientImage
            src="/src/assets/images/mancave_epoxy_lounge_1795771070519.jpg"
            alt="Illustrative luxury mancave metallic epoxy surface concept"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#25282D] via-[#25282D]/70 to-[#25282D]/40"
        />

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2A16A]">
              Portfolio &amp; Visual Direction · {BRAND.name}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08]">
              Projects &amp; Epoxy Design Concepts
            </h1>
            <p className="text-base sm:text-lg text-[#C2C8CE] leading-relaxed max-w-2xl">
              We maintain a clear distinction between Black Diamond Epoxy&apos;s
              authentic completed installations on Instagram and our curated
              architectural surface design concepts shown here.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION A: ACTUAL BLACK DIAMOND EPOXY PROJECTS (OFFICIAL INSTAGRAM) — PEARL WHITE */}
      <section className="bg-[#F8F8F6] text-[#29323C] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#356DD8]">
                01. Authentic Completed Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
                Actual Black Diamond Epoxy Projects
              </h2>
              <p className="text-base text-[#424950] leading-relaxed">
                Black Diamond Epoxy publishes its real completed floors,
                installation progress reels, flake textures, metallic pours, and
                cement grinding transformations directly on its official
                Instagram feed ({BRAND.handle}).
              </p>
              <p className="text-sm text-[#424950] leading-relaxed">
                Because direct automated scraping of Instagram post media is
                restricted from external web servers, we link directly to the
                authentic profile rather than mislabeling illustrative visuals as
                customer jobs.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-editorial text-[#356DD8] hover:text-[#29323C]"
                >
                  <Instagram className="w-4 h-4" />
                  <span>View Official Instagram Projects</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l hairline-dark pt-10 lg:pt-0 lg:pl-14 flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <img
                src={BRAND.logoSrc}
                alt="Official Black Diamond Epoxy Instagram Profile Crest"
                className="w-36 h-36 sm:w-44 sm:h-44 object-contain shrink-0"
              />
              <div className="space-y-4">
                <p className="font-display text-2xl font-extrabold tracking-tight text-[#29323C]">
                  {BRAND.handle}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#424950]">
                  Category: {BRAND.category} · Official Instagram Showcase
                </p>
                <div className="space-y-1 text-sm text-[#424950] leading-relaxed">
                  {BRAND.bioLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <div className="pt-2">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-editorial text-[#29323C] hover:text-[#356DD8]"
                  >
                    <span>Open @blackdiamond_epoxydesign</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: EPOXY DESIGN INSPIRATION GALLERY (#designs) — SOFT CONCRETE (#E9EAEB) */}
      <section
        id="designs"
        className="scroll-mt-24 bg-[#E9EAEB] text-[#29323C] py-20 lg:py-28"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b hairline-dark pb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#356DD8]">
                02. Illustrative Surface Visualizations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
                Epoxy Design Inspiration
              </h2>
              <p className="text-sm sm:text-base text-[#424950] leading-relaxed">
                Explore custom architectural surface concepts created to help
                visualize flake, metallic, cement grinding, backyard, and
                mancave directions before messaging us on Instagram.
              </p>
            </div>

            {/* Interactive Filter Tabs (Unboxed clean underline buttons) */}
            <div
              role="tablist"
              aria-label="Filter epoxy design concepts"
              className="flex flex-wrap items-center gap-6"
            >
              {FILTER_OPTIONS.map((category) => {
                const active = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(category)}
                    className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] pb-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#356DD8] text-[#29323C]'
                        : 'border-transparent text-[#424950] hover:text-[#29323C]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Asymmetric Editorial Gallery (ZERO cards, ZERO boxed frames) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-12 items-start">
            {filteredConcepts.map((item, idx) => {
              const isWide = item.aspect === 'wide' || idx % 3 === 0;
              const colSpan = isWide ? 'lg:col-span-7' : 'lg:col-span-5';

              return (
                <article
                  key={item.id}
                  className={`gallery-reveal group ${colSpan} space-y-4`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Inspect ${item.title} full size`}
                    className="relative block w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#356DD8]"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.caption}
                      label={item.title}
                      className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                        isWide
                          ? 'aspect-[16/10]'
                          : 'aspect-[4/3]'
                      }`}
                    />
                    <span className="absolute bottom-4 right-4 bg-[#25282D]/80 text-white p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="flex flex-wrap items-baseline justify-between gap-3 pt-1">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#29323C]">
                      {item.title}
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#356DD8]">
                      {item.spaceTag} · Design Concept
                    </span>
                  </div>

                  <p className="text-sm text-[#424950] leading-relaxed max-w-xl">
                    {item.caption}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM ENQUIRY CALLOUT — DIAMOND CHARCOAL */}
      <section className="bg-[#25282D] text-white py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2A16A]">
              Custom Surface Enquiries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Found a surface direction you want to explore?
            </h2>
            <p className="text-base text-[#C2C8CE]">
              Send us a direct message on Instagram or build a project brief to
              share your floor details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-editorial text-[#C2A16A] hover:text-white"
            >
              <Instagram className="w-4 h-4" />
              <span>DM Us for More Information</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              to="/contact"
              className="cta-editorial text-white hover:text-[#356DD8]"
            >
              <span>Create Your Custom Floor</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FULLSCREEN ACCESSIBLE LIGHTBOX */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#25282D]/95 backdrop-blur-sm flex flex-col justify-between p-5 sm:p-10 text-white"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#C2A16A]">
                {activeLightboxItem.spaceTag} · Illustrative Design Concept
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold mt-1">
                {activeLightboxItem.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="p-3 text-white hover:text-[#C2A16A] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center my-4 overflow-hidden">
            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.caption}
              className="max-h-[72vh] max-w-full object-contain"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4">
            <p className="text-sm text-[#C2C8CE] max-w-2xl">
              {activeLightboxItem.caption}
            </p>
            <div className="flex items-center gap-6 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + filteredConcepts.length) %
                        filteredConcepts.length
                  )
                }
                className="cta-editorial text-white hover:text-[#C2A16A]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? null : (prev + 1) % filteredConcepts.length
                  )
                }
                className="cta-editorial text-white hover:text-[#C2A16A]"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
