// src/app/(public)/menu/page.tsx

import { createClient } from '@/lib/supabase/server'
import MenuClient from './MenuClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Explore our authentic Turkish halal menu - kebabs, doners, rice bowls, sides, drinks and desserts.',
}

export const revalidate = 3600

export default async function MenuPage() {
  const supabase = await createClient()

  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase
      .from('menu_categories')
      .select('*')
      .eq('is_active', true)
      .order('sort_order'),
    supabase
      .from('menu_items')
      .select('*, category:menu_categories(name, name_jp, slug)')
      .eq('is_available', true)
      .order('sort_order'),
  ])

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-charcoal to-gray-800 py-16 text-center">
        <span className="text-saffron-400 font-body font-semibold text-sm uppercase tracking-widest">
          — Our Offerings —
        </span>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3">
          Our Menu
        </h1>
        <p className="text-gray-400 font-body mt-3 max-w-xl mx-auto">
          All dishes prepared fresh daily with certified halal ingredients
        </p>
        <div className="flex justify-center mt-4">
          <span className="bg-olive-500/30 border border-olive-500/50 text-olive-300 text-xs px-4 py-1.5 rounded-full">
            🌙 100% Halal Certified Menu
          </span>
        </div>
      </div>

      <MenuClient categories={categories || []} items={items || []} />
    </div>
  )
}