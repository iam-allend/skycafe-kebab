// src/app/(public)/contact/page.tsx

import ContactForm from './ContactForm'
import MapSection from '@/components/public/MapSection'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Sky Cafe Kebab Japan. We\'d love to hear from you!',
}

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-charcoal to-gray-800 py-16 text-center">
        <span className="text-saffron-400 font-body font-semibold text-sm uppercase tracking-widest">
          — Reach Us —
        </span>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3">Contact Us</h1>
        <p className="text-gray-400 font-body mt-3">We're here to help and answer any questions</p>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-bold text-charcoal">Get In Touch</h2>
              
              {[
                {
                  icon: MapPin,
                  title: 'Visit Us',
                  content: '1-2-3 Shinjuku, Tokyo\n〒160-0022',
                  color: 'text-terracotta-500',
                  bg: 'bg-terracotta-50',
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  content: '+81-3-XXXX-XXXX',
                  color: 'text-saffron-600',
                  bg: 'bg-saffron-50',
                  href: 'tel:+813XXXXXXXX',
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  content: 'info@skycafekebab.jp',
                  color: 'text-olive-600',
                  bg: 'bg-olive-50',
                  href: 'mailto:info@skycafekebab.jp',
                },
                {
                  icon: MessageCircle,
                  title: 'WhatsApp',
                  content: 'Chat with us instantly',
                  color: 'text-green-600',
                  bg: 'bg-green-50',
                  href: 'https://wa.me/81XXXXXXXXXX',
                },
              ].map((item) => (
                <div key={item.title} className="card p-5 flex items-start gap-4">
                  <div className={`w-11 h-11 ${item.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal font-body text-sm mb-0.5">{item.title}</p>
                    {item.href ? (
                      <a href={item.href} className={`${item.color} text-sm font-body hover:underline whitespace-pre-line`}>
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-gray-500 text-sm font-body whitespace-pre-line">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Social media */}
              <div className="card p-5">
                <p className="font-semibold text-charcoal font-body mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { name: 'Instagram', href: '#', icon: '📸' },
                    { name: 'Facebook', href: '#', icon: '👍' },
                    { name: 'Twitter', href: '#', icon: '🐦' },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex flex-col items-center gap-1 p-3 bg-gray-50 hover:bg-terracotta-50 rounded-xl transition-colors duration-200 text-center"
                    >
                      <span className="text-xl">{s.icon}</span>
                      <span className="text-xs font-body text-gray-500">{s.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <MapSection />
    </div>
  )
}