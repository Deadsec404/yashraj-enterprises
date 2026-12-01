import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import Breadcrumbs, { type BreadcrumbItem } from './Breadcrumbs';
import SmartImage from './SmartImage';

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  backgroundImage?: string;
  metaLine?: string;
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumbs,
  backgroundImage,
  metaLine,
}: PageBannerProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '18%']);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#0A1638] text-white"
    >
      {/* Optional parallax photographic backdrop with rich royal-navy & cyan-amber tint */}
      {backgroundImage ? (
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <SmartImage
            src={backgroundImage}
            alt=""
            width={1600}
            height={700}
            priority
            className="w-full h-[120%] object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1638] via-[#0A1638]/92 to-[#0A1638]/72" />
        </motion.div>
      ) : (
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_20%,rgba(0,174,239,0.20),transparent_48%),radial-gradient(circle_at_15%_85%,rgba(255,107,0,0.14),transparent_42%)]"
          aria-hidden="true"
        />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 md:pt-16 md:pb-20">
        <Breadcrumbs items={breadcrumbs} variant="dark" />
        {metaLine && (
          <p className="text-sm font-medium text-[#38C8FF] mb-2.5 tracking-wide">
            {metaLine}
          </p>
        )}
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl leading-[1.15]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Subtle 2px spectrum hairline echoing the logo base */}
      <div className="relative h-[2px] w-full brand-spectrum-bar opacity-90" aria-hidden="true" />
    </section>
  );
}
