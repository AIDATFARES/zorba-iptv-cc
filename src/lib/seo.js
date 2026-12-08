import { site } from '@/config/site';

/** Absolute URL for a site path. Paths should end with "/" (trailingSlash is on). */
export function absoluteUrl(path = '/') {
  return new URL(path, site.url).toString();
}

/**
 * Build Next.js metadata for a page.
 * @param {{ title: string, description: string, path: string, image?: string, imageAlt?: string, type?: string, absoluteTitle?: boolean, noindex?: boolean, publishedTime?: string }} opts
 */
export function buildMetadata({ title, description, path, image, imageAlt, type = 'website', absoluteTitle = true, noindex = false, publishedTime }) {
  const url = absoluteUrl(path);
  const img = image || site.ogImage;
  const images = [{ url: img, width: 1200, height: 630, alt: imageAlt || `${site.name} — ${site.tagline}` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: site.ogLocale,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [img] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
