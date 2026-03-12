'use client'

// src/app/admin/testimonials/TestimonialsClient.tsx

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Plus, Trash2, Star, X, Loader2, CheckCircle, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Testimonial } from '@/types'

const defaultForm = {
  customer_name: '',
  customer_avatar: '',
  review: '',
  rating: 5,
  source: 'google',
  is_featured: true,
  is_approved: true,
}

const SOURCES = ['google', 'tripadvisor', 'yelp', 'direct', 'instagram']

export default function TestimonialsClient({ initialTestimonials }: { initialTestimonials: Testimonial[] }) {
  const [testimonials, setTestimonials] = useState(initialTestimonials)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState(defaultForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const supabase = createClient()

  const openCreate = () => {
    setEditingId(null)
    setForm(defaultForm)
    setIsModalOpen(true)
  }

  const openEdit = (t: Testimonial) => {
    setEditingId(t.id)
    setForm({
      customer_name: t.customer_name,
      customer_avatar: t.customer_avatar || '',
      review: t.review,
      rating: t.rating,
      source: t.source,
      is_featured: t.is_featured,
      is_approved: t.is_approved,
    })
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.customer_name || !form.review) { toast.error('Name and review required'); return }
    setIsSubmitting(true)
    try {
      if (editingId) {
        const { data, error } = await supabase.from('testimonials').update(form).eq('id', editingId).select().single()
        if (error) throw error
        setTestimonials(prev => prev.map(t => t.id === editingId ? data : t))
        toast.success('Testimonial updated!')
      } else {
        const { data, error } = await supabase.from('testimonials').insert(form).select().single()
        if (error) throw error
        setTestimonials(prev => [data, ...prev])
        toast.success('Testimonial added!')
      }
      setIsModalOpen(false)
    } catch (err: any) {
      toast.error(err.message || 'Failed to save')
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleField = async (id: string, field: 'is_featured' | 'is_approved', current: boolean) => {
    await supabase.from('testimonials').update({ [field]: !current }).eq('id', id)
    setTestimonials(prev => prev.map(t => t.id === id ? { ...t, [field]: !current } : t))
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return
    await supabase.from('testimonials').delete().eq('id', id)
    setTestimonials(prev => prev.filter(t => t.id !== id))
    toast.success('Testimonial deleted')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Testimonials</h1>
          <p className="text-gray-500 text-sm font-body">{testimonials.length} reviews total</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      {testimonials.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
          <p className="text-4xl mb-2">⭐</p>
          <p className="text-gray-400 font-body">No testimonials yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {testimonials.map(t => (
            <div key={t.id} className={cn('bg-white rounded-2xl shadow-sm border p-5', !t.is_approved ? 'border-red-100 bg-red-50/30' : 'border-gray-100')}>
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={cn('w-4 h-4', i < t.rating ? 'text-saffron-500 fill-saffron-500' : 'text-gray-200')} />
                ))}
                <span className="ml-2 text-xs text-gray-400 font-body capitalize">{t.source}</span>
              </div>
              <p className="text-gray-700 text-sm font-body leading-relaxed mb-3 line-clamp-3">"{t.review}"</p>
              <p className="font-semibold text-charcoal font-body text-sm">— {t.customer_name}</p>

              {/* Action row */}
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                  onClick={() => toggleField(t.id, 'is_featured', t.is_featured)}
                  className={cn('flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg transition-colors',
                    t.is_featured ? 'bg-saffron-50 text-saffron-700' : 'bg-gray-100 text-gray-500 hover:bg-saffron-50')}
                  title="Toggle featured"
                >
                  <Star className={cn('w-3 h-3', t.is_featured && 'fill-saffron-500')} />
                  {t.is_featured ? 'Featured' : 'Feature'}
                </button>
                <button
                  onClick={() => toggleField(t.id, 'is_approved', t.is_approved)}
                  className={cn('flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg transition-colors',
                    t.is_approved ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600')}
                >
                  {t.is_approved ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  {t.is_approved ? 'Approved' : 'Hidden'}
                </button>
                <div className="ml-auto flex gap-1">
                  <button onClick={() => openEdit(t)} className="p-1.5 rounded-lg text-gray-400 hover:text-terracotta-500 hover:bg-terracotta-50 transition-colors text-xs font-semibold">Edit</button>
                  <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between z-10">
              <h2 className="font-display font-bold text-lg">{editingId ? 'Edit Review' : 'Add Review'}</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="form-label">Customer Name *</label>
                <input className="form-input" value={form.customer_name} onChange={e => setForm(f => ({ ...f, customer_name: e.target.value }))} required />
              </div>
              <div>
                <label className="form-label">Avatar URL (optional)</label>
                <input className="form-input" value={form.customer_avatar} onChange={e => setForm(f => ({ ...f, customer_avatar: e.target.value }))} placeholder="https://..." />
              </div>
              <div>
                <label className="form-label">Review *</label>
                <textarea className="form-input resize-none" rows={4} value={form.review} onChange={e => setForm(f => ({ ...f, review: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">Rating</label>
                  <select className="form-input" value={form.rating} onChange={e => setForm(f => ({ ...f, rating: parseInt(e.target.value) }))}>
                    {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Source</label>
                  <select className="form-input" value={form.source} onChange={e => setForm(f => ({ ...f, source: e.target.value }))}>
                    {SOURCES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_featured} onChange={e => setForm(f => ({ ...f, is_featured: e.target.checked }))} className="w-4 h-4 rounded text-saffron-500" />
                  <span className="text-sm font-body">Featured</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_approved} onChange={e => setForm(f => ({ ...f, is_approved: e.target.checked }))} className="w-4 h-4 rounded text-green-500" />
                  <span className="text-sm font-body">Approved</span>
                </label>
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 btn-secondary">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary flex items-center justify-center gap-2">
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingId ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}