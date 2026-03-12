// src/lib/utils.ts

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return `¥${price.toLocaleString('ja-JP')}`
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// src/lib/constants.ts
export const SITE_CONFIG = {
  name: 'Sky Cafe Kebab Japan',
  nameJp: 'スカイカフェケバブジャパン',
  tagline: 'Authentic Turkish Halal Flavors in the Heart of Japan',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://skycafekebab.jp',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+81XXXXXXXXXX',
  email: 'info@skycafekebab.jp',
  phone: '+81-3-XXXX-XXXX',
  address: '1-2-3 Shinjuku, Tokyo, Japan',
  addressJp: '〒160-0022 東京都新宿区新宿1-2-3',
  instagram: 'https://instagram.com/skycafekebab_jp',
  facebook: 'https://facebook.com/skycafekebab',
  hours: {
    weekday: '11:00 - 22:00',
    weekend: '10:00 - 23:00',
    closed: 'Monday',
  },
}

export const RESERVATION_TIMES = [
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
]

export const GALLERY_CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'food', label: 'Food' },
  { value: 'interior', label: 'Interior' },
  { value: 'events', label: 'Events' },
]

// Color palette constants
export const COLORS = {
  terracotta: '#C1440E',
  saffron: '#E8A000',
  olive: '#6B7C3B',
  cream: '#FAF6EF',
  charcoal: '#2C2C2C',
  warmWhite: '#FFFBF5',
}