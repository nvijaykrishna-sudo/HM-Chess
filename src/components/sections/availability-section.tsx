import { MotionReveal } from '@/src/components/motion-reveal'
import { GlobalGlobe } from '@/src/components/global-globe'

export function AvailabilitySection() {
  return (
    <section id="global-coaching" className="atlas-section">
      <div className="site-wrap">
        <MotionReveal className="atlas-heading">
          <p className="section-label">Coaching without borders</p>
          <h2 className="atlas-title font-display">Chess has<br /><em>no borders.</em></h2>
          <p className="atlas-intro">A shared language, wherever you are. Explore the places where students meet Hamsa at the board.</p>
        </MotionReveal>
        <MotionReveal delay={0.1}><GlobalGlobe /></MotionReveal>
      </div>
    </section>
  )
}
