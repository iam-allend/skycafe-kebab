'use client'

// src/components/public/Testimonials.tsx

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { getInitials } from '@/lib/utils'
import type { Testimonial } from '@/types'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-saffron-500 fill-saffron-500' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  )
}

const SOURCE_ICONS: Record<string, string> = {
  google: 'G',
  tripadvisor: 'TA',
  yelp: 'Y',
}

export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="section-padding bg-warmWhite">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-terracotta-500 font-body font-semibold text-sm uppercase tracking-widest">
            — What People Say —
          </span>
          <h2 className="section-title mt-3">Guest Reviews</h2>
          <div className="title-line" />
          <p className="section-subtitle mt-4">
            Hear from our happy guests who have experienced the taste of Turkey in Tokyo
          </p>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card p-6 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-4 right-4 text-terracotta-100">
                <Quote className="w-8 h-8 fill-terracotta-100" />
              </div>

              {/* Stars */}
              <StarRating rating={t.rating} />

              {/* Review */}
              <p className="text-gray-600 font-body text-sm leading-relaxed mt-3 mb-5">
                "{t.review}"
              </p>

              {/* Customer */}
              <div className="flex items-center gap-3">
                {t.customer_avatar ? (
                  <img src={t.customer_avatar} alt={t.customer_name} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta-400 to-saffron-400 flex items-center justify-center text-white font-bold text-sm">
                    {getInitials(t.customer_name)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-charcoal text-sm font-body">{t.customer_name}</p>
                  <p className="text-gray-400 text-xs">{t.source}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-4 bg-cream rounded-2xl px-8 py-4">
            <div className="text-center">
              <p className="font-display text-5xl font-bold text-terracotta-500">4.8</p>
              <StarRating rating={5} />
              <p className="text-gray-500 text-xs mt-1 font-body">Based on 200+ reviews</p>
            </div>
            <div className="w-px h-16 bg-gray-200" />
            <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm font-body">
              {[['Food Quality', '5.0'], ['Service', '4.9'], ['Atmosphere', '4.7'], ['Value', '4.8']].map(([label, score]) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-bold text-terracotta-500">{score}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}