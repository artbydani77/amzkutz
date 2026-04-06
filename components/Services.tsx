'use client'

import { Scissors, User, Zap, Star, Droplets, Clock } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    name: 'Haircut',
    price: '£12',
    description: 'Classic men\'s cut tailored to your style. Includes consultation, wash, cut, and finish.',
    popular: false,
  },
  {
    icon: Zap,
    name: 'Skin Fade',
    price: '£15',
    description: 'Our signature skin fade — seamlessly blended, razor-sharp. Rated 10/10 by our regulars.',
    popular: true,
  },
  {
    icon: User,
    name: 'Haircut + Beard',
    price: '£20',
    description: 'Full groom package. Your cut combined with a precise beard shape-up or trim.',
    popular: false,
  },
  {
    icon: Star,
    name: 'Beard Trim',
    price: '£8',
    description: 'Shape, line-up and define your beard to frame your face perfectly.',
    popular: false,
  },
  {
    icon: Droplets,
    name: 'Hot Towel Shave',
    price: '£15',
    description: 'Traditional straight-razor shave with hot towel treatment for the ultimate close finish.',
    popular: false,
  },
  {
    icon: Clock,
    name: 'Kids Cut (Under 12)',
    price: '£10',
    description: 'Patient, professional cuts for the little ones. Every kid leaves looking fresh.',
    popular: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="inline-block text-[#e50914] font-condensed text-sm tracking-[0.5em] uppercase mb-4">
            What We Do
          </div>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-white uppercase mb-4">
            Our Services
          </h2>
          <div className="w-16 h-0.5 bg-[#e50914] mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.name}
                className={`reveal reveal-delay-${Math.min(i + 1, 4)} card-hover relative bg-[#111] border border-[#1a1a1a] p-8 group cursor-default`}
              >
                {service.popular && (
                  <div className="absolute top-0 right-0 bg-[#e50914] text-white font-condensed text-[10px] tracking-[0.3em] uppercase px-3 py-1">
                    Popular
                  </div>
                )}
                <div className="w-12 h-12 bg-[#1a1a1a] group-hover:bg-[#e50914] flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon className="text-[#e50914] group-hover:text-white transition-colors duration-300" size={22} />
                </div>
                <h3 className="font-heading text-xl font-bold text-white uppercase tracking-wide mb-2">
                  {service.name}
                </h3>
                <div className="font-heading text-3xl font-bold text-[#e50914] mb-4">
                  {service.price}
                </div>
                <p className="text-[#b3b3b3] text-sm leading-relaxed font-body">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* CTA note */}
        <div className="reveal text-center mt-12">
          <p className="text-[#666] text-sm font-condensed tracking-widest uppercase">
            Walk-ins welcome · Appointments recommended for peak times
          </p>
        </div>
      </div>
    </section>
  )
}
