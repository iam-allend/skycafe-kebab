// src/app/admin/gallery/page.tsx

import { createClient } from '@/lib/supabase/server'
import GalleryClient from './GalleryClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Gallery' }

export default async function GalleryPage() {
  const supabase = await createClient()
  const { data: images } = await supabase
    .from('gallery_images')
    .select('*')
    .order('sort_order')

  return <GalleryClient initialImages={images || []} />
}