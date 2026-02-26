'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, Gift, Sparkles, Briefcase, Music, MapPin } from 'lucide-react'

const services = [
  {
    id: 1,
    title: 'Weddings',
    icon: Heart,
    description: 'Exquisite wedding celebrations combining traditional Nigerian elegance with modern luxury.',
    features: [
      'Complete venue coordination and decoration',
      'Professional catering services',
      'Entertainment and DJ services',
      'Photography and videography',
      'Guest accommodation arrangements',
      'Transportation logistics',
    ],
    image: '/nigerian-wedding-1.jpg',
  },
  {
    id: 2,
    title: 'Anniversaries',
    icon: Sparkles,
    description: 'Celebrate your love story with intimate and romantic anniversary events.',
    features: [
      'Romantic ambiance setup',
      'Personalized décor themes',
      'Special catering menus',
      'Entertainment booking',
      'Photographer services',
      'Gift coordination',
    ],
    image: '/nigerian-anniversary-1.jpg',
  },
  {
    id: 3,
    title: 'Surprise Events',
    icon: Gift,
    description: 'Create unforgettable surprise moments with meticulous planning and attention to detail.',
    features: [
      'Secret venue scouting',
      'Surprise coordination',
      'Guest management and invitations',
      'Decoration setup',
      'Catering services',
      'Entertainment surprises',
    ],
    image: '/nigerian-surprise-1.jpg',
  },
  {
    id: 4,
    title: 'Corporate Events',
    icon: Briefcase,
    description: 'Professional corporate gatherings that impress clients and boost team morale.',
    features: [
      'Venue selection and setup',
      'Conference equipment rental',
      'Professional catering',
      'Team-building activities',
      'Audio-visual setup',
      'Event staffing',
    ],
    image: '/nigerian-corporate-1.jpg',
  },
]

const additionalServices = [
  { icon: Music, title: 'Entertainment', description: 'Live bands, DJs, and performers' },
  { icon: MapPin, title: 'Venue Scouting', description: 'Find the perfect location' },
  { icon: Sparkles, title: 'Decoration', description: 'Stunning décor and styling' },
  { icon: Heart, title: 'Catering', description: 'Premium cuisine and service' },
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

export default function Services() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center pt-32 pb-20">
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-sans font-black text-5xl md:text-6xl text-foreground leading-tight mb-6 text-balance tracking-tight">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From intimate celebrations to grand corporate events, Tienah Events Manager delivers excellence at every detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-20"
          >
            {services.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className={`grid md:grid-cols-2 gap-12 items-center ${!isEven ? 'md:grid-flow-dense' : ''}`}
                >
                  {/* Content */}
                  <div className={isEven ? '' : 'md:order-2'}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <Icon className="text-primary" size={28} />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-foreground">{service.title}</h2>
                    </div>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="premium-button inline-block px-8 py-3 rounded text-base"
                    >
                      Inquire About {service.title}
                    </Link>
                  </div>

                  {/* Image */}
                  <div className={isEven ? '' : 'md:order-1'}>
                    <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="w-full h-full object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-center mb-16 text-balance"
          >
            Additional <span className="text-primary">Services</span>
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {additionalServices.map((service, idx) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-secondary/10 p-8 rounded-xl text-center hover:bg-primary/10 transition-colors duration-300"
                >
                  <Icon className="text-primary mx-auto mb-4" size={40} />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-balance">
              Ready to Plan Your Event?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Let's transform your vision into an unforgettable experience. Contact us today for a consultation.
            </p>
            <Link
              href="/contact"
              className="premium-button inline-block px-10 py-4 rounded text-lg font-semibold"
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h4 className="font-bold mb-4">Tienah Events</h4>
              <p className="text-muted-foreground text-sm">
                Crafting unforgettable moments with luxury and elegance.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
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
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/tienaheventsng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-primary/20 rounded hover:bg-primary/30 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Instagram"
                >
                  📷
                </a>
                <a
                  href="https://facebook.com/tienaheventsng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-primary/20 rounded hover:bg-primary/30 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Facebook"
                >
                  👥
                </a>
                <a
                  href="https://wa.me/2348069303575"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-primary/20 rounded hover:bg-primary/30 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="WhatsApp"
                >
                  💬
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm space-y-1">
            <p>&copy; {new Date().getFullYear()} Tienah Events Manager.</p>
            <p>All rights reserved. Powered by iDeon Servers</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
