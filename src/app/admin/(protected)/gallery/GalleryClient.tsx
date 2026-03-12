'use client'

// src/app/admin/gallery/GalleryClient.tsx

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Plus, Trash2, Star, X, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { GalleryImage } from '@/types'

const CATEGORIES = ['food', 'interior', 'events', 'team']

const defaultForm = {
  title: '',
  image_url: '',
  category: 'food',
  is_featured: false,
  sort_order: 0,
}

export default function GalleryClient({ initialImages }: { initialImages: GalleryImage[] }) {
  const [images, setImages] = useState(initialImages)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState(defaultForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [filterCat, setFilterCat] = useState('all')
  const supabase = createClient()

  const filtered = filterCat === 'all' ? images : images.filter(i => i.category === filterCat)

  const openCreate = () => {
    setEditingId(null)
    setForm(defaultForm)
    setIsModalOpen(true)
  }

  const openEdit = (img: GalleryImage) => {
    setEditingId(img.id)
    setForm({
      title: img.title || '',
      image_url: img.image_url,
      category: img.category,
      is_featured: img.is_featured,
      sort_order: img.sort_order,
    })
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.image_url) { toast.error('Image URL is required'); return }
    setIsSubmitting(true)
    try {
      if (editingId) {
        const { data, error } = await supabase.from('gallery_images').update(form).eq('id', editingId).select().single()
        if (error) throw error
        setImages(prev => prev.map(i => i.id === editingId ? data : i))
        toast.success('Image updated!')
      } else {
        const { data, error } = await supabase.from('gallery_images').insert(form).select().single()
        if (error) throw error
        setImages(prev => [...prev, data])
        toast.success('Image added!')
      }
      setIsModalOpen(false)
    } catch (err: any) {
      toast.error(err.message || 'Failed to save')
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleFeatured = async (img: GalleryImage) => {
    await supabase.from('gallery_images').update({ is_featured: !img.is_featured }).eq('id', img.id)
    setImages(prev => prev.map(i => i.id === img.id ? { ...i, is_featured: !i.is_featured } : i))
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this image?')) return
    await supabase.from('gallery_images').delete().eq('id', id)
    setImages(prev => prev.filter(i => i.id !== id))
    toast.success('Image deleted')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Gallery</h1>
          <p className="text-gray-500 text-sm font-body">{images.length} images total</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Image
        </button>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {['all', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-semibold font-body capitalize transition-all',
              filterCat === cat
                ? 'bg-terracotta-500 text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-terracotta-300 hover:text-terracotta-500'
            )}
          >
            {cat === 'all' ? `All (${images.length})` : `${cat} (${images.filter(i => i.category === cat).length})`}
          </button>
        ))}
      </div>

      {/* Image grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
          <p className="text-4xl mb-2">🖼️</p>
          <p className="text-gray-400 font-body">No images yet in this category</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map(img => (
            <div key={img.id} className="group relative rounded-2xl overflow-hidden bg-gray-100 aspect-square shadow-sm">
              <img
                src={img.image_url}
                alt={img.title || 'Gallery image'}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-200 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button
                  onClick={() => openEdit(img)}
                  className="bg-white text-charcoal text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-terracotta-500 hover:text-white transition-colors"
                >
                  Edit
                </button>
                <div className="flex gap-1">
                  <button
                    onClick={() => toggleFeatured(img)}
                    className={cn('p-1.5 rounded-full', img.is_featured ? 'bg-saffron-400 text-white' : 'bg-white/80 text-gray-600')}
                    title="Toggle featured"
                  >
                    <Star className={cn('w-3.5 h-3.5', img.is_featured && 'fill-white')} />
                  </button>
                  <button
                    onClick={() => handleDelete(img.id)}
                    className="p-1.5 rounded-full bg-white/80 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              {/* Featured badge */}
              {img.is_featured && (
                <div className="absolute top-1.5 left-1.5">
                  <span className="bg-saffron-500 text-white text-xs px-1.5 py-0.5 rounded-md font-bold">★</span>
                </div>
              )}
              {/* Category badge */}
              <div className="absolute bottom-1.5 right-1.5">
                <span className="bg-black/50 text-white text-xs px-1.5 py-0.5 rounded-md capitalize">{img.category}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-display font-bold text-lg">{editingId ? 'Edit Image' : 'Add Image'}</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="form-label">Image URL *</label>
                <input
                  className="form-input"
                  value={form.image_url}
                  onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))}
                  placeholder="https://..."
                  required
                />
                {form.image_url && (
                  <div className="mt-2 h-32 rounded-xl overflow-hidden bg-gray-100">
                    <img src={form.image_url} alt="Preview" className="w-full h-full object-cover" onError={e => (e.currentTarget.style.display = 'none')} />
                  </div>
                )}
              </div>
              <div>
                <label className="form-label">Title / Caption</label>
                <input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Chicken kebab close-up..." />
              </div>
              <div>
                <label className="form-label">Category</label>
                <select className="form-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat} className="capitalize">{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label">Sort Order</label>
                <input type="number" className="form-input" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) || 0 }))} />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_featured} onChange={e => setForm(f => ({ ...f, is_featured: e.target.checked }))} className="w-4 h-4 rounded text-saffron-500 focus:ring-saffron-400" />
                <span className="text-sm font-body text-gray-700">⭐ Featured (shown on homepage)</span>
              </label>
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