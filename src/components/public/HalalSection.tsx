'use client'

// src/components/public/HalalSection.tsx

import { motion } from 'framer-motion'
import { Shield, Award, CheckCircle } from 'lucide-react'

export default function HalalSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-olive-700 to-olive-900 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-olive-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-saffron-500/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-olive-300 font-body font-semibold text-sm uppercase tracking-widest">
              — Our Commitment —
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-5 leading-tight">
              100% Halal<br />
              <span className="text-saffron-400">Certified & Trusted</span>
            </h2>
            <p className="text-olive-200 font-body leading-relaxed mb-6">
              We understand the importance of halal dining. Every ingredient, every process, and every dish at Sky Cafe Kebab Japan is prepared in strict accordance with Islamic dietary laws.
            </p>

            <div className="space-y-3 mb-8">
              {[
                'All meats sourced from certified halal suppliers',
                'No alcohol in food preparation',
                'Separate utensils and cooking areas',
                'Regular halal compliance audits',
                'Muslim staff members on our team',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-saffron-400 flex-shrink-0 mt-0.5" />
                  <p className="text-olive-100 font-body text-sm">{point}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 bg-white/10 rounded-2xl border border-white/20">
              <Shield className="w-10 h-10 text-saffron-400" />
              <div>
                <p className="font-semibold text-white font-body">Halal Certificate No.</p>
                <p className="text-olive-300 text-sm font-body">JHMO-2024-XXXXX</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Icons/Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: '🌙', title: 'Halal Certified', desc: 'Certified by Japan Halal Muslim Organization' },
              { icon: '🥩', title: 'Premium Meat', desc: 'Hand-selected halal meats from trusted sources' },
              { icon: '👨‍🍳', title: 'Expert Chefs', desc: 'Trained Turkish chefs with 10+ years experience' },
              { icon: '✨', title: 'Fresh Daily', desc: 'All ingredients prepared fresh every morning' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-colors duration-200"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="font-display font-semibold text-white mb-1">{item.title}</h4>
                <p className="text-olive-300 text-xs font-body leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}