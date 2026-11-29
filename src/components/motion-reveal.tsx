'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export function MotionReveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    let animation: Animation | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animation = element.animate([{ transform: 'translateY(26px)', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 650, delay: delay * 1000, easing: 'cubic-bezier(.2,.8,.2,1)' })
      }
      observer.disconnect()
    })
    observer.observe(element)
    return () => { observer.disconnect(); animation?.cancel() }
  }, [delay])
  return <div ref={ref} className={className}>{children}</div>
}
