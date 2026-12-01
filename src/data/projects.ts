/**
 * ============================================================================
 * YASHRAJ ENTERPRISES — PORTFOLIO / CASE STUDIES DATA
 * ============================================================================
 * Add new projects here to automatically populate the Home page showcase,
 * the filterable /portfolio page, and individual /portfolio/<slug> pages.
 */

import { SITE_CONFIG, SITE_IMAGES } from './siteConfig';

export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  industry: string;
  location: string;
  serviceSlug: string;
  serviceCategory: string;
  completionDate: string;
  summary: string;
  headlineMetric: string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  beforeAfter: {
    beforeLabel: string;
    afterLabel: string;
    caption: string;
    beforeFilterClass: string;
  };
  challenge: string;
  solution: string;
  results: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  seoTitle: string;
  seoDescription: string;
}

const CITY = SITE_CONFIG.city;

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'lumiere-modern-bistro-led-sign',
    title: 'Warm Halo-Lit 3D LED Storefront Signage',
    client: 'Lumière & Co. Modern Bistro',
    industry: 'Restaurants & Hospitality',
    location: `Ghatkopar East, ${CITY}`,
    serviceSlug: 'led-signboard',
    serviceCategory: 'LED Signboard',
    completionDate: 'September 2026',
    summary:
      'Dual-tone 3D acrylic and brushed dark-bronze LED channel letters with warm 3000K halo illumination across a 22-foot slate facade.',
    headlineMetric: '+42% evening walk-in footfall within 60 days of installation',
    image: SITE_IMAGES.ledSignboard,
    imageAlt: 'Lumière & Co. Modern Bistro illuminated 3D LED channel letter facade signboard at twilight',
    gallery: [
      {
        src: SITE_IMAGES.ledSignboard,
        alt: 'Full twilight view of Lumière & Co. glowing 3D LED signboard',
        caption: 'Evening twilight illumination with warm amber sub-headline and crisp white halo channel letters',
      },
      {
        src: SITE_IMAGES.inshopBranding,
        alt: 'Coordinated interior illuminated accent framing and directional signage',
        caption: 'Coordinated interior accent illumination aligned with the exterior storefront temperature',
      },
      {
        src: SITE_IMAGES.acrylicBoard,
        alt: 'Precision 3D laser-cut acrylic lettering finish detail',
        caption: 'Laser-cut cast acrylic returns ensuring crisp letter geometry from acute street angles',
      },
    ],
    beforeAfter: {
      beforeLabel: 'Unlit Dusk Facade',
      afterLabel: '3000K LED Illuminated',
      caption: 'Drag the handle to compare the unlit architectural facade against our custom warm-amber & halo LED installation.',
      beforeFilterClass: 'brightness-[0.42] saturate-[0.35] contrast-[0.92]',
    },
    challenge:
      'Located on a tree-lined avenue with competing restaurants, Lumière & Co.’s previous flat painted wooden board virtually disappeared after 6:30 PM, causing dine-in guests and delivery drivers to overshoot the entrance.',
    solution:
      'We engineered a two-tier 3D LED channel letter system mounted directly onto matte charcoal stone cladding. Primary letters used CNC-routed bronze-finish returns with crisp 4000K rear halo glow, paired with a warm 3000K amber acrylic sub-headline and matching etched glass entry door decals.',
    results: [
      '42% increase in spontaneous evening walk-in diners reported in the first two months',
      'Clear street legibility from 140+ feet away even during monsoon drizzle',
      'Total lighting load kept under 165 watts using high-efficiency IP67 Samsung LED modules',
    ],
    testimonial: {
      quote:
        'Guests literally comment on our facade before they even sit down. Yashraj Enterprises nailed the exact warm-amber bistro vibe without looking harsh or garish.',
      author: 'Rohan Kulkarni',
      role: 'Co-Founder, Lumière & Co. Modern Bistro',
    },
    seoTitle: `Restaurant LED Signboard Case Study | Yashraj Enterprises ${CITY}`,
    seoDescription: `See how Yashraj Enterprises crafted a 22-ft warm halo-lit 3D LED signboard for Lumière & Co. Modern Bistro in ${CITY}, boosting evening walk-ins by 42%.`,
  },
  {
    slug: 'aurora-dental-clinic-acrylic-board',
    title: '3D Standoff Acrylic Reception Wall & Wayfinding',
    client: 'Aurora Dental & Healthcare Clinic',
    industry: 'Healthcare & Clinics',
    location: `Powai, ${CITY}`,
    serviceSlug: 'acrylic-sign-board',
    serviceCategory: 'Acrylic Sign Board',
    completionDate: 'August 2026',
    summary:
      '8mm frosted satin acrylic backing panel with 5mm glossy navy and warm-amber raised 3D letters mounted on brushed stainless steel standoffs.',
    headlineMetric: 'Completed across 1 lobby wall + 9 consultation rooms in 72 hours',
    image: SITE_IMAGES.acrylicBoard,
    imageAlt: 'Aurora Dental & Healthcare Clinic 3D glossy navy and amber acrylic sign board mounted on white marble lobby wall',
    gallery: [
      {
        src: SITE_IMAGES.acrylicBoard,
        alt: 'Main reception lobby 3D acrylic sign board at Aurora Dental Clinic',
        caption: '8mm satin-white cast acrylic backplate with raised 3D navy and amber brand letters',
      },
      {
        src: SITE_IMAGES.uvPrinting,
        alt: 'Matching consultation room door plaques and reception desk plates',
        caption: 'Matching room status plaques and executive desk signage across clinical suites',
      },
      {
        src: SITE_IMAGES.flexVinyl,
        alt: 'Frosted privacy glass striping for clinical cabins',
        caption: 'Precision-cut frosted glass privacy decals installed on consultation partitions',
      },
    ],
    beforeAfter: {
      beforeLabel: 'Bare Marble Lobby Wall',
      afterLabel: '3D Acrylic Installed',
      caption: 'Slide to compare the understated unbranded lobby finish against the crisp dimension and contrast of raised cast acrylic.',
      beforeFilterClass: 'grayscale-[0.85] brightness-[1.06] contrast-[0.78] blur-[0.4px]',
    },
    challenge:
      'Aurora Dental was opening a flagship multi-specialty clinic with expansive white marble walls. They needed clinical trust and warmth without heavy glowing fixtures that felt overly commercial in a daylight lobby.',
    solution:
      'We fabricated a 7×2.5 ft matte-frosted cast acrylic base plate secured with 8 brushed 304 stainless steel standoffs, layered with laser-cut 5mm gloss navy and warm-gold acrylic letters and a custom-inlaid emblem—complemented by a compact illuminated reception counter inset.',
    results: [
      'Delivered and installed complete lobby + 9 consultation door signs within 72 hours prior to inauguration',
      'Zero glare under bright architectural downlights thanks to satin backing diffusion',
      'Effortless daily sanitization with alcohol-based clinical cleaners without fading',
    ],
    testimonial: {
      quote:
        'Our reception immediately puts first-time patients at ease. The edge finish on the laser-cut letters and the precision alignment on our marble wall are flawless.',
      author: 'Dr. Meera Deshmukh',
      role: 'Chief Dental Surgeon, Aurora Dental & Healthcare Clinic',
    },
    seoTitle: `Clinic Acrylic Sign Board Case Study | Yashraj Enterprises ${CITY}`,
    seoDescription: `3D laser-cut acrylic reception sign board and clinical room signage built for Aurora Dental Clinic in ${CITY} by Yashraj Enterprises.`,
  },
  {
    slug: 'apex-dynamics-uv-nameplates',
    title: 'Direct UV-Printed Executive Nameplates & Door Plaques',
    client: 'Apex Dynamics Technologies',
    industry: 'Corporate & IT',
    location: `Bandra Kurla Complex, ${CITY}`,
    serviceSlug: 'uv-printing',
    serviceCategory: 'UV Printing',
    completionDate: 'July 2026',
    summary:
      '140+ custom flatbed UV-printed clear acrylic executive desk nameplates, brushed aluminium sliding conference plaques, and recognition awards.',
    headlineMetric: '140+ personalized office plaques delivered in 4 working days',
    image: SITE_IMAGES.uvPrinting,
    imageAlt: 'Direct UV printed clear acrylic executive desk nameplates and brushed metal conference room slider plaques',
    gallery: [
      {
        src: SITE_IMAGES.uvPrinting,
        alt: 'Collection of UV-printed clear acrylic desk nameplates and metallic door signs',
        caption: 'Second-surface UV printing with opaque white backing on 10mm beveled crystal acrylic blocks',
      },
      {
        src: SITE_IMAGES.giftArticles,
        alt: 'Matching annual leadership awards and corporate merchandise',
        caption: 'Matching UV-printed leadership plaques created for the annual corporate townhall',
      },
      {
        src: SITE_IMAGES.acrylicBoard,
        alt: 'Reception architectural wall branding',
        caption: 'Consistent corporate typography carried from reception through every workspace desk',
      },
    ],
    beforeAfter: {
      beforeLabel: 'Standard Paper Inserts',
      afterLabel: 'UV-Cured Acrylic & Metal',
      caption: 'Compare flat monochrome office labels against high-contrast UV-printed crystal acrylic and brushed aluminium plaques.',
      beforeFilterClass: 'sepia-[0.25] saturate-[0.25] contrast-[0.82]',
    },
    challenge:
      'Moving into a new 3-floor corporate headquarters, Apex Dynamics wanted uniform executive desk plates, occupied/available conference room sliders, and department identifiers that wouldn’t peel or look cheap like vinyl stickers.',
    solution:
      'We used our flatbed UV printer to print razor-sharp typography with dual-layer white ink directly onto 10mm diamond-polished acrylic blocks and brushed anodized aluminium sliders—incorporating scratch-proof matte varnish.',
    results: [
      '140+ individually named desk and cabin plaques produced with zero typographical defects',
      'Unified visual standard across 3 corporate floors and 12 boardrooms',
      'Reorder turnarounds reduced to 24 hours whenever new leadership joins',
    ],
    testimonial: {
      quote:
        'Switching from paper-insert holders to Yashraj’s UV-printed acrylic blocks elevated our entire office aesthetic. Even fine titles and logos look printed inside solid glass.',
      author: 'Siddharth Joshi',
      role: 'VP Workplace Operations, Apex Dynamics',
    },
    seoTitle: `UV Printed Office Nameplates Case Study | Yashraj Enterprises ${CITY}`,
    seoDescription: `140+ direct UV-printed acrylic desk nameplates and aluminium conference plaques fabricated for Apex Dynamics in ${CITY}.`,
  },
  {
    slug: 'aurora-design-showroom-flex-vinyl',
    title: 'Backlit Showroom Fascia & Frosted Window Vinyls',
    client: 'Aurora Design & Home Showroom',
    industry: 'Retail Showrooms',
    location: `Lower Parel, ${CITY}`,
    serviceSlug: 'flex-vinyl-printing',
    serviceCategory: 'Flex and Vinyl Printing',
    completionDate: 'October 2026',
    summary:
      '42-foot wrap-around corner backlit Star flex fascia board paired with precision plotter-cut frosted glass window branding.',
    headlineMetric: '42 linear feet of corner storefront visibility installed overnight',
    image: SITE_IMAGES.flexVinyl,
    imageAlt: 'Aurora Design & Home corner showroom featuring taut backlit navy-to-amber flex fascia and frosted vinyl glass graphics',
    gallery: [
      {
        src: SITE_IMAGES.flexVinyl,
        alt: 'Corner street view of Aurora Design & Home showroom fascia and window vinyls',
        caption: 'Seamless corner backlit fascia with crisp white brand typography and warm horizon gradient',
      },
      {
        src: SITE_IMAGES.inshopBranding,
        alt: 'Interior showroom lighting and category signage',
        caption: 'Interior wayfinding coordinated with the storefront color system',
      },
      {
        src: SITE_IMAGES.ledSignboard,
        alt: 'Evening illumination clarity on corner retail facades',
        caption: 'High-contrast legibility maintained from bright noon daylight through evening dusk',
      },
    ],
    beforeAfter: {
      beforeLabel: 'Weathered Old Banner',
      afterLabel: 'Taut Backlit Star Flex',
      caption: 'Slide to inspect the difference between faded unlaminated print and high-density eco-solvent backlit Star flex.',
      beforeFilterClass: 'saturate-[0.3] brightness-[0.88] contrast-[0.8]',
    },
    challenge:
      'Occupying a prime corner showroom with floor-to-ceiling glass, the client needed bold street-level presence visible to fast-moving traffic while preserving natural daylight and curated interior previews through the windows.',
    solution:
      'We built a rust-proof powder-coated MS tension frame wrapped in 440 GSM backlit Star flex with deep navy-to-warm-amber print calibration. Across 160 sq ft of storefront glass, our installers applied custom plotter-cut frosted architectural patterns and matte gold logo decals.',
    results: [
      '42 linear feet of wrinkle-free corner fascia tensioned and illuminated in a single weekend',
      '35% stronger drive-by brand recall reported from showroom visitor surveys',
      'Window frosting added privacy at eye-level while keeping the showroom open and sunlit',
    ],
    testimonial: {
      quote:
        'Our showroom finally looks like a flagship destination from both sides of the intersection. Zero wrinkles on the flex and razor-clean frosted glass detailing.',
      author: 'Ananya Patwardhan',
      role: 'Creative Director, Aurora Design & Home',
    },
    seoTitle: `Showroom Flex & Vinyl Signage Case Study | Yashraj Enterprises ${CITY}`,
    seoDescription: `42-ft backlit Star flex showroom fascia and frosted vinyl glass graphics for Aurora Design & Home in ${CITY}.`,
  },
  {
    slug: 'modern-live-flagship-inshop-branding',
    title: 'Complete Retail Flagship Inshop Branding System',
    client: 'Modern Live Lifestyle Store',
    industry: 'Retail & Lifestyle',
    location: `Andheri West, ${CITY}`,
    serviceSlug: 'inshop-branding',
    serviceCategory: 'Inshop Branding',
    completionDate: 'June 2026',
    summary:
      'Full 4,200 sq ft retail interior branding: glowing acrylic entry feature wall, warm backlit shelf headers, ceiling aisle blades, and textured wall mural.',
    headlineMetric: '+28% average customer dwell time across back-of-store aisles',
    image: SITE_IMAGES.inshopBranding,
    imageAlt: 'Modern Live retail store interior with illuminated acrylic wall frame, backlit shelf headers, and ceiling aisle wayfinding signs',
    gallery: [
      {
        src: SITE_IMAGES.inshopBranding,
        alt: 'Full interior vista of Modern Live flagship retail branding',
        caption: 'Edge-lit acrylic statement wall, warm shelf lightboxes, and suspended matte aisle signs',
      },
      {
        src: SITE_IMAGES.flexVinyl,
        alt: 'Coordinated glass storefront graphics',
        caption: 'Matching storefront entry graphics welcoming shoppers into the lifestyle space',
      },
      {
        src: SITE_IMAGES.acrylicBoard,
        alt: 'Precision acrylic wall craftsmanship',
        caption: 'Clean standoff-mounted illuminated acrylic branding near the main entrance',
      },
    ],
    beforeAfter: {
      beforeLabel: 'Unbranded Retail Shell',
      afterLabel: 'Full Inshop Branding',
      caption: 'Compare a flat retail interior against illuminated zone headers and structured architectural wayfinding.',
      beforeFilterClass: 'saturate-[0.22] brightness-[0.86] contrast-[0.84]',
    },
    challenge:
      'Modern Live had four distinct product departments across a deep 4,200 sq ft floorplate, but shoppers were clustering near the entrance because rear aisles lacked clear visual hierarchy and department cues.',
    solution:
      'We fabricated an illuminated acrylic emblem wall at entry, custom warm-diffused backlit category headers above every wooden shelving bay, double-sided suspended aluminium aisle blades, and a floor-to-ceiling textured vinyl feature mural at the store’s focal point.',
    results: [
      '28% longer average shopper dwell time and noticeably higher footfall to rear Bath & Wellbeing aisles',
      'Modular shelf header inserts allow the store team to update seasonal sections in minutes',
      'Installed overnight across two shifts with zero lost retail trading hours',
    ],
    testimonial: {
      quote:
        'Yashraj Enterprises didn’t just print signs—they solved how shoppers navigate our store. Everything from the warm shelf glow to the hanging aisle signs feels bespoke.',
      author: 'Vikramaditya Rao',
      role: 'Retail Operations Head, Modern Live',
    },
    seoTitle: `Retail Inshop Branding Case Study | Yashraj Enterprises ${CITY}`,
    seoDescription: `Full 4,200 sq ft inshop branding with backlit shelf headers, acrylic displays, and ceiling wayfinding for Modern Live in ${CITY}.`,
  },
  {
    slug: 'apex-innovations-corporate-gift-set',
    title: 'Executive Leadership Awards & 350 Corporate Gift Kits',
    client: 'Apex Innovations Group',
    industry: 'Corporate & Events',
    location: `Vikhroli, ${CITY}`,
    serviceSlug: 'gift-articles',
    serviceCategory: 'Gift Articles',
    completionDate: 'October 2026',
    summary:
      '350 personalized 4-piece executive gift hampers plus 24 solid 15mm laser-engraved crystal acrylic leadership awards.',
    headlineMetric: '350 personalized gift kits & 24 awards delivered 2 days ahead of schedule',
    image: SITE_IMAGES.giftArticles,
    imageAlt: 'Apex Innovations corporate gift set with laser-engraved acrylic award, matte navy vacuum bottle, embossed diary, and wooden pen stand',
    gallery: [
      {
        src: SITE_IMAGES.giftArticles,
        alt: 'Complete 4-piece Apex Innovations corporate gift hamper and acrylic award',
        caption: 'Laser-etched 15mm clear acrylic award paired with matte navy flask, debossed notebook, and walnut pen stand',
      },
      {
        src: SITE_IMAGES.uvPrinting,
        alt: 'Individualized recognition plaques and desk plates',
        caption: 'Precision variable-data engraving and UV color printing for individual awardee names',
      },
      {
        src: SITE_IMAGES.acrylicBoard,
        alt: 'Coordinated event reception branding',
        caption: 'Consistent brand palette carried across event signage and takeaway hampers',
      },
    ],
    beforeAfter: {
      beforeLabel: 'Unbranded Off-the-Shelf Items',
      afterLabel: 'Laser-Engraved & Debossed Kit',
      caption: 'Compare generic promotional stock against precision laser-engraved acrylic, metal, wood, and blind-debossed stationery.',
      beforeFilterClass: 'saturate-[0.35] contrast-[0.82] brightness-[0.95]',
    },
    challenge:
      'For their annual leadership summit, Apex Innovations needed 350 cohesive executive kits plus 24 individually named crystal acrylic trophies within a tight 6-day window—after another vendor missed their quality sample.',
    solution:
      'Using our in-house CO2 laser, fiber metal engraver, and UV flatbed setup, we produced a physical approval kit within 24 hours, then personalized matte-navy vacuum bottles, blind-debossed hardcover journals, walnut pen stands, and 15mm flame-polished acrylic trophies.',
    results: [
      'All 350 gift sets + 24 individually named awards quality-checked and delivered 48 hours before the summit',
      'Zero spelling errors across 374 personalized pieces through automated vector templating',
      'Immediate repeat order booked for Q1 new-hire onboarding kits',
    ],
    testimonial: {
      quote:
        'When our previous supplier backed out a week before our summit, Yashraj delivered a physical sample the next day and executed 350 flawless kits ahead of time.',
      author: 'Neha Deshpande',
      role: 'Head of People & Culture, Apex Innovations Group',
    },
    seoTitle: `Corporate Gift Articles Case Study | Yashraj Enterprises ${CITY}`,
    seoDescription: `350 custom corporate gift sets and 24 laser-engraved acrylic trophies delivered in ${CITY} by Yashraj Enterprises.`,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectsByServiceSlug(serviceSlug: string): ProjectItem[] {
  return PROJECTS.filter((project) => project.serviceSlug === serviceSlug);
}
