import { useEffect } from 'react';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  schemas?: Record<string, unknown>[];
  breadcrumbs?: BreadcrumbSchemaItem[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function buildLocalBusinessSchema(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.name,
    description: `${SITE_CONFIG.tagline} in ${SITE_CONFIG.city}. Custom LED signboards, acrylic sign boards, UV printing, flex & vinyl printing, inshop branding, and corporate gift articles.`,
    url: origin,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    logo: `${origin}${SITE_IMAGES.logo}`,
    image: `${origin}${SITE_IMAGES.ledSignboard}`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: 'IN',
    },
    areaServed: SITE_CONFIG.serviceArea,
    openingHours: SITE_CONFIG.hours.schemaOpeningHours,
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.googleBusinessProfile,
    ],
  };
}

export default function SEOHead({
  title,
  description,
  path,
  ogImage = SITE_IMAGES.ledSignboard,
  ogType = 'website',
  schemas = [],
  breadcrumbs,
}: SEOHeadProps) {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : SITE_CONFIG.domain;
    const canonicalUrl = `${origin}${path}`;
    const resolvedOgImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;

    // Page title & meta description
    document.title = title;
    upsertMeta('name', 'description', description);

    // Canonical URL
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // OpenGraph tags
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.name);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedOgImage);

    // Twitter Card tags
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    // Build combined JSON-LD blocks (including optional BreadcrumbList)
    const allSchemas: Record<string, unknown>[] = [...schemas];

    if (breadcrumbs && breadcrumbs.length > 0) {
      allSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    // Remove previous route JSON-LD scripts managed by SEOHead
    document
      .querySelectorAll('script[data-yashraj-seo="true"]')
      .forEach((node) => node.remove());

    allSchemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-yashraj-seo', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, path, ogImage, ogType, schemas, breadcrumbs]);

  return null;
}
