'use client'

// src/components/public/Navbar.tsx

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home', labelJp: 'ホーム' },
  { href: '/about', label: 'About', labelJp: '私たちについて' },
  { href: '/menu', label: 'Menu', labelJp: 'メニュー' },
  { href: '/contact', label: 'Contact', labelJp: 'お問い合わせ' },
  { href: '/reservation', label: 'Reservation', labelJp: '予約' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isTransparent = isHome && !isScrolled

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isTransparent
          ? 'bg-transparent'
          : 'bg-warmWhite/95 backdrop-blur-md shadow-sm border-b border-cream'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500 to-saffron-500 flex items-center justify-center shadow-warm">
                <span className="text-white font-display font-bold text-lg">S</span>
              </div>
            </div>
            <div>
              <p className={cn(
                'font-display font-bold leading-none transition-colors duration-300',
                isTransparent ? 'text-white' : 'text-charcoal',
                'text-lg'
              )}>
                Sky Cafe
              </p>
              <p className={cn(
                'text-xs font-body tracking-widest uppercase transition-colors duration-300',
                isTransparent ? 'text-white/80' : 'text-terracotta-500'
              )}>
                Kebab Japan
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative px-4 py-2 rounded-lg font-body font-medium text-sm transition-all duration-200',
                    isTransparent
                      ? isActive
                        ? 'text-saffron-400'
                        : 'text-white hover:text-saffron-300'
                      : isActive
                        ? 'text-terracotta-500'
                        : 'text-charcoal hover:text-terracotta-500 hover:bg-terracotta-50'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className={cn(
                        'absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full',
                        isTransparent ? 'bg-saffron-400' : 'bg-terracotta-500'
                      )}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+8130000000"
              className={cn(
                'flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200',
                isTransparent ? 'text-white hover:text-saffron-300' : 'text-terracotta-500 hover:text-terracotta-600'
              )}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:block">+81-3-XXXX-XXXX</span>
            </a>
            <Link href="/reservation" className="btn-primary text-sm py-2.5 px-5">
              Book a Table
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'md:hidden p-2 rounded-lg transition-colors duration-200',
              isTransparent
                ? 'text-white hover:bg-white/10'
                : 'text-charcoal hover:bg-gray-100'
            )}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-warmWhite border-t border-cream overflow-hidden"
          >
            <div className="container-custom py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center justify-between px-4 py-3 rounded-xl font-body font-medium transition-all duration-200',
                      pathname === link.href
                        ? 'bg-terracotta-500 text-white'
                        : 'text-charcoal hover:bg-terracotta-50 hover:text-terracotta-500'
                    )}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs opacity-60 font-japanese">{link.labelJp}</span>
                  </Link>
                </motion.div>
              ))}
              <div className="pt-3 pb-2">
                <Link href="/reservation" className="btn-primary w-full text-center block">
                  Book a Table
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}