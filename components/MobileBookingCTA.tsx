'use client'

import { useState, useEffect } from 'react'
import { Scissors } from 'lucide-react'

export default function MobileBookingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = () => {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Book Now"
      className={`fixed bottom-6 right-6 z-50 md:hidden flex items-center gap-2 bg-[#e50914] text-white font-heading font-bold text-sm tracking-[0.2em] uppercase px-5 py-4 shadow-2xl shadow-red-900/50 transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
    >
      <Scissors size={16} />
      Book Now
    </button>
  )
}
