'use client'

// src/app/admin/reservations/ReservationsClient.tsx

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { cn, formatDate } from '@/lib/utils'
import type { Reservation } from '@/types'
import { Users, Calendar, Clock } from 'lucide-react'

const STATUS_OPTIONS = ['pending', 'confirmed', 'cancelled', 'completed'] as const

const STATUS_COLORS = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  confirmed: 'bg-green-50 text-green-700 border-green-200',
  cancelled: 'bg-red-50 text-red-600 border-red-200',
  completed: 'bg-blue-50 text-blue-700 border-blue-200',
}

export default function ReservationsClient({ initialReservations }: { initialReservations: Reservation[] }) {
  const [reservations, setReservations] = useState(initialReservations)
  const [filter, setFilter] = useState<string>('all')
  const supabase = createClient()

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter)

  const updateStatus = async (id: string, status: string) => {
    try {
      await supabase.from('reservations').update({ status }).eq('id', id)
      setReservations(prev => prev.map(r => r.id === id ? { ...r, status: status as any } : r))
      toast.success('Status updated!')
    } catch {
      toast.error('Failed to update status')
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Reservations</h1>
          <p className="text-gray-500 text-sm font-body">{reservations.length} total reservations</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', ...STATUS_OPTIONS].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-semibold font-body capitalize transition-all',
              filter === status
                ? 'bg-terracotta-500 text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-terracotta-300 hover:text-terracotta-500'
            )}
          >
            {status === 'all' ? `All (${reservations.length})` : `${status} (${reservations.filter(r => r.status === status).length})`}
          </button>
        ))}
      </div>

      {/* Reservations list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <p className="text-4xl mb-2">📅</p>
            <p className="text-gray-400 font-body">No reservations found</p>
          </div>
        ) : (
          filtered.map(res => (
            <div key={res.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display font-bold text-charcoal">{res.name}</h3>
                    <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full border capitalize', STATUS_COLORS[res.status])}>
                      {res.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 font-body">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-terracotta-400" />
                      {formatDate(res.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-saffron-500" />
                      {res.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-olive-500" />
                      {res.guest_count} guests
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-400">
                    <span>📧 {res.email}</span>
                    <span>📞 {res.phone}</span>
                  </div>
                  {res.special_requests && (
                    <p className="mt-2 text-xs text-gray-400 bg-gray-50 rounded-lg px-3 py-2">
                      <span className="font-semibold">Note:</span> {res.special_requests}
                    </p>
                  )}
                </div>

                {/* Status actions */}
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.filter(s => s !== res.status).map(status => (
                    <button
                      key={status}
                      onClick={() => updateStatus(res.id, status)}
                      className={cn(
                        'text-xs font-semibold px-3 py-1.5 rounded-lg border capitalize transition-colors',
                        STATUS_COLORS[status],
                        'hover:opacity-80'
                      )}
                    >
                      → {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}