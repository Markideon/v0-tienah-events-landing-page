'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Mail, Phone, Instagram, Facebook, MessageCircle, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('https://formspree.io/f/mgoldpad', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsLoading(false)
        setIsSubmitted(true)
        setFormData({ name: '', email: '', phone: '', eventDate: '', eventType: '', message: '' })

        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        console.error('Form submission failed')
        setIsLoading(false)
        alert('There was an error submitting your form. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      setIsLoading(false)
      alert('There was an error submitting your form. Please try again.')
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '08069303575',
      href: 'tel:+2348069303575',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'tienaheventsng@gmail.com',
      href: 'mailto:tienaheventsng@gmail.com',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '08069303575',
      href: 'https://wa.me/2348069303575',
    },
  ]

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/tienaheventsng', label: 'Instagram' },
    { icon: Facebook, href: 'https://facebook.com/tienaheventsng', label: 'Facebook' },
  ]

  const locations = [
    'Abuja',
    'Lagos',
    'Port Harcourt',
    'Edo State',
  ]

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center pt-32 pb-20">
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-sans font-black text-5xl md:text-6xl text-foreground leading-tight mb-6 text-balance tracking-tight">
              Let's Bring Your <span className="text-primary">Vision</span> to Life
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get in touch with our team to discuss your event details and create something extraordinary together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Contact Info Cards */}
            {contactInfo.map((info, idx) => (
              <motion.a
                key={idx}
                href={info.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  {info.label}
                </h3>
                <p className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                  {info.value}
                </p>
              </motion.a>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto bg-card p-8 sm:p-12 rounded-2xl shadow-lg"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="text-primary" size={40} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                <p className="text-muted-foreground">
                  We've received your inquiry and will be in touch shortly. Get ready to create something amazing!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                      placeholder="+234 (800) 123-4567"
                    />
                  </div>

                  {/* Event Date */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Event Date *</label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Event Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Event Type *</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                  >
                    <option value="">Select an event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="surprise">Surprise Event</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Additional Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 resize-none"
                    placeholder="Tell us more about your vision..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full premium-button py-3 rounded text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
                >
                  {isLoading ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-primary/20 rounded-lg">
                <MessageCircle className="text-primary" size={28} />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Service Locations</h2>
            <p className="text-muted-foreground mb-8">
              We operate across multiple major cities in Nigeria
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {locations.map((location, idx) => (
                <motion.div
                  key={location}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-card p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
                >
                  <p className="font-semibold text-lg text-primary">{location}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Follow Us</h2>
            <p className="text-muted-foreground mb-12">
              Stay updated with our latest events and inspiration on social media.
            </p>
            <div className="flex justify-center gap-6">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 bg-primary/20 rounded-full hover:bg-primary/30 transition-colors duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label={social.label}
                  >
                    <Icon className="text-primary" size={28} />
                  </motion.a>
                )
              })}
            </div>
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
