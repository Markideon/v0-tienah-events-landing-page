'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % 4)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const heroImages = [
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0032_njjphu-LkwSzRlnyi2KjXGc3DOYu5sxNQIt4K.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0034_srhdh6-8TUc4ZXL4nWLK6I9xCACDbK5HOx6t0.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0033_obk7u6-PzqbWRQlxEBjLwMzdfqXR4w54YVR9V.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0032_njjphu-LkwSzRlnyi2KjXGc3DOYu5sxNQIt4K.jpg',
  ]

  const galleryImages = [
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0034_srhdh6-8TUc4ZXL4nWLK6I9xCACDbK5HOx6t0.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0032_njjphu-LkwSzRlnyi2KjXGc3DOYu5sxNQIt4K.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0033_obk7u6-PzqbWRQlxEBjLwMzdfqXR4w54YVR9V.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0034_srhdh6-8TUc4ZXL4nWLK6I9xCACDbK5HOx6t0.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0033_obk7u6-PzqbWRQlxEBjLwMzdfqXR4w54YVR9V.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0032_njjphu-LkwSzRlnyi2KjXGc3DOYu5sxNQIt4K.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0034_srhdh6-8TUc4ZXL4nWLK6I9xCACDbK5HOx6t0.jpg',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0033_obk7u6-PzqbWRQlxEBjLwMzdfqXR4w54YVR9V.jpg',
  ]

  const services = [
    {
      title: 'Weddings',
      description: 'Luxury wedding experiences with exquisite decor and seamless execution',
    },
    {
      title: 'Anniversaries',
      description: 'Celebrate milestones with bespoke anniversary celebrations',
    },
    {
      title: 'Surprises',
      description: 'Intimate surprise setups that create unforgettable memories',
    },
    {
      title: 'Corporate Events',
      description: 'Professional and elegant corporate event management',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-28 md:pt-0">
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 py-20 md:py-0">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left Side - Typography */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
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
              <Link
                href="/contact"
                className="premium-button px-8 py-3 rounded w-fit flex items-center gap-3 group text-base shadow-lg"
              >
                Book Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </Link>
            </motion.div>

            {/* Right Side - Image Carousel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative h-96 md:h-full md:min-h-screen rounded-2xl overflow-hidden shadow-2xl"
            >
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

              {/* Carousel Controls */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'bg-primary w-6'
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-balance mb-6">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From intimate celebrations to grand celebrations, we handle every detail with precision and elegance.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-card p-8 rounded-xl hover:shadow-lg transition-shadow duration-300 group cursor-pointer"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {index === 0 && '💍'}
                  {index === 1 && '🎉'}
                  {index === 2 && '✨'}
                  {index === 3 && '🏢'}
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="text-primary font-semibold inline-flex items-center gap-2 group/link hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} className="group-hover/link:translate-x-1 transition" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="premium-button inline-block px-8 py-3 rounded text-base font-semibold"
            >
              View All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-96 md:h-full md:min-h-96 rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260224-WA0034_srhdh6-8TUc4ZXL4nWLK6I9xCACDbK5HOx6t0.jpg"
                alt="Tienah Events wedding party"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-balance">
                The <span className="text-primary">Tienah</span> Touch
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With over a decade of experience in event management, Tienah Events Manager has become the premier choice for luxury celebrations across Nigeria. We don't just plan events; we create experiences that last a lifetime.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our signature approach combines meticulous planning, cultural appreciation, and creative innovation to deliver events that exceed expectations.
              </p>
              <Link
                href="/contact"
                className="premium-button inline-block px-8 py-3 rounded text-base font-semibold"
              >
                Get Started Today
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section id="gallery" className="py-20 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-balance mb-6">
              Our <span className="text-primary">Gallery</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore stunning moments from events we've created
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {galleryImages.slice(0, 8).map((image, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative h-48 md:h-56 rounded-lg overflow-hidden shadow-lg group cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              href="/gallery"
              className="premium-button inline-block px-8 py-3 rounded text-base font-semibold"
            >
              View Full Gallery
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-balance">
              Let's Create Something <span className="text-primary">Amazing</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Contact us today to discuss your event vision and get a personalized quote.
            </p>
            <Link
              href="/contact"
              className="premium-button inline-block px-10 py-4 rounded text-lg font-semibold"
            >
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-xl font-bold mb-4">Tienah Events</h3>
              <p className="text-muted-foreground leading-relaxed">
                Crafting unforgettable moments for every celebration.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-muted-foreground hover:text-primary transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2">
                <li>
                  <a href="tel:+2348069303575" className="text-muted-foreground hover:text-primary transition-colors">
                    📱 08069303575
                  </a>
                </li>
                <li>
                  <a href="mailto:tienaheventsng@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    📧 tienaheventsng@gmail.com
                  </a>
                </li>
                <li className="text-muted-foreground">
                  📍 Abuja, Lagos, Port Harcourt, Edo State, Nigeria
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/tienaheventsng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-primary/20 rounded hover:bg-primary/30 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  📷
                </a>
                <a
                  href="https://facebook.com/tienaheventsng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-primary/20 rounded hover:bg-primary/30 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  👥
                </a>
                <a
                  href="https://wa.me/2348069303575"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-primary/20 rounded hover:bg-primary/30 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  💬
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground space-y-1">
            <p>&copy; {new Date().getFullYear()} Tienah Events Manager.</p>
            <p>All rights reserved. Powered by iDeon Servers</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
