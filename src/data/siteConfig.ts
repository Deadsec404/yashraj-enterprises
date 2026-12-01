/**
 * ============================================================================
 * YASHRAJ ENTERPRISES — CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Edit the values below to update your business details across the entire
 * website (Navbar, Footer, Contact Page, WhatsApp links, SEO meta tags,
 * and JSON-LD LocalBusiness schema) in one place.
 */

export const SITE_IMAGES = {
  logo: '/yashraj-logo.png',
  ledSignboard: '/src/assets/images/hero_led_signboard_1795979240709.jpg',
  acrylicBoard: '/src/assets/images/service_acrylic_clinic_1795979240901.jpg',
  uvPrinting: '/src/assets/images/service_uv_printing_1795979241608.jpg',
  flexVinyl: '/src/assets/images/service_flex_vinyl_1795979242751.jpg',
  inshopBranding: '/src/assets/images/service_inshop_branding_1795979244664.jpg',
  giftArticles: '/src/assets/images/service_gift_articles_1795979244342.jpg',
} as const;

export const SITE_CONFIG = {
  // REPLACE: Your business name and tagline
  name: 'Yashraj Enterprises',
  legalName: 'Yashraj Enterprises Signage & Printing',
  tagline: 'Acrylic Sign Board Manufacturer & Custom Sign Shop',

  // REPLACE: Your primary city and service region (used automatically in local SEO)
  city: 'Mumbai',
  state: 'Maharashtra',
  country: 'India',
  serviceArea: 'Ghatkopar East, Mumbai, Navi Mumbai & Thane',

  // REPLACE: Your live website URL (used for canonical tags and JSON-LD)
  domain: 'https://www.yashrajenterprises.com',

  // REPLACE: Your phone & WhatsApp numbers (keep digits only for whatsappNumber with country code)
  phoneDisplay: '090290 29595',
  phoneHref: '+919029029595',
  whatsappNumber: '919029029595',
  whatsappDefaultMessage:
    'Hello Yashraj Enterprises, I would like a free quote for custom signage.',

  // REPLACE: Your business email
  email: 'sales@yashrajenterprises.com',

  // REPLACE: Your workshop/shop address (NAP consistency across Footer, Contact & Schema)
  address: {
    street: 'Shop No,17,19/24 Ambedkar Chowk, 2, 90 Feet Rd, Pant Nagar, Ghatkopar East',
    city: 'Mumbai',
    state: 'Maharashtra',
    postalCode: '400075',
    full: 'Shop No,17,19/24 Ambedkar Chowk, 2, 90 Feet Rd, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400075',
  },

  // REPLACE: Your working hours
  hours: {
    summary: 'Mon – Sat: 9:30 AM – 7:30 PM',
    sunday: 'Sunday: By Appointment',
    schemaOpeningHours: 'Mo-Sa 09:30-19:30',
  },

  // REPLACE: Google Maps embed query (or paste your exact Google Maps embed URL)
  googleMapsQuery:
    'Shop+No+17+19%2F24+Ambedkar+Chowk+90+Feet+Rd+Pant+Nagar+Ghatkopar+East+Mumbai+Maharashtra+400075',

  // REPLACE: Your live social media and Google Business Profile URLs
  social: {
    instagram: 'https://instagram.com/yashrajenterprises',
    facebook: 'https://facebook.com/yashrajenterprises',
    googleBusinessProfile: 'https://g.page/r/yashraj-enterprises-signage',
  },

  // REPLACE: Your verified business milestones
  stats: [
    { id: 'projects', value: 1450, suffix: '+', label: 'Signage Projects Delivered' },
    { id: 'clients', value: 620, suffix: '+', label: 'Business Clients Served' },
    { id: 'years', value: 12, suffix: '+', label: 'Years of Fabrication Craft' },
    { id: 'cities', value: 18, suffix: '+', label: 'Cities & Industrial Hubs' },
  ],

  // Shared 5-step signage manufacturing workflow
  workflowSteps: [
    {
      step: '01',
      title: 'Consult',
      summary: 'Site survey, measurements, visibility assessment, and material recommendations.',
    },
    {
      step: '02',
      title: 'Design',
      summary: 'Scale 2D/3D visual mockups showing exact dimensions, color finishes, and lighting.',
    },
    {
      step: '03',
      title: 'Approval',
      summary: 'Final sign-off on typography, material thickness, LED wattage, and itemized quotation.',
    },
    {
      step: '04',
      title: 'Production',
      summary: 'In-house CNC routing, CO2 laser cutting, flatbed UV printing, and waterproofing tests.',
    },
    {
      step: '05',
      title: 'Installation',
      summary: 'Safe on-site mounting, concealed wiring, final illumination check, and warranty handover.',
    },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
