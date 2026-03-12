// src/app/api/reservation/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, date, time, guest_count, special_requests } = body

    if (!name || !email || !phone || !date || !time || !guest_count) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Basic validation
    const reservationDate = new Date(date)
    if (reservationDate < new Date()) {
      return NextResponse.json({ error: 'Cannot book in the past' }, { status: 400 })
    }

    const { error } = await supabase.from('reservations').insert({
      name,
      email,
      phone,
      date,
      time,
      guest_count: parseInt(guest_count),
      special_requests: special_requests || null,
      status: 'pending',
    })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Reservation API error:', error)
    return NextResponse.json({ error: 'Failed to save reservation' }, { status: 500 })
  }
}