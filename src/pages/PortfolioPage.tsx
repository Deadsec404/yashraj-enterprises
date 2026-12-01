import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import SmartImage from '../components/ui/SmartImage';
import CtaBanner from '../components/CtaBanner';
import { PROJECTS } from '../data/projects';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'led-signboard', label: 'LED Signboard' },
  { id: 'acrylic-sign-board', label: 'Acrylic Sign Board' },
  { id: 'uv-printing', label: 'UV Printing' },
  { id: 'flex-vinyl-printing', label: 'Flex and Vinyl' },
  { id: 'inshop-branding', label: 'Inshop Branding' },
  { id: 'gift-articles', label: 'Gift Articles' },
] as const;

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.serviceSlug === activeFilter);
  }, [activeFilter]);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ],
    []
  );

  return (
    <>
      <SEOHead
        title={`Signage Portfolio & Case Studies | Yashraj Enterprises ${SITE_CONFIG.city}`}
        description={`Browse completed LED signboards, 3D acrylic lobby boards, UV-printed nameplates, flex banners, inshop branding, and corporate gift sets in ${SITE_CONFIG.city}.`}
        path="/portfolio"
        ogImage={SITE_IMAGES.ledSignboard}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        title="Client Signage Portfolio & Case Studies"
        subtitle={`Real storefront transformations, corporate interiors, and bespoke gift kits engineered in our ${SITE_CONFIG.city} workshop.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
        backgroundImage={SITE_IMAGES.ledSignboard}
        metaLine="6 Featured Case Studies · Filter by Service Category"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Tabs (No page reload) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter projects by service"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3F7FC] rounded-xl border border-slate-200/80"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0A1638] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0070C9] hover:bg-white/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-slate-500 tabular-nums shrink-0">
              Showing {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>

          {/* Animated Filtered Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-hover-glow"
                >
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="flex flex-col h-full"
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
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1638]/80 via-[#0A1638]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                          <span>View full case study</span>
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
                        <span aria-hidden="true">·</span>
                        <span>{project.completionDate}</span>
                      </div>

                      <h2 className="mt-2 font-heading text-xl font-bold text-[#0A1638] group-hover:text-[#0070C9] transition-colors">
                        {project.client}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-slate-700">
                        {project.title}
                      </p>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                        {project.summary}
                      </p>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-semibold text-[#0A1638]">
                        <span className="truncate">{project.headlineMetric}</span>
                        <ArrowRight
                          className="w-4 h-4 text-[#0070C9] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CtaBanner
        heading="Want Similar Craftsmanship for Your Business?"
        subtext="Tell us your signage category and dimensions—we will prepare a free concept preview and itemized quote."
      />
    </>
  );
}
