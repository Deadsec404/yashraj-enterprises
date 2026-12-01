import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { SERVICES } from '../data/services';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1638] text-slate-300">
      {/* 5-color print spectrum hairline matching the YashRaj logo base */}
      <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand Logo & NAP Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              aria-label={`${SITE_CONFIG.name} — Home`}
              className="inline-flex items-center bg-white rounded-xl px-5 py-3 shadow-sm"
            >
              <img
                src={SITE_IMAGES.logo}
                alt={SITE_CONFIG.name}
                width={180}
                height={120}
                loading="lazy"
                className="h-[72px] sm:h-[80px] w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {SITE_CONFIG.tagline} serving {SITE_CONFIG.serviceArea}. Precision CNC laser
              fabrication, waterproof LED signage, UV printing, and turnkey installation.
            </p>

            {/* Social & Google Business Profile links */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={SITE_CONFIG.social.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#38C8FF] hover:text-white transition-colors font-medium"
              >
                <span>Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Column 2: Services Links */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold text-white tracking-wide mb-4">
              Our Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#38C8FF] transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Links */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-semibold text-white tracking-wide mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#38C8FF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#38C8FF] transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#38C8FF] transition-colors">
                  Client Portfolio
                </Link>
              </li>
              <li>
                <Link to="/clients" className="hover:text-[#38C8FF] transition-colors">
                  Clients &amp; Reviews
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#38C8FF] transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#38C8FF] transition-colors">
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Consistent NAP (Name, Address, Phone) for Local SEO */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold text-white tracking-wide mb-4">
              Visit Our Workshop
            </h2>
            <address className="not-italic space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF7A00] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.phoneHref}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#5EC700] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>{SITE_CONFIG.hours.summary}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{SITE_CONFIG.hours.sunday}</p>
                </div>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Quiet Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </a>
            <Link to="/contact" className="hover:text-white transition-colors">
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
