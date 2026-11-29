'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'



export function EditorialInterlude() {
  const section = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !section.current) return
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.fromTo('[data-editorial-reveal]', { autoAlpha: 0, y: 26 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: section.current, start: 'top 78%', once: true },
      })
    }, section.current)
    return () => context.revert()
  }, [reduceMotion])

  return (
    <section ref={section} className="editorial-interlude" aria-label="A thoughtful approach to chess">
      <div className="site-wrap editorial-interlude-inner">
        <p className="editorial-interlude-index" data-editorial-reveal>A different way to see the board <span>01 / 03</span></p>
        <h2 className="font-display" data-editorial-reveal>Every move opens<br /><em>a new perspective.</em></h2>
        <p className="editorial-interlude-note" data-editorial-reveal>Thoughtful coaching turns the quiet moments between moves into your greatest advantage.</p>
      </div>
    </section>
  )
}
