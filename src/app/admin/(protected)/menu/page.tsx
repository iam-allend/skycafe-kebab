// src/app/admin/menu/page.tsx

import { createClient } from '@/lib/supabase/server'
import MenuAdminClient from './MenuAdminClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Menu Management' }

export default async function AdminMenuPage() {
  const supabase = await createClient()

  const [{ data: items }, { data: categories }] = await Promise.all([
    supabase
      .from('menu_items')
      .select('*, category:menu_categories(name, slug)')
      .order('sort_order'),
    supabase
      .from('menu_categories')
      .select('*')
      .eq('is_active', true)
      .order('sort_order'),
  ])

  return <MenuAdminClient initialItems={items || []} categories={categories || []} />
}