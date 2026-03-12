'use client'

// src/components/admin/Header.tsx

import { useState } from 'react'
import { Bell, LogOut, User } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { User as SupabaseUser } from '@supabase/supabase-js'

export default function AdminHeader({ user }: { user: SupabaseUser }) {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    setIsLoggingOut(true)
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm">
      <div>
        <h1 className="font-display font-bold text-charcoal">Admin Panel</h1>
        <p className="text-gray-400 text-xs font-body">Sky Cafe Kebab Japan CMS</p>
      </div>
      
      <div className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors relative">
          <Bell className="w-4 h-4" />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-terracotta-500 rounded-full" />
        </button>
        
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-terracotta-400 to-saffron-400 flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-charcoal font-body">{user.email?.split('@')[0]}</p>
            <p className="text-xs text-gray-400 font-body">Administrator</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors text-sm font-body px-3 py-2 rounded-xl hover:bg-red-50"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden md:block">Logout</span>
        </button>
      </div>
    </header>
  )
}