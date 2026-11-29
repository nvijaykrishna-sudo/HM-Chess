'use client'

import dynamic from 'next/dynamic'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { siteConfig } from '@/src/config/siteConfig'

const ChessScene = dynamic(() => import('./chess-scene').then((module) => module.ChessScene), { ssr: false })

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [sceneReady, setSceneReady] = useState(false)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const sceneOpacity = useTransform(scrollYProgress, [0, .62, 1], [1, .72, 0])
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
    <section ref={sectionRef} id="home" className="hero-stage relative flex min-h-[760px] items-center overflow-hidden pt-20 md:min-h-screen">
      <div className={`hero-fallback-image absolute inset-0 transition-opacity duration-700 ${sceneReady ? 'opacity-0' : 'opacity-100'}`} aria-hidden="true" />
      <motion.div className="hero-canvas absolute inset-0" style={{ opacity: sceneOpacity, y: sceneY }} aria-hidden="true">
        <ChessScene scrollProgress={scrollYProgress} animate={!reduceMotion} onSceneReady={() => setSceneReady(true)} />
      </motion.div>
      <div className="hero-vignette absolute inset-0" aria-hidden="true" />
      <div className="site-wrap relative z-10 grid min-h-[670px] items-center md:min-h-[calc(100vh-5rem)]">
        <div className="palace-copy max-w-[750px] py-20">
          <div className="mb-7 flex items-center gap-3 text-[#ecd98c]"><span className="gold-rule" /><span className="section-label">{siteConfig.coach.name}</span></div>
          <h1 className="hero-title font-display" aria-label="Where Strategy Becomes an Art.">
            <span className="hero-title-mask"><span className="block">Where Strategy</span></span>
            <span className="hero-title-mask"><span className="hero-title-accent block">Becomes an Art.</span></span>
          </h1>
          <p className="mt-7 max-w-[455px] text-base leading-7 text-[#d0ccc2] md:text-lg md:leading-8">Discover the timeless art of chess through personalised coaching, thoughtful strategy and a passion for mastery.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#booking" className="gold-button gold-button-shine">Book a Consultation</a>
            <a href="#classes" className="outline-button">Explore Coaching<ArrowUpRight aria-hidden="true" size={15} /></a>
          </div>
          <div className="scroll-cue hero-scroll-indicator mt-10 inline-flex items-center gap-3 text-[.64rem] uppercase tracking-[.2em] text-[#b8b3a6]"><span className="scroll-cue-icon"><MapPin aria-hidden="true" size={14} /></span>Bengaluru, India</div>
        </div>
      </div>
    </section>
  )
}
