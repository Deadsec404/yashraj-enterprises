import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Expand,
  MapPin,
  Calendar,
  Building2,
  Layers,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import SmartImage from '../components/ui/SmartImage';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider';
import Lightbox, { type LightboxImage } from '../components/ui/Lightbox';
import ScrollReveal from '../components/ui/ScrollReveal';
import NotFoundPage from './NotFoundPage';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { SITE_CONFIG } from '../data/siteConfig';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : SITE_CONFIG.domain;

  const projectIndex = project
    ? PROJECTS.findIndex((item) => item.slug === project.slug)
    : -1;
  const prevProject =
    projectIndex >= 0
      ? PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length]
      : undefined;
  const nextProject =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : undefined;

  const lightboxImages: LightboxImage[] = useMemo(() => {
    if (!project) return [];
    return project.gallery.map((item) => ({
      src: item.src,
      alt: item.alt,
      title: project.client,
      caption: item.caption,
    }));
  }, [project]);

  const schemas = useMemo(() => {
    if (!project) return [];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: `${project.client} — ${project.title}`,
        description: project.seoDescription,
        image: `${origin}${project.image}`,
        datePublished: project.completionDate,
        creator: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
        },
        about: project.serviceCategory,
        locationCreated: {
          '@type': 'Place',
          name: project.location,
        },
      },
    ];
  }, [project, origin]);

  const breadcrumbSchema = useMemo(
    () =>
      project
        ? [
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
            { name: project.client, path: `/portfolio/${project.slug}` },
          ]
        : [],
    [project]
  );

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEOHead
        title={project.seoTitle}
        description={project.seoDescription}
        path={`/portfolio/${project.slug}`}
        ogImage={project.image}
        ogType="article"
        breadcrumbs={breadcrumbSchema}
        schemas={schemas}
      />

      <PageBanner
        title={`${project.client}: ${project.title}`}
        subtitle={project.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Portfolio', to: '/portfolio' },
          { label: project.client },
        ]}
        backgroundImage={project.image}
        metaLine={`${project.serviceCategory} · ${project.location} · ${project.completionDate}`}
      />

      {/* Project Metadata Strip */}
      <section className="bg-[#F3F7FC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-[#0077D6] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500">Client &amp; Industry</dt>
                <dd className="font-semibold text-[#0A1638] mt-0.5">
                  {project.client} · {project.industry}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Layers className="w-4 h-4 text-[#C8007B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500">Service Used</dt>
                <dd className="font-semibold text-[#0A1638] mt-0.5">
                  <Link
                    to={`/services/${project.serviceSlug}`}
                    className="hover:text-[#0070C9] transition-colors"
                  >
                    {project.serviceCategory}
                  </Link>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E65C00] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500">Location</dt>
                <dd className="font-semibold text-[#0A1638] mt-0.5">{project.location}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-[#3F9400] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500">Completed</dt>
                <dd className="font-semibold text-[#0A1638] mt-0.5">
                  {project.completionDate}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Case Study Narrative */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Interactive Before / After Visual Comparison */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-4">
              Visual Impact Comparison
            </h2>
            <BeforeAfterSlider
              imageSrc={project.image}
              imageAlt={project.imageAlt}
              beforeLabel={project.beforeAfter.beforeLabel}
              afterLabel={project.beforeAfter.afterLabel}
              beforeFilterClass={project.beforeAfter.beforeFilterClass}
              caption={project.beforeAfter.caption}
            />
          </div>

          {/* Challenge / Solution / Result */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="h-full rounded-2xl bg-[#F3F7FC] border border-slate-200/80 p-7">
                <h2 className="font-heading text-xl font-bold text-[#0A1638]">
                  The Challenge
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <div className="h-full rounded-2xl bg-[#F3F7FC] border border-slate-200/80 p-7">
                <h2 className="font-heading text-xl font-bold text-[#0A1638]">
                  Our Solution
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Measurable Result Block */}
          <ScrollReveal>
            <div className="rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-9">
              <p className="text-sm font-semibold text-[#0070C9] mb-1.5">
                Measurable Outcome
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#0A1638]">
                {project.headlineMetric}
              </h2>
              <ul className="mt-5 space-y-3">
                {project.results.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#5EC700]/14 text-[#3F9400] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Image Gallery with Lightbox */}
          <ScrollReveal>
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0A1638] mb-5">
                Project Photo Gallery
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {project.gallery.map((photo, index) => (
                  <button
                    key={`${photo.src}-${index}`}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group text-left rounded-2xl overflow-hidden border border-slate-200/90 bg-white cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      <SmartImage
                        src={photo.src}
                        alt={photo.alt}
                        width={700}
                        height={525}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#0A1638]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-white text-[#0A1638] flex items-center justify-center shadow">
                          <Expand className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                    <p className="p-3.5 text-xs text-slate-600 leading-relaxed">
                      {photo.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Client Testimonial Quote */}
          <ScrollReveal>
            <div className="rounded-2xl bg-[#0A1638] text-white overflow-hidden">
              <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
              <div className="p-8 sm:p-10">
                <p className="text-xs font-semibold text-[#38C8FF] mb-3">
                  Client Testimonial
                </p>
                <blockquote className="text-lg sm:text-xl font-medium leading-relaxed text-white">
                  &ldquo;{project.testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="font-heading text-sm font-semibold text-white">
                    {project.testimonial.author}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    {project.testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Start Similar Project CTA */}
          <div className="rounded-2xl bg-[#F3F7FC] border border-slate-200/80 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0A1638]">
                Start a Similar {project.serviceCategory} Project
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Get a free scaled design preview and transparent manufacturing quote.
              </p>
            </div>
            <Link
              to={`/contact?service=${encodeURIComponent(project.serviceCategory)}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF7A00] hover:bg-[#E66800] text-[#0A1638] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a Similar Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Previous / Next Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevProject && (
              <Link
                to={`/portfolio/${prevProject.slug}`}
                className="group p-5 rounded-2xl border border-slate-200/90 hover:border-[#00AEEF] transition-colors flex items-center gap-4"
              >
                <ArrowLeft
                  className="w-5 h-5 text-slate-400 group-hover:text-[#0070C9] shrink-0 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-xs text-slate-500">Previous Project</span>
                  <span className="block font-heading text-sm font-semibold text-[#0A1638] group-hover:text-[#0070C9] truncate mt-0.5">
                    {prevProject.client}
                  </span>
                </div>
              </Link>
            )}

            {nextProject && (
              <Link
                to={`/portfolio/${nextProject.slug}`}
                className="group p-5 rounded-2xl border border-slate-200/90 hover:border-[#00AEEF] transition-colors flex items-center justify-end gap-4 text-right"
              >
                <div className="min-w-0">
                  <span className="block text-xs text-slate-500">Next Project</span>
                  <span className="block font-heading text-sm font-semibold text-[#0A1638] group-hover:text-[#0070C9] truncate mt-0.5">
                    {nextProject.client}
                  </span>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-slate-400 group-hover:text-[#0070C9] shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
          </nav>
        </div>
      </section>

      <Lightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
