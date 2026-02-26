'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play } from 'lucide-react'

interface GalleryItem {
  id: string
  type: 'image' | 'video'
  src: string
  category: 'weddings' | 'surprises' | 'parties' | 'corporate'
  alt: string
  title: string
}

const galleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'image',
    src: '/nigerian-wedding-1.jpg',
    category: 'weddings',
    alt: 'Luxury Nigerian wedding with couple in traditional Yoruba attire',
    title: 'Wedding Celebration',
  },
  {
    id: '2',
    type: 'image',
    src: '/nigerian-engagement-1.jpg',
    category: 'weddings',
    alt: 'Nigerian engagement party with couples exchanging rings',
    title: 'Engagement Party',
  },
  {
    id: '3',
    type: 'image',
    src: '/nigerian-owambe-1.jpg',
    category: 'parties',
    alt: 'Vibrant Nigerian Owambe celebration with colorful fabrics',
    title: 'Owambe Party',
  },
  {
    id: '4',
    type: 'image',
    src: '/nigerian-anniversary-1.jpg',
    category: 'weddings',
    alt: 'Elegant Nigerian anniversary celebration with couple renewing vows',
    title: 'Anniversary Celebration',
  },
  {
    id: '5',
    type: 'image',
    src: '/nigerian-corporate-1.jpg',
    category: 'corporate',
    alt: 'Professional Nigerian corporate event with business professionals',
    title: 'Corporate Event',
  },
  {
    id: '6',
    type: 'image',
    src: '/nigerian-surprise-1.jpg',
    category: 'surprises',
    alt: 'Intimate Nigerian surprise party with guests celebrating',
    title: 'Surprise Party',
  },
  {
    id: '7',
    type: 'image',
    src: '/nigerian-reception-1.jpg',
    category: 'weddings',
    alt: 'Grand Nigerian wedding reception with decorated tables',
    title: 'Wedding Reception',
  },
  {
    id: '8',
    type: 'image',
    src: '/nigerian-party-1.jpg',
    category: 'parties',
    alt: 'Vibrant Nigerian party celebration with dancing and music',
    title: 'Party Celebration',
  },
]

const categories = ['all', 'weddings', 'surprises', 'parties', 'corporate'] as const

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[number]>('all')
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  const filteredItems = useMemo(() => {
    return selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="fixed top-0 w-full z-40 glassmorphic border-b">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
          <a href="/" className="logo-hover">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tienah%20Brand2-nUbmotBex7tfvWnb8C9Iyu33CmkoJR.jpg"
              alt="Tienah Events"
              width={160}
              height={80}
              className="h-14 sm:h-16 w-auto"
              priority
            />
          </a>
          <a href="/" className="nav-link">
            Back to Home
          </a>
        </div>
      </header>

      {/* Hero Section with Video Background */}
      <section className="relative w-full h-screen pt-24 overflow-hidden">
        <div className="absolute inset-0 bg-secondary/20">
          <video
            autoPlay
            muted
            loop
            className="w-full h-full object-cover"
            poster="/nigerian-wedding-1.jpg"
          >
            <source src="https://videos.pexels.com/video-files/4841387/4841387-hd_1280_720_30fps.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background/70"></div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-heading text-5xl md:text-6xl lg:text-7xl mb-6"
          >
            Our Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            Explore our collection of unforgettable moments showcasing luxury Nigerian celebrations
          </motion.p>
        </div>
      </section>

      {/* Main Gallery Content */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-3 justify-center mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'bg-muted text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer relative bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-72 md:h-96 overflow-hidden bg-muted">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300"></div>

                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.type === 'video' ? (
                      <div className="bg-primary p-4 rounded-full">
                        <Play size={32} className="text-primary-foreground fill-primary-foreground" />
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="text-white font-semibold text-lg">{item.title}</p>
                      </div>
                    )}
                  </div>

                  {/* Gold Border on Hover */}
                  <div className="absolute inset-0 border-2 border-primary opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-background rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground p-2 rounded-full hover:bg-accent transition-colors"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>

              {/* Content */}
              <div className="flex flex-col md:flex-row h-full">
                {/* Image/Video Container */}
                <div className="flex-1 flex items-center justify-center bg-secondary">
                  {selectedItem.type === 'image' ? (
                    <Image
                      src={selectedItem.src}
                      alt={selectedItem.alt}
                      width={800}
                      height={600}
                      className="w-full h-full object-contain"
                      priority
                    />
                  ) : (
                    <video
                      autoPlay
                      controls
                      muted
                      className="w-full h-full object-contain"
                    >
                      <source src={selectedItem.src} type="video/mp4" />
                    </video>
                  )}
                </div>

                {/* Info Panel */}
                <div className="md:w-80 bg-card p-8 flex flex-col justify-center">
                  <h2 className="text-2xl font-bold text-foreground mb-4">{selectedItem.title}</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{selectedItem.alt}</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-primary capitalize">
                      {selectedItem.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
