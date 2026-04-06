import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react'

const hours = [
  { day: 'Monday', time: '9:00am – 6:30pm' },
  { day: 'Tuesday', time: '9:00am – 6:30pm' },
  { day: 'Wednesday', time: '9:00am – 6:30pm' },
  { day: 'Thursday', time: '9:00am – 6:30pm' },
  { day: 'Friday', time: '9:00am – 6:30pm' },
  { day: 'Saturday', time: '9:00am – 6:00pm' },
  { day: 'Sunday', time: '10:00am – 4:00pm' },
]

export default function Contact() {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long' })

  return (
    <section id="contact" className="py-24 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="inline-block text-[#e50914] font-condensed text-sm tracking-[0.5em] uppercase mb-4">
            Find Us
          </div>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-white uppercase mb-4">
            Contact & Location
          </h2>
          <div className="w-16 h-0.5 bg-[#e50914] mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — Info */}
          <div className="reveal space-y-8">
            {/* Address */}
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-[#e50914] flex items-center justify-center shrink-0">
                <MapPin className="text-white" size={20} />
              </div>
              <div>
                <div className="font-heading text-white font-bold text-sm tracking-wider uppercase mb-1">Address</div>
                <p className="text-[#b3b3b3] font-body text-sm leading-relaxed">
                  18 Bilton Road<br />
                  Perivale, Greenford<br />
                  UB6 7DS
                </p>
                <a
                  href="https://maps.google.com/?q=18+Bilton+Road+Perivale+Greenford+UB6+7DS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#e50914] font-condensed text-xs tracking-widest uppercase mt-2 hover:underline"
                >
                  Get Directions <ExternalLink size={10} />
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-[#1a1a1a] border border-[#333] flex items-center justify-center shrink-0">
                <Phone className="text-[#e50914]" size={20} />
              </div>
              <div>
                <div className="font-heading text-white font-bold text-sm tracking-wider uppercase mb-1">Phone</div>
                <a
                  href="tel:02089986449"
                  className="text-[#b3b3b3] hover:text-white font-body text-lg transition-colors duration-200"
                >
                  020 8998 6449
                </a>
                <p className="text-[#666] font-condensed text-xs tracking-widest uppercase mt-1">Tap to call</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-[#1a1a1a] border border-[#333] flex items-center justify-center shrink-0 self-start">
                <Clock className="text-[#e50914]" size={20} />
              </div>
              <div className="flex-1">
                <div className="font-heading text-white font-bold text-sm tracking-wider uppercase mb-3">Opening Hours</div>
                <div className="space-y-1.5">
                  {hours.map(({ day, time }) => (
                    <div
                      key={day}
                      className={`flex justify-between text-sm py-1.5 border-b border-[#1a1a1a] ${
                        day === today ? 'text-white' : 'text-[#b3b3b3]'
                      }`}
                    >
                      <span className={`font-condensed tracking-widest uppercase text-xs ${day === today ? 'text-[#e50914]' : ''}`}>
                        {day}
                        {day === today && ' ·'}
                      </span>
                      <span className="font-body">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="tel:02089986449"
                className="flex-1 flex items-center justify-center gap-2 bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold text-sm tracking-[0.15em] uppercase px-6 py-4 transition-colors duration-200"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href="https://maps.google.com/?q=18+Bilton+Road+Perivale+Greenford+UB6+7DS"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 border border-[#333] hover:border-white text-[#b3b3b3] hover:text-white font-heading font-semibold text-sm tracking-[0.15em] uppercase px-6 py-4 transition-colors duration-200"
              >
                <MapPin size={16} />
                Get Directions
              </a>
            </div>
          </div>

          {/* Right — Map */}
          <div className="reveal reveal-delay-2">
            <div className="relative h-[400px] lg:h-full min-h-[400px] border border-[#1a1a1a] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.2!2d-0.3318!3d51.5362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760f3c1b0a4f3d%3A0x1234567890abcdef!2s18%20Bilton%20Rd%2C%20Perivale%2C%20Greenford%20UB6%207DS!5e0!3m2!1sen!2suk!4v1680000000000!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AMZ Kutz Location"
              />
              {/* Overlay label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5 pointer-events-none">
                <div className="font-heading text-white font-bold text-sm tracking-wide uppercase">AMZ Kutz</div>
                <div className="text-[#b3b3b3] font-condensed text-xs tracking-widest">18 Bilton Rd · Perivale · UB6 7DS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
