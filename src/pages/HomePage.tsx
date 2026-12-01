import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  PenTool,
  Clock,
  BadgeIndianRupee,
  Star,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
} from 'lucide-react';
import SEOHead, { buildLocalBusinessSchema } from '../components/SEOHead';
import SmartImage from '../components/ui/SmartImage';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import ScrollReveal from '../components/ui/ScrollReveal';
import ClientLogoMark from '../components/ui/ClientLogoMark';
import ServiceIcon, { getServiceAccent } from '../components/ui/ServiceIcon';
import CtaBanner from '../components/CtaBanner';
import { SITE_CONFIG, SITE_IMAGES, getWhatsAppUrl } from '../data/siteConfig';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { CLIENTS, TESTIMONIALS } from '../data/clients';

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    iconBg: 'bg-[#00AEEF]/12',
    iconText: 'text-[#0077D6]',
    title: 'Virgin Cast Acrylic & IP67 LEDs',
    description:
      'We fabricate exclusively with non-yellowing cast acrylic, 304 stainless steel, and waterproof Samsung/Osram LED modules built for Mumbai monsoons.',
  },
  {
    icon: PenTool,
    iconBg: 'bg-[#C8007B]/10',
    iconText: 'text-[#C8007B]',
    title: 'Custom In-House 3D Designs',
    description:
      'Before cutting a single sheet, our designers prepare scaled visual mockups on your actual storefront or lobby photo for clear approval.',
  },
  {
    icon: Clock,
    iconBg: 'bg-[#FF6B00]/12',
    iconText: 'text-[#E65C00]',
    title: 'Fast 2–6 Day Turnaround',
    description:
      'With our own CO2 laser cutter, CNC router, and UV flatbed printer under one roof, we hit launch deadlines without middleman delays.',
  },
  {
    icon: BadgeIndianRupee,
    iconBg: 'bg-[#5EC700]/12',
    iconText: 'text-[#3F9400]',
    title: 'Direct Manufacturer Pricing',
    description:
      'Transparent square-foot quotes with zero agency markups, itemized wattage and thickness specs, and up to 2–3 years of workmanship warranty.',
  },
];

// Echoes the exact 5-color spectrum bar at the bottom of the YashRaj logo
const STEP_BADGE_COLORS = [
  'bg-[#00AEEF] text-[#0A1638]',
  'bg-[#9E00A8] text-white',
  'bg-[#FF6B00] text-white',
  'bg-[#5EC700] text-[#0A1638]',
  'bg-[#FFB800] text-[#0A1638]',
];

export default function HomePage() {
  const [ledLit, setLedLit] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : SITE_CONFIG.domain;

  const homeSchemas = useMemo(() => [buildLocalBusinessSchema(origin)], [origin]);

  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <>
      <SEOHead
        title={`Yashraj Enterprises | Acrylic & LED Sign Board Maker ${SITE_CONFIG.city}`}
        description={`Leading acrylic sign board manufacturer and LED signboard maker in ${SITE_CONFIG.city}. Custom 3D signage, UV printing, flex & vinyl, inshop branding & gifts.`}
        path="/"
        ogImage={SITE_IMAGES.ledSignboard}
        schemas={homeSchemas}
      />

      {/* =====================================================================
          1. HERO SECTION — Clean 2-column split with interactive LED visual
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A1638] text-white">
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_78%_25%,rgba(0,174,239,0.22),transparent_48%),radial-gradient(circle_at_18%_85%,rgba(255,107,0,0.16),transparent_44%)]"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#38C8FF] tracking-wide mb-3">
                Acrylic &amp; LED Sign Board Manufacturer · {SITE_CONFIG.city}
              </p>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-white">
                Signs That Make Your Brand{' '}
                <span
                  className={
                    ledLit
                      ? 'led-text-glow transition-all duration-300'
                      : 'text-sky-200 transition-all duration-300'
                  }
                >
                  Shine
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                From glowing 3D LED channel letters and laser-cut acrylic reception boards
                to direct UV printing and full retail inshop branding—fabricated in-house
                and installed on time across {SITE_CONFIG.serviceArea}.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF7A00] hover:bg-[#E66800] text-[#0A1638] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shadow-md"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 text-white font-medium text-sm sm:text-base border border-white/15 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Clean unboxed proof metadata */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span>In-house CNC &amp; Laser Workshop</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>IP67 Waterproof LED Modules</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>Free Site Measurement</span>
              </div>
            </div>

            {/* Right Interactive Glowing LED Sign Visual */}
            <div className="lg:col-span-6 flex flex-col">
              <div
                className={`relative flex-1 min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border transition-all duration-300 ${
                  ledLit
                    ? 'border-[#00AEEF]/45 led-box-glow'
                    : 'border-white/15 shadow-xl'
                }`}
              >
                <SmartImage
                  src={SITE_IMAGES.ledSignboard}
                  alt="Glowing 3D backlit acrylic LED channel letter signboard fabricated by Yashraj Enterprises"
                  width={1280}
                  height={720}
                  priority
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    ledLit
                      ? 'brightness-105 contrast-105 saturate-110'
                      : 'brightness-[0.68] saturate-[0.55] contrast-[0.95]'
                  }`}
                />

                {/* Measured gradient scrim at bottom for readable caption + toggle */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060E26]/95 via-[#060E26]/65 to-transparent p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="font-heading text-sm sm:text-base font-semibold text-white">
                      3D Backlit Acrylic LED Channel Letters
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Warm 3000K Halo Illumination · Cast Acrylic · IP67 Waterproof
                    </p>
                  </div>

                  {/* Functional interactive LED switch */}
                  <button
                    type="button"
                    onClick={() => setLedLit((prev) => !prev)}
                    aria-pressed={ledLit}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    {ledLit ? (
                      <>
                        <Moon className="w-3.5 h-3.5 text-[#38C8FF]" aria-hidden="true" />
                        <span>LED Glow: On</span>
                      </>
                    ) : (
                      <>
                        <Sun className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                        <span>LED Glow: Off</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
      </section>

      {/* =====================================================================
          2. TRUSTED-BY MARQUEE STRIP (Infinite Client Logos)
      ===================================================================== */}
      <section
        aria-label="Trusted by local businesses"
        className="bg-[#F3F7FC] border-b border-slate-200/80 py-7 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
          <p className="text-xs sm:text-sm font-medium text-slate-600 text-center">
            Trusted by 620+ retail stores, restaurants, clinics, schools, and corporate offices across {SITE_CONFIG.serviceArea}
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#F3F7FC] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#F3F7FC] to-transparent z-10" />

          <div className="animate-marquee">
            {[...CLIENTS, ...CLIENTS].map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="mx-3 sm:mx-4 rounded-xl bg-white border border-slate-200/75"
              >
                <ClientLogoMark client={client} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SERVICES PREVIEW (6 Cards Linking to Each Service Page)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0070C9] mb-2">
                  Our Signage &amp; Printing Capabilities
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
                  Complete Signage Manufacturing Under One Roof
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0070C9] hover:text-[#FF7A00] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore all 6 services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES.map((service, index) => {
              const accent = getServiceAccent(service.iconName);
              return (
                <ScrollReveal key={service.slug} delay={index * 0.05}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-hover-glow"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        fallbackTitle={service.name}
                      />
                    </div>
                    <div className="flex flex-col flex-1 p-6">
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-3">
                        <span className="inline-flex items-center gap-2 font-medium text-[#0A1638]">
                          <span
                            className={`w-7 h-7 rounded-lg ${accent.chipBg} ${accent.iconText} flex items-center justify-center shrink-0`}
                          >
                            <ServiceIcon name={service.iconName} className="w-3.5 h-3.5" />
                          </span>
                          <span>
                            {service.number}. {service.shortTitle}
                          </span>
                        </span>
                        <span className="tabular-nums">{service.startingTurnaround}</span>
                      </div>

                      <h3 className="font-heading text-xl font-semibold text-[#0A1638] group-hover:text-[#0070C9] transition-colors">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                        {service.shortDescription}
                      </p>

                      <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1638] group-hover:text-[#0070C9] transition-colors">
                        <span>View specifications</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WHY CHOOSE US + ANIMATED COUNTERS
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F3F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#0070C9] mb-2">
                Why Local Businesses Choose Yashraj Enterprises
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
                Engineered for Crisp Finish, Weather Durability, and Honest Pricing
              </h2>
            </div>
          </ScrollReveal>

          {/* 4-column Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl bg-white border border-slate-200/90 p-6">
                    <div
                      className={`w-11 h-11 rounded-xl ${item.iconBg} ${item.iconText} flex items-center justify-center mb-5`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[#0A1638]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Full-width Animated KPI Strip */}
          <ScrollReveal delay={0.1}>
            <div className="mt-10 rounded-2xl bg-[#0A1638] text-white overflow-hidden">
              <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
              <div className="p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
                {SITE_CONFIG.stats.map((stat, idx) => {
                  const numberAccents = [
                    'text-[#38C8FF]',
                    'text-[#FF8A00]',
                    'text-[#7CE02B]',
                    'text-[#FFD036]',
                  ];
                  return (
                    <div key={stat.id} className="text-left">
                      <div
                        className={`font-heading text-3xl sm:text-4xl font-bold ${
                          numberAccents[idx % numberAccents.length]
                        }`}
                      >
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================================
          5. FEATURED PORTFOLIO (6 Project Cards Linking to Case Studies)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0070C9] mb-2">
                  Recent Installations
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
                  Featured Client Projects
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0070C9] hover:text-[#FF7A00] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Browse filterable portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PROJECTS.map((project, idx) => (
              <ScrollReveal key={project.slug} delay={idx * 0.05}>
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-hover-glow"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0A1638]">
                    <SmartImage
                      src={project.image}
                      alt={project.imageAlt}
                      width={800}
                      height={600}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackTitle={project.client}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1638]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                        <span>Read case study</span>
                        <ArrowRight className="w-4 h-4 text-[#38C8FF]" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#0070C9]">
                        {project.serviceCategory}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-[#0A1638] group-hover:text-[#0070C9] transition-colors leading-snug">
                      {project.client}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {project.summary}
                    </p>
                    <p className="mt-4 pt-3.5 border-t border-slate-100 text-xs font-medium text-[#0A1638]">
                      {project.headlineMetric}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. HOW WE WORK (Animated 5-Step Process Timeline)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F3F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#0070C9] mb-2">
                Our 5-Step Process
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
                From First Measurement to Final Illuminated Install
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Horizontal connecting hairline on large screens */}
            <div
              className="hidden lg:block absolute top-7 left-10 right-10 h-px bg-slate-300"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {SITE_CONFIG.workflowSteps.map((item, index) => (
                <ScrollReveal key={item.step} delay={index * 0.07}>
                  <div className="relative h-full rounded-2xl bg-white border border-slate-200/90 p-6">
                    <div
                      className={`relative z-10 w-10 h-10 rounded-xl font-heading text-sm font-bold flex items-center justify-center tabular-nums mb-4 ${
                        STEP_BADGE_COLORS[index % STEP_BADGE_COLORS.length]
                      }`}
                    >
                      {item.step}
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[#0A1638]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. TESTIMONIALS SLIDER
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#0070C9] mb-2">
                Client Feedback
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
                Rated 4.9/5 by Store Owners, Clinics, and Corporate Teams
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Over 84% of our signage business comes from repeat branches and direct
                client referrals across {SITE_CONFIG.serviceArea}.
              </p>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-11 h-11 rounded-xl border border-slate-200 hover:border-[#00AEEF] text-[#0A1638] hover:text-[#0070C9] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="w-11 h-11 rounded-xl border border-slate-200 hover:border-[#00AEEF] text-[#0A1638] hover:text-[#0070C9] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="ml-2 text-sm text-slate-500 tabular-nums">
                  {activeTestimonial + 1} / {TESTIMONIALS.length}
                </span>
              </div>

              <div className="mt-6">
                <Link
                  to="/clients"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0070C9] hover:text-[#FF7A00] transition-colors"
                >
                  <span>Read all client stories</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#F3F7FC] border border-slate-200/90 p-7 sm:p-10 min-h-[280px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${currentTestimonial.rating} out of 5 stars`}
                      >
                        {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#FFB800] text-[#FFB800]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-slate-500">
                        {currentTestimonial.industry} · {currentTestimonial.outcome}
                      </span>
                    </div>

                    <blockquote className="text-lg sm:text-xl text-[#0A1638] font-medium leading-relaxed">
                      &ldquo;{currentTestimonial.quote}&rdquo;
                    </blockquote>

                    <div className="mt-7 pt-5 border-t border-slate-200 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#0A1638] text-white font-heading text-sm font-semibold flex items-center justify-center shrink-0">
                        {currentTestimonial.initials}
                      </div>
                      <div>
                        <p className="font-heading text-sm font-semibold text-[#0A1638]">
                          {currentTestimonial.author}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-500">
                          {currentTestimonial.role}, {currentTestimonial.company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Indicator dots */}
                <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={i === activeTestimonial}
                      aria-label={`View testimonial from ${t.author}`}
                      onClick={() => setActiveTestimonial(i)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === activeTestimonial
                          ? 'w-7 bg-[#00AEEF]'
                          : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. FINAL CTA BANNER
      ===================================================================== */}
      <CtaBanner />
    </>
  );
}
