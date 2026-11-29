import { LessonPreview } from '@/src/components/sections/lesson-preview'
import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/src/config/siteConfig'
import { AboutSection } from '@/src/components/sections/about-section'
import { ApproachSection } from '@/src/components/sections/approach-section'
import { AvailabilitySection } from '@/src/components/sections/availability-section'
import { BookingSection } from '@/src/components/sections/booking-section'
import { ClassesSection } from '@/src/components/sections/classes-section'
import { FaqSection } from '@/src/components/sections/faq-section'
import { Footer } from '@/src/components/sections/footer'
import { HeroSection } from '@/src/components/hero/hero-section'
import { PricingSection } from '@/src/components/sections/pricing-section'
import { SiteHeader } from '@/src/components/site-header'
import { ChessMarquee } from '@/src/components/chess-marquee'
import { EditorialInterlude } from '@/src/components/sections/editorial-interlude'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ChessMarquee />
        <EditorialInterlude />
        <AboutSection />
        <ClassesSection />
        <ApproachSection />
        <LessonPreview />
        <AvailabilitySection />
        <PricingSection />
        <FaqSection />
        <BookingSection />
      </main>
      <Footer />
      <a className="whatsapp-float" href={siteConfig.coach.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle size={21} /><span>WhatsApp</span></a>
    </>
  )
}
