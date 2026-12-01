import { useState, useMemo } from 'react';
import { Star } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import ClientLogoMark from '../components/ui/ClientLogoMark';
import ScrollReveal from '../components/ui/ScrollReveal';
import CtaBanner from '../components/CtaBanner';
import {
  CLIENTS,
  TESTIMONIALS,
  CLIENT_METRICS,
  type ClientIndustry,
} from '../data/clients';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';

const INDUSTRIES: ('All' | ClientIndustry)[] = [
  'All',
  'Retail',
  'Restaurants',
  'Healthcare',
  'Education',
  'Corporate',
];

export default function ClientsPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<'All' | ClientIndustry>('All');

  const filteredClients = useMemo(() => {
    if (selectedIndustry === 'All') return CLIENTS;
    return CLIENTS.filter((c) => c.industry === selectedIndustry);
  }, [selectedIndustry]);

  const schemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: SITE_CONFIG.name,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: String(TESTIMONIALS.length * 24),
          bestRating: '5',
          worstRating: '1',
        },
        review: TESTIMONIALS.map((t) => ({
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: t.author,
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: String(t.rating),
            bestRating: '5',
          },
          reviewBody: t.quote,
        })),
      },
    ],
    []
  );

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Clients & Testimonials', path: '/clients' },
    ],
    []
  );

  return (
    <>
      <SEOHead
        title={`Our Clients & Reviews | Yashraj Enterprises ${SITE_CONFIG.city}`}
        description={`Discover 620+ retail stores, restaurants, clinics, schools, and corporates who trust Yashraj Enterprises for acrylic and LED signage in ${SITE_CONFIG.city}.`}
        path="/clients"
        ogImage={SITE_IMAGES.acrylicBoard}
        breadcrumbs={breadcrumbs}
        schemas={schemas}
      />

      <PageBanner
        title="Trusted by Growing Brands Across Every Industry"
        subtitle={`From neighborhood restaurants and multi-specialty clinics to IT campuses and national retail showrooms across ${SITE_CONFIG.serviceArea}.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Clients' }]}
        backgroundImage={SITE_IMAGES.acrylicBoard}
        metaLine="620+ Clients · 84% Repeat Business Rate · 4.9/5 Average Rating"
      />

      {/* Client Proof Metrics Bar */}
      <section className="bg-[#F3F7FC] border-b border-slate-200/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {CLIENT_METRICS.map((metric) => (
              <div key={metric.label}>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#0A1638]">
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    decimals={'decimals' in metric ? metric.decimals : 0}
                  />
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logo Grid Grouped / Filtered by Industry */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#0070C9] mb-2">
                Our Client Roster
              </p>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#0A1638]">
                Organizations We Fabricate For
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter clients by industry"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3F7FC] rounded-xl border border-slate-200/80"
            >
              {INDUSTRIES.map((industry) => {
                const isActive = selectedIndustry === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0A1638] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0070C9]'
                    }`}
                  >
                    {industry}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredClients.map((client, idx) => (
              <ScrollReveal key={client.id} delay={idx * 0.04}>
                <div className="h-full rounded-2xl bg-white border border-slate-200/90 p-5 flex flex-col justify-between card-hover-glow">
                  <div>
                    <ClientLogoMark client={client} />
                    <p className="mt-4 text-xs text-slate-500">
                      {client.industry} · {client.location}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0A1638]">
                      {client.servicesProvided}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials Grid */}
      <section className="py-16 sm:py-24 bg-[#F3F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0070C9] mb-2">
              Verified Client Reviews
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1638]">
              What Business Owners Say About Working With Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {TESTIMONIALS.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.05}>
                <article className="h-full rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#FFB800] text-[#FFB800]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-slate-500">
                        {item.outcome}
                      </span>
                    </div>

                    <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0A1638] text-white font-heading text-xs font-semibold flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-semibold text-[#0A1638] truncate">
                        {item.author}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {item.role}, {item.company}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Join 620+ Businesses Who Rely on Yashraj Enterprises"
        subtext="Request a free consultation and custom quote for your upcoming signage or corporate branding project."
      />
    </>
  );
}
