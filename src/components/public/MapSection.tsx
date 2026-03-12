'use client'

// src/components/public/MapSection.tsx

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Navigation } from 'lucide-react'

export default function MapSection() {
  const mapEmbedUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || 
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.8281530607765!2d139.70082857594898!3d35.689488672586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188cd0d6597665%3A0x43d554d1a55c0db3!2sShinjuku%2C%20Tokyo!5e0!3m2!1sen!2sjp!4v1700000000000'

  return (
    <section className="section-padding bg-warmWhite">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-terracotta-500 font-body font-semibold text-sm uppercase tracking-widest">
            — Find Us —
          </span>
          <h2 className="section-title mt-3">Visit Our Restaurant</h2>
          <div className="title-line" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="card p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-terracotta-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-terracotta-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal font-body mb-1">Address</h4>
                  <p className="text-gray-500 text-sm font-body">1-2-3 Shinjuku, Shinjuku-ku<br />Tokyo, Japan 160-0022</p>
                  <p className="text-gray-400 text-xs font-japanese mt-1">〒160-0022 東京都新宿区新宿1-2-3</p>
                </div>
              </div>
            </div>

            <div className="card p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-saffron-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-saffron-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal font-body mb-2">Hours</h4>
                  <div className="space-y-1 text-sm font-body">
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">Tue – Fri</span>
                      <span className="font-medium text-charcoal">11:00 – 22:00</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">Sat – Sun</span>
                      <span className="font-medium text-charcoal">10:00 – 23:00</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">Monday</span>
                      <span className="font-medium text-red-500">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-olive-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-olive-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal font-body mb-1">Phone</h4>
                  <a href="tel:+813XXXXXXXX" className="text-terracotta-500 hover:underline font-body text-sm">
                    +81-3-XXXX-XXXX
                  </a>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Shinjuku,Tokyo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 btn-primary w-full"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-3xl overflow-hidden shadow-card h-80 lg:h-auto min-h-[320px]"
          >
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sky Cafe Kebab Japan Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}