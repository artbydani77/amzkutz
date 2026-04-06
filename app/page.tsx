import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Gallery from '@/components/Gallery'
import Testimonials from '@/components/Testimonials'
import Booking from '@/components/Booking'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import MobileBookingCTA from '@/components/MobileBookingCTA'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ScrollReveal />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <Booking />
      <Contact />
      <Footer />
      <MobileBookingCTA />
    </main>
  )
}
