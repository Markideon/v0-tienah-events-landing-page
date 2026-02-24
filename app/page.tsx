'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Instagram, Facebook, MessageCircle, ArrowRight, Mail, Phone } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % 4)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const heroImages = [
    'https://images.unsplash.com/photo-1519671482677-e7e4b4b3c1b0?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1519671482677-e7e4b4b3c1b0?w=800&h=600&fit=crop',
  ]

  const galleryImages = [
    'https://images.unsplash.com/photo-1519671482677-e7e4b4b3c1b0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1519167758481-dc8986ba6c28?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
  ]

  const services = [
    {
      title: 'Weddings',
      description: 'Luxury wedding experiences with exquisite decor and seamless execution',
      icon: '💍',
    },
    {
      title: 'Anniversaries',
      description: 'Celebrate milestones with bespoke anniversary celebrations',
      icon: '🎉',
    },
    {
      title: 'Surprises',
      description: 'Intimate surprise setups that create unforgettable memories',
      icon: '✨',
    },
    {
      title: 'Corporate Events',
      description: 'Professional and elegant corporate event management',
      icon: '🏢',
    },
  ]

  return (
    <div className="bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-background/95 backdrop-blur shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-serif font-bold text-primary">Tienah</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <a href="#services" className="hover:text-primary transition text-sm font-medium">
              Services
            </a>
            <a href="#gallery" className="hover:text-primary transition text-sm font-medium">
              Gallery
            </a>
            <a href="#contact" className="hover:text-primary transition text-sm font-medium">
              Contact
            </a>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded hover:bg-accent transition font-medium text-sm">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-primary"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur border-t border-border">
            <div className="px-4 py-4 space-y-4">
              <a href="#services" className="block hover:text-primary transition font-medium">
                Services
              </a>
              <a href="#gallery" className="block hover:text-primary transition font-medium">
                Gallery
              </a>
              <a href="#contact" className="block hover:text-primary transition font-medium">
                Contact
              </a>
              <button className="w-full bg-primary text-primary-foreground px-6 py-2 rounded hover:bg-accent transition font-medium">
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-20 md:pt-0">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 md:py-0">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - Typography */}
            <div className="flex flex-col justify-center">
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6 text-balance">
                CRAFTING
                <br />
                UNFORGETTABLE
                <br />
                MOMENTS
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-md">
                Transform your special occasions into extraordinary celebrations with Tienah Events Manager – where luxury meets Nigerian elegance.
              </p>
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded w-fit hover:bg-accent transition font-semibold flex items-center gap-2 group">
                Get Started
                <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </button>
            </div>

            {/* Right Side - Image Carousel */}
            <div className="relative h-96 md:h-full md:min-h-screen rounded overflow-hidden">
              {heroImages.map((img, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    idx === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Event ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
                </div>
              ))}

              {/* Carousel Indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {heroImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition ${
                      idx === currentImageIndex ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-card p-8 rounded group hover:shadow-xl hover:scale-105 transition duration-300 border border-border"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Tienah Touch Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* About */}
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                The Tienah Touch
              </h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                With over a decade of experience in luxury event planning, Tienah Events Manager brings Nigerian sophistication and global standards to every celebration.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We believe every event tells a story. From vibrant Owambe weddings to intimate surprise setups, we craft moments that resonate for a lifetime.
              </p>
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded hover:bg-accent transition font-semibold">
                Learn More
              </button>
            </div>

            {/* Signature Quote */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-12 rounded border border-primary/20">
              <blockquote className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                "Every celebration deserves a touch of excellence."
              </blockquote>
              <p className="text-muted-foreground text-lg">
                — Our commitment to your unforgettable moments
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 md:py-32 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Gallery
            </h2>
            <p className="text-muted-foreground text-lg">Capturing the vibrancy of Nigerian celebrations</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded aspect-square group cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition">
                    <ArrowRight size={32} className="text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-secondary text-secondary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">
                Let's Create Magic
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <Phone className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Phone</p>
                    <a href="tel:+2348069303575" className="text-secondary-foreground/80 hover:text-primary transition">
                      +234 806 930 3575
                    </a>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Mail className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <a href="mailto:tienahevents@gmail.com" className="text-secondary-foreground/80 hover:text-primary transition">
                      tienahevents@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <p className="font-semibold mb-4">Follow Us</p>
                <div className="flex gap-4">
                  <a href="#" className="bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground p-3 rounded transition duration-300">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground p-3 rounded transition duration-300">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground p-3 rounded transition duration-300">
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded bg-secondary-foreground/10 border border-secondary-foreground/20 focus:outline-none focus:border-primary transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded bg-secondary-foreground/10 border border-secondary-foreground/20 focus:outline-none focus:border-primary transition"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Event Type</label>
                <select className="w-full px-4 py-3 rounded bg-secondary-foreground/10 border border-secondary-foreground/20 focus:outline-none focus:border-primary transition">
                  <option>Select event type</option>
                  <option>Wedding</option>
                  <option>Anniversary</option>
                  <option>Surprise</option>
                  <option>Corporate Event</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded bg-secondary-foreground/10 border border-secondary-foreground/20 focus:outline-none focus:border-primary transition resize-none"
                  placeholder="Tell us about your event..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 rounded font-semibold hover:bg-accent transition"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary/5 border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground text-sm">
          <p>© 2024 Tienah Events Manager. All rights reserved.</p>
          <p className="mt-2">Crafting unforgettable moments in Abuja, Nigeria</p>
        </div>
      </footer>
    </div>
  )
}
