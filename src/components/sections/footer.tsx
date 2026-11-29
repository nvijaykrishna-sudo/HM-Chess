import { ArrowUp, Crown } from 'lucide-react'
import { siteConfig } from '@/src/config/siteConfig'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#151512] py-10">
      <div className="site-wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div><a href="#home" className="flex items-center gap-3"><span className="brand-monogram"><Crown aria-hidden="true" size={10} /><span>HM</span></span><span className="brand-wordmark"><strong>{siteConfig.coach.name}</strong><small>The Chess Palace</small></span></a><p className="mt-4 text-xs text-[#99958b]">Online and in-person chess coaching</p><p className="mt-1 text-xs text-[#99958b]"><a href={siteConfig.coach.phoneHref}>{siteConfig.coach.phone}</a> ? <a href={siteConfig.coach.whatsappUrl}>WhatsApp</a></p></div>
        <div className="flex items-center justify-between gap-8 border-t border-white/10 pt-5 text-[.63rem] text-[#777469] md:border-0 md:pt-0"><span>© {new Date().getFullYear()} {siteConfig.coach.name}</span><a href="#home" aria-label="Back to top" className="grid size-9 place-items-center border border-white/15 text-[#d4af37] hover:border-[#d4af37]"><ArrowUp size={15} aria-hidden="true"/></a></div>
      </div>
    </footer>
  )
}
