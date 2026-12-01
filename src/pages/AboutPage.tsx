import { useMemo } from 'react';
import {
  Target,
  Eye,
  ShieldCheck,
  Sparkles,
  Wrench,
  Clock,
  Cpu,
  Layers,
} from 'lucide-react';
import SEOHead, { buildLocalBusinessSchema } from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import SmartImage from '../components/ui/SmartImage';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import ScrollReveal from '../components/ui/ScrollReveal';
import CtaBanner from '../components/CtaBanner';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Zero Material Shortcuts',
    description:
      'We specify cast acrylic thickness, LED chip brand, and SMPS wattage transparently on every quotation—never swapping in cheaper substitutes.',
  },
  {
    icon: Wrench,
    title: 'Craftsmanship at Every Edge',
    description:
      'Flame-polished laser edges, concealed mounting studs, weather-sealed wiring, and plumb alignment are standard on every job.',
  },
  {
    icon: Clock,
    title: 'Respect for Launch Deadlines',
    description:
      'Store inaugurations and corporate events cannot slip. Our in-house workshop lets us schedule fabrication and overnight installs reliably.',
  },
  {
    icon: Sparkles,
    title: 'Design-First Thinking',
    description:
      'Good signage balances typography, viewing distance, lighting temperature, and facade materials so your brand looks intentional day and night.',
  },
];

const MACHINERY_LIST = [
  {
    name: 'Industrial CO2 Laser Cutting Bed (8×4 ft)',
    spec: 'Precision cutting & flame-smooth edge finish on 2mm–20mm cast acrylic and wood.',
  },
  {
    name: 'Heavy-Duty CNC Router Table',
    spec: 'Clean routing and bending grooves for ACP fascia panels, MDF, aluminium, and WPC.',
  },
  {
    name: '1440 DPI Flatbed UV Printer (CMYK + White + Varnish)',
    spec: 'Direct scratch-resistant color & raised spot gloss printing on acrylic, glass, metal, and gifts.',
  },
  {
    name: '10-Foot Wide Eco-Solvent & Plotter Suite',
    spec: 'Calibrated Star flex banners, backlit media, frosted glass etching film, and contour vinyl decals.',
  },
  {
    name: 'Fiber Laser Metal Engraving Unit',
    spec: 'Permanent precision branding on stainless steel plaques, vacuum bottles, pens, and corporate kits.',
  },
  {
    name: 'IP67 LED Testing & Burn-In Bench',
    spec: 'Every illuminated channel letter is power-tested for uniform brightness before leaving the workshop.',
  },
];

const MILESTONES = [
  {
    year: '2014',
    title: 'Founded in Mumbai',
    detail: 'Started as a dedicated acrylic fabrication and local shop-board workshop serving neighborhood retailers.',
  },
  {
    year: '2017',
    title: 'In-House CNC & Laser Expansion',
    detail: 'Added automated CO2 laser cutting and CNC routing to manufacture 3D LED channel letters completely in-house.',
  },
  {
    year: '2020',
    title: 'Flatbed UV & Corporate Gifting Division',
    detail: 'Introduced direct-to-substrate UV printing and fiber laser engraving for IT parks, clinics, and executive awards.',
  },
  {
    year: '2023',
    title: '1,000+ Installations Crossed',
    detail: 'Expanded our dedicated installation crews to execute multi-outlet inshop branding across 18+ cities.',
  },
  {
    year: '2026',
    title: 'Full-Scale Architectural Signage Partner',
    detail: 'Serving 620+ active business clients with 84% repeat business and 4.9/5 client satisfaction.',
  },
];

export default function AboutPage() {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : SITE_CONFIG.domain;

  const schemas = useMemo(() => [buildLocalBusinessSchema(origin)], [origin]);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    []
  );

  return (
    <>
      <SEOHead
        title={`About Yashraj Enterprises | Signage Company in ${SITE_CONFIG.city}`}
        description={`Learn about Yashraj Enterprises—12+ years crafting custom acrylic sign boards, LED signboards, UV printing, and retail branding in ${SITE_CONFIG.city}.`}
        path="/about"
        ogImage={SITE_IMAGES.acrylicBoard}
        breadcrumbs={breadcrumbs}
        schemas={schemas}
      />

      <PageBanner
        title={`12+ Years Crafting Signage That Stands Out in ${SITE_CONFIG.city}`}
        subtitle="We are a hands-on acrylic sign board manufacturer and signage workshop built on honest materials, modern machinery, and reliable on-site execution."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        backgroundImage={SITE_IMAGES.acrylicBoard}
        metaLine={`Established 2014 · ${SITE_CONFIG.serviceArea}`}
      />

      {/* Company Story & Workshop Photo Split */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-sm font-semibold text-[#0070C9]">Our Story</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
                Built by Fabricators Who Care About Every Millimeter
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Yashraj Enterprises began in 2014 with a straightforward goal: give local
                business owners access to crisp, weatherproof, architectural-grade signage
                without unpredictable brokers or poor-quality materials that fade after one
                monsoon.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Today, our workshop in {SITE_CONFIG.city} combines precision laser cutters,
                CNC routers, flatbed UV printers, and experienced electrical installers under
                one roof. Whether you need a single 3D acrylic clinic reception logo or a
                15-branch retail branding rollout, your project is designed, fabricated,
                tested, and installed directly by our own team.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 rounded-2xl overflow-hidden border border-slate-200/90 aspect-[16/10] bg-slate-100">
                <SmartImage
                  src={SITE_IMAGES.inshopBranding}
                  alt="Precision retail and interior signage craftsmanship by Yashraj Enterprises"
                  width={1024}
                  height={640}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 aspect-[4/3] bg-slate-100">
                <SmartImage
                  src={SITE_IMAGES.uvPrinting}
                  alt="UV printed acrylic executive desk nameplates and metallic plaques"
                  width={600}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 aspect-[4/3] bg-slate-100">
                <SmartImage
                  src={SITE_IMAGES.giftArticles}
                  alt="Laser engraved corporate trophies and custom gift sets"
                  width={600}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-[#F3F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <ScrollReveal>
              <div className="h-full rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-9">
                <div className="w-11 h-11 rounded-xl bg-[#00AEEF]/12 text-[#0077D6] flex items-center justify-center mb-5">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#0A1638]">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  To help businesses of every size command instant street and interior
                  presence through honest materials, sharp in-house fabrication, transparent
                  pricing, and dependable on-time installation.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <div className="h-full rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-9">
                <div className="w-11 h-11 rounded-xl bg-[#FF6B00]/12 text-[#E65C00] flex items-center justify-center mb-5">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#0A1638]">
                  Our Vision
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  To be the most trusted regional signage and visual branding manufacturer—
                  known for architectural finish quality, energy-efficient LED innovation,
                  and long-term client partnerships.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0070C9] mb-2">Core Values</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
              How We Stand Behind Every Board We Ship
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              const valueAccents = [
                'text-[#0077D6] bg-[#00AEEF]/12',
                'text-[#C8007B] bg-[#C8007B]/10',
                'text-[#E65C00] bg-[#FF6B00]/12',
                'text-[#3F9400] bg-[#5EC700]/12',
              ];
              return (
                <ScrollReveal key={val.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl bg-[#F3F7FC] border border-slate-200/80 p-6">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                        valueAccents[idx % valueAccents.length]
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[#0A1638]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Machinery & Materials Used */}
      <section className="bg-[#0A1638] text-white">
        <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#38C8FF] mb-2">
                In-House Infrastructure
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Machinery &amp; Grade-A Materials Used
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md">
              We stock virgin cast acrylic, 304 stainless steel, branded 3M/Avery vinyls,
              and waterproof Samsung/Osram LEDs for fast turnaround.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MACHINERY_LIST.map((machine, idx) => (
              <ScrollReveal key={machine.name} delay={idx * 0.05}>
                <div className="h-full rounded-2xl bg-white/5 border border-white/10 p-6">
                  <div className="flex items-center gap-2.5 text-[#38C8FF] mb-3">
                    {idx % 2 === 0 ? (
                      <Cpu className="w-5 h-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Layers className="w-5 h-5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-xs font-semibold tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {machine.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {machine.spec}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Stats Counters */}
          <div className="mt-14 pt-12 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {SITE_CONFIG.stats.map((stat, idx) => {
              const numberAccents = [
                'text-[#38C8FF]',
                'text-[#FF8A00]',
                'text-[#7CE02B]',
                'text-[#FFD036]',
              ];
              return (
                <div key={stat.id}>
                  <div
                    className={`font-heading text-3xl sm:text-4xl font-bold ${
                      numberAccents[idx % numberAccents.length]
                    }`}
                  >
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0070C9] mb-2">
              Our Journey
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
              Milestones Since 2014
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {MILESTONES.map((item, idx) => {
              const yearColors = [
                'text-[#0077D6]',
                'text-[#9E00A8]',
                'text-[#E65C00]',
                'text-[#3F9400]',
                'text-[#C27800]',
              ];
              return (
                <ScrollReveal key={item.year} delay={idx * 0.05}>
                  <div className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
                    <div
                      className={`sm:col-span-2 font-heading text-2xl font-bold tabular-nums ${
                        yearColors[idx % yearColors.length]
                      }`}
                    >
                      {item.year}
                    </div>
                    <div className="sm:col-span-4 font-heading text-lg font-semibold text-[#0A1638]">
                      {item.title}
                    </div>
                    <p className="sm:col-span-6 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Visit Our Workshop or Schedule a Free Site Survey"
        subtext={`Stop by our ${SITE_CONFIG.city} facility to inspect cast acrylic samples, LED color temperatures, and UV print finishes in person.`}
      />
    </>
  );
}
