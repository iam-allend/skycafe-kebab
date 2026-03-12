// src/app/admin/messages/page.tsx - server component
import { createClient } from '@/lib/supabase/server'
import MessagesClient from './MessagesClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Messages' }

export default async function MessagesPage() {
  const supabase = await createClient()
  const { data: messages } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })

  return <MessagesClient initialMessages={messages || []} />
}

// ============================================================
// src/app/admin/messages/MessagesClient.tsx - 'use client'
// Save this as a separate file!
// ============================================================