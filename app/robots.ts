import type { MetadataRoute } from 'next'
import { siteConfig } from '@/src/config/siteConfig'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.seo.siteUrl
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${baseUrl.replace(/\/$/, '')}/sitemap.xml`,
  }
}
