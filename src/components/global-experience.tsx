'use client'

import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

export function GlobalExperience({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()
  const cursorRef = useRef<HTMLDivElement>(null)

useEffect(() => {
    if (reduceMotion) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85 })
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = window.requestAnimationFrame(raf)
    }
    frame = window.requestAnimationFrame(raf)
    return () => {
      window.cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return
    const cursor = cursorRef.current
    if (!cursor) return
    const move = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      cursor.style.opacity = '1'
    }
    const leave = () => { cursor.style.opacity = '0' }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerleave', leave)
    }
  }, [reduceMotion])

  return (
    <>
      {children}
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />

    </>
  )
}
