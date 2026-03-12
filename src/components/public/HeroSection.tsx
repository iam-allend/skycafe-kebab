'use client'

// src/components/public/HeroSection.tsx

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronDown, Star, MapPin } from 'lucide-react'

interface HeroContent {
  title: string
  subtitle: string
  image_url?: string
  cta_text?: string
  cta_link?: string
}

const defaultContent: HeroContent = {
  title: "Taste of Turkey,\nSoul of Japan",
  subtitle: "Authentic Halal Turkish cuisine crafted with love, served in the heart of Tokyo",
  cta_text: "Explore Our Menu",
  cta_link: "/menu",
}

// Placeholder gradient background (replace with real food image)
const HERO_BG = 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=1920&q=80'

export default function HeroSection({ content = defaultContent }: { content?: HeroContent }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const titleLines = content.title.split('\n')

  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background Image with parallax */}
      <div
        className="absolute inset-0 scale-110"
        style={{ transform: `translateY(${scrollY * 0.4}px) scale(1.1)` }}
      >
        <Image
          src={content.image_url || HERO_BG}
          alt="Sky Cafe Kebab Japan - Authentic Turkish Food"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      {/* Decorative pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container-custom">
          <div className="max-w-3xl">
            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                🌙 100% Halal Certified
              </span>
              <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                <MapPin className="w-3 h-3" /> Shinjuku, Tokyo
              </span>
              <span className="flex items-center gap-1 bg-saffron-500/90 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                <Star className="w-3 h-3 fill-white" /> 4.8 Rating
              </span>
            </motion.div>

            {/* Main Title */}
            <div className="overflow-hidden">
              {titleLines.map((line, i) => (
                <motion.h1
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
                >
                  {i === 1 ? (
                    <span className="text-saffron-400">{line}</span>
                  ) : line}
                </motion.h1>
              ))}
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-white/80 text-lg md:text-xl font-body mt-6 mb-8 max-w-xl leading-relaxed"
            >
              {content.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href={content.cta_link || '/menu'}
                className="btn-primary text-base px-8 py-3.5"
              >
                {content.cta_text || 'Explore Menu'}
              </Link>
              <Link
                href="/reservation"
                className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border-2 border-white/50 hover:border-white hover:bg-white/25 text-white text-base font-semibold px-8 py-3.5 rounded-full transition-all duration-300"
              >
                Book a Table
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex items-center gap-8 mt-12"
            >
              {[
                { value: '200+', label: 'Happy Guests Daily' },
                { value: '6+', label: 'Years of Excellence' },
                { value: '100%', label: 'Halal Certified' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl md:text-3xl font-bold text-saffron-400">{stat.value}</p>
                  <p className="text-white/60 text-xs font-body mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60"
      >
        <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}