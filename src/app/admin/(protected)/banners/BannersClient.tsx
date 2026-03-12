'use client'

// src/app/admin/banners/BannersClient.tsx

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Plus, Trash2, Eye, EyeOff, X, Loader2 } from 'lucide-react'
import type { PromoBanner } from '@/types'

const defaultForm = {
  title: '',
  subtitle: '',
  image_url: '',
  button_text: '',
  button_link: '',
  is_active: true,
  sort_order: 0,
}

export default function BannersClient({ initialBanners }: { initialBanners: PromoBanner[] }) {
  const [banners, setBanners] = useState(initialBanners)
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

  const openEdit = (banner: PromoBanner) => {
    setEditingId(banner.id)
    setForm({
      title: banner.title,
      subtitle: banner.subtitle || '',
      image_url: banner.image_url,
      button_text: banner.button_text || '',
      button_link: banner.button_link || '',
      is_active: banner.is_active,
      sort_order: banner.sort_order,
    })
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.image_url) {
      toast.error('Title and image URL are required')
      return
    }
    setIsSubmitting(true)
    try {
      if (editingId) {
        const { data, error } = await supabase
          .from('promo_banners').update(form).eq('id', editingId).select().single()
        if (error) throw error
        setBanners(prev => prev.map(b => b.id === editingId ? data : b))
        toast.success('Banner updated!')
      } else {
        const { data, error } = await supabase
          .from('promo_banners').insert(form).select().single()
        if (error) throw error
        setBanners(prev => [...prev, data])
        toast.success('Banner created!')
      }
      setIsModalOpen(false)
    } catch (err: any) {
      toast.error(err.message || 'Failed to save')
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleActive = async (banner: PromoBanner) => {
    await supabase.from('promo_banners').update({ is_active: !banner.is_active }).eq('id', banner.id)
    setBanners(prev => prev.map(b => b.id === banner.id ? { ...b, is_active: !b.is_active } : b))
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this banner?')) return
    await supabase.from('promo_banners').delete().eq('id', id)
    setBanners(prev => prev.filter(b => b.id !== id))
    toast.success('Banner deleted')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Promo Banners</h1>
          <p className="text-gray-500 text-sm font-body">{banners.length} banners</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Banner
        </button>
      </div>

      {banners.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
          <p className="text-4xl mb-2">🎁</p>
          <p className="text-gray-400 font-body">No banners yet. Create your first promo banner!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {banners.map(banner => (
            <div key={banner.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="relative h-36 bg-gray-100">
                {banner.image_url && (
                  <img src={banner.image_url} alt={banner.title} className="w-full h-full object-cover" />
                )}
                <div className="absolute top-2 right-2">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${banner.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {banner.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-display font-bold text-charcoal mb-1">{banner.title}</h3>
                {banner.subtitle && <p className="text-gray-500 text-xs font-body line-clamp-2 mb-1">{banner.subtitle}</p>}
                {banner.button_text && (
                  <p className="text-terracotta-400 text-xs font-body">Button: "{banner.button_text}" → {banner.button_link}</p>
                )}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => openEdit(banner)}
                    className="flex-1 text-xs font-semibold py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-terracotta-300 hover:text-terracotta-500 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => toggleActive(banner)}
                    className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:border-saffron-300 hover:text-saffron-600 transition-colors"
                    title={banner.is_active ? 'Deactivate' : 'Activate'}
                  >
                    {banner.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(banner.id)}
                    className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:border-red-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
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
              <h2 className="font-display font-bold text-lg">{editingId ? 'Edit Banner' : 'Add Banner'}</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="form-label">Title *</label>
                <input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
              </div>
              <div>
                <label className="form-label">Subtitle</label>
                <textarea className="form-input resize-none" rows={2} value={form.subtitle} onChange={e => setForm(f => ({ ...f, subtitle: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">Image URL *</label>
                <input className="form-input" value={form.image_url} onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))} placeholder="https://..." required />
                {form.image_url && (
                  <div className="mt-2 rounded-xl overflow-hidden h-24 bg-gray-100">
                    <img src={form.image_url} alt="Preview" className="w-full h-full object-cover" onError={e => (e.currentTarget.style.display = 'none')} />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">Button Text</label>
                  <input className="form-input" value={form.button_text} onChange={e => setForm(f => ({ ...f, button_text: e.target.value }))} placeholder="Order Now" />
                </div>
                <div>
                  <label className="form-label">Button Link</label>
                  <input className="form-input" value={form.button_link} onChange={e => setForm(f => ({ ...f, button_link: e.target.value }))} placeholder="/menu" />
                </div>
              </div>
              <div>
                <label className="form-label">Sort Order</label>
                <input type="number" className="form-input" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) || 0 }))} />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_active} onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))} className="w-4 h-4 rounded text-terracotta-500 focus:ring-terracotta-400" />
                <span className="text-sm font-body text-gray-700">Active (visible on website)</span>
              </label>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 btn-secondary">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary flex items-center justify-center gap-2">
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}