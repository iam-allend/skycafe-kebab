'use client'

// src/components/public/Footer.tsx

import Link from 'next/link'
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock, Heart } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/utils'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500 to-saffron-500 flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">S</span>
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg leading-none">Sky Cafe</p>
                <p className="text-xs text-saffron-400 tracking-widest uppercase">Kebab Japan</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm font-body leading-relaxed mb-4">
              Authentic Turkish halal cuisine crafted with love, served in the heart of Tokyo since 2018.
            </p>
            <p className="text-gray-500 text-xs font-japanese">
              スカイカフェケバブジャパン
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com/skycafekebab_jp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-terracotta-500 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/skycafekebab"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-terracotta-500 transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/skycafekebab"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-terracotta-500 transition-colors duration-200"
                aria-label="Twitter/X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/menu', label: 'Our Menu' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/contact', label: 'Contact' },
                { href: '/reservation', label: 'Make Reservation' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-saffron-400 text-sm font-body transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-terracotta-500 rounded-full group-hover:w-3 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-terracotta-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm font-body">1-2-3 Shinjuku, Tokyo</p>
                  <p className="text-gray-500 text-xs font-japanese mt-0.5">東京都新宿区新宿1-2-3</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-terracotta-400 flex-shrink-0" />
                <a href="tel:+813XXXXXXXX" className="text-gray-400 hover:text-white text-sm font-body transition-colors">
                  +81-3-XXXX-XXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-terracotta-400 flex-shrink-0" />
                <a href="mailto:info@skycafekebab.jp" className="text-gray-400 hover:text-white text-sm font-body transition-colors">
                  info@skycafekebab.jp
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-lg">Opening Hours</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-saffron-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold font-body">Tue – Fri</p>
                  <p className="text-gray-400 text-sm font-body">11:00 – 22:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-saffron-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold font-body">Sat – Sun</p>
                  <p className="text-gray-400 text-sm font-body">10:00 – 23:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold font-body">Monday</p>
                  <p className="text-red-400 text-sm font-body">Closed</p>
                </div>
              </li>
            </ul>

            {/* Halal Badge */}
            <div className="mt-6 flex items-center gap-2 bg-olive-500/20 border border-olive-500/30 rounded-xl px-4 py-3">
              <span className="text-2xl">🌙</span>
              <div>
                <p className="text-olive-300 text-xs font-semibold uppercase tracking-wide">Halal Certified</p>
                <p className="text-gray-400 text-xs">All meats certified halal</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-gray-500 text-sm font-body text-center md:text-left">
              © {currentYear} Sky Cafe Kebab Japan. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm font-body flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-terracotta-400 fill-terracotta-400" /> in Tokyo
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}