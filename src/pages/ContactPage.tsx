import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
} from 'lucide-react';
import { BRAND } from '../data/brandData';
import { ResilientImage } from '../components/ResilientImage';

interface EnquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  projectType: 'Garage' | 'Home' | 'Backyard' | 'Mancave';
  serviceScope: 'Epoxy Flooring' | 'Cement Grinding' | 'Epoxy + Cement Grinding';
  designPreference: 'Epoxy with Flakes' | 'Metallic Epoxy Design' | 'Undecided';
  projectLocation: string;
  approxSize: string;
  description: string;
}

const INITIAL_FORM: EnquiryFormState = {
  fullName: '',
  phone: '',
  email: '',
  projectType: 'Garage',
  serviceScope: 'Epoxy Flooring',
  designPreference: 'Epoxy with Flakes',
  projectLocation: '',
  approxSize: '',
  description: '',
};

export function ContactPage() {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address or leave blank.';
    }

    if (
      form.phone.trim() &&
      form.phone.replace(/[^0-9]/g, '').length < 7
    ) {
      nextErrors.phone = 'Enter a valid phone number or leave blank.';
    }

    if (form.description.trim().length < 10) {
      nextErrors.description =
        'Please share a short description of your space and goals (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildBriefText = () => {
    const lines = [
      'BLACK DIAMOND EPOXY — PROJECT ENQUIRY',
      `Space Type: ${form.projectType}`,
      `Service Scope: ${form.serviceScope}`,
      `Design Preference: ${form.designPreference}`,
      form.fullName.trim() ? `Name: ${form.fullName.trim()}` : null,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      form.projectLocation.trim() ? `Location: ${form.projectLocation.trim()}` : null,
      form.approxSize.trim() ? `Approx. Size: ${form.approxSize.trim()}` : null,
      `Project Notes: ${form.description.trim()}`,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const summary = buildBriefText();
    setPreparedBrief(summary);
    setCopied(false);
  };

  const handleCopyAndOpenInstagram = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    window.open(BRAND.instagramUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOnly = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* PAGE 4 HEADER — DIAMOND CHARCOAL WITH BACKGROUND IMAGERY */}
      <section className="relative bg-[#25282D] text-white pt-36 sm:pt-44 pb-20 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <ResilientImage
            src="/src/assets/images/metallic_resin_living_floor_1795771068803.jpg"
            alt="Illustrative metallic epoxy interior"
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
              Direct Enquiries · {BRAND.handle}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08]">
              Contact &amp; Project Enquiries
            </h1>
            <p className="text-base sm:text-lg text-[#C2C8CE] leading-relaxed max-w-2xl">
              Black Diamond Epoxy handles project consultations and enquiries
              directly via Instagram Direct Message. Message us directly or use
              the Project Brief Builder below to organize your floor details
              before sending a DM.
            </p>
            <div className="pt-2">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-editorial text-[#C2A16A] hover:text-white text-base"
              >
                <Instagram className="w-5 h-5" />
                <span>DM Us for More Information</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTACT & BRIEF BUILDER SECTION — PEARL WHITE (#F8F8F6) */}
      <section className="bg-[#F8F8F6] text-[#29323C] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* Left Column: Authentic Brand Info & Official Instagram Contact */}
            <div className="lg:col-span-5 space-y-10">
              <div className="flex items-center gap-5">
                <img
                  src={BRAND.logoSrc}
                  alt="Official Black Diamond Epoxy Logo"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0"
                />
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#29323C]">
                    {BRAND.name}
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#356DD8] mt-1">
                    {BRAND.handle} · {BRAND.category}
                  </p>
                </div>
              </div>

              <div className="border-t hairline-dark pt-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#424950]">
                  Primary Contact Channel
                </p>
                <p className="text-base text-[#29323C] leading-relaxed">
                  Instagram Direct Message is our official contact channel. Send
                  photos of your garage, home, backyard, or mancave floor along
                  with approximate dimensions.
                </p>
                <div className="pt-2">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-editorial text-[#356DD8] hover:text-[#29323C]"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Message @blackdiamond_epoxydesign</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="border-t hairline-dark pt-8 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#424950]">
                  Confirmed Offerings
                </p>
                <ul className="space-y-2 text-sm text-[#424950]">
                  <li>Professional Epoxy Work</li>
                  <li>Epoxy with Flakes</li>
                  <li>Metallic Epoxy Designs</li>
                  <li>Cement Grinding</li>
                  <li>Garages · Homes · Backyards · Mancaves</li>
                </ul>
              </div>
            </div>

            {/* Right Column: Honest, Validated Project Brief Builder (Zero Cards, Clean Hairline Inputs) */}
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l hairline-dark pt-12 lg:pt-0 lg:pl-16">
              <div className="space-y-3 mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#356DD8]">
                  Prepare Your DM Enquiry
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight">
                  Project Enquiry Brief
                </h2>
                <p className="text-sm text-[#424950] leading-relaxed">
                  No external email service is connected on this site. Fill out
                  your project details below to format a clean brief you can copy
                  and paste straight into an Instagram DM to{' '}
                  <span className="font-semibold text-[#29323C]">
                    {BRAND.handle}
                  </span>
                  .
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                    >
                      Full Name (Optional)
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="Your contact number"
                      className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1.5" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1.5" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectLocation"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                    >
                      Project Location (Optional)
                    </label>
                    <input
                      id="projectLocation"
                      type="text"
                      value={form.projectLocation}
                      onChange={(e) =>
                        setForm({ ...form, projectLocation: e.target.value })
                      }
                      placeholder="Your city or neighborhood"
                      className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                    >
                      Space Type
                    </label>
                    <select
                      id="projectType"
                      value={form.projectType}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          projectType: e.target.value as EnquiryFormState['projectType'],
                        })
                      }
                      className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                    >
                      <option value="Garage">Garage</option>
                      <option value="Home">Home</option>
                      <option value="Backyard">Backyard</option>
                      <option value="Mancave">Mancave</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="serviceScope"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                    >
                      Service Needed
                    </label>
                    <select
                      id="serviceScope"
                      value={form.serviceScope}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          serviceScope: e.target.value as EnquiryFormState['serviceScope'],
                        })
                      }
                      className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                    >
                      <option value="Epoxy Flooring">Epoxy Flooring</option>
                      <option value="Cement Grinding">Cement Grinding</option>
                      <option value="Epoxy + Cement Grinding">
                        Epoxy + Cement Grinding
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="designPreference"
                      className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                    >
                      Design Preference
                    </label>
                    <select
                      id="designPreference"
                      value={form.designPreference}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          designPreference: e.target
                            .value as EnquiryFormState['designPreference'],
                        })
                      }
                      className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                    >
                      <option value="Epoxy with Flakes">Epoxy with Flakes</option>
                      <option value="Metallic Epoxy Design">
                        Metallic Epoxy Design
                      </option>
                      <option value="Undecided">Undecided</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="approxSize"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                  >
                    Approximate Project Size (Optional)
                  </label>
                  <input
                    id="approxSize"
                    type="text"
                    value={form.approxSize}
                    onChange={(e) =>
                      setForm({ ...form, approxSize: e.target.value })
                    }
                    placeholder="e.g. 2-car garage or approx. sq ft"
                    className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#29323C] mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Tell us about your concrete condition, preferred tones (charcoal, silver, flake, metallic), and goals."
                    className="w-full bg-transparent border-0 border-b border-[#29323C]/25 focus:border-[#356DD8] focus:outline-none py-2.5 text-sm text-[#29323C] resize-y"
                  />
                  {errors.description && (
                    <p className="text-xs text-red-700 mt-1.5" role="alert">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-8">
                  <button
                    type="submit"
                    className="cta-editorial text-[#356DD8] hover:text-[#29323C]"
                  >
                    <span>Generate Instagram DM Brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Prepared DM Output (Honest — Ready to Copy & Paste to Instagram DM) */}
              {preparedBrief && (
                <div className="mt-12 pt-8 border-t hairline-dark space-y-5">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#356DD8]">
                      Brief Ready for Instagram DM
                    </p>
                    <p className="text-sm text-[#424950]">
                      Copy this summary and paste it into a direct message to{' '}
                      <span className="font-semibold text-[#29323C]">
                        {BRAND.handle}
                      </span>
                      . Nothing has been transmitted automatically.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap text-xs sm:text-sm font-sans bg-[#E9EAEB] text-[#29323C] p-5 leading-relaxed">
                    {preparedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-8">
                    <button
                      type="button"
                      onClick={handleCopyAndOpenInstagram}
                      className="cta-editorial text-[#356DD8] hover:text-[#29323C]"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Copy Brief &amp; Open Instagram DM</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyOnly}
                      className="cta-editorial text-[#29323C] hover:text-[#356DD8]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Text Only</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
