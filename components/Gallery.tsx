'use client'

import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80',
    alt: 'Skin fade haircut',
    label: 'Skin Fade',
  },
  {
    src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80',
    alt: 'Classic haircut',
    label: 'Classic Cut',
  },
  {
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80',
    alt: 'Barber at work',
    label: 'The Craft',
  },
  {
    src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80',
    alt: 'Barber styling hair',
    label: 'Precision Styling',
  },
  {
    src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80',
    alt: 'Beard trim',
    label: 'Beard Trim',
  },
  {
    src: 'https://images.unsplash.com/photo-1512864084360-7c0c4d8d4c85?w=800&q=80',
    alt: 'Barbershop interior',
    label: 'The Shop',
  },
  {
    src: 'https://images.unsplash.com/photo-1593702288056-f9454be5b33d?w=800&q=80',
    alt: 'Fresh cut result',
    label: 'Fresh Out',
  },
  {
    src: 'https://images.unsplash.com/photo-1570173954158-3b9d3a3e5db3?w=800&q=80',
    alt: 'Hair styling',
    label: 'Fade & Style',
  },
]

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const prev = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length)
  }
  const next = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + 1) % galleryImages.length)
  }

  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="inline-block text-[#e50914] font-condensed text-sm tracking-[0.5em] uppercase mb-4">
            The Work
          </div>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-white uppercase mb-4">
            Gallery
          </h2>
          <div className="w-16 h-0.5 bg-[#e50914] mx-auto" />
          <p className="text-[#b3b3b3] mt-6 font-condensed tracking-widest text-sm uppercase">
            Click any image to view
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${Math.min((i % 4) + 1, 4)} relative overflow-hidden cursor-pointer group ${
                i === 0 || i === 4 ? 'md:col-span-2' : ''
              }`}
              onClick={() => setLightboxIndex(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end">
                <div className="p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white font-condensed text-xs tracking-widest uppercase">{img.label}</span>
                </div>
              </div>
              <div className="absolute top-3 right-3 w-6 h-6 bg-[#e50914] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-xs font-bold">+</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white"
            onClick={() => setLightboxIndex(null)}
          >
            <X size={32} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/50 p-2"
            onClick={(e) => { e.stopPropagation(); prev() }}
          >
            <ChevronLeft size={32} />
          </button>
          <img
            src={galleryImages[lightboxIndex].src}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-[90vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/50 p-2"
            onClick={(e) => { e.stopPropagation(); next() }}
          >
            <ChevronRight size={32} />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 font-condensed text-sm tracking-widest uppercase">
            {galleryImages[lightboxIndex].label} · {lightboxIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </section>
  )
}
