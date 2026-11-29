import { ArrowUpRight } from 'lucide-react'
import { MotionReveal } from '@/src/components/motion-reveal'

const formats = ['Private lessons', 'Small groups', 'Tournament preparation']

export function PricingSection() {
  return (
    <section id="pricing" className="section-pad pricing-editorial">
      <div className="site-wrap pricing-editorial-inner">
        <MotionReveal><p className="section-label">A considered fit</p><h2 className="section-title mt-5">Coaching shaped<br />around the player.</h2></MotionReveal>
        <MotionReveal delay={0.1} className="pricing-editorial-copy"><p>Lesson format and fees depend on your goals, experience and schedule. Start with a free conversation to find the right rhythm for your game.</p><a href="#booking" className="gold-button mt-7 w-fit">Discuss your lessons<ArrowUpRight aria-hidden="true" size={15} /></a></MotionReveal>
        <div className="pricing-formats" aria-label="Available lesson formats">{formats.map((format, index) => <p key={format}><span>0{index + 1}</span>{format}</p>)}</div>
      </div>
    </section>
  )
}
