import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';

// Public address of the site, e.g. https://example.com. Until it is configured, canonical and
// share-image tags are left out rather than pointing somewhere wrong.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') ?? '';

type PageSeo = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const images = siteUrl
    ? [{ url: '/og-image.png', width: 1200, height: 630, alt: `${siteConfig.name} 휴대폰 상담` }]
    : undefined;

  return {
    title: { absolute: fullTitle },
    description,
    ...(siteUrl ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: 'website',
      locale: 'ko_KR',
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      ...(siteUrl ? { url: path, images } : {}),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}
