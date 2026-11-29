import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/src/config/siteConfig'
import { MotionReveal } from '@/src/components/motion-reveal'
import { TiltCard } from '@/src/components/tilt-card'

const studyPaths = ['M22.5 97.5v-60','M22.5 97.5v-30h15v-30h15','M22.5 97.5l75-75','M22.5 97.5h75v-75','M22.5 97.5l30-30 30 30','M22.5 97.5l30-30v-45']

export function ClassesSection() {
  return (
    <section id="classes" className="section-pad bg-[#10100e]">
      <div className="site-wrap">
        <MotionReveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="section-label">Find your next move</p><h2 className="section-title mt-5 max-w-[620px]">Coaching for every<br className="hidden sm:block" /> stage of the game.</h2></div>
          <p className="max-w-[340px] text-sm leading-7 text-[#aaa69b]">Whether you are learning the rules or preparing for your next tournament, start with the class that fits your ambitions.</p>
        </MotionReveal>
        <div className="programme-gallery">
          {siteConfig.classes.map((item, index) => <MotionReveal key={item.name} delay={(index % 3) * .07}>
            <TiltCard className="h-full"><article className="glass-card group flex h-full min-h-[270px] flex-col p-6 md:p-7">
              <div className="study-plate" aria-hidden="true"><span className="study-number">{item.number}</span><svg viewBox="0 0 120 120"><defs><pattern id={`grid-${index}`} width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0V15" fill="none" stroke="currentColor" opacity=".45"/></pattern></defs><rect width="120" height="120" fill={`url(#grid-${index})`}/><path d={studyPaths[index]} fill="none" stroke="currentColor" strokeWidth="2.5"/><circle cx="22.5" cy="97.5" r="5" fill="currentColor"/></svg></div><h3 className="mt-7 font-display text-3xl text-[#f3f0e8]">{item.name}</h3>
              <p className="mt-3 text-sm leading-6 text-[#aaa69b]">{item.description}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-[.65rem] uppercase tracking-[.1em] text-[#c2bda9]"><a className="programme-link" href="#booking">Enquire about lessons <ArrowUpRight size={15} /></a></div>
            </article></TiltCard>
          </MotionReveal>)}
        </div>
      </div>
    </section>
  )
}
