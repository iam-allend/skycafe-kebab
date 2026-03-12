// src/app/(public)/about/page.tsx

import { createClient } from '@/lib/supabase/server'
import { motion } from 'framer-motion'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about our story, halal certification, vision, and mission at Sky Cafe Kebab Japan.',
}

const timeline = [
  { year: '2018', title: 'The Dream Begins', desc: 'Chef Mehmet travels from Istanbul to Tokyo with a dream to share authentic Turkish halal cuisine with Japan.' },
  { year: '2019', title: 'First Location Opens', desc: 'Sky Cafe Kebab Japan opens its first location in Shinjuku, welcomed by the international community in Tokyo.' },
  { year: '2020', title: 'Halal Certified', desc: 'Received official halal certification from Japan Halal Muslim Organization, building trust in the community.' },
  { year: '2021', title: 'Award Winning', desc: 'Recognized as "Best Halal Restaurant in Tokyo" by Tokyo Food Magazine.' },
  { year: '2023', title: 'Menu Expansion', desc: 'Expanded our menu to include Japanese-fusion halal dishes, combining both cultures beautifully.' },
  { year: '2024', title: 'Growing Family', desc: 'Serving 200+ happy guests daily with plans to expand to Osaka and Nagoya.' },
]

export default async function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-charcoal via-gray-800 to-terracotta-900 py-24 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern.svg')]" />
        <div className="relative z-10">
          <span className="text-saffron-400 font-body font-semibold text-sm uppercase tracking-widest">
            — Our Story —
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3">About Us</h1>
          <p className="text-gray-300 font-body mt-3 max-w-xl mx-auto">
            A journey from the streets of Istanbul to the heart of Tokyo
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <span className="text-terracotta-500 font-body font-semibold text-sm uppercase tracking-widest">Our Beginning</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-5">
                Where Turkish Passion Meets Japanese Precision
              </h2>
              <p className="text-gray-600 font-body leading-relaxed mb-4">
                Sky Cafe Kebab Japan was founded in 2018 by Chef Mehmet Yilmaz, a passionate Turkish chef who fell in love with Japan during his travels. He noticed a gap — the Japanese Muslim community and halal-conscious food lovers lacked access to authentic, high-quality Turkish cuisine.
              </p>
              <p className="text-gray-600 font-body leading-relaxed mb-4">
                Drawing inspiration from both Turkish culinary traditions and Japanese minimalist design philosophy, Chef Mehmet created a dining experience that honors both cultures — warmth, generosity, and authentic flavors in a clean, serene environment.
              </p>
              <p className="text-gray-600 font-body leading-relaxed">
                Today, we serve over 200 happy guests daily, welcoming Muslims, food enthusiasts, and curious diners from all over the world.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden h-64 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80" alt="Restaurant interior" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden h-48 mt-8 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80" alt="Food preparation" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden h-48 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80" alt="Kebab" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden h-64 -mt-8 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80" alt="Restaurant ambiance" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="section-title">Our Journey</h2>
              <div className="title-line" />
            </div>
            <div className="relative">
              {/* Center line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-terracotta-500 to-saffron-400 hidden md:block" />
              
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div
                    key={item.year}
                    className={`flex flex-col md:flex-row items-center gap-6 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className={`card p-5 inline-block ${index % 2 === 0 ? 'md:ml-auto' : ''}`} style={{ maxWidth: '380px' }}>
                        <h3 className="font-display font-bold text-lg text-charcoal">{item.title}</h3>
                        <p className="text-gray-500 font-body text-sm mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    
                    {/* Year bubble */}
                    <div className="flex-shrink-0 z-10">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-terracotta-500 to-saffron-500 flex items-center justify-center shadow-warm">
                        <span className="text-white font-display font-bold text-sm">{item.year}</span>
                      </div>
                    </div>

                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            <div className="bg-gradient-to-br from-terracotta-500 to-terracotta-700 rounded-3xl p-8 text-white">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-display text-2xl font-bold mb-4">Our Vision</h3>
              <p className="font-body leading-relaxed text-white/90">
                To be the most loved halal restaurant in Japan, bridging cultures through the universal language of food — creating a place where every guest feels welcome, respected, and nourished.
              </p>
            </div>
            <div className="bg-gradient-to-br from-olive-600 to-olive-800 rounded-3xl p-8 text-white">
              <div className="text-4xl mb-4">💚</div>
              <h3 className="font-display text-2xl font-bold mb-4">Our Mission</h3>
              <p className="font-body leading-relaxed text-white/90">
                To serve authentic, high-quality halal Turkish cuisine using the finest ingredients, while providing exceptional hospitality that honors both Turkish and Japanese traditions of warmth and respect.
              </p>
            </div>
          </div>

          {/* Team Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { value: '6+', label: 'Years of Excellence', icon: '🏆' },
              { value: '200+', label: 'Daily Happy Guests', icon: '😊' },
              { value: '50+', label: 'Menu Items', icon: '🍽️' },
              { value: '100%', label: 'Halal Certified', icon: '🌙' },
            ].map((stat) => (
              <div key={stat.label} className="card p-6 text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="font-display text-3xl font-bold text-terracotta-500">{stat.value}</p>
                <p className="text-gray-500 font-body text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}