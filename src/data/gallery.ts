/**
 * ============================================================================
 * YASHRAJ ENTERPRISES — GALLERY DATA
 * ============================================================================
 * Add new photos here to display them in the filterable /gallery page
 * with automatic Lightbox preview support.
 */

import { SITE_IMAGES } from './siteConfig';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  serviceSlug: string;
  location: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass: string;
}

export const GALLERY_CATEGORIES = [
  'All',
  'LED Signboard',
  'Acrylic Sign Board',
  'UV Printing',
  'Flex and Vinyl Printing',
  'Inshop Branding',
  'Gift Articles',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Lumière & Co. 3D Halo-Lit Bistro Facade',
    category: 'LED Signboard',
    serviceSlug: 'led-signboard',
    location: 'Ghatkopar East',
    src: SITE_IMAGES.ledSignboard,
    alt: 'Illuminated 3D acrylic LED channel letter signboard on modern restaurant exterior at twilight',
    width: 1280,
    height: 720,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'g2',
    title: 'Aurora Dental 3D Standoff Reception Board',
    category: 'Acrylic Sign Board',
    serviceSlug: 'acrylic-sign-board',
    location: 'Powai',
    src: SITE_IMAGES.acrylicBoard,
    alt: '3D laser-cut navy and amber acrylic sign board mounted on white marble reception wall with steel standoffs',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g3',
    title: 'Executive UV-Printed Acrylic Desk Nameplates',
    category: 'UV Printing',
    serviceSlug: 'uv-printing',
    location: 'Bandra Kurla Complex',
    src: SITE_IMAGES.uvPrinting,
    alt: 'Flatbed UV-printed clear acrylic desk nameplates and brushed metal conference room plaques',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g4',
    title: 'Aurora Home Backlit Corner Flex Fascia',
    category: 'Flex and Vinyl Printing',
    serviceSlug: 'flex-vinyl-printing',
    location: 'Lower Parel',
    src: SITE_IMAGES.flexVinyl,
    alt: 'Corner showroom exterior with vibrant backlit Star flex fascia and frosted glass window vinyl graphics',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g5',
    title: 'Modern Live Illuminated Retail Interior System',
    category: 'Inshop Branding',
    serviceSlug: 'inshop-branding',
    location: 'Andheri West',
    src: SITE_IMAGES.inshopBranding,
    alt: 'Contemporary retail store interior featuring backlit acrylic feature wall, shelf headers, and ceiling wayfinding',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g6',
    title: 'Apex Innovations Laser-Engraved Corporate Gift Kit',
    category: 'Gift Articles',
    serviceSlug: 'gift-articles',
    location: 'Vikhroli',
    src: SITE_IMAGES.giftArticles,
    alt: 'Custom corporate gift set including engraved crystal acrylic trophy, matte navy vacuum bottle, embossed diary, and wooden pen stand',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g7',
    title: 'Frosted Architectural Glass Privacy & Logo Etching',
    category: 'Flex and Vinyl Printing',
    serviceSlug: 'flex-vinyl-printing',
    location: 'Chembur',
    src: SITE_IMAGES.flexVinyl,
    alt: 'Precision-cut frosted sandblast glass vinyl decals on commercial showroom doors and windows',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g8',
    title: 'Edge-Lit Acrylic Brand Wall & Category Headers',
    category: 'Inshop Branding',
    serviceSlug: 'inshop-branding',
    location: 'Ghatkopar West',
    src: SITE_IMAGES.inshopBranding,
    alt: 'Warm edge-lit acrylic display wall and modular wooden shelf category lightboxes inside a retail store',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'g9',
    title: 'Brushed Metal Conference Sliders & UV Awards',
    category: 'UV Printing',
    serviceSlug: 'uv-printing',
    location: 'BKC, Mumbai',
    src: SITE_IMAGES.uvPrinting,
    alt: 'UV-printed corporate awards and occupied/available conference room door plaques in brushed metal finish',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
  },
];
