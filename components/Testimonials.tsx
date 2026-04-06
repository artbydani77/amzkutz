'use client'

import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Marcus T.',
    rating: 5,
    review:
      'Best barbershop in Perivale, no question. My skin fade is always 10/10. Been coming here for 3 years and never had a bad cut. The guys are friendly, the prices are fair — what more do you want?',
    service: 'Skin Fade',
  },
  {
    name: 'Jamal H.',
    rating: 5,
    review:
      'Walked in as a newcomer to the area and felt welcome straight away. Got a haircut and beard shape-up and left looking fresh. Easily one of the best barbers I\'ve visited in West London.',
    service: 'Haircut + Beard',
  },
  {
    name: 'Dani R.',
    rating: 5,
    review:
      'Took my son here for the first time — he\'s usually a nightmare at the barbers but the guy was so patient and got him looking clean. We\'re regulars now. Great with kids too.',
    service: 'Kids Cut',
  },
  {
    name: 'Tariq M.',
    rating: 5,
    review:
      'Open on Sundays, which saves my life every week. Always consistent, always sharp. The Arab barber here is incredible with tapers and fades. Will not go anywhere else.',
    service: 'Skin Fade',
  },
  {
    name: 'Ryan P.',
    rating: 5,
    review:
      'Honest prices, no fuss, great results every time. The hot towel shave is brilliant — proper traditional barbershop experience. Highly recommend to anyone in Greenford.',
    service: 'Hot Towel Shave',
  },
  {
    name: 'Omar K.',
    rating: 5,
    review:
      'I\'ve been to loads of barbers around Ealing and Greenford and AMZ Kutz is by far the most consistent. The place is clean, the staff are professional and the cuts are always on point.',
    service: 'Classic Haircut',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="inline-block text-[#e50914] font-condensed text-sm tracking-[0.5em] uppercase mb-4">
            What They Say
          </div>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-white uppercase mb-4">
            Client Reviews
          </h2>
          <div className="w-16 h-0.5 bg-[#e50914] mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`reveal reveal-delay-${Math.min((i % 3) + 1, 4)} card-hover bg-[#0a0a0a] border border-[#1a1a1a] p-8 relative`}
            >
              {/* Quote icon */}
              <Quote
                className="text-[#e50914] opacity-20 absolute top-6 right-6"
                size={40}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star
                    key={si}
                    size={14}
                    className="text-[#e50914] fill-[#e50914]"
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-[#b3b3b3] font-body text-sm leading-relaxed mb-6">
                "{t.review}"
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-[#1a1a1a] pt-5">
                <div>
                  <div className="font-heading text-white font-bold text-sm tracking-wide uppercase">
                    {t.name}
                  </div>
                  <div className="text-[#e50914] font-condensed text-xs tracking-widest mt-0.5">
                    {t.service}
                  </div>
                </div>
                <div className="w-8 h-8 bg-[#1a1a1a] flex items-center justify-center">
                  <span className="font-heading text-[#e50914] text-xs font-bold">
                    {t.name.charAt(0)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google CTA */}
        <div className="reveal text-center mt-12">
          <p className="text-[#666] font-condensed text-sm tracking-widest uppercase mb-4">
            See all our reviews on Google
          </p>
          <a
            href="https://www.google.com/maps/search/AMZ+Kutz+Perivale"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#333] hover:border-[#e50914] text-[#b3b3b3] hover:text-white font-condensed text-sm tracking-widest uppercase px-6 py-3 transition-all duration-200"
          >
            <Star size={14} className="text-[#e50914] fill-[#e50914]" />
            View Google Reviews
          </a>
        </div>
      </div>
    </section>
  )
}
