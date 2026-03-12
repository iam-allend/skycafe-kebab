// src/app/admin/banners/page.tsx

import { createClient } from '@/lib/supabase/server'
import BannersClient from './BannersClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Promo Banners' }

export default async function BannersPage() {
  const supabase = await createClient()
  const { data: banners } = await supabase
    .from('promo_banners')
    .select('*')
    .order('sort_order')

  return <BannersClient initialBanners={banners || []} />
}