import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, useReducedMotion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { getWhatsAppUrl } from '../data/siteConfig';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Reset scroll position smoothly on route navigation
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A1638]">
      {/* 5-color logo spectrum scroll progress indicator (GPU scaleX only) */}
      <motion.div
        style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] brand-spectrum-bar origin-left z-50 pointer-events-none"
        aria-hidden="true"
      />

      <Navbar />

      <motion.main
        key={pathname}
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>

      <Footer />

      {/* Floating utility cluster: Back-to-top + WhatsApp CTA */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.18 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="w-11 h-11 rounded-full bg-white text-[#0A1638] border border-slate-200 shadow-md hover:border-[#00AEEF] hover:text-[#0070C9] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Yashraj Enterprises on WhatsApp"
          className="relative group inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1EBE5B] transition-colors"
        >
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ring pointer-events-none"
            aria-hidden="true"
          />
          <MessageCircle className="w-6 h-6 relative z-10" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
