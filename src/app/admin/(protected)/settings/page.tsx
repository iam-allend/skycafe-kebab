import { createClient } from '@/lib/supabase/server'
import SettingsClient from './SettingsClient'
import type { Metadata } from 'next'
 
export const metadata: Metadata = { title: 'Settings' }
 
export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: settings, error } = await supabase
    .from('site_settings')
    .select('*')
    .order('setting_group')
 
  if (error) console.error('Settings error:', error)
 
  // Convert to key-value map
  const settingsMap: Record<string, string> = {}
  settings?.forEach(s => { settingsMap[s.key] = s.value || '' })
 
  return <SettingsClient initialSettings={settingsMap} rawSettings={settings || []} />
}
 