import { facts, site } from '@/config/site';
import { absoluteUrl } from './seo';
import { pricingConfig } from '@/config/pricing';
import { activeDurations, getPrice } from './pricing';

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export function organizationLd() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    alternateName: site.alternateNames,
    description: site.description,
    ...(site.legalName ? { legalName: site.legalName } : {}),
    url: `${site.url}/`,
    logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/zorba-icon-512.png'), width: 512, height: 512 },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        url: `https://wa.me/${site.contact.whatsappDigits}`,
        ...(site.contact.email ? { email: site.contact.email } : {}),
      },
    ],
    ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
  };
}

export function websiteLd() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${site.url}/`,
    name: site.name,
    alternateName: site.alternateNames,
    description: site.description,
    inLanguage: site.locale,
    publisher: { '@id': ORG_ID },
  };
}

/** The IPTV subscription as a Service, with the real price range of enabled plans. */
export function serviceLd() {
  const prices = pricingConfig.deviceOptions.flatMap((n) => activeDurations().map((d) => getPrice(n, d.id).price)).filter((p) => p != null);
  return {
    '@type': 'Service',
    '@id': `${site.url}/#service`,
    name: 'Zorba IPTV subscription',
    serviceType: 'IPTV subscription',
    description: site.description,
    provider: { '@id': ORG_ID },
    url: absoluteUrl('/pricing/'),
    ...(facts.servingRegions?.length ? { areaServed: facts.servingRegions.map((name) => ({ '@type': 'Place', name })) } : {}),
    ...(prices.length
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: pricingConfig.currency,
            lowPrice: Math.min(...prices).toFixed(2),
            highPrice: Math.max(...prices).toFixed(2),
            offerCount: prices.length,
            url: absoluteUrl('/pricing/'),
          },
        }
      : {}),
  };
}

export function webPageLd({ path, name, description, type = 'WebPage' }) {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: site.locale,
  };
}

/** @param {{ name: string, path: string }[]} items — excluding Home, which is added automatically */
export function breadcrumbLd(items) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqLd(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
    })),
  };
}

export function articleLd(post) {
  const url = absoluteUrl(`/blog/${post.slug}/`);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image),
    datePublished: post.date,
    dateModified: post.updated || post.date,
    mainEntityOfPage: url,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: site.locale,
  };
}

export function howToLd(guide) {
  return {
    '@type': 'HowTo',
    name: guide.title,
    description: plainText(guide.intro),
    step: guide.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: plainText(s.body) })),
  };
}

/** Strip [label](/path/) links and **bold** markers for structured data. */
export const plainText = (s = '') => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

export function graph(...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
