'use client'

export default function Hero() {
  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with zoom */}
      <div className="absolute inset-0 hero-bg">
        <img
          src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1600&q=80"
          alt="AMZ Kutz barbershop"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Layered dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />

      {/* Red accent line */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-[#e50914]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div
          className="inline-block bg-[#e50914] text-white font-condensed text-xs tracking-[0.5em] uppercase px-4 py-2 mb-6"
          style={{ animation: 'fadeIn 0.8s ease forwards' }}
        >
          Perivale's Finest · Est. in Greenford
        </div>

        <h1
          className="font-heading text-5xl sm:text-7xl md:text-8xl font-bold uppercase text-white leading-none mb-6"
          style={{ animation: 'fadeUp 0.9s ease 0.2s both' }}
        >
          Sharp Cuts.<br />
          <span className="text-[#e50914]">Sharper</span> Style.
        </h1>

        <p
          className="text-[#b3b3b3] text-lg md:text-xl font-barlow font-light max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ animation: 'fadeUp 0.9s ease 0.4s both' }}
        >
          Precision fades, clean lines, and real craft — every single time. Walk in looking good. Leave looking unstoppable.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          style={{ animation: 'fadeUp 0.9s ease 0.6s both' }}
        >
          <button
            onClick={() => handleScroll('#booking')}
            className="bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold text-sm tracking-[0.2em] uppercase px-10 py-4 transition-all duration-200 hover:scale-105"
          >
            Book Your Cut
          </button>
          <button
            onClick={() => handleScroll('#services')}
            className="border border-white/30 hover:border-white text-white font-heading font-semibold text-sm tracking-[0.2em] uppercase px-10 py-4 transition-all duration-200 hover:bg-white/10"
          >
            View Services
          </button>
        </div>

        {/* Stats bar */}
        <div
          className="flex justify-center gap-10 mt-16 text-center"
          style={{ animation: 'fadeUp 0.9s ease 0.8s both' }}
        >
          {[
            { num: '5★', label: 'Google Rating' },
            { num: '10+', label: 'Years Cutting' },
            { num: '100s', label: 'Happy Clients' },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-heading text-2xl font-bold text-[#e50914]">{s.num}</div>
              <div className="text-[#b3b3b3] text-xs tracking-widest uppercase font-condensed">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <div className="text-[#b3b3b3] text-[10px] tracking-[0.4em] uppercase font-condensed">Scroll</div>
        <div className="w-px h-10 bg-gradient-to-b from-[#b3b3b3] to-transparent" />
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
