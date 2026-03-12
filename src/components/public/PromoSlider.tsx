'use client'

// src/components/public/PromoSlider.tsx

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import type { PromoBanner } from '@/types'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80'

export default function PromoSlider({ banners }: { banners: PromoBanner[] }) {
  return (
    <section className="py-10 bg-charcoal overflow-hidden">
      <div className="container-custom">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="rounded-3xl overflow-hidden"
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="relative h-52 md:h-72">
                <Image
                  src={banner.image_url || PLACEHOLDER}
                  alt={banner.title}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                <div className="absolute inset-0 flex items-center px-8 md:px-12">
                  <div>
                    <h3 className="font-display text-2xl md:text-4xl font-bold text-white mb-2">{banner.title}</h3>
                    {banner.subtitle && (
                      <p className="text-white/80 font-body text-sm md:text-base mb-4 max-w-md">{banner.subtitle}</p>
                    )}
                    {banner.button_text && banner.button_link && (
                      <Link
                        href={banner.button_link}
                        className="inline-block bg-saffron-500 hover:bg-saffron-600 text-white font-semibold px-6 py-2 rounded-full text-sm transition-colors duration-200"
                      >
                        {banner.button_text}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}