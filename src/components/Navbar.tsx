import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';
import ServiceIcon, { getServiceAccent } from './ui/ServiceIcon';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // Close desktop dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
      isActive
        ? 'text-[#0A1638] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#00AEEF]'
        : 'text-slate-600 hover:text-[#0070C9]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[78px] sm:h-[92px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          aria-label={`${SITE_CONFIG.name} — Home`}
          className="inline-flex items-center shrink-0 focus-visible:rounded-lg"
        >
          <img
            src={SITE_IMAGES.logo}
            alt={SITE_CONFIG.name}
            width={180}
            height={120}
            className="h-[64px] sm:h-[78px] w-auto object-contain"
          />
        </Link>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isServicesActive
                  ? 'text-[#0A1638]'
                  : 'text-slate-600 hover:text-[#0070C9]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180 text-[#00AEEF]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[540px]"
                >
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                    <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
                    <div className="p-4">
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICES.map((service) => {
                          const accent = getServiceAccent(service.iconName);
                          return (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F3F7FC] transition-colors"
                            >
                              <span
                                className={`w-9 h-9 rounded-lg ${accent.chipBg} ${accent.iconText} flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105`}
                              >
                                <ServiceIcon name={service.iconName} className="w-4 h-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="block font-heading text-sm font-semibold text-[#0A1638] group-hover:text-[#0070C9] transition-colors">
                                  {service.name}
                                </span>
                                <span className="block text-xs text-slate-500 line-clamp-1 mt-0.5">
                                  {service.startingTurnaround}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between px-2">
                        <span className="text-xs text-slate-500">
                          Custom sizes fabricated in-house
                        </span>
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0070C9] hover:text-[#FF7A00] transition-colors whitespace-nowrap"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/portfolio" className={navLinkClass}>
            Portfolio
          </NavLink>
          <NavLink to="/clients" className={navLinkClass}>
            Clients
          </NavLink>
          <NavLink to="/gallery" className={navLinkClass}>
            Gallery
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0A1638] bg-[#FF7A00] hover:bg-[#E66800] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#0A1638] hover:bg-[#F3F7FC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-slate-200 bg-white"
          >
            <div className="px-4 py-5 space-y-1 max-h-[80vh] overflow-y-auto">
              <Link
                to="/"
                className="block px-3 py-3 rounded-xl text-base font-medium text-[#0A1638] hover:bg-[#F3F7FC]"
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-base font-medium text-[#0A1638] hover:bg-[#F3F7FC] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180 text-[#00AEEF]' : ''
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 pr-2 py-1 space-y-1">
                    <Link
                      to="/services"
                      className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0070C9] hover:bg-[#F3F7FC]"
                    >
                      All Services Overview
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="block px-3 py-2.5 rounded-lg text-sm text-slate-600 hover:text-[#0A1638] hover:bg-[#F3F7FC]"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/portfolio"
                className="block px-3 py-3 rounded-xl text-base font-medium text-[#0A1638] hover:bg-[#F3F7FC]"
              >
                Portfolio
              </Link>
              <Link
                to="/clients"
                className="block px-3 py-3 rounded-xl text-base font-medium text-[#0A1638] hover:bg-[#F3F7FC]"
              >
                Clients
              </Link>
              <Link
                to="/gallery"
                className="block px-3 py-3 rounded-xl text-base font-medium text-[#0A1638] hover:bg-[#F3F7FC]"
              >
                Gallery
              </Link>
              <Link
                to="/about"
                className="block px-3 py-3 rounded-xl text-base font-medium text-[#0A1638] hover:bg-[#F3F7FC]"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-3 rounded-xl text-base font-medium text-[#0A1638] hover:bg-[#F3F7FC]"
              >
                Contact
              </Link>

              <div className="pt-4 mt-3 border-t border-slate-100">
                <Link
                  to="/contact"
                  className="block w-full text-center px-5 py-3 text-sm font-semibold text-[#0A1638] bg-[#FF7A00] hover:bg-[#E66800] rounded-xl transition-colors"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
