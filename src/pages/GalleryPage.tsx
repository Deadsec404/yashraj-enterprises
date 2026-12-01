import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expand } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import SmartImage from '../components/ui/SmartImage';
import Lightbox, { type LightboxImage } from '../components/ui/Lightbox';
import CtaBanner from '../components/CtaBanner';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        src: item.src,
        alt: item.alt,
        title: item.title,
        caption: `${item.category} · ${item.location}`,
      })),
    [filteredItems]
  );

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Photo Gallery', path: '/gallery' },
    ],
    []
  );

  return (
    <>
      <SEOHead
        title={`Signage Photo Gallery | Yashraj Enterprises ${SITE_CONFIG.city}`}
        description={`View high-resolution photos of LED signboards, acrylic sign boards, UV printing, flex & vinyl installations, inshop branding, and gift articles in ${SITE_CONFIG.city}.`}
        path="/gallery"
        ogImage={SITE_IMAGES.inshopBranding}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        title="Signage & Fabrication Photo Gallery"
        subtitle="Inspect lighting warmth, laser-cut acrylic edges, UV print clarity, and finished commercial installations up close."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        backgroundImage={SITE_IMAGES.inshopBranding}
        metaLine="Click any photograph to open fullscreen Lightbox"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter gallery photos by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3F7FC] rounded-xl border border-slate-200/80"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0A1638] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0070C9] hover:bg-white/70'
                    }`}
                  >
                    {category === 'Flex and Vinyl Printing' ? 'Flex & Vinyl' : category}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-slate-500 tabular-nums shrink-0">
              {filteredItems.length} {filteredItems.length === 1 ? 'photo' : 'photos'}
            </p>
          </div>

          {/* Responsive Filterable Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative text-left rounded-2xl overflow-hidden border border-slate-200/90 bg-white card-hover-glow cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0A1638]">
                    <SmartImage
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackTitle={item.title}
                    />
                    <div className="absolute inset-0 bg-[#0A1638]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-white text-[#0A1638] flex items-center justify-center shadow-lg">
                        <Expand className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-slate-500">
                      <span className="font-medium text-[#0070C9]">{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.location}</span>
                    </p>
                    <h2 className="mt-1.5 font-heading text-base font-semibold text-[#0A1638] group-hover:text-[#0070C9] transition-colors">
                      {item.title}
                    </h2>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Lightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <CtaBanner
        heading="See a Finish You Like? Let’s Build Yours."
        subtext="Share a reference photo and your wall measurements to receive a tailored signage quote."
      />
    </>
  );
}
