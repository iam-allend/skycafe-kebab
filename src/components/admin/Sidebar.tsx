'use client'

// src/components/admin/Sidebar.tsx

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  UtensilsCrossed,
  Image,
  MessageSquare,
  CalendarCheck,
  Settings,
  Star,
  Megaphone,
  ChevronLeft,
  ChevronRight,
  Globe,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { 
    group: 'Overview',
    items: [
      { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ]
  },
  {
    group: 'Content',
    items: [
      { href: '/admin/menu', label: 'Menu Items', icon: UtensilsCrossed },
      { href: '/admin/banners', label: 'Promo Banners', icon: Megaphone },
      { href: '/admin/gallery', label: 'Gallery', icon: Image },
      { href: '/admin/testimonials', label: 'Testimonials', icon: Star },
    ]
  },
  {
    group: 'Customers',
    items: [
      { href: '/admin/reservations', label: 'Reservations', icon: CalendarCheck },
      { href: '/admin/messages', label: 'Messages', icon: MessageSquare },
    ]
  },
  {
    group: 'System',
    items: [
      { href: '/admin/settings', label: 'Settings', icon: Settings },
      { href: '/', label: 'View Website', icon: Globe },
    ]
  }
]

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'bg-white border-r border-gray-100 flex flex-col transition-all duration-300 shadow-sm',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className={cn('p-4 border-b border-gray-100 flex items-center', collapsed ? 'justify-center' : 'justify-between')}>
        {!collapsed && (
          <div>
            <p className="font-display font-bold text-charcoal text-sm">Sky Cafe</p>
            <p className="text-terracotta-500 text-xs">Admin Panel</p>
          </div>
        )}
        <div className={cn('w-8 h-8 rounded-lg bg-gradient-to-br from-terracotta-500 to-saffron-500 flex items-center justify-center flex-shrink-0', collapsed ? '' : '')}>
          <span className="text-white font-bold text-sm">S</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {navItems.map((group) => (
          <div key={group.group} className="mb-4">
            {!collapsed && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-1.5">
                {group.group}
              </p>
            )}
            {group.items.map((item) => {
              const isActive = pathname === item.href || 
                (item.href !== '/admin/dashboard' && pathname.startsWith(item.href) && item.href !== '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'sidebar-link mb-0.5',
                    isActive && 'active',
                    collapsed && 'justify-center px-2'
                  )}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Collapse button */}
      <div className="p-2 border-t border-gray-100">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 transition-colors text-sm font-body',
            collapsed && 'justify-center'
          )}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}