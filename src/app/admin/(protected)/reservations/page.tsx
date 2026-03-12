// src/app/admin/reservations/page.tsx

import { createClient } from '@/lib/supabase/server'
import ReservationsClient from './ReservationsClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Reservations' }

export default async function ReservationsPage() {
  const supabase = await createClient()
  const { data: reservations } = await supabase
    .from('reservations')
    .select('*')
    .order('date', { ascending: false })
    .order('time', { ascending: false })

  return <ReservationsClient initialReservations={reservations || []} />
}