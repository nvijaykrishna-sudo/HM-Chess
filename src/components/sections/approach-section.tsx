import { siteConfig } from '@/src/config/siteConfig'
import { MotionReveal } from '@/src/components/motion-reveal'


export function ApproachSection() {
  return (
    <section id="approach" className="section-pad experience-section border-y border-white/[.07] bg-[#181815]">
      <div className="site-wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <MotionReveal><p className="section-label">Why learn with Hamsa</p><h2 className="section-title mt-5">Every move<br /><span className="italic text-[#d4af37]">has a purpose.</span></h2><p className="mt-7 max-w-sm text-sm leading-7 text-[#aaa69b]">Good coaching is more than the next move. It is the right idea, understood well enough to use again.</p></MotionReveal>
        <div className="journey-track">
          {siteConfig.approach.map((item, index) => {

            return <MotionReveal key={item.number} delay={(index % 2) * .08}><article className="journey-step"><span className="journey-number">{item.number}</span><div><h3 className="mt-7 font-display text-2xl">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[#aaa69b]">{item.description}</p></div></article></MotionReveal>
          })}
        </div>
      </div>
    </section>
  )
}
