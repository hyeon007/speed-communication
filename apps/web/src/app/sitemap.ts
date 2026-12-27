import type { MetadataRoute } from 'next';
import { allDevices } from '@/lib/device-catalog';
import { siteUrl } from '@/lib/seo';

const PATHS = ['', '/devices', '/plans', '/compare', '/consult', '/faq', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PATHS, ...allDevices.map(({ slug }) => `/devices/${slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
