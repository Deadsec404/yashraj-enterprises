import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SEOHead, { buildLocalBusinessSchema } from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import SmartImage from '../components/ui/SmartImage';
import ServiceIcon, { getServiceAccent } from '../components/ui/ServiceIcon';
import ScrollReveal from '../components/ui/ScrollReveal';
import CtaBanner from '../components/CtaBanner';
import { SERVICES } from '../data/services';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';

export default function ServicesOverviewPage() {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : SITE_CONFIG.domain;

  const schemas = useMemo(() => [buildLocalBusinessSchema(origin)], [origin]);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    []
  );

  return (
    <>
      <SEOHead
        title={`Signage & Printing Services in ${SITE_CONFIG.city} | Yashraj Enterprises`}
        description={`Explore our 6 core signage services in ${SITE_CONFIG.city}: LED signboards, 3D acrylic sign boards, UV printing, flex & vinyl banners, inshop branding, and corporate gifts.`}
        path="/services"
        ogImage={SITE_IMAGES.inshopBranding}
        breadcrumbs={breadcrumbs}
        schemas={schemas}
      />

      <PageBanner
        title="Signage & Printing Services Built for Visibility"
        subtitle={`From glowing outdoor LED channel letters to precision interior acrylic plaques and custom corporate gifts—fabricated in-house in ${SITE_CONFIG.city}.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        backgroundImage={SITE_IMAGES.inshopBranding}
        metaLine={`6 Core Capabilities · ${SITE_CONFIG.serviceArea}`}
      />

      {/* Services 6-Card Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {SERVICES.map((service, idx) => {
              const accent = getServiceAccent(service.iconName);
              return (
                <ScrollReveal key={service.slug} delay={idx * 0.05}>
                  <article className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-hover-glow">
                    <Link
                      to={`/services/${service.slug}`}
                      className="block aspect-[4/3] overflow-hidden bg-slate-100"
                    >
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        fallbackTitle={service.name}
                      />
                    </Link>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                        <span className="inline-flex items-center gap-2 font-semibold text-[#0A1638]">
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

                      <h2 className="font-heading text-xl font-bold text-[#0A1638]">
                        <Link
                          to={`/services/${service.slug}`}
                          className="hover:text-[#0070C9] transition-colors"
                        >
                          {service.name}
                        </Link>
                      </h2>

                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 flex-1">
                        {service.benefits.slice(0, 2).map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2">
                            <Check
                              className={`w-4 h-4 ${accent.iconText} shrink-0 mt-0.5`}
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <Link
                          to={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0070C9] group-hover:text-[#FF7A00] transition-colors"
                        >
                          <span>Learn more</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                        <Link
                          to={`/contact?service=${encodeURIComponent(service.name)}`}
                          className="text-xs font-medium text-slate-500 hover:text-[#0A1638] transition-colors"
                        >
                          Get quote
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Comparison / Selector Guide */}
      <section className="py-16 sm:py-20 bg-[#F3F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#0070C9] mb-2">
              Quick Selection Guide
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1638]">
              Not Sure Which Signage Material Fits Your Space?
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white border border-slate-200/90">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F3F7FC]/70 text-xs font-semibold text-slate-600">
                  <th className="py-4 px-5">Service</th>
                  <th className="py-4 px-5">Best For</th>
                  <th className="py-4 px-5">Typical Turnaround</th>
                  <th className="py-4 px-5">Warranty / Finish</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {SERVICES.map((service) => (
                  <tr key={service.slug} className="hover:bg-[#F3F7FC]/60 transition-colors">
                    <td className="py-4 px-5 font-heading font-semibold text-[#0A1638]">
                      <Link
                        to={`/services/${service.slug}`}
                        className="hover:text-[#0070C9] transition-colors"
                      >
                        {service.name}
                      </Link>
                    </td>
                    <td className="py-4 px-5 text-slate-600">
                      {service.useCases[0].sector} &amp; {service.useCases[1].sector}
                    </td>
                    <td className="py-4 px-5 text-slate-700 tabular-nums whitespace-nowrap">
                      {service.startingTurnaround}
                    </td>
                    <td className="py-4 px-5 text-slate-600">{service.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Need Help Choosing the Right Material or Size?"
        subtext="Send a quick photo of your storefront or interior wall on WhatsApp and our signage engineer will recommend the ideal build and budget."
      />
    </>
  );
}
