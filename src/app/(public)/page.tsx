// src/app/(public)/page.tsx

import { createClient } from '@/lib/supabase/server'
import HeroSection from '@/components/public/HeroSection'
import BestSellers from '@/components/public/BestSellers'
import PromoSlider from '@/components/public/PromoSlider'
import TestimonialsSection from '@/components/public/Testimonials'
import GallerySection from '@/components/public/GalleryPreview'
import MapSection from '@/components/public/MapSection'
import HalalSection from '@/components/public/HalalSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sky Cafe Kebab Japan | Authentic Halal Turkish Food in Tokyo',
  description: 'Experience authentic Turkish halal cuisine in Tokyo. Fresh kebabs, doner, rice bowls. Visit us in Shinjuku!',
}

export const revalidate = 3600 // Revalidate every hour

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch all data in parallel
  const [
    { data: heroContent },
    { data: bestSellers },
    { data: banners },
    { data: testimonials },
    { data: gallery },
  ] = await Promise.all([
    supabase
      .from('page_content')
      .select('content')
      .eq('page', 'home')
      .eq('section', 'hero')
      .single(),
    supabase
      .from('menu_items')
      .select('*, category:menu_categories(name, slug)')
      .eq('is_best_seller', true)
      .eq('is_available', true)
      .limit(6),
    supabase
      .from('promo_banners')
      .select('*')
      .eq('is_active', true)
      .order('sort_order'),
    supabase
      .from('testimonials')
      .select('*')
      .eq('is_featured', true)
      .eq('is_approved', true)
      .limit(5),
    supabase
      .from('gallery_images')
      .select('*')
      .eq('is_featured', true)
      .limit(8)
      .order('sort_order'),
  ])

  return (
    <>
      <HeroSection content={heroContent?.content as any} />
      
      {banners && banners.length > 0 && (
        <PromoSlider banners={banners} />
      )}

      <BestSellers items={bestSellers || []} />
      
      <HalalSection />

      {testimonials && testimonials.length > 0 && (
        <TestimonialsSection testimonials={testimonials} />
      )}

      {gallery && gallery.length > 0 && (
        <GallerySection images={gallery} />
      )}

      <MapSection />
    </>
  )
}