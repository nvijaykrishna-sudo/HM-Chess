'use client'

import type { ReactNode } from 'react'
import { useRef } from 'react'

export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null)

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-9px)`
  }

  function resetPointer() {
    if (cardRef.current) cardRef.current.style.transform = ''
  }

  return <div ref={cardRef} className={`tilt-card ${className}`} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>{children}</div>
}
