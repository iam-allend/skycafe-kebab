'use client'

// src/app/admin/menu/MenuAdminClient.tsx

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Plus, Edit2, Trash2, Star, Search, X, Loader2 } from 'lucide-react'
import { formatPrice, cn } from '@/lib/utils'
import type { MenuItem, MenuCategory } from '@/types'
import Image from 'next/image'

interface MenuItemForm {
  name: string
  name_jp: string
  description: string
  price_jpy: number
  category_id: string
  is_best_seller: boolean
  is_spicy: boolean
  is_available: boolean
  image_url: string
}

const defaultForm: MenuItemForm = {
  name: '',
  name_jp: '',
  description: '',
  price_jpy: 0,
  category_id: '',
  is_best_seller: false,
  is_spicy: false,
  is_available: true,
  image_url: '',
}

export default function MenuAdminClient({
  initialItems,
  categories,
}: {
  initialItems: MenuItem[]
  categories: MenuCategory[]
}) {
  const [items, setItems] = useState(initialItems)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [form, setForm] = useState<MenuItemForm>(defaultForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const supabase = createClient()

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  const openCreate = () => {
    setEditingItem(null)
    setForm(defaultForm)
    setIsModalOpen(true)
  }

  const openEdit = (item: MenuItem) => {
    setEditingItem(item)
    setForm({
      name: item.name,
      name_jp: item.name_jp || '',
      description: item.description || '',
      price_jpy: item.price_jpy,
      category_id: item.category_id || '',
      is_best_seller: item.is_best_seller,
      is_spicy: item.is_spicy,
      is_available: item.is_available,
      image_url: item.image_url || '',
    })
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.price_jpy) {
      toast.error('Name and price are required')
      return
    }

    setIsSubmitting(true)
    try {
      if (editingItem) {
        const { data, error } = await supabase
          .from('menu_items')
          .update(form)
          .eq('id', editingItem.id)
          .select('*, category:menu_categories(name, slug)')
          .single()

        if (error) throw error
        setItems(prev => prev.map(i => i.id === editingItem.id ? data : i))
        toast.success('Menu item updated!')
      } else {
        const { data, error } = await supabase
          .from('menu_items')
          .insert(form)
          .select('*, category:menu_categories(name, slug)')
          .single()

        if (error) throw error
        setItems(prev => [...prev, data])
        toast.success('Menu item created!')
      }

      setIsModalOpen(false)
    } catch (err: any) {
      toast.error(err.message || 'Failed to save item')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    setIsDeleting(id)
    try {
      const { error } = await supabase.from('menu_items').delete().eq('id', id)
      if (error) throw error
      setItems(prev => prev.filter(i => i.id !== id))
      toast.success('Item deleted')
    } catch {
      toast.error('Failed to delete')
    } finally {
      setIsDeleting(null)
    }
  }

  const toggleBestSeller = async (item: MenuItem) => {
    try {
      await supabase.from('menu_items').update({ is_best_seller: !item.is_best_seller }).eq('id', item.id)
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, is_best_seller: !i.is_best_seller } : i))
    } catch {
      toast.error('Failed to update')
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Menu Management</h1>
          <p className="text-gray-500 text-sm font-body">{items.length} items total</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Menu Item
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="form-input pl-10"
        />
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Item</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Best Seller</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        {item.image_url ? (
                          <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">🍽️</div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-charcoal text-sm font-body">{item.name}</p>
                        {item.name_jp && <p className="text-gray-400 text-xs font-japanese">{item.name_jp}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-500 font-body">{(item.category as any)?.name || '—'}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-terracotta-500 font-body">{formatPrice(item.price_jpy)}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={cn(
                      'text-xs font-semibold px-2 py-1 rounded-full',
                      item.is_available ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
                    )}>
                      {item.is_available ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => toggleBestSeller(item)}
                      className={cn(
                        'transition-colors',
                        item.is_best_seller ? 'text-saffron-500' : 'text-gray-300 hover:text-saffron-400'
                      )}
                    >
                      <Star className={cn('w-5 h-5', item.is_best_seller && 'fill-saffron-500')} />
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(item)}
                        className="p-2 text-gray-400 hover:text-terracotta-500 hover:bg-terracotta-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={isDeleting === item.id}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        {isDeleting === item.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between z-10">
              <h2 className="font-display font-bold text-lg text-charcoal">
                {editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="form-label">Name (English) *</label>
                  <input
                    className="form-input"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="form-label">Name (Japanese)</label>
                  <input
                    className="form-input font-japanese"
                    value={form.name_jp}
                    onChange={e => setForm(f => ({ ...f, name_jp: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="form-label">Price (¥) *</label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.price_jpy}
                    onChange={e => setForm(f => ({ ...f, price_jpy: parseInt(e.target.value) || 0 }))}
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Category</label>
                  <select
                    className="form-input"
                    value={form.category_id}
                    onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}
                  >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input resize-none"
                    rows={3}
                    value={form.description}
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  />
                </div>
                <div className="col-span-2">
                  <label className="form-label">Image URL</label>
                  <input
                    className="form-input"
                    value={form.image_url}
                    onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-4 pt-2">
                {[
                  { key: 'is_best_seller', label: '⭐ Best Seller' },
                  { key: 'is_spicy', label: '🌶️ Spicy' },
                  { key: 'is_available', label: '✅ Available' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form[key as keyof MenuItemForm] as boolean}
                      onChange={e => setForm(f => ({ ...f, [key]: e.target.checked }))}
                      className="w-4 h-4 rounded text-terracotta-500 focus:ring-terracotta-400"
                    />
                    <span className="text-sm font-body text-gray-700">{label}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {editingItem ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}