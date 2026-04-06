import { Phone, MapPin, Instagram, Facebook } from 'lucide-react'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#booking', label: 'Book Now' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#e50914] flex items-center justify-center">
                <span className="font-heading font-bold text-white text-sm tracking-widest">AMZ</span>
              </div>
              <div>
                <div className="font-heading text-white text-lg font-bold tracking-[0.15em] leading-none uppercase">AMZ Kutz</div>
                <div className="text-[#666] text-[10px] tracking-[0.3em] uppercase">Perivale · London</div>
              </div>
            </div>
            <p className="text-[#666] font-body text-sm leading-relaxed mb-6">
              Precision cuts. Clean fades. Real craft. Perivale's premium barbershop on Bilton Road, Greenford.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/AMZKUTZ/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#111] border border-[#1a1a1a] hover:border-[#e50914] hover:bg-[#e50914] flex items-center justify-center transition-all duration-200 group"
                aria-label="Facebook"
              >
                <Facebook size={16} className="text-[#b3b3b3] group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://www.instagram.com/amz.cutz/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#111] border border-[#1a1a1a] hover:border-[#e50914] hover:bg-[#e50914] flex items-center justify-center transition-all duration-200 group"
                aria-label="Instagram"
              >
                <Instagram size={16} className="text-[#b3b3b3] group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-white font-bold text-sm tracking-[0.3em] uppercase mb-6">Quick Links</h4>
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-[#666] hover:text-[#e50914] font-condensed text-sm tracking-widest uppercase transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-white font-bold text-sm tracking-[0.3em] uppercase mb-6">Get In Touch</h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin size={16} className="text-[#e50914] mt-0.5 shrink-0" />
                <span className="text-[#666] font-body text-sm leading-relaxed">
                  18 Bilton Road<br />
                  Perivale, Greenford<br />
                  UB6 7DS
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={16} className="text-[#e50914] shrink-0" />
                <a href="tel:02089986449" className="text-[#666] hover:text-white font-body text-sm transition-colors duration-200">
                  020 8998 6449
                </a>
              </div>
              <div className="mt-4 pt-4 border-t border-[#1a1a1a]">
                <div className="text-[#666] font-condensed text-xs tracking-widest uppercase mb-2">Hours</div>
                <div className="text-[#b3b3b3] font-body text-xs space-y-1">
                  <div>Mon–Fri: 9:00am – 6:30pm</div>
                  <div>Saturday: 9:00am – 6:00pm</div>
                  <div className="text-[#e50914]">Sunday: 10:00am – 4:00pm ✓</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#111] px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-[#444] font-condensed text-xs tracking-widest uppercase">
          <span>© {new Date().getFullYear()} AMZ Kutz. All rights reserved.</span>
          <span>18 Bilton Rd, Perivale, Greenford UB6 7DS</span>
        </div>
      </div>
    </footer>
  )
}
