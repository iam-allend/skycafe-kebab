'use client'

// src/app/admin/messages/MessagesClient.tsx

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { formatDateTime } from '@/lib/utils'
import type { ContactMessage } from '@/types'
import { Mail, MailOpen, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function MessagesClient({ initialMessages }: { initialMessages: ContactMessage[] }) {
  const [messages, setMessages] = useState(initialMessages)
  const [selected, setSelected] = useState<ContactMessage | null>(null)
  const supabase = createClient()

  const markAsRead = async (id: string) => {
    await supabase.from('contact_messages').update({ is_read: true }).eq('id', id)
    setMessages(prev => prev.map(m => m.id === id ? { ...m, is_read: true } : m))
  }

  const deleteMessage = async (id: string) => {
    if (!confirm('Delete this message?')) return
    await supabase.from('contact_messages').delete().eq('id', id)
    setMessages(prev => prev.filter(m => m.id !== id))
    if (selected?.id === id) setSelected(null)
    toast.success('Message deleted')
  }

  const openMessage = (msg: ContactMessage) => {
    setSelected(msg)
    if (!msg.is_read) markAsRead(msg.id)
  }

  const unreadCount = messages.filter(m => !m.is_read).length

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-charcoal">Messages</h1>
        <p className="text-gray-500 text-sm font-body">
          {messages.length} total · <span className="text-terracotta-500 font-semibold">{unreadCount} unread</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Message List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-50">
            <h3 className="font-semibold text-charcoal font-body">Inbox</h3>
          </div>
          <div className="divide-y divide-gray-50 max-h-[600px] overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-center text-gray-400 font-body py-10">No messages</p>
            ) : (
              messages.map(msg => (
                <div
                  key={msg.id}
                  onClick={() => openMessage(msg)}
                  className={cn(
                    'p-4 cursor-pointer hover:bg-gray-50 transition-colors',
                    selected?.id === msg.id && 'bg-terracotta-50 border-l-2 border-terracotta-500',
                    !msg.is_read && 'bg-blue-50/30'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 flex-1 min-w-0">
                      {!msg.is_read ? (
                        <Mail className="w-4 h-4 text-terracotta-500 mt-0.5 flex-shrink-0" />
                      ) : (
                        <MailOpen className="w-4 h-4 text-gray-300 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className={cn('text-sm font-body truncate', !msg.is_read ? 'font-bold text-charcoal' : 'text-gray-700')}>
                          {msg.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{msg.subject || msg.message}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-300 flex-shrink-0">{formatDateTime(msg.created_at)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Message Detail */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {selected ? (
            <div className="p-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="font-display font-bold text-xl text-charcoal">{selected.name}</h3>
                  <p className="text-gray-500 text-sm font-body">{selected.email}</p>
                  {selected.phone && <p className="text-gray-400 text-xs font-body">{selected.phone}</p>}
                  <p className="text-gray-300 text-xs mt-1">{formatDateTime(selected.created_at)}</p>
                </div>
                <button
                  onClick={() => deleteMessage(selected.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {selected.subject && (
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Subject</p>
                  <p className="font-semibold text-charcoal font-body">{selected.subject}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Message</p>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-gray-700 font-body text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </div>
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your message to Sky Cafe Kebab'}`}
                  className="btn-primary flex-1 text-center text-sm"
                >
                  Reply via Email
                </a>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center p-12 text-center">
              <div>
                <Mail className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 font-body">Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}