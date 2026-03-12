// src/app/admin/dashboard/page.tsx

import { createClient } from '@/lib/supabase/server'
import { 
  CalendarCheck, MessageSquare, UtensilsCrossed, TrendingUp, 
  Clock, CheckCircle, XCircle, AlertCircle 
} from 'lucide-react'
import { formatDateTime } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Dashboard' }

export const revalidate = 60

async function getDashboardStats(supabase: ReturnType<typeof createClient> extends Promise<infer T> ? T : never) {
  const today = new Date().toISOString().split('T')[0]
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

  const [
    { count: totalReservations },
    { count: pendingReservations },
    { count: totalMessages },
    { count: unreadMessages },
    { count: totalMenuItems },
    { data: recentReservations },
    { data: recentMessages },
  ] = await Promise.all([
    supabase.from('reservations').select('*', { count: 'exact', head: true }),
    supabase.from('reservations').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('is_read', false),
    supabase.from('menu_items').select('*', { count: 'exact', head: true }).eq('is_available', true),
    supabase.from('reservations').select('*').order('created_at', { ascending: false }).limit(5),
    supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(5),
  ])

  return {
    totalReservations: totalReservations || 0,
    pendingReservations: pendingReservations || 0,
    totalMessages: totalMessages || 0,
    unreadMessages: unreadMessages || 0,
    totalMenuItems: totalMenuItems || 0,
    recentReservations: recentReservations || [],
    recentMessages: recentMessages || [],
  }
}

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'text-yellow-600 bg-yellow-50', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'text-green-600 bg-green-50', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'text-red-600 bg-red-50', icon: XCircle },
  completed: { label: 'Completed', color: 'text-blue-600 bg-blue-50', icon: CheckCircle },
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const stats = await getDashboardStats(supabase)

  const statCards = [
    {
      title: 'Total Reservations',
      value: stats.totalReservations,
      sub: `${stats.pendingReservations} pending`,
      icon: CalendarCheck,
      color: 'from-terracotta-500 to-terracotta-600',
      textColor: 'text-terracotta-500',
      bg: 'bg-terracotta-50',
    },
    {
      title: 'Messages',
      value: stats.totalMessages,
      sub: `${stats.unreadMessages} unread`,
      icon: MessageSquare,
      color: 'from-saffron-500 to-saffron-600',
      textColor: 'text-saffron-600',
      bg: 'bg-saffron-50',
    },
    {
      title: 'Menu Items',
      value: stats.totalMenuItems,
      sub: 'Active items',
      icon: UtensilsCrossed,
      color: 'from-olive-500 to-olive-600',
      textColor: 'text-olive-600',
      bg: 'bg-olive-50',
    },
    {
      title: 'Pending Actions',
      value: stats.pendingReservations + stats.unreadMessages,
      sub: 'Needs attention',
      icon: AlertCircle,
      color: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-600',
      bg: 'bg-purple-50',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-charcoal">Dashboard</h1>
        <p className="text-gray-500 font-body text-sm mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-body font-medium text-gray-500">{card.title}</p>
              <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.textColor}`} />
              </div>
            </div>
            <p className="font-display text-3xl font-bold text-charcoal">{card.value}</p>
            <p className="text-xs text-gray-400 font-body mt-1">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reservations */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-display font-bold text-charcoal">Recent Reservations</h2>
            <a href="/admin/reservations" className="text-terracotta-500 text-sm hover:underline font-body">
              View all
            </a>
          </div>
          <div className="divide-y divide-gray-50">
            {stats.recentReservations.length === 0 ? (
              <p className="text-gray-400 font-body text-sm p-5 text-center">No reservations yet</p>
            ) : (
              stats.recentReservations.map((res: any) => {
                const statusConf = STATUS_CONFIG[res.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.pending
                return (
                  <div key={res.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-charcoal text-sm font-body">{res.name}</p>
                        <p className="text-gray-400 text-xs font-body mt-0.5">
                          {res.date} at {res.time} · {res.guest_count} guests
                        </p>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusConf.color}`}>
                        {statusConf.label}
                      </span>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-display font-bold text-charcoal">Recent Messages</h2>
            <a href="/admin/messages" className="text-terracotta-500 text-sm hover:underline font-body">
              View all
            </a>
          </div>
          <div className="divide-y divide-gray-50">
            {stats.recentMessages.length === 0 ? (
              <p className="text-gray-400 font-body text-sm p-5 text-center">No messages yet</p>
            ) : (
              stats.recentMessages.map((msg: any) => (
                <div key={msg.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-charcoal text-sm font-body">{msg.name}</p>
                        {!msg.is_read && (
                          <span className="w-2 h-2 bg-terracotta-500 rounded-full" />
                        )}
                      </div>
                      <p className="text-gray-400 text-xs font-body truncate mt-0.5">{msg.subject || msg.message}</p>
                    </div>
                    <p className="text-gray-300 text-xs flex-shrink-0">{formatDateTime(msg.created_at)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="font-display font-bold text-charcoal mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: '/admin/menu', label: '+ Add Menu Item', color: 'bg-terracotta-50 text-terracotta-600 hover:bg-terracotta-100' },
            { href: '/admin/banners', label: '+ Add Banner', color: 'bg-saffron-50 text-saffron-700 hover:bg-saffron-100' },
            { href: '/admin/gallery', label: '+ Add Photo', color: 'bg-olive-50 text-olive-700 hover:bg-olive-100' },
            { href: '/admin/reservations', label: 'View Reservations', color: 'bg-gray-50 text-gray-700 hover:bg-gray-100' },
          ].map((action) => (
            <a
              key={action.href}
              href={action.href}
              className={`px-4 py-2 rounded-xl font-body font-semibold text-sm transition-colors duration-200 ${action.color}`}
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}