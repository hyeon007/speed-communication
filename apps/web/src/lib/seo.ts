import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { ORIGIN_PLACEHOLDER } from '@/lib/site-origin';

// Optional fixed address; by default the Worker fills in the address being visited.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') || ORIGIN_PLACEHOLDER;

type PageSeo = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const images = [{ url: '/og-image.png', width: 1200, height: 630, alt: `${siteConfig.name} 휴대폰 상담` }];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'ko_KR',
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: path,
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}
