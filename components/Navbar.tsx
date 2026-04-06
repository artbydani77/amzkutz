'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'bg-[#0a0a0a] shadow-lg shadow-black/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 bg-[#e50914] flex items-center justify-center">
            <span className="font-heading font-700 text-white text-sm tracking-widest">AMZ</span>
          </div>
          <div>
            <div className="font-heading text-white text-xl font-bold tracking-[0.15em] leading-none">
              AMZ KUTZ
            </div>
            <div className="text-[#b3b3b3] text-[10px] tracking-[0.3em] uppercase">Perivale · London</div>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-[#b3b3b3] hover:text-white font-condensed tracking-widest text-sm uppercase transition-colors duration-200 hover:text-[#e50914]"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#booking')}
            className="bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold text-sm tracking-[0.15em] uppercase px-6 py-2.5 transition-colors duration-200"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-1"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-[#111] border-t border-[#1a1a1a] overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-[400px] py-6' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col items-center gap-6 px-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-[#b3b3b3] hover:text-white font-heading tracking-widest text-lg uppercase w-full text-center py-2 border-b border-[#1a1a1a]"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#booking')}
            className="bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold tracking-[0.15em] uppercase px-8 py-3 w-full text-center mt-2"
          >
            Book Now
          </button>
        </nav>
      </div>
    </header>
  )
}
