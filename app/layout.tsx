import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Mukta, Noto_Serif_Telugu } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
})

const mukta = Mukta({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-mukta',
})

const notoTelugu = Noto_Serif_Telugu({
  subsets: ['telugu'],
  weight: ['400', '500', '600'],
  variable: '--font-telugu',
})

export const metadata: Metadata = {
  title: 'Ram Kumar weds Sravanthi | 30 Aug 2026',
  description:
    'With the blessings of our elders, we invite you to the wedding of Ram Kumar & Sravanthi on Sunday, 30th August 2026 at Bonthapalli Village, Komarolu Mandal.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#5c1a1b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${cormorant.variable} ${mukta.variable} ${notoTelugu.variable}`}
    >
      <body className="antialiased font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
