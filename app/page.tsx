'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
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
    '/nigerian-wedding-1.jpg',
    '/nigerian-engagement-1.jpg',
    '/nigerian-owambe-1.jpg',
    '/nigerian-anniversary-1.jpg',
  ]

  const galleryImages = [
    '/nigerian-wedding-1.jpg',
    '/nigerian-engagement-1.jpg',
    '/nigerian-owambe-1.jpg',
    '/nigerian-corporate-1.jpg',
    '/nigerian-surprise-1.jpg',
    '/nigerian-reception-1.jpg',
    '/nigerian-party-1.jpg',
    '/nigerian-anniversary-1.jpg',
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
          isScrolled ? 'glassmorphic' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-3 sm:py-4 flex justify-between items-center">
          <a href="#" className="logo-hover">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tienah%20Brand2-nUbmotBex7tfvWnb8C9Iyu33CmkoJR.jpg"
              alt="Tienah Events"
              width={160}
              height={80}
              className="h-14 sm:h-16 w-auto"
              priority
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-10 lg:gap-12 items-center">
            <a href="#services" className="nav-link">
              Services
            </a>
            <a href="/gallery" className="nav-link">
              Gallery
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
            <button className="premium-button px-6 py-2.5 rounded text-sm whitespace-nowrap">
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
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glassmorphic border-t">
            <div className="px-6 py-6 space-y-4">
              <a href="#services" className="nav-link block">
                Services
              </a>
              <a href="/gallery" className="nav-link block">
                Gallery
              </a>
              <a href="#contact" className="nav-link block">
                Contact
              </a>
              <button className="w-full premium-button px-6 py-3 rounded text-base">
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-28 md:pt-0">
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 py-20 md:py-0">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left Side - Typography */}
            <div className="flex flex-col justify-center">
              <h1 className="font-sans font-black text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-8 text-balance tracking-tight">
                Crafting
                <br />
                <span className="text-primary">Unforgettable</span>
                <br />
                Moments
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
                Transform your special occasions into extraordinary celebrations with Tienah Events Manager – where luxury meets Nigerian elegance.
              </p>
              <button className="premium-button px-8 py-3 rounded w-fit flex items-center gap-3 group text-base shadow-lg">
                Book Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </button>
            </div>

            {/* Right Side - Image Carousel */}
            <div className="relative h-96 md:h-full md:min-h-screen rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 z-10"></div>
              {heroImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Event ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                />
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
              <button className="bg-primary text-primary-foreground px-6 sm:px-8 py-2.5 sm:py-3 rounded hover:bg-accent transition font-semibold text-sm sm:text-base">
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
                className="w-full bg-primary text-primary-foreground py-2.5 sm:py-3 rounded font-semibold hover:bg-accent transition text-sm sm:text-base"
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
