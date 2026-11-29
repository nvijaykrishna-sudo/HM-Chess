import { ChevronDown } from 'lucide-react'
import { siteConfig } from '@/src/config/siteConfig'
import { MotionReveal } from '@/src/components/motion-reveal'

export function FaqSection() {
  return (
    <section id="faq" className="section-pad border-y border-white/[.07] bg-[#181815]">
      <div className="site-wrap grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
        <MotionReveal><p className="section-label">A few helpful answers</p><h2 className="section-title mt-5">Good to know.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#aaa69b]">Have another question? Get in touch and we’ll be happy to help.</p></MotionReveal>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {siteConfig.faqs.map((faq, index) => <MotionReveal key={faq.question} delay={index * .04}><details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-display text-xl text-[#f3f0e8] marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ecd98c]"><span>{faq.question}</span><ChevronDown size={18} className="shrink-0 text-[#d4af37] transition-transform group-open:rotate-180" aria-hidden="true"/></summary><p className="max-w-2xl pt-4 text-sm leading-7 text-[#aaa69b]">{faq.answer}</p></details></MotionReveal>)}
        </div>
      </div>
    </section>
  )
}
