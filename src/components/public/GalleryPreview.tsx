'use client'

// src/components/public/GalleryPreview.tsx

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { GalleryImage } from '@/types'

export default function GallerySection({ images }: { images: GalleryImage[] }) {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-terracotta-500 font-body font-semibold text-sm uppercase tracking-widest">
            — Visual Stories —
          </span>
          <h2 className="section-title mt-3">Our Gallery</h2>
          <div className="title-line" />
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {images.slice(0, 8).map((img, index) => {
            const isLarge = index === 0 || index === 5
            return (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                  isLarge ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <Image
                  src={img.image_url}
                  alt={img.title || 'Sky Cafe Kebab'}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <p className="text-white font-body font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                    {img.title}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link href="/gallery" className="inline-flex items-center gap-2 btn-secondary group">
            View All Photos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}