'use client'

import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/src/config/siteConfig'
import { MotionReveal } from '@/src/components/motion-reveal'
import { MiniChessBoard } from '@/src/components/mini-chess-board'
import { PortraitFeature } from '@/src/components/portrait-feature'


export function AboutSection() {
  return (
    <section id="about" className="section-pad border-b border-white/[.07] bg-[#151512]">
      <div className="site-wrap grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
        <MotionReveal className="mx-auto w-full max-w-[440px]"><PortraitFeature /></MotionReveal>
        <MotionReveal delay={.12}>
          <p className="section-label">{siteConfig.coach.aboutEyebrow}</p>
          <h2 className="section-title mt-5 max-w-[650px]">{siteConfig.coach.aboutTitle}</h2>
          <p className="mt-7 max-w-[570px] text-[.98rem] leading-8 text-[#bcb8ae]">{siteConfig.coach.aboutCopy}</p>
          <a href="#approach" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em] text-[#ecd98c] hover:text-white">Discover the approach <ArrowUpRight size={15} aria-hidden="true" /></a>
          <p className="mt-8 max-w-[570px] border-l border-[#b9954c]/55 pl-5 font-display text-xl italic leading-8 text-[#e6ddc8]">A better game begins with a clearer understanding of the position.</p>
          <div className="mini-board-feature mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="max-w-[230px]"><p className="section-label">An interactive position</p><h3 className="mt-3 font-display text-2xl text-[#f3f0e8]">Read the board.</h3><p className="mt-2 text-sm leading-6 text-[#aaa69b]">Select a piece to reveal legal moves and play a sequence.</p></div>
            <MiniChessBoard />
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}
