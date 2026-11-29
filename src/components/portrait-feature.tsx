'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'


export function PortraitFeature() {
  const frameRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -24])

  return (
    <div ref={frameRef} className="portrait-frame">
      <div className="portrait-inner">
        <motion.div className="portrait-image" style={{ y: reduceMotion ? 0 : imageY }}>
          <div className="portrait-placeholder" role="img" aria-label="Hamsa Murthy academy monogram"><span className="font-display text-8xl text-[#e6d7b2]">HM</span><span className="portrait-placeholder-caption">Hamsa Murthy<br />Private Chess Coaching</span></div>
        </motion.div>
        <div className="portrait-vignette" aria-hidden="true" />
      </div>
      <span className="portrait-corner portrait-corner-tl" aria-hidden="true" /><span className="portrait-corner portrait-corner-tr" aria-hidden="true" /><span className="portrait-corner portrait-corner-bl" aria-hidden="true" /><span className="portrait-corner portrait-corner-br" aria-hidden="true" />
    </div>
  )
}
