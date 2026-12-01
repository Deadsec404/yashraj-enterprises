/**
 * ============================================================================
 * YASHRAJ ENTERPRISES — SERVICES DATA
 * ============================================================================
 * Add, edit, or reorder services here. Each entry automatically generates
 * its own dedicated page at /services/<slug>, SEO tags, FAQs, and JSON-LD.
 */

import { SITE_CONFIG, SITE_IMAGES } from './siteConfig';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceSpec {
  label: string;
  details: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  name: string;
  shortTitle: string;
  iconName: 'Lightbulb' | 'Layers' | 'Printer' | 'Maximize2' | 'Store' | 'Gift';
  tagline: string;
  shortDescription: string;
  detailedDescription: string[];
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  localKeyword: string;
  startingTurnaround: string;
  warranty: string;
  benefits: string[];
  specifications: ServiceSpec[];
  useCases: { sector: string; examples: string }[];
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
}

const CITY = SITE_CONFIG.city;

export const SERVICES: ServiceItem[] = [
  {
    slug: 'led-signboard',
    number: '01',
    name: 'LED Signboard',
    shortTitle: 'LED Signboard',
    iconName: 'Lightbulb',
    tagline: 'High-brightness 3D channel letters and backlit fascia boards engineered for 24/7 storefront visibility.',
    shortDescription:
      'Weatherproof 3D acrylic LED letters, backlit glow boxes, and halo-lit steel channel signage built with IP67 modules.',
    detailedDescription: [
      `Make your storefront unmistakable after sunset. As a dedicated LED signboard maker in ${CITY}, Yashraj Enterprises fabricates custom front-lit, halo-lit, and edge-lit acrylic LED boards tailored to your brand guidelines and facade architecture.`,
      'Every LED signboard is built in-house using cast acrylic sheets, CNC-cut ACP (Aluminium Composite Panel) backings, waterproof IP67 Samsung or Osram LED modules, and surge-protected SMPS power supplies—delivering uniform glow without dark spots or flickering.',
    ],
    image: SITE_IMAGES.ledSignboard,
    imageAlt: `Illuminated 3D acrylic LED channel letter storefront signboard fabricated by Yashraj Enterprises in ${CITY}`,
    seoTitle: `LED Signboard Maker in ${CITY} | Yashraj Enterprises`,
    seoDescription: `Custom 3D LED signboards, backlit acrylic channel letters, and glow sign boards in ${CITY}. IP67 waterproof modules, 2-year warranty, fast installation.`,
    localKeyword: `LED signboard maker ${CITY}`,
    startingTurnaround: '4–6 working days',
    warranty: '2-Year LED & Power Supply Warranty',
    benefits: [
      'Up to 65% lower power consumption compared to traditional fluorescent light boxes',
      'IP67 weather-sealed LED modules engineered for monsoon rain and harsh UV heat',
      'Zero hot-spots with laser-precision acrylic light diffusion across every letter stroke',
      'Concealed wiring and corrosion-resistant aluminium or stainless steel returns',
      'Custom color temperatures: warm amber (3000K), natural white (4500K), daylight (6500K), or RGB',
    ],
    specifications: [
      {
        label: 'Sign Types',
        details: '3D Acrylic Channel Letters, Halo/Backlit SS Letters, ACP Routed LED Boards, Clip-On Slim LED Frames, Neon Flex Signs',
      },
      {
        label: 'Materials Used',
        details: '3mm–12mm Cast Acrylic, 3mm–4mm ACP Sheet, 304 Brushed/Gold Stainless Steel, Powder-Coated MS Frame',
      },
      {
        label: 'Illumination',
        details: 'IP67 Samsung / Osram 12V LED Modules, Mean Well / Waterproof SMPS Power Drivers',
      },
      {
        label: 'Custom Sizes',
        details: 'From compact 2×1 ft reception signs up to 40×8 ft multi-story building fascia boards',
      },
    ],
    useCases: [
      { sector: 'Shops & Showrooms', examples: 'Main street fascia boards, corner blade signs, window neon accents' },
      { sector: 'Restaurants & Cafes', examples: 'Warm halo-lit bistro letters, illuminated menu boards, rooftop branding' },
      { sector: 'Hospitals & Clinics', examples: '24/7 emergency entry signs, pharmacy cross LED boards, directional totems' },
      { sector: 'Offices & IT Parks', examples: 'Building elevation logos, illuminated reception walls, floor directories' },
      { sector: 'Schools & Institutes', examples: 'Main gate name boards, auditorium entrances, campus block signage' },
      { sector: 'Events & Expos', examples: 'Backlit exhibition stalls, portable lightboxes, stage logo cutouts' },
    ],
    faqs: [
      {
        question: 'How long do your outdoor LED signboards typically last?',
        answer: 'Our IP67-rated LED modules are rated for 50,000+ operating hours—roughly 7 to 10 years of nightly commercial use—paired with UV-stabilized cast acrylic that resists yellowing.',
      },
      {
        question: 'Are the LED signboards completely safe during heavy monsoon rains?',
        answer: 'Yes. We use waterproof silicone-encapsulated LED modules, sealed acrylic letter seams, drainage weep holes, and rainproof SMPS power supplies mounted in protected enclosures.',
      },
      {
        question: 'What is the difference between front-lit and backlit (halo) LED letters?',
        answer: 'Front-lit acrylic letters glow brightly through the face for maximum road visibility from afar, while backlit/halo letters cast a refined warm or cool glow behind opaque metal faces onto the wall.',
      },
      {
        question: 'How much electricity does an average shop LED board consume?',
        answer: 'A standard 10×3 ft 3D LED signboard typically draws only 120W to 180W—less than two household ceiling fans—keeping monthly electricity costs very low.',
      },
      {
        question: 'Do you handle on-site measurement and installation?',
        answer: `Yes. Our technical team conducts free site measurements across ${CITY} and surrounding areas, designs a scaled preview for approval, and handles complete elevated mounting and wiring.`,
      },
      {
        question: 'Can you match our exact brand colors and logo font?',
        answer: 'Absolutely. We color-match Pantone/CMYK brand shades using translucent colored acrylics, precision-cut vinyl overlays, or direct UV printing on frosted diffuser panels.',
      },
    ],
    relatedServiceSlugs: ['acrylic-sign-board', 'inshop-branding', 'flex-vinyl-printing'],
  },
  {
    slug: 'acrylic-sign-board',
    number: '02',
    name: 'Acrylic Sign Board',
    shortTitle: 'Acrylic Sign Board',
    iconName: 'Layers',
    tagline: 'Razor-sharp laser-cut 3D acrylic signage with glass-like gloss and refined architectural hardware.',
    shortDescription:
      'Custom 3D reception logos, frosted glass-finish nameplates, directional plaques, and standoff-mounted office boards.',
    detailedDescription: [
      `As a specialist acrylic sign board manufacturer in ${CITY}, we transform optical-grade cast acrylic sheets into clean, enduring architectural signage for clinics, offices, retail boutiques, and residential complexes.`,
      'Using high-precision CO2 laser cutters and diamond edge polishing, every letter and backing plate achieves crystal-smooth edges without burrs or clouding. Mount with brushed stainless steel standoffs, brass spacers, or flush concealed studs.',
    ],
    image: SITE_IMAGES.acrylicBoard,
    imageAlt: `3D laser-cut acrylic reception sign board mounted with stainless steel standoffs in a clinic lobby`,
    seoTitle: `Acrylic Sign Board Manufacturer ${CITY} | Yashraj Enterprises`,
    seoDescription: `Precision laser-cut 3D acrylic sign boards, reception logos, and office nameplates in ${CITY}. Cast acrylic, stainless standoffs, and clean installation.`,
    localKeyword: `acrylic sign board manufacturer ${CITY}`,
    startingTurnaround: '2–4 working days',
    warranty: '3-Year Color & Adhesive Warranty',
    benefits: [
      '100% virgin cast acrylic that stays optically clear and resists sun-yellowing',
      'Flame-polished, laser-smooth edges with zero chipping or rough seams',
      'Lightweight yet 10× more impact-resistant than architectural glass panels',
      'Available in gloss, matte frosted, mirror gold, rose gold, and metallic brushed finishes',
      'Effortless maintenance—wipes clean with a microfiber cloth in seconds',
    ],
    specifications: [
      {
        label: 'Acrylic Types',
        details: 'Clear Cast Acrylic, Frosted/Matte Satin, Colored Opaque, Mirror Gold/Silver, Dual-Layer Sandwich Boards',
      },
      {
        label: 'Sheet Thickness',
        details: '2mm, 3mm, 5mm, 8mm, 10mm, and heavy 12mm architectural plates',
      },
      {
        label: 'Mounting Hardware',
        details: 'Brushed Stainless Steel Standoffs, Matte Black/Gold Studs, VHB Industrial Tape, Pin-Mounted 3D Cutouts',
      },
      {
        label: 'Standard & Custom Sizes',
        details: 'Desk plates (8×3 in), Door plaques (12×6 in), Reception walls (4×2 ft to 12×4 ft)',
      },
    ],
    useCases: [
      { sector: 'Offices & Corporate', examples: 'Lobby brand walls, cabin nameplates, conference room sliders, floor directories' },
      { sector: 'Hospitals & Clinics', examples: 'Doctor consultation boards, department wayfinding, reception brand walls' },
      { sector: 'Shops & Salons', examples: 'Checkout wall logos, product category headers, price & service menus' },
      { sector: 'Restaurants & Hotels', examples: 'Room number plaques, washroom icons, reserved table markers, bar menus' },
      { sector: 'Schools & Colleges', examples: 'Principal & faculty room boards, laboratory safety plaques, honor rolls' },
      { sector: 'Events & Real Estate', examples: 'Model flat displays, tower directories, society main entrance boards' },
    ],
    faqs: [
      {
        question: 'Why do you use cast acrylic instead of cheaper extruded acrylic?',
        answer: 'Cast acrylic offers superior optical clarity, cleaner laser-cut edges, greater rigidity, and far stronger UV and scratch resistance—so your lobby sign looks crisp for years.',
      },
      {
        question: 'Can an acrylic sign board be mounted on glass, marble, or textured walls?',
        answer: 'Yes. We select the right mounting method for your surface—stainless standoffs for drywall/marble, high-bond clear 3M VHB adhesive for glass partitions, or pin studs for wood cladding.',
      },
      {
        question: 'Can we combine acrylic boards with subtle LED backlighting?',
        answer: 'Yes! We frequently build dual-layer frosted acrylic boards with hidden warm or cool LED strip backlighting for corporate receptions and clinics.',
      },
      {
        question: 'What thickness should I choose for a reception wall logo?',
        answer: 'For backing panels we recommend 5mm to 8mm cast acrylic for substantial visual presence, paired with 3mm to 5mm raised 3D laser-cut letters on top.',
      },
      {
        question: 'How fast can you deliver standard acrylic door signs and nameplates?',
        answer: 'Standard nameplates and cabin plaques are ready within 24–48 hours. Larger multi-layered reception boards typically take 3–4 working days including installation.',
      },
    ],
    relatedServiceSlugs: ['led-signboard', 'uv-printing', 'inshop-branding'],
  },
  {
    slug: 'uv-printing',
    number: '03',
    name: 'UV Printing',
    shortTitle: 'UV Printing',
    iconName: 'Printer',
    tagline: 'Direct-to-substrate flatbed UV printing with razor-sharp micro-text, white ink layers, and raised tactile varnish.',
    shortDescription:
      'High-resolution direct UV flatbed printing on acrylic, metal, glass, wood, sunboard, ACP, and promotional merchandise.',
    detailedDescription: [
      `Unlock photographic accuracy on virtually any rigid material. Our commercial UV printing service in ${CITY} cures eco-friendly UV inks instantly with LED lamps directly onto acrylic, aluminium, glass, MDF wood, leatherette, and PVC foam boards.`,
      'Unlike vinyl stickers that peel or bubble over time, direct UV ink bonds permanently to the surface—supporting opaque white underbase printing on clear/dark materials and spot gloss embossing for tactile luxury.',
    ],
    image: SITE_IMAGES.uvPrinting,
    imageAlt: `Direct flatbed UV printed acrylic executive desk nameplates and brushed metal office door plaques`,
    seoTitle: `UV Printing Service in ${CITY} | Yashraj Enterprises`,
    seoDescription: `Direct flatbed UV printing on acrylic, metal, wood, glass, and sunboard in ${CITY}. Scratch-resistant, white ink & spot gloss printing with quick turnaround.`,
    localKeyword: `UV printing service ${CITY}`,
    startingTurnaround: '1–3 working days',
    warranty: 'Fade & Scratch Resistant UV Cured Finish',
    benefits: [
      'No peeling vinyl edges—ink cures directly onto the rigid substrate',
      'True opaque white ink layer for vibrant color pop on clear acrylic, glass, and black metal',
      'Optional raised 3D spot varnish (embossed texture) for logos and Braille-style tactile signage',
      'Waterproof, chemical-resistant, and outdoor UV-fade resistant for years',
      'Zero minimum order quantity—print a single custom nameplate or 5,000 industrial panels',
    ],
    specifications: [
      {
        label: 'Printable Substrates',
        details: 'Clear & Colored Acrylic, Brushed Aluminium/ACP, Glass, MDF/Plywood, Sunboard (PVC Foam), Metal Sheets, Leatherette',
      },
      {
        label: 'Print Resolution',
        details: 'Up to 1440 × 1200 DPI photo-grade micro-droplet precision with CMYK + White + Varnish',
      },
      {
        label: 'Max Flatbed Size',
        details: 'Up to 8 × 4 ft single rigid sheet (thickness up to 100mm for bulky items & gift boxes)',
      },
      {
        label: 'Finishing Options',
        details: 'Matte, Satin, High-Gloss Spot UV, Reverse Second-Surface Printing on Clear Acrylic',
      },
    ],
    useCases: [
      { sector: 'Offices & Corporates', examples: 'Executive desk nameplates, industrial machine panels, glass wall art, award plaques' },
      { sector: 'Shops & Boutiques', examples: 'Backlit acrylic menu displays, rigid brand stands, checkout QR payment blocks' },
      { sector: 'Hospitals & Labs', examples: 'Washable hygienic safety charts, radiation/compliance warnings, room directories' },
      { sector: 'Restaurants & Cafes', examples: 'Wooden tabletop menus, acrylic table numbers, bar coasters, wall graphics' },
      { sector: 'Schools & Universities', examples: 'Permanent lab safety boards, campus maps, commemorative donor plaques' },
      { sector: 'Events & Awards', examples: 'Crystal acrylic mementos, customized badges, speaker podium panels' },
    ],
    faqs: [
      {
        question: 'What is the advantage of UV printing over vinyl pasting on acrylic?',
        answer: 'Direct UV printing eliminates air bubbles, lifted corners, and adhesive wear. It also allows reverse printing behind clear acrylic so the glossy acrylic itself protects the ink.',
      },
      {
        question: 'Can you print fine small text and QR codes cleanly?',
        answer: 'Yes. At up to 1440 DPI, even 5pt technical specifications, barcodes, and dense payment QR codes scan reliably and look razor sharp.',
      },
      {
        question: 'Do you accept bulk job-work UV printing for interior designers and agencies?',
        answer: 'Yes. We partner with architects, interior designers, and corporate procurement teams for both custom one-off panels and high-volume production runs.',
      },
      {
        question: 'Is UV-printed signage suitable for outdoor sun exposure?',
        answer: 'Yes. UV-cured inks are inherently sunlight-stable and water-resistant, making them ideal for outdoor gate plaques, society boards, and architectural wayfinding.',
      },
      {
        question: 'What file formats should I share for UV printing?',
        answer: 'Vector files (PDF, AI, CDR, EPS, SVG) are ideal for crisp text and logos, or high-resolution 300 DPI PNG/TIFF files for photographic prints. Our in-house designers can also prepare print-ready artwork for you.',
      },
    ],
    relatedServiceSlugs: ['acrylic-sign-board', 'gift-articles', 'inshop-branding'],
  },
  {
    slug: 'flex-vinyl-printing',
    number: '04',
    name: 'Flex and Vinyl Printing',
    shortTitle: 'Flex & Vinyl',
    iconName: 'Maximize2',
    tagline: 'Large-format weather-tough flex banners, backlit fascia skins, one-way vision films, and frosted glass vinyls.',
    shortDescription:
      'High-definition Star/Blackout flex banners, eco-solvent vinyl wraps, frosted glass etching film, and backlit showroom boards.',
    detailedDescription: [
      `When you need high-impact scale on a practical budget, our flex and vinyl printing in ${CITY} delivers vivid color density and clean finishing for showrooms, retail launches, and outdoor promotions.`,
      'We print exclusively on heavy-GSM Star flex, backlit media, and branded 3M/Avery self-adhesive vinyls using genuine eco-solvent inks—paired with matte/gloss UV lamination so graphics resist scuffing and rain.',
    ],
    image: SITE_IMAGES.flexVinyl,
    imageAlt: `Commercial showroom facade featuring a backlit flex banner fascia and frosted vinyl window decals`,
    seoTitle: `Flex & Vinyl Printing in ${CITY} | Yashraj Enterprises`,
    seoDescription: `High-resolution Star flex banners, backlit signboards, frosted glass vinyl, and one-way vision printing in ${CITY}. Fast turnaround and professional pasting.`,
    localKeyword: `flex and vinyl printing ${CITY}`,
    startingTurnaround: 'Same day – 2 working days',
    warranty: 'Genuine Eco-Solvent & UV Laminated Media',
    benefits: [
      'Rich, true-to-brand color reproduction with calibrated wide-format eco-solvent printers',
      'Heavy-duty 340–440 GSM Star and Blackout flex resists tearing in high winds',
      'Bubble-free professional vinyl application on glass storefronts, walls, and sunboard',
      'Protective matte or gloss lamination prevents scratches, glare, and fading',
      'Complete fabrication including welded MS box frames, eyelets, and standee hardware',
    ],
    specifications: [
      {
        label: 'Flex Media Options',
        details: 'Normal Flex (280 GSM), Star Flex (340–440 GSM), Blackback Blockout Flex, Backlit Translucent Flex',
      },
      {
        label: 'Vinyl & Window Films',
        details: 'Gloss/Matte Self-Adhesive Vinyl, Clear Transparent Vinyl, Frosted/Sandblast Glass Film, One-Way Vision Perforated Film, Reflective Vinyl',
      },
      {
        label: 'Mounting Formats',
        details: 'Iron/MS Box Frame Fascia, 3mm/5mm Sunboard Pasting, Roll-Up Standees (6×3 ft), Canopy & Backdrop Frames',
      },
      {
        label: 'Max Width',
        details: 'Seamless rolls up to 10 ft wide; heat-welded giant hoardings to any custom length',
      },
    ],
    useCases: [
      { sector: 'Showrooms & Retail', examples: 'Backlit fascia signboards, seasonal sale window decals, frosted privacy stripes' },
      { sector: 'Offices & Co-working', examples: 'Frosted cabin glass branding, motivational wall vinyls, sunboard notices' },
      { sector: 'Restaurants & Cloud Kitchens', examples: 'Exterior backlit menu boards, one-way vision window promos, delivery counter banners' },
      { sector: 'Hospitals & Diagnostics', examples: 'Outdoor health camp banners, reception informational standees, glass frosting' },
      { sector: 'Schools & Coaching', examples: 'Admission campaign hoardings, topper display boards, annual day stage backdrops' },
      { sector: 'Events & Exhibitions', examples: 'Step-and-repeat photo walls, roll-up standees, directional event totems' },
    ],
    faqs: [
      {
        question: 'What is the difference between normal flex and Star flex?',
        answer: 'Star flex has a smoother, thicker woven polyester base (340–440 GSM) that holds sharper colors, avoids curl lines, and lasts significantly longer outdoors than economy flex.',
      },
      {
        question: 'Does frosted glass vinyl block natural daylight in offices?',
        answer: 'No. Frosted/sandblast vinyl diffuses harsh glare and provides complete visual privacy for cabins and clinics while letting soft natural daylight pass through.',
      },
      {
        question: 'What is One-Way Vision vinyl and where is it used?',
        answer: 'One-Way Vision is a micro-perforated window film that displays full-color advertising graphics to people outside your shop while allowing staff inside to see clearly out.',
      },
      {
        question: 'Do you also provide skilled installers for glass and wall vinyl pasting?',
        answer: `Yes. Our experienced applicators handle bubble-free wet and dry vinyl installation across ${CITY}, including old-vinyl removal and glass prep.`,
      },
      {
        question: 'Can you deliver urgent event banners or standees within 24 hours?',
        answer: 'Yes! Because we print and finish in-house, standard roll-up standees, event backdrops, and shop banners can often be produced within 24 hours once artwork is confirmed.',
      },
    ],
    relatedServiceSlugs: ['inshop-branding', 'led-signboard', 'uv-printing'],
  },
  {
    slug: 'inshop-branding',
    number: '05',
    name: 'Inshop Branding',
    shortTitle: 'Inshop Branding',
    iconName: 'Store',
    tagline: 'Cohesive retail interior signage—backlit displays, aisle wayfinding, wall murals, and point-of-sale fixtures.',
    shortDescription:
      'End-to-end retail interior branding combining illuminated frames, shelf headers, directional signs, and vinyl wall wraps.',
    detailedDescription: [
      `Great storefronts draw customers inside; cohesive inshop branding guides them smoothly to purchase. Our shop branding team in ${CITY} transforms bare retail walls, shelves, and checkout zones into unified brand environments.`,
      'From slim fabric/acrylic backlit lightboxes and suspended aisle indicators to wall graphics, promo danglers, and checkout counter wraps, we execute single flagship stores and multi-outlet retail rollouts on tight schedules.',
    ],
    image: SITE_IMAGES.inshopBranding,
    imageAlt: `Modern retail interior with illuminated acrylic wall displays, backlit shelf headers, and ceiling aisle wayfinding signs`,
    seoTitle: `Inshop Branding & Retail Signage ${CITY} | Yashraj Enterprises`,
    seoDescription: `Complete inshop branding in ${CITY}: backlit display frames, shelf headers, aisle wayfinding, wall graphics, and POS displays for retail stores and chains.`,
    localKeyword: `shop branding ${CITY}`,
    startingTurnaround: '4–7 working days',
    warranty: 'Consistent Brand Color Calibration Across Outlets',
    benefits: [
      'Single vendor for exterior fascia + complete interior wall, glass, ceiling, and shelf signage',
      'Modular backlit fabric (SEG) and clip-on LED frames for effortless seasonal visual swaps',
      'Clear customer wayfinding that increases product discovery and basket size',
      'After-hours installation schedules to avoid disrupting daily store footfall',
      'Repeatable brand templates for franchise and multi-branch expansion',
    ],
    specifications: [
      {
        label: 'Wall & Display Systems',
        details: 'Ultra-Slim Clip-On LED Frames, Fabric Lightboxes (SEG), 3D Acrylic Feature Walls, Sunboard Cutouts',
      },
      {
        label: 'Wayfinding & Aisle',
        details: 'Suspended Ceiling Category Signs, Gondola/Rack Header Strips, Floor Anti-Skid Vinyl Graphics',
      },
      {
        label: 'Glass & Counter',
        details: 'Checkout Counter Wraps, Frosted Fitting Room Doors, Window Display Backdrops, Acrylic Risers',
      },
      {
        label: 'Project Scale',
        details: 'Boutique 300 sq ft stores up to 15,000+ sq ft supermarkets, clinics, and franchise chains',
      },
    ],
    useCases: [
      { sector: 'Retail & Supermarkets', examples: 'Aisle headers, category lightboxes, promotional end-caps, billing counter branding' },
      { sector: 'Showrooms & Experience Centers', examples: 'Product spec walls, backlit lifestyle panels, architectural brand story walls' },
      { sector: 'Clinics & Pharmacies', examples: 'Treatment room wayfinding, patient awareness walls, backlit wellness displays' },
      { sector: 'Restaurants & QSRs', examples: 'Illuminated overhead menu boards, order/pickup counters, thematic wall murals' },
      { sector: 'Gyms & Schools', examples: 'Zone indicators, motivational wall graphics, locker & reception signage' },
      { sector: 'Pop-Ups & Exhibitions', examples: 'Modular booth panels, backlit product plinths, portable welcome walls' },
    ],
    faqs: [
      {
        question: 'Can you audit our store and propose a complete branding layout?',
        answer: 'Yes. We walk through your retail floor plan, identify high-visibility sightlines, and share a comprehensive wall-by-wall branding plan with 3D visual previews and itemized pricing.',
      },
      {
        question: 'How easy is it to change promotional posters inside your LED frames?',
        answer: 'Very easy. Our snap-open clip-on LED frames and silicone-edge fabric lightboxes let your store staff swap seasonal campaign prints in under two minutes without tools.',
      },
      {
        question: 'Can installation be scheduled overnight or before store opening?',
        answer: 'Yes. For active retail stores, malls, and restaurants, our crew regularly works night shifts or early mornings so you open cleanly with zero downtime.',
      },
      {
        question: 'Do you handle multi-city franchise rollouts?',
        answer: 'Yes. We maintain calibrated print profiles and standardized fabrication drawings so every branch receives identical colors, materials, and lighting warmth.',
      },
      {
        question: 'Are your floor graphics slip-resistant and durable under heavy footfall?',
        answer: 'Yes. All floor vinyls are laminated with certified anti-skid textured polycarbonate overlaminate that withstands daily mopping and heavy trolley/foot traffic.',
      },
    ],
    relatedServiceSlugs: ['flex-vinyl-printing', 'acrylic-sign-board', 'led-signboard'],
  },
  {
    slug: 'gift-articles',
    number: '06',
    name: 'Gift Articles',
    shortTitle: 'Gift Articles',
    iconName: 'Gift',
    tagline: 'Custom-branded corporate gift sets, laser-engraved crystal acrylic trophies, and executive desk essentials.',
    shortDescription:
      'Personalized acrylic awards, UV-printed tumblers, embossed diaries, wooden desk organizers, and festive corporate hampers.',
    detailedDescription: [
      `Turn brand appreciation into lasting desk presence. Yashraj Enterprises produces custom gift articles in ${CITY}—from sleek laser-engraved acrylic awards and executive welcome kits to festive Diwali hampers and conference giveaways.`,
      'Because we run our own CO2 lasers, fiber metal engravers, and flatbed UV printers under one roof, every logo mark is razor crisp, color-accurate, and delivered on time—even for urgent corporate milestones.',
    ],
    image: SITE_IMAGES.giftArticles,
    imageAlt: `Custom corporate gift set featuring a laser-engraved acrylic trophy award, matte navy bottle, embossed notebook, and wooden pen stand`,
    seoTitle: `Custom Corporate Gift Articles ${CITY} | Yashraj Enterprises`,
    seoDescription: `Custom corporate gift sets, acrylic trophies, laser-engraved bottles, notebooks, and promotional merchandise in ${CITY}. Bulk pricing and fast personalization.`,
    localKeyword: `custom gift articles ${CITY}`,
    startingTurnaround: '2–5 working days',
    warranty: 'Sample Proof Provided Before Bulk Personalization',
    benefits: [
      'In-house laser engraving & direct UV color printing for permanent, non-peeling branding',
      'Curated multi-item gift boxes with custom foam inserts and branded sleeve packaging',
      'Individual employee or awardee name personalization available on every piece',
      'Flexible quantities from 10 executive kits up to 5,000+ event giveaways',
      'Pre-production physical or high-res digital proof before bulk execution',
    ],
    specifications: [
      {
        label: 'Awards & Mementos',
        details: '8mm–20mm Clear Cast Acrylic Trophies, UV-Printed Glass Plaques, Wood & Metal Combination Shields',
      },
      {
        label: 'Executive Gift Kits',
        details: 'Insulated Vacuum Bottles/Tumblers, PU Leatherette Diaries, Metal Pens, Card Holders, Wooden Desk Organizers',
      },
      {
        label: 'Branding Methods',
        details: 'Fiber Laser Engraving (Metal), CO2 Laser Etching (Acrylic/Wood), Full-Color UV Printing, Blind Debossing',
      },
      {
        label: 'Packaging',
        details: 'Rigid Magnetic Keepsake Boxes, Custom Die-Cut Foam Trays, Branded Paper Bags & Ribbon Sleeves',
      },
    ],
    useCases: [
      { sector: 'Corporate Offices', examples: 'New-hire onboarding kits, annual leadership awards, client Diwali & New Year hampers' },
      { sector: 'Schools & Colleges', examples: 'Graduation mementos, sports & academic trophies, guest speaker plaques' },
      { sector: 'Events & Conferences', examples: 'Delegate welcome kits, custom lanyards/badges, branded notebooks & bottles' },
      { sector: 'Real Estate & Auto', examples: 'Key handover gift boxes, luxury branded desk clocks, VIP buyer hampers' },
      { sector: 'Healthcare & Pharma', examples: 'Doctor desk organizers, branded coasters, conference giveaways' },
      { sector: 'Retail & Hospitality', examples: 'VIP loyalty gifts, milestone commemorative plaques, festive gift packs' },
    ],
    faqs: [
      {
        question: 'What is the minimum order quantity for custom gift articles?',
        answer: 'For custom acrylic trophies and desk plaques, we accept orders starting from just 1 piece. For curated corporate gift hampers and engraved bottles, our standard MOQ starts at 20 sets.',
      },
      {
        question: 'Can you engrave each recipient’s individual name on trophies or bottles?',
        answer: 'Yes! Simply share an Excel/CSV name list and our laser and UV workflows personalize every individual award, bottle, or notebook with zero extra setup delay.',
      },
      {
        question: 'Will I see a sample before you print our full bulk order?',
        answer: 'Always. We share a clear digital mockup for layout approval, and for bulk corporate orders (50+ sets) we produce a physical sample piece for your sign-off.',
      },
      {
        question: 'How early should we order festive Diwali or annual conference gifts?',
        answer: 'We recommend booking 10–15 days ahead during peak festive seasons so you have full stock selection, though our in-house branding setup can also handle express 3-day turnarounds.',
      },
      {
        question: 'Can you create completely custom trophy shapes matching our company logo?',
        answer: 'Yes. Using our CO2 laser cutter and UV flatbed printer, we fabricate bespoke silhouette acrylic awards tailored to your logo geometry or event theme.',
      },
    ],
    relatedServiceSlugs: ['uv-printing', 'acrylic-sign-board', 'inshop-branding'],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
