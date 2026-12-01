import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { SITE_CONFIG } from '../data/siteConfig';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead
        title={`Page Not Found (404) | ${SITE_CONFIG.name}`}
        description={`The page you are looking for could not be found. Browse ${SITE_CONFIG.name} signage services, portfolio case studies, or request a free quote.`}
        path="/404"
      />

      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#0A1638] text-[#38C8FF] flex items-center justify-center mx-auto mb-6">
            <Compass className="w-7 h-7" aria-hidden="true" />
          </div>

          <p className="font-heading text-sm font-semibold text-[#0070C9] tabular-nums">
            Error 404
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#0A1638]">
            Even Great Wayfinding Misses a Turn
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            The page you requested may have moved or no longer exists. Use the links below
            to explore our signage services, view finished installations, or get a quote.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0A1638] hover:bg-[#132861] text-white font-semibold text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF7A00] hover:bg-[#E66800] text-[#0A1638] font-semibold text-sm transition-colors"
            >
              <span>Browse Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-200 hover:border-[#0070C9] text-[#0A1638] font-medium text-sm transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
