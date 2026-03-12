'use client'

// src/app/admin/settings/SettingsClient.tsx

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Save, Loader2 } from 'lucide-react'
import type { SiteSetting } from '@/types'

const GROUPS = [
  { key: 'general', label: '🏪 General Info' },
  { key: 'hours', label: '🕐 Opening Hours' },
  { key: 'social', label: '📱 Social Media' },
  { key: 'seo', label: '🔍 SEO Settings' },
]

export default function SettingsClient({
  initialSettings,
  rawSettings,
}: {
  initialSettings: Record<string, string>
  rawSettings: SiteSetting[]
}) {
  const [settings, setSettings] = useState(initialSettings)
  const [isSaving, setIsSaving] = useState(false)
  const [activeGroup, setActiveGroup] = useState('general')
  const supabase = createClient()

  const groupedSettings = rawSettings.filter(s => s.setting_group === activeGroup)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // Upsert all changed settings
      const updates = Object.entries(settings).map(([key, value]) => ({
        key,
        value,
        updated_at: new Date().toISOString(),
      }))

      const { error } = await supabase
        .from('site_settings')
        .upsert(updates, { onConflict: 'key' })

      if (error) throw error
      toast.success('Settings saved!')
    } catch {
      toast.error('Failed to save settings')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Settings</h1>
          <p className="text-gray-500 text-sm font-body">Manage your restaurant's information</p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="btn-primary flex items-center gap-2"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Changes
        </button>
      </div>

      {/* Group Tabs */}
      <div className="flex flex-wrap gap-2">
        {GROUPS.map(group => (
          <button
            key={group.key}
            onClick={() => setActiveGroup(group.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold font-body transition-all ${
              activeGroup === group.key
                ? 'bg-terracotta-500 text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-terracotta-300'
            }`}
          >
            {group.label}
          </button>
        ))}
      </div>

      {/* Settings Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
        {groupedSettings.length === 0 ? (
          <p className="text-gray-400 font-body text-center py-8">No settings in this group</p>
        ) : (
          groupedSettings.map(setting => (
            <div key={setting.key}>
              <label className="form-label">{setting.label || setting.key}</label>
              {setting.type === 'textarea' ? (
                <textarea
                  rows={4}
                  className="form-input resize-none"
                  value={settings[setting.key] || ''}
                  onChange={e => setSettings(prev => ({ ...prev, [setting.key]: e.target.value }))}
                />
              ) : (
                <input
                  type={setting.type === 'email' ? 'email' : setting.type === 'url' ? 'url' : 'text'}
                  className="form-input"
                  value={settings[setting.key] || ''}
                  onChange={e => setSettings(prev => ({ ...prev, [setting.key]: e.target.value }))}
                />
              )}
              <p className="text-xs text-gray-400 mt-1 font-body">Key: <code className="bg-gray-100 px-1 rounded">{setting.key}</code></p>
            </div>
          ))
        )}
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="btn-primary flex items-center gap-2"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save All Changes
        </button>
      </div>
    </div>
  )
}