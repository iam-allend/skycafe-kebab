'use client'

// src/app/(public)/reservation/ReservationForm.tsx

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { CalendarDays, Clock, Users, Loader2, CheckCircle } from 'lucide-react'
import { RESERVATION_TIMES } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(8, 'Phone number required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  guest_count: z.number().min(1).max(20),
  special_requests: z.string().optional(),
})

type FormData = z.infer<typeof schema>

// Get today's date in YYYY-MM-DD format
const today = new Date().toISOString().split('T')[0]
// Max 30 days in advance
const maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

export default function ReservationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { guest_count: 2 },
  })

  const guestCount = watch('guest_count')

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error('Failed')
      
      setIsSuccess(true)
      reset()
    } catch {
      toast.error('Failed to submit reservation. Please try again or call us.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="card p-12 text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="font-display text-2xl font-bold text-charcoal mb-2">Reservation Submitted!</h3>
        <p className="text-gray-500 font-body mb-6">
          Thank you! We've received your reservation and will confirm via email within 1 hour.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="btn-primary"
        >
          Make Another Reservation
        </button>
      </div>
    )
  }

  return (
    <div className="card p-8">
      <h3 className="font-display text-2xl font-bold text-charcoal mb-1">Book Your Table</h3>
      <p className="text-gray-500 font-body text-sm mb-6">Fill in your details and we'll confirm your reservation</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Personal Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="form-label">Full Name *</label>
            <input {...register('name')} className="form-input" placeholder="Your name" />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="form-label">Email *</label>
            <input {...register('email')} type="email" className="form-input" placeholder="you@example.com" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label className="form-label">Phone Number *</label>
          <input {...register('phone')} className="form-input" placeholder="+81-XX-XXXX-XXXX" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="form-label">
              <CalendarDays className="inline w-4 h-4 mr-1" />
              Date *
            </label>
            <input
              {...register('date')}
              type="date"
              min={today}
              max={maxDate}
              className="form-input"
            />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
          </div>
          <div>
            <label className="form-label">
              <Clock className="inline w-4 h-4 mr-1" />
              Time *
            </label>
            <select {...register('time')} className="form-input">
              <option value="">Select time</option>
              {RESERVATION_TIMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
          </div>
        </div>

        {/* Guest Count */}
        <div>
          <label className="form-label">
            <Users className="inline w-4 h-4 mr-1" />
            Number of Guests *
          </label>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                const current = parseInt(String(guestCount)) || 2
                if (current > 1) {
                  const event = { target: { value: String(current - 1) } }
                }
              }}
              className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-terracotta-500 hover:text-terracotta-500 transition-colors font-bold text-lg"
            >
              −
            </button>
            <input
              {...register('guest_count', { valueAsNumber: true })}
              type="number"
              min="1"
              max="20"
              className="w-20 text-center form-input font-bold text-lg"
            />
            <button
              type="button"
              className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-terracotta-500 hover:text-terracotta-500 transition-colors font-bold text-lg"
            >
              +
            </button>
            <span className="text-gray-500 text-sm font-body">
              {guestCount === 1 ? '1 guest' : `${guestCount} guests`}
            </span>
          </div>
          {errors.guest_count && <p className="text-red-500 text-xs mt-1">{errors.guest_count.message}</p>}
        </div>

        {/* Special Requests */}
        <div>
          <label className="form-label">Special Requests (Optional)</label>
          <textarea
            {...register('special_requests')}
            rows={3}
            className="form-input resize-none"
            placeholder="Allergies, dietary requirements, special occasions, seating preferences..."
          />
        </div>

        {/* Note */}
        <div className="bg-cream rounded-xl p-4 text-sm font-body text-gray-600">
          <p>🌙 All our menu items are halal certified. Please inform us of any allergies in special requests.</p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full flex items-center justify-center gap-2 py-4"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <CalendarDays className="w-4 h-4" />
              Confirm Reservation
            </>
          )}
        </button>
      </form>
    </div>
  )
}