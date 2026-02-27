'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function AboutPage() {
  const businessDescription = `At Tienah Events Manager, we believe every celebration tells a unique story. With years of experience crafting unforgettable moments across Nigeria's most prestigious venues, we specialize in transforming visions into reality. Our comprehensive event management services span weddings, corporate gatherings, surprise celebrations, and anniversaries. We pride ourselves on meticulous attention to detail, seamless execution, and creating atmospheres where memories are born. From intimate gatherings to grand celebrations, our team brings passion, creativity, and professional excellence to every project we undertake.`

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Manager Portrait */}
      <section className="pt-32 pb-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-16 text-foreground tracking-tight"
          >
            MEET THE
            <br />
            <span className="text-primary">VISIONARY</span>
          </motion.h1>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Manager Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center md:justify-start"
            >
              <div className="relative w-full max-w-sm">
                {/* Floating shadow effect */}
                <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl"></div>
                
                {/* Gold border frame */}
                <div className="relative bg-white p-2 rounded-2xl border-2 border-primary shadow-2xl">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_q5zd13q5zd13q5zd-gEVLbYh5qMCxxd0BbVQ3XUucVMB3uX.png"
                    alt="Event Projects Manager"
                    width={400}
                    height={500}
                    className="w-full h-auto rounded-xl object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Bio and Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Event Projects Manager
                </h2>
                <p className="text-lg text-muted-foreground italic font-light">
                  Visionary behind Tienah Events
                </p>
              </div>

              <p className="text-lg text-foreground leading-relaxed">
                {businessDescription}
              </p>

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="premium-button inline-block px-8 py-3 rounded text-base font-semibold"
                >
                  Start Your Event Journey
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Manager Statement - Blockquote Section */}
      <section className="py-20 px-6 sm:px-8 lg:px-12 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Faded Gold Quotation Mark Background */}
            <div className="absolute -top-8 -left-6 text-9xl font-serif text-primary/10 pointer-events-none">
              "
            </div>

            {/* Gold Vertical Line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>

            {/* Quote Content */}
            <div className="pl-8 md:pl-12 space-y-6">
              <blockquote className="space-y-4">
                <p className="text-2xl md:text-3xl font-serif text-foreground leading-relaxed">
                  At Tienah Events, we don't just plan logistics; we curate the atmosphere for your most cherished memories. My passion lies in the 'hidden details'—the perfect lighting for a surprise proposal, the seamless flow of a traditional wedding, and the look of pure joy on a client's face when they walk into a room transformed just for them.
                </p>

                <p className="text-2xl md:text-3xl font-serif text-foreground leading-relaxed">
                  Every event is a unique story waiting to be told. My mission is to ensure that while we handle the complexity, you are free to enjoy the magic. Welcome to the Tienah experience.
                </p>
              </blockquote>

              {/* Attribution */}
              <div className="pt-6">
                <p className="text-lg font-semibold text-foreground">
                  Event Projects Manager
                </p>
                <p className="text-muted-foreground">
                  Tienah Events Manager
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-20 px-6 sm:px-8 lg:px-12 bg-secondary/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Our Mission
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              To transform special occasions into unforgettable experiences by combining meticulous planning, creative excellence, and genuine passion for celebrating life's most important moments.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellence',
                description: 'We uphold the highest standards of professionalism and attention to detail in every aspect of event management.',
              },
              {
                title: 'Creativity',
                description: 'We push creative boundaries to deliver unique, personalized experiences that reflect your vision perfectly.',
              },
              {
                title: 'Passion',
                description: 'We genuinely care about your success and approach each event with enthusiasm and dedication.',
              },
            ].map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
              Ready to Create Magic?
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Let's bring your event vision to life. Contact us today for a consultation.
            </p>
            <Link
              href="/contact"
              className="premium-button inline-block px-10 py-4 rounded text-lg font-semibold"
            >
              Schedule a Consultation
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
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    Gallery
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
                    Phone: 08069303575
                  </a>
                </li>
                <li>
                  <a href="mailto:tienaheventsng@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    Email: tienaheventsng@gmail.com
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
