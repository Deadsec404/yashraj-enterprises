import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

interface CtaBannerProps {
  heading?: string;
  subtext?: string;
  serviceParam?: string;
}

export default function CtaBanner({
  heading = 'Ready to Upgrade Your Storefront or Office Signage?',
  subtext = 'Share your dimensions or logo and get a transparent quote plus a free scaled design preview within 24 hours.',
  serviceParam,
}: CtaBannerProps) {
  const quoteHref = serviceParam
    ? `/contact?service=${encodeURIComponent(serviceParam)}`
    : '/contact';

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#0A1638] text-white">
          <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
          <div
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_90%_18%,rgba(0,174,239,0.22),transparent_42%),radial-gradient(circle_at_12%_88%,rgba(255,107,0,0.16),transparent_40%)]"
            aria-hidden="true"
          />
          <div className="relative px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                {heading}
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                {subtext}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to={quoteHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF7A00] hover:bg-[#E66800] text-[#0A1638] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 text-white font-medium text-sm border border-white/15 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-slate-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#38C8FF]" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
