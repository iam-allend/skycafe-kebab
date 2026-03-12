// src/app/admin/testimonials/page.tsx

import { createClient } from '@/lib/supabase/server'
import TestimonialsClient from './TestimonialsClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Testimonials' }

export default async function TestimonialsPage() {
  const supabase = await createClient()
  const { data: testimonials } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })

  return <TestimonialsClient initialTestimonials={testimonials || []} />
}