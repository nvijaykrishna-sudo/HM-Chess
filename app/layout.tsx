import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { GlobalExperience } from '@/src/components/global-experience'
import { siteConfig } from '@/src/config/siteConfig'
import './globals.css'

const displayFont = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-display', weight: ['400', '500', '600', '700'] })
const bodyFont = DM_Sans({ subsets: ['latin'], variable: '--font-body', weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.coach.name}`,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.coach.name,
    images: [{ url: '/images/chess-hero-fallback.png', width: 1536, height: 1024, alt: 'A dramatic chessboard with ivory and brass chess pieces' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: ['/images/chess-hero-fallback.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#10100e',
  colorScheme: 'dark',
}

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.coach.name,
    jobTitle: 'Chess Coach',
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
    telephone: siteConfig.coach.phone,
    knowsAbout: ['Chess coaching', 'Online chess classes'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${siteConfig.coach.name} — Chess Coaching`,
    description: siteConfig.seo.description,
    telephone: siteConfig.coach.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
    areaServed: ['Bengaluru', 'India', 'Worldwide'],
  },
]

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="antialiased">
        <GlobalExperience>{children}</GlobalExperience>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
