'use client'

// src/app/(public)/menu/MenuClient.tsx

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Star, Flame, Search } from 'lucide-react'
import { formatPrice, cn } from '@/lib/utils'
import type { MenuItem, MenuCategory } from '@/types'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80'

function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="card group flex flex-col sm:flex-row overflow-hidden"
    >
      {/* Image */}
      <div className="relative w-full sm:w-36 h-40 sm:h-auto flex-shrink-0">
        <Image
          src={item.image_url || PLACEHOLDER}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, 144px"
        />
        {item.is_best_seller && (
          <div className="absolute top-2 left-2">
            <span className="best-seller-badge flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" />
              Best
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-semibold text-charcoal text-lg leading-tight">
                {item.name}
              </h3>
              {item.name_jp && (
                <p className="text-gray-400 text-xs font-japanese mt-0.5">{item.name_jp}</p>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="price-badge text-xl font-display font-bold">{formatPrice(item.price_jpy)}</p>
              {item.calories && (
                <p className="text-xs text-gray-400 mt-0.5">{item.calories} kcal</p>
              )}
            </div>
          </div>

          {item.description && (
            <p className="text-gray-500 text-sm font-body mt-2 leading-relaxed line-clamp-2">
              {item.description}
            </p>
          )}
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {item.is_halal && (
            <span className="halal-badge text-xs">🌙 Halal</span>
          )}
          {item.is_spicy && (
            <span className="flex items-center gap-1 bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-1 rounded-full">
              <Flame className="w-3 h-3" /> Spicy
            </span>
          )}
          {item.allergens && item.allergens.length > 0 && (
            <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
              Contains: {item.allergens.join(', ')}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function MenuClient({ 
  categories, 
  items 
}: { 
  categories: MenuCategory[]
  items: MenuItem[]
}) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    let result = items

    if (activeCategory !== 'all') {
      result = result.filter(item => item.category?.slug === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(item => 
        item.name.toLowerCase().includes(q) ||
        item.name_jp?.includes(q) ||
        item.description?.toLowerCase().includes(q)
      )
    }

    return result
  }, [items, activeCategory, searchQuery])

  const allCategories = [{ slug: 'all', name: 'All Items', icon: '🍽️' }, ...categories.map(c => ({ ...c, slug: c.slug }))]

  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Search */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="form-input pl-12"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {allCategories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={cn(
                'flex items-center gap-2 px-5 py-2.5 rounded-full font-body font-semibold text-sm transition-all duration-200',
                activeCategory === cat.slug
                  ? 'bg-terracotta-500 text-white shadow-warm'
                  : 'bg-white text-gray-600 hover:bg-terracotta-50 hover:text-terracotta-500 shadow-sm border border-gray-100'
              )}
            >
              <span>{(cat as any).icon || '🍽️'}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="text-center mb-6">
          <p className="text-gray-400 text-sm font-body">
            Showing <span className="text-terracotta-500 font-semibold">{filteredItems.length}</span> items
          </p>
        </div>

        {/* Items Grid */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 lg:grid-cols-2 gap-4"
            >
              {filteredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-6xl mb-4">🍽️</p>
              <p className="text-gray-500 font-body text-lg">No items found</p>
              <button
                onClick={() => { setActiveCategory('all'); setSearchQuery('') }}
                className="mt-4 text-terracotta-500 font-semibold hover:underline font-body"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}