import type { Metadata } from 'next'
import { Playfair_Display, Nunito } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Sky Cafe Kebab Japan | Authentic Halal Turkish Food in Tokyo',
    template: '%s | Sky Cafe Kebab Japan',
  },
  description: 'Experience authentic Turkish halal cuisine in Tokyo.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={`${playfair.variable} ${nunito.variable}`}>
      <body className="font-body antialiased">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  )
}