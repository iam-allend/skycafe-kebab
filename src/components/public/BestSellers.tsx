'use client'

// src/components/public/BestSellers.tsx

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Flame, ArrowRight } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import type { MenuItem } from '@/types'

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80'

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card card-hover group overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={item.image_url || PLACEHOLDER_IMG}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Badges overlay */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {item.is_best_seller && (
            <span className="best-seller-badge flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" />
              Best Seller
            </span>
          )}
          {item.is_spicy && (
            <span className="flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase">
              <Flame className="w-3 h-3" />
              Spicy
            </span>
          )}
        </div>
        {/* Halal badge */}
        {item.is_halal && (
          <div className="absolute top-3 right-3">
            <span className="bg-olive-500/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1">
              🌙 Halal
            </span>
          </div>
        )}
        {/* Price overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="font-display font-bold text-2xl text-white">{formatPrice(item.price_jpy)}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-display font-semibold text-charcoal text-lg leading-tight">
              {item.name}
            </h3>
            {item.name_jp && (
              <p className="text-gray-400 text-xs font-japanese mt-0.5">{item.name_jp}</p>
            )}
          </div>
          <p className="price-badge text-xl font-display font-bold flex-shrink-0">
            {formatPrice(item.price_jpy)}
          </p>
        </div>

        {item.description && (
          <p className="text-gray-500 text-sm font-body leading-relaxed line-clamp-2 mb-3">
            {item.description}
          </p>
        )}

        {item.category && (
          <span className="text-xs text-saffron-600 font-semibold bg-saffron-50 px-2.5 py-1 rounded-lg">
            {item.category.name}
          </span>
        )}
      </div>
    </motion.div>
  )
}

export default function BestSellers({ items }: { items: MenuItem[] }) {
  if (!items.length) return null

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-terracotta-500 font-body font-semibold text-sm uppercase tracking-widest">
            — Customer Favorites —
          </span>
          <h2 className="section-title mt-3">Our Best Sellers</h2>
          <div className="title-line" />
          <p className="section-subtitle mt-4">
            Handpicked by our guests — the most loved dishes from our kitchen
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 btn-secondary group"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}