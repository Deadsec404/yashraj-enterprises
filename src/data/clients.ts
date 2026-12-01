/**
 * ============================================================================
 * YASHRAJ ENTERPRISES — CLIENTS & TESTIMONIALS DATA
 * ============================================================================
 * Replace sample client names and testimonials below with your real clients.
 */

export type ClientIndustry =
  | 'Retail'
  | 'Restaurants'
  | 'Healthcare'
  | 'Education'
  | 'Corporate';

export interface ClientItem {
  id: string;
  name: string;
  industry: ClientIndustry;
  monogram: string;
  tagline: string;
  servicesProvided: string;
  location: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: ClientIndustry;
  rating: number;
  initials: string;
  outcome: string;
}

// 8 Sample Client Logos (rendered with crisp geometric SVG wordmarks—replace with real client SVGs/PNGs easily)
export const CLIENTS: ClientItem[] = [
  {
    id: 'lumiere-bistro',
    name: 'Lumière & Co.',
    industry: 'Restaurants',
    monogram: 'LC',
    tagline: 'Modern Bistro',
    servicesProvided: '3D LED Signboard & Window Etching',
    location: 'Ghatkopar East',
  },
  {
    id: 'aurora-dental',
    name: 'Aurora Dental',
    industry: 'Healthcare',
    monogram: 'AD',
    tagline: 'Healthcare Clinic',
    servicesProvided: 'Acrylic Lobby Board & Wayfinding',
    location: 'Powai',
  },
  {
    id: 'apex-dynamics',
    name: 'Apex Dynamics',
    industry: 'Corporate',
    monogram: 'AX',
    tagline: 'Technologies',
    servicesProvided: 'UV-Printed Plaques & Office Signage',
    location: 'Bandra Kurla Complex',
  },
  {
    id: 'modern-live',
    name: 'Modern Live',
    industry: 'Retail',
    monogram: 'ML',
    tagline: 'Lifestyle Flagship',
    servicesProvided: 'Full Inshop Branding & Lightboxes',
    location: 'Andheri West',
  },
  {
    id: 'aurora-design',
    name: 'Aurora Home',
    industry: 'Retail',
    monogram: 'AH',
    tagline: 'Design Showroom',
    servicesProvided: 'Backlit Flex Fascia & Frosted Vinyl',
    location: 'Lower Parel',
  },
  {
    id: 'crestview-academy',
    name: 'Crestview Academy',
    industry: 'Education',
    monogram: 'CA',
    tagline: 'International School',
    servicesProvided: 'Campus Directional Boards & Trophies',
    location: 'Mulund West',
  },
  {
    id: 'saffron-kitchen',
    name: 'Saffron Hearth',
    industry: 'Restaurants',
    monogram: 'SH',
    tagline: 'Fine Dining',
    servicesProvided: 'Halo LED Facade & Backlit Menu Boards',
    location: 'Chembur',
  },
  {
    id: 'veritas-diagnostics',
    name: 'Veritas Health',
    industry: 'Healthcare',
    monogram: 'VH',
    tagline: 'Diagnostics Center',
    servicesProvided: '24/7 LED Cross Board & Department Signage',
    location: 'Vikhroli East',
  },
];

// 6 Sample Testimonials (with full name, role, business, rating, and concrete outcome)
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Our old painted facade disappeared after dusk. Yashraj Enterprises fabricated a warm halo-lit 3D LED board that increased evening walk-ins by over 40% within two months.',
    author: 'Rohan Kulkarni',
    role: 'Co-Founder',
    company: 'Lumière & Co. Modern Bistro',
    industry: 'Restaurants',
    rating: 5,
    initials: 'RK',
    outcome: '+42% evening walk-ins',
  },
  {
    id: 't2',
    quote:
      'The 3D frosted and navy acrylic board in our reception looks architectural and crisp. Their installation crew drilled cleanly into marble and completed all 9 clinic rooms in 72 hours.',
    author: 'Dr. Meera Deshmukh',
    role: 'Chief Dental Surgeon',
    company: 'Aurora Dental & Healthcare Clinic',
    industry: 'Healthcare',
    rating: 5,
    initials: 'MD',
    outcome: '72-hour turnkey delivery',
  },
  {
    id: 't3',
    quote:
      'We ordered 140 UV-printed acrylic desk plates and conference room sliders for our new office floors. Every single name was spotless, scratch-resistant, and delivered ahead of move-in.',
    author: 'Siddharth Joshi',
    role: 'VP Workplace Operations',
    company: 'Apex Dynamics Technologies',
    industry: 'Corporate',
    rating: 5,
    initials: 'SJ',
    outcome: '140+ zero-defect plaques',
  },
  {
    id: 't4',
    quote:
      'From our 42-foot backlit showroom flex fascia to intricate frosted glass patterns, Yashraj handled every measurement and overnight installation with zero wrinkles and spot-on brand colors.',
    author: 'Ananya Patwardhan',
    role: 'Creative Director',
    company: 'Aurora Design & Home Showroom',
    industry: 'Retail',
    rating: 5,
    initials: 'AP',
    outcome: '42 ft corner fascia',
  },
  {
    id: 't5',
    quote:
      'Their inshop branding completely changed how customers move through our 4,200 sq ft store. The warm backlit shelf headers and suspended aisle signs lifted back-of-store engagement immediately.',
    author: 'Vikramaditya Rao',
    role: 'Retail Operations Head',
    company: 'Modern Live Lifestyle Store',
    industry: 'Retail',
    rating: 5,
    initials: 'VR',
    outcome: '+28% shopper dwell time',
  },
  {
    id: 't6',
    quote:
      'When another vendor dropped our annual summit order last minute, Yashraj produced a physical sample in 24 hours and delivered 350 laser-engraved gift kits plus 24 crystal trophies two days early.',
    author: 'Neha Deshpande',
    role: 'Head of People & Culture',
    company: 'Apex Innovations Group',
    industry: 'Corporate',
    rating: 5,
    initials: 'ND',
    outcome: '350 kits delivered early',
  },
];

export const CLIENT_METRICS = [
  { value: 620, suffix: '+', label: 'Active Business Clients' },
  { value: 84, suffix: '%', label: 'Repeat & Referral Client Rate' },
  { value: 1450, suffix: '+', label: 'Completed Signage Installations' },
  { value: 4.9, suffix: '/5', label: 'Average Client Rating', decimals: 1 },
] as const;
