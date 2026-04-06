export default function About() {
  return (
    <section id="about" className="py-24 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div className="reveal relative">
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80"
                alt="AMZ Kutz - skilled barber at work"
                className="w-full h-[500px] object-cover object-center"
              />
              {/* Red corner accent */}
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-[#e50914]" />
              <div className="absolute bottom-0 left-0 w-20 h-20 flex items-center justify-center">
                <div className="text-white font-heading text-center leading-tight">
                  <div className="text-2xl font-bold">10+</div>
                  <div className="text-[9px] tracking-wider uppercase">Years</div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-6 -right-6 bg-[#0a0a0a] border border-[#1a1a1a] p-5 hidden md:block">
              <div className="font-heading text-[#e50914] text-4xl font-bold leading-none">5★</div>
              <div className="text-[#b3b3b3] text-xs tracking-widest uppercase font-condensed mt-1">Google Reviews</div>
            </div>
          </div>

          {/* Text side */}
          <div className="reveal reveal-delay-2">
            <div className="text-[#e50914] font-condensed text-sm tracking-[0.5em] uppercase mb-4">
              Our Story
            </div>
            <h2 className="font-heading text-5xl md:text-6xl font-bold text-white uppercase mb-6 leading-none">
              More Than<br />
              <span className="text-[#e50914]">Just a Cut.</span>
            </h2>
            <div className="w-16 h-0.5 bg-[#e50914] mb-8" />

            <div className="space-y-5 text-[#b3b3b3] font-body leading-relaxed">
              <p>
                AMZ Kutz isn't just a barbershop — it's a place where Perivale men come to look their best and feel their best. Tucked on Bilton Road in Greenford, we've been serving the community with the kind of skill and care that keeps people coming back week after week.
              </p>
              <p>
                Our barbers are known for their precision fades, immaculate line-ups and welcoming attitude. Whether you're a first-timer or a long-time regular, you'll always get the same exceptional service — a clean cut, a sharp finish, and a genuine experience.
              </p>
              <p>
                We're proud of the reputation we've built in West London. Open Sundays. Walk-ins always welcome. Appointments available for those who like to plan ahead.
              </p>
            </div>

            {/* Pillars */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { label: 'Skilled', sub: 'Expert barbers' },
                { label: 'Welcoming', sub: 'For all clients' },
                { label: 'Fair', sub: 'Honest prices' },
              ].map((p) => (
                <div key={p.label} className="bg-[#0a0a0a] border border-[#1a1a1a] p-4 text-center">
                  <div className="font-heading text-white text-sm font-bold uppercase tracking-wider">{p.label}</div>
                  <div className="text-[#666] text-xs font-condensed mt-1">{p.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="tel:02089986449"
                className="inline-flex items-center gap-3 bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold text-sm tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200"
              >
                Call Us Today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
