import { siteConfig } from '@/src/config/siteConfig'

export function ChessMarquee() {
  const row = [...siteConfig.marqueeTerms, ...siteConfig.marqueeTerms]
  return (
    <section className="chess-marquee" aria-label={siteConfig.marqueeTerms.join(', ')}>
      <div className="marquee-track" aria-hidden="true">{row.map((term, index) => <span className="marquee-item" key={`${term}-${index}`}>{term}<span className="marquee-star">✳</span></span>)}</div>
      <div className="marquee-track marquee-track-reverse" aria-hidden="true">{row.map((term, index) => <span className="marquee-item" key={`reverse-${term}-${index}`}>{term}<span className="marquee-star">✳</span></span>)}</div>
    </section>
  )
}
