import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ArrowRight,
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
  Expand,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import SmartImage from '../components/ui/SmartImage';
import FaqAccordion from '../components/ui/FaqAccordion';
import Lightbox, { type LightboxImage } from '../components/ui/Lightbox';
import ServiceIcon, { getServiceAccent } from '../components/ui/ServiceIcon';
import ScrollReveal from '../components/ui/ScrollReveal';
import NotFoundPage from './NotFoundPage';
import { SERVICES, getServiceBySlug } from '../data/services';
import { getProjectsByServiceSlug, PROJECTS } from '../data/projects';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : SITE_CONFIG.domain;

  const relatedProjects = useMemo(() => {
    if (!service) return [];
    const direct = getProjectsByServiceSlug(service.slug);
    const additional = PROJECTS.filter((p) => p.serviceSlug !== service.slug).slice(
      0,
      Math.max(0, 2 - direct.length)
    );
    return [...direct, ...additional];
  }, [service]);

  const relatedServices = useMemo(() => {
    if (!service) return [];
    return service.relatedServiceSlugs
      .map((s) => getServiceBySlug(s))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [service]);

  const miniGallery: LightboxImage[] = useMemo(() => {
    if (!service) return [];
    const primary: LightboxImage = {
      src: service.image,
      alt: service.imageAlt,
      title: `${service.name} — Signature Finish`,
      caption: service.tagline,
    };
    const fromProjects: LightboxImage[] = relatedProjects
      .flatMap((proj) =>
        proj.gallery.slice(0, 2).map((img) => ({
          src: img.src,
          alt: img.alt,
          title: proj.client,
          caption: img.caption,
        }))
      )
      .filter((img) => img.src !== service.image)
      .slice(0, 2);

    return [primary, ...fromProjects];
  }, [service, relatedProjects]);

  const schemas = useMemo(() => {
    if (!service) return [];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        serviceType: service.localKeyword,
        description: service.seoDescription,
        provider: {
          '@type': 'LocalBusiness',
          name: SITE_CONFIG.name,
          telephone: SITE_CONFIG.phoneDisplay,
          address: {
            '@type': 'PostalAddress',
            streetAddress: SITE_CONFIG.address.street,
            addressLocality: SITE_CONFIG.address.city,
            addressRegion: SITE_CONFIG.address.state,
            postalCode: SITE_CONFIG.address.postalCode,
            addressCountry: 'IN',
          },
        },
        areaServed: SITE_CONFIG.serviceArea,
        url: `${origin}/services/${service.slug}`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ];
  }, [service, origin]);

  const breadcrumbSchema = useMemo(
    () =>
      service
        ? [
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.name, path: `/services/${service.slug}` },
          ]
        : [],
    [service]
  );

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        ogImage={service.image}
        breadcrumbs={breadcrumbSchema}
        schemas={schemas}
      />

      <PageBanner
        title={`${service.name} in ${SITE_CONFIG.city}`}
        subtitle={service.tagline}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.name },
        ]}
        backgroundImage={service.image}
        metaLine={`${service.number}. ${service.name} · ${service.startingTurnaround} · ${service.warranty}`}
      />

      {/* Main Content + Sticky Desktop Sidebar Quote Card */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Primary Editorial Content */}
            <div className="lg:col-span-8 space-y-14">
              {/* Hero Photo + Detailed Description */}
              <div>
                <div className="rounded-2xl overflow-hidden border border-slate-200/90 aspect-[16/10] bg-slate-100">
                  <SmartImage
                    src={service.image}
                    alt={service.imageAlt}
                    width={1200}
                    height={750}
                    priority
                    className="w-full h-full object-cover"
                    fallbackTitle={service.name}
                  />
                </div>

                <div className="mt-8 space-y-4">
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A1638]">
                    Precision-Crafted {service.name} Solutions
                  </h2>
                  {service.detailedDescription.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base text-slate-600 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Key Benefits */}
              <ScrollReveal>
                <div className="pt-2">
                  <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-5">
                    Key Benefits
                  </h2>
                  <ul className="space-y-3.5">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#00AEEF]/14 text-[#0070C9] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Types, Materials & Sizes Offered */}
              <ScrollReveal>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-5">
                    Types, Materials &amp; Sizes Offered
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-2xl bg-[#F3F7FC] border border-slate-200/80 p-5"
                      >
                        <h3 className="font-heading text-sm font-semibold text-[#0A1638] mb-1.5">
                          {spec.label}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {spec.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Use Cases Across 6 Industries */}
              <ScrollReveal>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-5">
                    Ideal Use Cases
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-t border-slate-200 pt-5">
                    {service.useCases.map((useCase) => (
                      <div key={useCase.sector} className="pb-4 border-b border-slate-100">
                        <h3 className="font-heading text-base font-semibold text-[#0A1638]">
                          {useCase.sector}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                          {useCase.examples}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Mini Gallery with Lightbox */}
              <ScrollReveal>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-5">
                    Work Samples &amp; Finishes
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {miniGallery.map((img, idx) => (
                      <button
                        key={`${img.src}-${idx}`}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 text-left cursor-pointer"
                      >
                        <SmartImage
                          src={img.src}
                          alt={img.alt}
                          width={600}
                          height={450}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#0A1638]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="w-10 h-10 rounded-full bg-white text-[#0A1638] flex items-center justify-center shadow">
                            <Expand className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Related Portfolio Projects */}
              <ScrollReveal>
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <h2 className="font-heading text-2xl font-bold text-[#0A1638]">
                      Related Case Studies
                    </h2>
                    <Link
                      to="/portfolio"
                      className="text-sm font-semibold text-[#0070C9] hover:text-[#FF7A00] transition-colors"
                    >
                      All projects
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        to={`/portfolio/${project.slug}`}
                        className="group rounded-2xl border border-slate-200/90 overflow-hidden bg-white card-hover-glow"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                          <SmartImage
                            src={project.image}
                            alt={project.imageAlt}
                            width={700}
                            height={440}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-5">
                          <p className="text-xs text-slate-500">
                            <span className="font-medium text-[#0070C9]">
                              {project.serviceCategory}
                            </span>{' '}
                            · {project.location}
                          </p>
                          <h3 className="mt-1.5 font-heading text-base font-semibold text-[#0A1638] group-hover:text-[#0070C9] transition-colors">
                            {project.client}
                          </h3>
                          <p className="mt-1.5 text-xs text-slate-600">
                            {project.headlineMetric}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 5-Step Process */}
              <ScrollReveal>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-5">
                    How We Fabricate Your {service.shortTitle}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {SITE_CONFIG.workflowSteps.map((step, idx) => {
                      const stepColors = [
                        'text-[#0077D6]',
                        'text-[#9E00A8]',
                        'text-[#E65C00]',
                        'text-[#3F9400]',
                        'text-[#C27800]',
                      ];
                      return (
                        <div
                          key={step.step}
                          className="rounded-xl bg-[#F3F7FC] border border-slate-200/80 p-4"
                        >
                          <span
                            className={`font-heading text-xs font-bold tabular-nums ${
                              stepColors[idx % stepColors.length]
                            }`}
                          >
                            {step.step}
                          </span>
                          <h3 className="mt-1 font-heading text-sm font-semibold text-[#0A1638]">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                            {step.summary}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>

              {/* FAQ Accordion */}
              <ScrollReveal>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-5">
                    Frequently Asked Questions
                  </h2>
                  <FaqAccordion faqs={service.faqs} />
                </div>
              </ScrollReveal>
            </div>

            {/* Right Sticky "Get a Quote" CTA Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-2xl bg-[#0A1638] text-white overflow-hidden">
                <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
                <div className="p-6 sm:p-7">
                  <div className="w-11 h-11 rounded-xl bg-white/10 text-[#38C8FF] flex items-center justify-center mb-4">
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-white">
                    Get a Free {service.shortTitle} Quote
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    Share your approximate board size or upload a logo. We reply with an
                    itemized estimate and free layout preview within 24 hours.
                  </p>

                  <div className="mt-5 pt-5 border-t border-white/10 space-y-2.5 text-xs sm:text-sm text-slate-300">
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#38C8FF] shrink-0" aria-hidden="true" />
                      <span>Turnaround: {service.startingTurnaround}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#7CE02B] shrink-0" aria-hidden="true" />
                      <span>{service.warranty}</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.name)}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FF7A00] hover:bg-[#E66800] text-[#0A1638] font-semibold text-sm transition-colors"
                    >
                      <span>Request Free Quote</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Yashraj Enterprises, I need a quote for ${service.name} in ${SITE_CONFIG.city}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/18 text-white font-medium text-sm border border-white/15 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                      <span>WhatsApp Dimensions</span>
                    </a>
                    <a
                      href={`tel:${SITE_CONFIG.phoneHref}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-slate-300 hover:text-white text-sm font-medium transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#38C8FF]" aria-hidden="true" />
                      <span>Call {SITE_CONFIG.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Related Services List */}
              <div className="rounded-2xl bg-[#F3F7FC] border border-slate-200/80 p-6">
                <h3 className="font-heading text-base font-bold text-[#0A1638] mb-4">
                  Related Signage Services
                </h3>
                <ul className="space-y-3">
                  {relatedServices.map((rel) => {
                    const accent = getServiceAccent(rel.iconName);
                    return (
                      <li key={rel.slug}>
                        <Link
                          to={`/services/${rel.slug}`}
                          className="group flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-200/70 hover:border-[#00AEEF] transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-lg ${accent.chipBg} ${accent.iconText} flex items-center justify-center shrink-0`}
                            >
                              <ServiceIcon name={rel.iconName} className="w-4 h-4" />
                            </span>
                            <span className="font-heading text-sm font-semibold text-[#0A1638] group-hover:text-[#0070C9] truncate transition-colors">
                              {rel.name}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0070C9] shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 pt-4 border-t border-slate-200/80">
                  <p className="text-xs text-slate-500">
                    Explore all {SERVICES.length} manufacturing services in{' '}
                    <Link to="/services" className="font-semibold text-[#0070C9] hover:text-[#FF7A00]">
                      Services Overview
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Lightbox
        images={miniGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
