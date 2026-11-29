import type { MetadataRoute } from 'next'
import { siteConfig } from '@/src/config/siteConfig'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.seo.siteUrl
  return [{ url: baseUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }]
}
