// src/app/admin/layout.tsx

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s | Sky Cafe Admin' },
  robots: { index: false },
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Layout ini hanya wrapper — auth check ada di masing-masing page
  // Login page punya tampilannya sendiri (full screen)
  return <>{children}</>
}