'use client'

import { Crown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '@/src/config/siteConfig'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-[#d4af37]/15 bg-[#10100e]/72 backdrop-blur-xl">
      <div className="site-wrap flex h-[4.6rem] items-center justify-between">
        <a href="#home" aria-label={`${siteConfig.coach.name} home`} className="flex items-center gap-3">
          <span className="brand-monogram"><Crown aria-hidden="true" size={10} /><span>HM</span></span>
          <span className="brand-wordmark"><strong>Hamsa Murthy</strong><small>The Chess Palace</small></span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
          {siteConfig.navigation.map((item) => <a key={item.href} href={item.href} className="text-[.7rem] uppercase tracking-[.14em] text-[#c7c3b9] transition-colors hover:text-[#ecd98c]">{item.label}</a>)}
        </nav>
        <a href="#booking" className="desktop-header-cta gold-button min-h-10 px-4 text-[.65rem]">Book a free demo</a>
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="grid size-10 place-items-center border border-white/15 text-[#f3f0e8] lg:hidden">
          {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
        </button>
      </div>
      {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[#10100e] px-6 py-4 lg:hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-1">
          {siteConfig.navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="py-3 text-xs uppercase tracking-[.15em] text-[#d7d3c8]">{item.label}</a>)}
          <a href="#booking" onClick={() => setMenuOpen(false)} className="gold-button mt-2">Book a free demo</a>
        </div>
      </nav>}
    </header>
  )
}
